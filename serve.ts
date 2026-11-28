// A tiny static file server for looking at this entry locally.
// Serves only files inside this folder, with the content types a plain
// design page needs. Development convenience only — not a public server.
//
//   node serve.ts              -> http://localhost:8080/design.html
//   node serve.ts --port 8090
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)));

function dirname(path) {
  return path.slice(0, path.lastIndexOf(sep));
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.ts': 'text/plain; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
};

const port = Number(process.argv.find((a) => a.startsWith('--port='))?.slice(7) ?? 8080);

createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
  const target = resolve(join(root, path === '/' ? 'design.html' : `.${path}`));
  if (!target.startsWith(root + sep) && target !== root) {
    res.writeHead(403);
    res.end('forbidden');
    return;
  }
  try {
    const body = await readFile(target);
    res.writeHead(200, { 'content-type': TYPES[extname(target)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end('not found');
  }
}).listen(port, () => console.log(`serving ${root} on http://localhost:${port}`));
