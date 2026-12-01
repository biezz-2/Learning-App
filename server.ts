import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createLearningApiHandler } from './server/tutor.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.join(__dirname, 'dist');

const STATIC_MIME_TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

function resolvePortAndHost(): { port: number; host: string } {
  const args = process.argv.slice(2);
  let cliPort: number | null = null;
  let cliHost: string | null = null;

  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (arg === '--port' && args[i + 1]) {
      const parsed = Number.parseInt(args[i + 1]!, 10);
      if (Number.isInteger(parsed) && parsed > 0) cliPort = parsed;
      i++;
    } else if (arg.startsWith('--port=')) {
      const parsed = Number.parseInt(arg.slice('--port='.length), 10);
      if (Number.isInteger(parsed) && parsed > 0) cliPort = parsed;
    } else if (arg === '--host' && args[i + 1]) {
      cliHost = args[i + 1]!.trim();
      i++;
    } else if (arg.startsWith('--host=')) {
      cliHost = arg.slice('--host='.length).trim();
    }
  }

  const envPort = Number.parseInt(process.env.PORT || '3000', 10);
  const port = cliPort ?? (Number.isInteger(envPort) && envPort > 0 ? envPort : 3000);
  const host = cliHost || process.env.HOST?.trim() || '0.0.0.0';
  return { port, host };
}

function applySecurityHeaders(res: http.ServerResponse): void {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

async function startServer(): Promise<void> {
  const { port, host } = resolvePortAndHost();
  const handleApi = createLearningApiHandler();

  const useStaticDist =
    process.env.NODE_ENV === 'production' && fs.existsSync(path.join(DIST_DIR, 'index.html'));

  let viteMiddleware:
    | ((req: http.IncomingMessage, res: http.ServerResponse, next?: (err?: unknown) => void) => void)
    | null = null;
  let closeVite: (() => Promise<void>) | null = null;

  if (!useStaticDist) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    viteMiddleware = vite.middlewares as unknown as (
      req: http.IncomingMessage,
      res: http.ServerResponse,
      next?: (err?: unknown) => void
    ) => void;
    closeVite = () => vite.close();
  }

  const server = http.createServer(async (req, res) => {
    applySecurityHeaders(res);
    try {
      const handled = await handleApi(req, res);
      if (handled) return;

      if (viteMiddleware) {
        viteMiddleware(req, res);
        return;
      }

      const parsedUrl = new URL(req.url ?? '/', 'http://localhost');
      const pathname = parsedUrl.pathname;
      const relPath = pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, '');
      const candidatePath = path.resolve(DIST_DIR, relPath);

      if (candidatePath === DIST_DIR || candidatePath.startsWith(DIST_DIR + path.sep)) {
        const targetFile =
          fs.existsSync(candidatePath) && fs.statSync(candidatePath).isFile()
            ? candidatePath
            : path.join(DIST_DIR, 'index.html');

        if (fs.existsSync(targetFile)) {
          const ext = path.extname(targetFile).toLowerCase();
          const contentType = STATIC_MIME_TYPES[ext] ?? 'application/octet-stream';
          const isHashedAsset = targetFile.includes(`${path.sep}assets${path.sep}`);
          const cacheHeader = isHashedAsset
            ? 'public, max-age=31536000, immutable'
            : 'no-store, no-cache, must-revalidate';
          const stat = fs.statSync(targetFile);
          const rangeHeader = req.headers.range;

          if (rangeHeader && (ext === '.mp4' || ext === '.webm')) {
            const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader);
            if (match) {
              const start = match[1] ? Number.parseInt(match[1], 10) : 0;
              const end = match[2] ? Math.min(Number.parseInt(match[2], 10), stat.size - 1) : stat.size - 1;
              if (start <= end && start < stat.size) {
                res.writeHead(206, {
                  'Content-Type': contentType,
                  'Content-Range': `bytes ${start}-${end}/${stat.size}`,
                  'Accept-Ranges': 'bytes',
                  'Content-Length': String(end - start + 1),
                  'Cache-Control': cacheHeader,
                });
                fs.createReadStream(targetFile, { start, end }).pipe(res);
                return;
              }
            }
          }

          res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': String(stat.size),
            'Accept-Ranges': 'bytes',
            'Cache-Control': cacheHeader,
            ...(isHashedAsset ? {} : { Pragma: 'no-cache' }),
          });
          if (req.method === 'HEAD') {
            res.end();
          } else {
            fs.createReadStream(targetFile).pipe(res);
          }
          return;
        }
      }

      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Terjadi kesalahan pada server.';
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ error: message }));
      }
    }
  });

  const shutdown = () => {
    server.close(async () => {
      if (closeVite) {
        await closeVite().catch(() => undefined);
      }
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  server.listen(port, host, () => {
    console.log(
      `[LearningWeb] Server listening on http://${host}:${port} (mode=${useStaticDist ? 'production' : 'dev'}, model=${process.env.GEMINI_MODEL || 'gemini-4-hydrogen'}, key=${process.env.GEMINI_API_KEY ? 'configured' : 'missing'})`
    );
  });
}

void startServer();
