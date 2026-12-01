import { GoogleGenAI, type Schema } from '@google/genai';

export interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

export interface BinaryInlineInput {
  mimeType: string;
  base64: string;
}

export interface WebSourceCitation {
  title: string;
  uri: string;
}

export type ChatStreamEvent =
  | { type: 'meta'; provider: 'gemini' | 'openai-compatible'; model: string; searchGrounded: boolean }
  | { type: 'delta'; text: string }
  | { type: 'web_sources'; sources: WebSourceCitation[]; queries: string[] };

export interface ProviderSummary {
  provider: 'openai-compatible' | 'gemini' | 'unconfigured';
  model: string;
  baseUrl?: string;
  supportsSearchGrounding: boolean;
}

const DEFAULT_OPENAI_BASE_URL = 'https://9router.biezz.my.id/v1';
const DEFAULT_OPENAI_MODEL = 'learning-app';
const DEFAULT_GEMINI_MODEL = 'gemini-4-hydrogen';

export function sanitizeEnvValue(raw: string | undefined): string {
  if (!raw) return '';
  let val = raw.trim();
  if (
    (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
    (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
  ) {
    val = val.slice(1, -1).trim();
  }
  return val;
}

export function sanitizeApiKey(raw: string | undefined): string {
  const val = sanitizeEnvValue(raw);
  if (!val) return '';
  return val.replace(/^bearer\s+/i, '').trim();
}

export function redactSensitiveText(text: string): string {
  return text
    .replace(/Bearer\s+[A-Za-z0-9._~+/-]+=*/gi, 'Bearer [REDACTED]')
    .replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, '[REDACTED_KEY]')
    .replace(/\bAIza[A-Za-z0-9_-]{12,}\b/g, '[REDACTED_KEY]')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 180);
}

function isBlockedPrivateHost(hostname: string): boolean {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (
    h === 'localhost' ||
    h === '0.0.0.0' ||
    h === '::1' ||
    h.endsWith('.local') ||
    h.endsWith('.internal')
  ) {
    return true;
  }
  const ipv4Match = h.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ipv4Match) {
    const a = Number(ipv4Match[1]);
    const b = Number(ipv4Match[2]);
    if (a === 127 || a === 10 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 192 && b === 168) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
  }
  return false;
}

export function getSafeOpenAiBaseUrl(overrideRaw?: string): string {
  const raw = sanitizeEnvValue(overrideRaw ?? process.env.OPENAI_BASE_URL) || DEFAULT_OPENAI_BASE_URL;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error('Konfigurasi OPENAI_BASE_URL pada server tidak valid.');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('OPENAI_BASE_URL harus menggunakan protokol HTTPS.');
  }
  if (isBlockedPrivateHost(parsed.hostname)) {
    throw new Error('Host OPENAI_BASE_URL tidak diizinkan untuk keamanan server.');
  }

  let pathname = parsed.pathname.replace(/\/+$/, '');
  pathname = pathname.replace(/\/chat\/completions$/i, '');
  if (!pathname) {
    pathname = '/v1';
  }
  return `${parsed.origin}${pathname}`;
}

export function getOpenAiConfig(): { apiKey: string; baseUrl: string; model: string } | null {
  const apiKey = sanitizeApiKey(process.env.OPENAI_API_KEY);
  if (!apiKey) return null;
  const baseUrl = getSafeOpenAiBaseUrl();
  const model = sanitizeEnvValue(process.env.OPENAI_MODEL) || DEFAULT_OPENAI_MODEL;
  return { apiKey, baseUrl, model };
}

export function getGeminiClientOrNull(): GoogleGenAI | null {
  const apiKey = sanitizeApiKey(process.env.GEMINI_API_KEY);
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export function getActiveProviderSummary(): ProviderSummary {
  const openai = getOpenAiConfig();
  const hasGemini = Boolean(sanitizeApiKey(process.env.GEMINI_API_KEY));
  if (openai) {
    return {
      provider: 'openai-compatible',
      model: openai.model,
      baseUrl: new URL(openai.baseUrl).origin,
      supportsSearchGrounding: hasGemini,
    };
  }
  if (hasGemini) {
    return {
      provider: 'gemini',
      model: sanitizeEnvValue(process.env.GEMINI_MODEL) || DEFAULT_GEMINI_MODEL,
      supportsSearchGrounding: true,
    };
  }
  return {
    provider: 'unconfigured',
    model: DEFAULT_OPENAI_MODEL,
    supportsSearchGrounding: false,
  };
}

function extractJsonString(raw: string): string {
  const trimmed = raw.trim();
  const fenceMatch = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    return fenceMatch[1].trim();
  }
  const firstBrace = trimmed.indexOf('{');
  const lastBrace = trimmed.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }
  return trimmed;
}

function isSafeHttpUrl(uri: string): boolean {
  try {
    const u = new URL(uri);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function extractOpenAiDeltaText(content: unknown): string {
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => {
        if (typeof part === 'string') return part;
        if (
          part &&
          typeof part === 'object' &&
          'text' in part &&
          typeof (part as { text?: unknown }).text === 'string'
        ) {
          return (part as { text: string }).text;
        }
        return '';
      })
      .join('');
  }
  return '';
}

function normalizeGeminiHistory(
  history: ChatTurnInput[]
): Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> {
  const normalized: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }> = [];
  for (const turn of history) {
    const text = turn.text.trim();
    if (!text) continue;
    if (normalized.length === 0 && turn.role !== 'user') continue;
    const prev = normalized[normalized.length - 1];
    if (prev && prev.role === turn.role) {
      prev.parts[0]!.text += `\n${text}`;
    } else {
      normalized.push({ role: turn.role, parts: [{ text }] });
    }
  }
  // Ensure history ends on a model turn before appending the new user message
  while (normalized.length > 0 && normalized[normalized.length - 1]!.role === 'user') {
    normalized.pop();
  }
  return normalized;
}

async function readUpstreamErrorMessage(res: Response): Promise<string> {
  try {
    const txt = await res.text();
    const parsed = JSON.parse(txt) as { error?: { message?: string } | string; message?: string };
    if (typeof parsed.error === 'string' && parsed.error.trim()) return parsed.error.trim();
    if (typeof parsed.error === 'object' && parsed.error?.message) return parsed.error.message.trim();
    if (typeof parsed.message === 'string' && parsed.message.trim()) return parsed.message.trim();
    return `HTTP ${res.status}`;
  } catch {
    return `HTTP ${res.status}`;
  }
}

function isNonRetryableGeminiError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err);
  return /API_KEY_INVALID|PERMISSION_DENIED|RESOURCE_EXHAUSTED|403|429/i.test(msg);
}

async function* streamFromGemini(options: {
  gemini: GoogleGenAI;
  systemInstruction: string;
  history: ChatTurnInput[];
  message: string;
  useGoogleSearch: boolean;
  timeoutMs: number;
  signal?: AbortSignal;
}): AsyncGenerator<ChatStreamEvent> {
  const { gemini, systemInstruction, history, message, useGoogleSearch, timeoutMs, signal } = options;
  const model = useGoogleSearch
    ? DEFAULT_GEMINI_MODEL
    : sanitizeEnvValue(process.env.GEMINI_MODEL) || DEFAULT_GEMINI_MODEL;

  const contents = [
    ...normalizeGeminiHistory(history),
    { role: 'user' as const, parts: [{ text: message }] },
  ];

  const openStream = async (enableSearch: boolean) => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      return await Promise.race([
        gemini.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction,
            ...(enableSearch ? { tools: [{ googleSearch: {} }] } : {}),
          },
        }),
        new Promise<never>((_, reject) => {
          timer = setTimeout(
            () => reject(new Error('Permintaan ke layanan AI melebihi batas waktu.')),
            timeoutMs
          );
        }),
      ]);
    } finally {
      if (timer) clearTimeout(timer);
    }
  };

  let activeSearch = useGoogleSearch;
  let stream;
  try {
    stream = await openStream(activeSearch);
  } catch (err) {
    if (activeSearch && !signal?.aborted && !isNonRetryableGeminiError(err)) {
      console.warn(
        `[AiProvider] Gemini googleSearch stream failed (${redactSensitiveText(
          err instanceof Error ? err.message : String(err)
        )}), retrying without search tool.`
      );
      activeSearch = false;
      stream = await openStream(false);
    } else {
      throw err;
    }
  }

  if (signal?.aborted) return;

  yield {
    type: 'meta',
    provider: 'gemini',
    model,
    searchGrounded: activeSearch,
  };

  const seenUris = new Set<string>();
  const webSources: WebSourceCitation[] = [];
  const webQueries = new Set<string>();

  for await (const chunk of stream) {
    if (signal?.aborted) break;
    const delta = chunk.text ?? '';
    if (delta) {
      yield { type: 'delta', text: delta };
    }

    const grounding = chunk.candidates?.[0]?.groundingMetadata;
    if (grounding?.webSearchQueries) {
      for (const q of grounding.webSearchQueries) {
        if (typeof q === 'string' && q.trim()) webQueries.add(q.trim());
      }
    }
    if (Array.isArray(grounding?.groundingChunks)) {
      for (const gc of grounding.groundingChunks) {
        const web = gc?.web;
        if (web?.uri && isSafeHttpUrl(web.uri) && !seenUris.has(web.uri)) {
          seenUris.add(web.uri);
          webSources.push({
            uri: web.uri,
            title: (web.title || new URL(web.uri).hostname).slice(0, 140),
          });
        }
      }
    }
  }

  if (webSources.length > 0 || webQueries.size > 0) {
    yield {
      type: 'web_sources',
      sources: webSources.slice(0, 8),
      queries: Array.from(webQueries).slice(0, 4),
    };
  }
}

async function* streamFromOpenAi(options: {
  openai: { apiKey: string; baseUrl: string; model: string };
  systemInstruction: string;
  history: ChatTurnInput[];
  message: string;
  timeoutMs: number;
  signal?: AbortSignal;
}): AsyncGenerator<ChatStreamEvent> {
  const { openai, systemInstruction, history, message, timeoutMs, signal } = options;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const onParentAbort = () => controller.abort();
  if (signal?.aborted) {
    clearTimeout(timer);
    return;
  }
  signal?.addEventListener('abort', onParentAbort, { once: true });

  const parseSseLine = (line: string): { done: boolean; delta: string; error?: string } => {
    const trimmed = line.trim();
    if (!trimmed || !trimmed.startsWith('data:')) {
      return { done: false, delta: '' };
    }
    const data = trimmed.slice(5).trim();
    if (data === '[DONE]') return { done: true, delta: '' };
    try {
      const parsed = JSON.parse(data) as {
        error?: { message?: string } | string;
        choices?: Array<{
          delta?: { content?: unknown };
          message?: { content?: unknown };
        }>;
      };
      if (parsed.error) {
        const errMsg =
          typeof parsed.error === 'string'
            ? parsed.error
            : parsed.error.message || 'Router AI mengembalikan galat saat streaming.';
        return { done: true, delta: '', error: errMsg };
      }
      const delta =
        extractOpenAiDeltaText(parsed.choices?.[0]?.delta?.content) ||
        extractOpenAiDeltaText(parsed.choices?.[0]?.message?.content);
      return { done: false, delta };
    } catch {
      return { done: false, delta: '' };
    }
  };

  try {
    const messages = [
      { role: 'system', content: systemInstruction },
      ...history.map((t) => ({
        role: t.role === 'model' ? 'assistant' : 'user',
        content: t.text,
      })),
      { role: 'user', content: message },
    ];

    const doFetch = (streamFlag: boolean) =>
      fetch(`${openai.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: streamFlag ? 'text/event-stream, application/json' : 'application/json',
          Authorization: `Bearer ${openai.apiKey}`,
          'User-Agent': 'learning-web-tutor/1.0',
        },
        body: JSON.stringify({
          model: openai.model,
          messages,
          stream: streamFlag,
        }),
        signal: controller.signal,
      });

    let res = await doFetch(true);
    if (res.status === 400 || res.status === 422) {
      res = await doFetch(false);
    }

    if (!res.ok) {
      const reason = await readUpstreamErrorMessage(res);
      throw new Error(`Layanan AI (${openai.model}) gagal merespons: ${reason}`);
    }

    const contentType = res.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const json = (await res.json()) as {
        error?: { message?: string } | string;
        choices?: Array<{ message?: { content?: unknown } }>;
      };
      if (json.error) {
        const errMsg =
          typeof json.error === 'string' ? json.error : json.error.message || 'Router AI mengembalikan galat.';
        throw new Error(`Layanan AI (${openai.model}) gagal merespons: ${errMsg}`);
      }
      const text = extractOpenAiDeltaText(json.choices?.[0]?.message?.content);
      if (!text) {
        throw new Error(`Layanan AI (${openai.model}) mengembalikan respons kosong.`);
      }
      yield {
        type: 'meta',
        provider: 'openai-compatible',
        model: openai.model,
        searchGrounded: false,
      };
      yield { type: 'delta', text };
      return;
    }

    const reader = res.body?.getReader();
    if (!reader) throw new Error('Stream respons dari layanan AI tidak tersedia.');

    const decoder = new TextDecoder();
    let buffer = '';
    let yieldedMeta = false;
    let yieldedDelta = false;

    const emitDelta = (delta: string): ChatStreamEvent[] => {
      const events: ChatStreamEvent[] = [];
      if (!yieldedMeta) {
        yieldedMeta = true;
        events.push({
          type: 'meta',
          provider: 'openai-compatible',
          model: openai.model,
          searchGrounded: false,
        });
      }
      yieldedDelta = true;
      events.push({ type: 'delta', text: delta });
      return events;
    };

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const lines = buffer.split(/\r?\n/);
      buffer = lines.pop() ?? '';

      for (const line of lines) {
        const resLine = parseSseLine(line);
        if (resLine.error) throw new Error(resLine.error);
        if (resLine.delta) {
          for (const ev of emitDelta(resLine.delta)) yield ev;
        }
        if (resLine.done) {
          if (!yieldedDelta) {
            throw new Error(`Layanan AI (${openai.model}) mengembalikan respons kosong.`);
          }
          return;
        }
      }
    }

    if (buffer.trim()) {
      const resLine = parseSseLine(buffer);
      if (resLine.error) throw new Error(resLine.error);
      if (resLine.delta) {
        for (const ev of emitDelta(resLine.delta)) yield ev;
      }
    }

    if (!yieldedDelta && !signal?.aborted) {
      throw new Error(`Layanan AI (${openai.model}) mengembalikan respons kosong.`);
    }
  } catch (err) {
    if ((err as Error).name === 'AbortError') {
      if (signal?.aborted) return;
      throw new Error('Permintaan ke layanan AI melebihi batas waktu.');
    }
    throw err;
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onParentAbort);
  }
}

export async function* streamChatTurn(options: {
  systemInstruction: string;
  history: ChatTurnInput[];
  message: string;
  useGoogleSearch?: boolean;
  timeoutMs?: number;
  signal?: AbortSignal;
}): AsyncGenerator<ChatStreamEvent> {
  const {
    systemInstruction,
    history,
    message,
    useGoogleSearch = false,
    timeoutMs = useGoogleSearch ? 50_000 : 40_000,
    signal,
  } = options;

  if (signal?.aborted) return;

  const openai = getOpenAiConfig();
  const gemini = getGeminiClientOrNull();

  // When Google Search grounding is enabled and Gemini is available,
  // stream via gemini-4-hydrogen with built-in googleSearch tool to return verified web links.
  const shouldUseGemini = Boolean(gemini && (useGoogleSearch || !openai));

  if (shouldUseGemini && gemini) {
    yield* streamFromGemini({
      gemini,
      systemInstruction,
      history,
      message,
      useGoogleSearch,
      timeoutMs,
      signal,
    });
    return;
  }

  if (!openai) {
    throw new Error(
      'Layanan AI belum aktif. Tambahkan OPENAI_API_KEY (untuk 9router/learning-app) atau GEMINI_API_KEY di Settings → Secrets.'
    );
  }

  let yieldedAny = false;
  try {
    for await (const ev of streamFromOpenAi({
      openai,
      systemInstruction,
      history,
      message,
      timeoutMs,
      signal,
    })) {
      yieldedAny = true;
      yield ev;
    }
    return;
  } catch (err) {
    if (signal?.aborted) return;
    if (!yieldedAny && gemini) {
      console.warn(
        `[AiProvider] OpenAI-compatible stream failed (${redactSensitiveText(
          err instanceof Error ? err.message : String(err)
        )}), falling back to Gemini.`
      );
      yield* streamFromGemini({
        gemini,
        systemInstruction,
        history,
        message,
        useGoogleSearch: false,
        timeoutMs,
        signal,
      });
      return;
    }
    throw err;
  }
}

export async function generateJsonObject(options: {
  prompt: string;
  systemInstruction?: string;
  files?: BinaryInlineInput[];
  geminiSchema?: Schema;
  timeoutMs?: number;
  label?: string;
}): Promise<unknown> {
  const {
    prompt,
    systemInstruction,
    files = [],
    geminiSchema,
    timeoutMs = 45_000,
    label = 'Permintaan AI',
  } = options;

  const openai = getOpenAiConfig();
  const gemini = getGeminiClientOrNull();
  const hasPdf = files.some((f) => f.mimeType === 'application/pdf');

  // Prefer OpenAI-compatible router when configured, except PDF binary attachments
  // which are natively parsed by Gemini multimodal when GEMINI_API_KEY is available.
  if (openai && (!hasPdf || !gemini)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const imageFiles = files.filter((f) => f.mimeType.startsWith('image/'));
      if (hasPdf && !gemini) {
        throw new Error(
          'Ekstraksi PDF langsung memerlukan GEMINI_API_KEY atau unggah halaman sebagai foto (JPG/PNG) atau salin teksnya.'
        );
      }

      const jsonGuard =
        'KELUARAN WAJIB BERUPA JSON VALID SAJA (tanpa teks pembuka/penutup dan tanpa blok markdown).';
      const userContent:
        | string
        | Array<
            | { type: 'text'; text: string }
            | { type: 'image_url'; image_url: { url: string } }
          > =
        imageFiles.length > 0
          ? [
              ...imageFiles.map((f) => ({
                type: 'image_url' as const,
                image_url: { url: `data:${f.mimeType};base64,${f.base64}` },
              })),
              { type: 'text' as const, text: `${prompt}\n\n${jsonGuard}` },
            ]
          : `${prompt}\n\n${jsonGuard}`;

      const messages: Array<{ role: string; content: unknown }> = [];
      if (systemInstruction) {
        messages.push({ role: 'system', content: systemInstruction });
      }
      messages.push({ role: 'user', content: userContent });

      const doFetch = async (withResponseFormat: boolean) =>
        fetch(`${openai.baseUrl}/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Authorization: `Bearer ${openai.apiKey}`,
            'User-Agent': 'learning-web-tutor/1.0',
          },
          body: JSON.stringify({
            model: openai.model,
            messages,
            stream: false,
            ...(withResponseFormat ? { response_format: { type: 'json_object' } } : {}),
          }),
          signal: controller.signal,
        });

      let res = await doFetch(true);
      if (res.status === 400 || res.status === 422) {
        // Retry once without response_format in case upstream router model rejects it
        res = await doFetch(false);
      }

      if (!res.ok) {
        const reason = await readUpstreamErrorMessage(res);
        throw new Error(`${label} gagal pada router AI (${openai.model}): ${reason}`);
      }

      const payload = (await res.json()) as {
        choices?: Array<{ message?: { content?: unknown } }>;
      };
      const rawText = extractOpenAiDeltaText(payload.choices?.[0]?.message?.content) || '{}';
      return JSON.parse(extractJsonString(rawText));
    } catch (err) {
      if (gemini) {
        console.warn(
          `[AiProvider] OpenAI-compatible JSON failed (${redactSensitiveText(
            err instanceof Error ? err.message : String(err)
          )}), falling back to Gemini.`
        );
      } else {
        if ((err as Error).name === 'AbortError') {
          throw new Error(`${label} melebihi batas waktu (${Math.round(timeoutMs / 1000)} detik).`);
        }
        throw err;
      }
    } finally {
      clearTimeout(timer);
    }
  }

  if (!gemini) {
    throw new Error(
      'Layanan AI belum aktif. Tambahkan OPENAI_API_KEY (untuk 9router/learning-app) atau GEMINI_API_KEY di Settings → Secrets.'
    );
  }

  const model = sanitizeEnvValue(process.env.GEMINI_MODEL) || DEFAULT_GEMINI_MODEL;
  const parts: Array<{ text: string } | { inlineData: { mimeType: string; data: string } }> = [
    ...files.map((f) => ({
      inlineData: {
        mimeType: f.mimeType,
        data: f.base64,
      },
    })),
    { text: prompt },
  ];

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const response = await Promise.race([
      gemini.models.generateContent({
        model,
        contents: { parts },
        config: {
          ...(systemInstruction ? { systemInstruction } : {}),
          responseMimeType: 'application/json',
          ...(geminiSchema ? { responseSchema: geminiSchema } : {}),
        },
      }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(
          () => reject(new Error(`${label} melebihi batas waktu (${Math.round(timeoutMs / 1000)} detik).`)),
          timeoutMs
        );
      }),
    ]);

    return JSON.parse(extractJsonString(response.text ?? '{}'));
  } finally {
    if (timer) clearTimeout(timer);
  }
}
