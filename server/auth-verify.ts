import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { decodeProtectedHeader, importX509, jwtVerify } from 'jose';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GOOGLE_CERTS_URL =
  'https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com';

interface CertCache {
  certs: Record<string, string>;
  expiresAt: number;
}

let certCache: CertCache | null = null;
let cachedProjectId: string | null = null;

export interface VerifiedFirebaseUser {
  uid: string;
  emailVerified: boolean;
}

export class AuthError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(message: string, statusCode = 401, code = 'unauthorized') {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}

export function getFirebaseProjectId(): string {
  if (cachedProjectId) return cachedProjectId;
  if (process.env.FIREBASE_PROJECT_ID?.trim()) {
    cachedProjectId = process.env.FIREBASE_PROJECT_ID.trim();
    return cachedProjectId;
  }
  const configPath = path.resolve(__dirname, '..', 'firebase-applet-config.json');
  if (fs.existsSync(configPath)) {
    const raw = JSON.parse(fs.readFileSync(configPath, 'utf8')) as { projectId?: string };
    if (raw.projectId) {
      cachedProjectId = raw.projectId;
      return cachedProjectId;
    }
  }
  throw new AuthError('Konfigurasi proyek Firebase belum tersedia di server.', 500, 'server_config');
}

async function fetchGooglePublicCerts(forceRefresh = false): Promise<Record<string, string>> {
  const now = Date.now();
  if (!forceRefresh && certCache && certCache.expiresAt > now) {
    return certCache.certs;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch(GOOGLE_CERTS_URL, { signal: controller.signal });
    if (!res.ok) {
      throw new AuthError('Gagal memverifikasi kunci publik autentikasi.', 503, 'auth_certs_unavailable');
    }
    const certs = (await res.json()) as Record<string, string>;
    const cacheControl = res.headers.get('cache-control') ?? '';
    const maxAgeMatch = /max-age=(\d+)/i.exec(cacheControl);
    const maxAgeSec = maxAgeMatch ? Math.max(60, Number.parseInt(maxAgeMatch[1]!, 10)) : 3600;
    certCache = {
      certs,
      expiresAt: now + maxAgeSec * 1000,
    };
    return certs;
  } catch (err) {
    if (err instanceof AuthError) throw err;
    throw new AuthError('Layanan verifikasi login sedang tidak dapat dijangkau.', 503, 'auth_certs_error');
  } finally {
    clearTimeout(timer);
  }
}

export async function verifyFirebaseBearerToken(
  req: http.IncomingMessage
): Promise<VerifiedFirebaseUser> {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AuthError('Silakan masuk dengan akun Google untuk menggunakan Tutor AI.', 401, 'missing_token');
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token || token.length > 8192) {
    throw new AuthError('Token autentikasi tidak valid.', 401, 'invalid_token');
  }

  let kid: string | undefined;
  let alg: string | undefined;
  try {
    const header = decodeProtectedHeader(token);
    kid = header.kid;
    alg = header.alg;
  } catch {
    throw new AuthError('Format token autentikasi tidak valid.', 401, 'malformed_token');
  }

  if (alg !== 'RS256' || !kid) {
    throw new AuthError('Algoritma atau pengenal kunci token tidak didukung.', 401, 'invalid_token_header');
  }

  const projectId = getFirebaseProjectId();
  let certs = await fetchGooglePublicCerts(false);
  let pem = certs[kid];
  if (!pem) {
    certs = await fetchGooglePublicCerts(true);
    pem = certs[kid];
  }
  if (!pem) {
    throw new AuthError('Sesi login tidak dikenali. Silakan masuk ulang.', 401, 'unknown_kid');
  }

  try {
    const publicKey = await importX509(pem, 'RS256');
    const { payload } = await jwtVerify(token, publicKey, {
      algorithms: ['RS256'],
      audience: projectId,
      issuer: `https://securetoken.google.com/${projectId}`,
    });

    const uid = typeof payload.sub === 'string' ? payload.sub : '';
    const emailVerified = payload.email_verified === true;

    if (!uid || uid.length > 128) {
      throw new AuthError('Identitas akun pada token tidak valid.', 401, 'invalid_sub');
    }
    if (!emailVerified) {
      throw new AuthError(
        'Email akun Google belum terverifikasi. Gunakan akun Google terverifikasi untuk memakai Tutor AI.',
        403,
        'email_unverified'
      );
    }

    return { uid, emailVerified };
  } catch (err) {
    if (err instanceof AuthError) throw err;
    throw new AuthError('Sesi login telah kedaluwarsa. Silakan muat ulang atau masuk kembali.', 401, 'token_expired');
  }
}
