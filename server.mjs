import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const publicDir = fileURLToPath(new URL('./public', import.meta.url));
const pages = new Set(['/', '/about', '/projects', '/ai-work', '/faq']);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript',
  '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.pdf': 'application/pdf', '.txt': 'text/plain; charset=utf-8'
};
const port = Number(process.env.PORT || 4173);
const siteURL = new URL(process.env.SITE_URL || 'http://127.0.0.1:' + port);
const server = createServer(async (request, response) => {
  try {
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    const url = new URL(request.url, 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    const route = pathname.replace(/\/$/, '') || '/';
    if (route === '/research') {
      response.writeHead(302, { Location: '/ai-work' }).end();
      return;
    }
    if (route === '/sitemap.xml') {
      const entries = [...pages].map(p => '<url><loc>' + new URL(p,siteURL.origin).href + '</loc></url>').join('');
      response.writeHead(200, { 'Content-Type': 'application/xml' }).end('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + entries + '</urlset>');
      return;
    }
    if (pages.has(route)) pathname = (route === '/' ? '' : route) + '/index.html';
    if (pathname === '/favicon.ico') pathname = '/favicon.webp';
    if (pathname === '/og') pathname = '/shazan/logo.webp';
    const file = resolve(publicDir, '.' + pathname);
    if (!file.startsWith(publicDir + sep) || /[\\:\0]/.test(pathname)) {
      response.writeHead(404).end();
      return;
    }
    const info = await stat(file);
    if (!info.isFile() || !types[extname(file)]) {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': types[extname(file)], 'Content-Length': info.size });
    if (request.method === 'HEAD') response.end();
    else createReadStream(file).on('error', () => response.destroy()).pipe(response);
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(port, '127.0.0.1', () => console.log('Portfolio running at http://127.0.0.1:' + port));
