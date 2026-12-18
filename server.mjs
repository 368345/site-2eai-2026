import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'dist');
const port = Number(process.env.PORT || 3000);
const types = { '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

const server = createServer(async (request, response) => {
  try {
    const requestPath = decodeURIComponent((request.url || '/').split('?')[0]);
    const safePath = normalize(requestPath).replace(/^\.\.(\/|\\|$)/, '');
    let filePath = join(root, safePath === '/' ? 'index.html' : safePath);
    try { if ((await stat(filePath)).isDirectory()) filePath = join(filePath, 'index.html'); } catch {}
    try { await stat(filePath); } catch { filePath = join(root, 'index.html'); }
    const data = await readFile(filePath);
    response.writeHead(200, { 'Content-Type': types[extname(filePath)] || 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=0' });
    response.end(data);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Internal Server Error');
  }
});

server.listen(port, '0.0.0.0', () => console.log(`2EAI site listening on ${port}`));
