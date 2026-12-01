export interface PreparedUploadFile {
  id: string;
  name: string;
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' | 'application/pdf';
  base64: string;
  sizeBytes: number;
  previewUrl?: string;
}

const MAX_BINARY_FILE_BYTES = 4 * 1024 * 1024; // 4 MB after compression
const MAX_IMAGE_DIMENSION = 1600;

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error(`Gagal membaca berkas ${file.name}.`));
      }
    };
    reader.onerror = () => reject(new Error(`Gagal membaca berkas ${file.name}.`));
    reader.readAsDataURL(file);
  });
}

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gambar tidak dapat dibuka. Pastikan format JPG, PNG, atau WebP valid.'));
    img.src = src;
  });
}

function estimateBase64Bytes(base64: string): number {
  return Math.floor((base64.length * 3) / 4);
}

/**
 * Compresses large phone photos via HTML5 Canvas so uploads are fast, reliable,
 * and never exceed server body limits, while keeping LKS text & formulas crisp.
 */
export async function prepareUploadedFile(file: File): Promise<PreparedUploadFile> {
  const id = `f_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  const rawMime = (file.type || '').toLowerCase();

  if (rawMime === 'application/pdf') {
    if (file.size > MAX_BINARY_FILE_BYTES) {
      throw new Error(`Berkas PDF "${file.name}" melebihi batas 4 MB.`);
    }
    const dataUrl = await readFileAsDataUrl(file);
    const base64 = dataUrl.split(',')[1] || '';
    return {
      id,
      name: file.name,
      mimeType: 'application/pdf',
      base64,
      sizeBytes: estimateBase64Bytes(base64),
    };
  }

  if (rawMime === 'image/jpeg' || rawMime === 'image/png' || rawMime === 'image/webp') {
    const dataUrl = await readFileAsDataUrl(file);
    const img = await loadImageElement(dataUrl);

    let targetW = img.naturalWidth || img.width;
    let targetH = img.naturalHeight || img.height;
    if (targetW > MAX_IMAGE_DIMENSION || targetH > MAX_IMAGE_DIMENSION) {
      const scale = Math.min(MAX_IMAGE_DIMENSION / targetW, MAX_IMAGE_DIMENSION / targetH);
      targetW = Math.max(1, Math.round(targetW * scale));
      targetH = Math.max(1, Math.round(targetH * scale));
    }

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      const base64 = dataUrl.split(',')[1] || '';
      return {
        id,
        name: file.name,
        mimeType: rawMime,
        base64,
        sizeBytes: estimateBase64Bytes(base64),
        previewUrl: dataUrl,
      };
    }

    // White background prevents transparent PNGs from turning black in JPEG
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.84);
    const base64 = compressedDataUrl.split(',')[1] || '';
    const sizeBytes = estimateBase64Bytes(base64);
    if (sizeBytes > MAX_BINARY_FILE_BYTES) {
      throw new Error(`Foto "${file.name}" terlalu besar meski sudah dikompresi. Coba potong atau ambil foto lebih dekat.`);
    }

    return {
      id,
      name: file.name,
      mimeType: 'image/jpeg',
      base64,
      sizeBytes,
      previewUrl: compressedDataUrl,
    };
  }

  throw new Error(`Format "${file.name}" belum didukung. Gunakan foto JPG/PNG/WebP atau dokumen PDF.`);
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
