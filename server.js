// Runs the site anywhere Node runs (Replit, a laptop), with the same routing vercel.json gives it on Vercel.
// No dependencies. Start: node server.js   Port: $PORT, or 5000.
const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const quote = require('./api/quote.js');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 5000;
// Files the site still reads from the main site, and the film kept on the video host.
const UPSTREAM = 'https://stadiumkid.com';
const FILM = 'https://d8j0ntlcm91z4.cloudfront.net/user_39gpDpVR13jUsxEVCRIxTlamScD/hf_20261226_071639_ea42e871-cf25-45d3-89e9-aa46d1b17b7a.mp4';

const TYPES = {
  html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json; charset=utf-8', svg: 'image/svg+xml', txt: 'text/plain; charset=utf-8',
  vtt: 'text/vtt; charset=utf-8', webp: 'image/webp', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', ico: 'image/x-icon',
  mp4: 'video/mp4', m4a: 'audio/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2', wasm: 'application/wasm', onnx: 'application/octet-stream',
};
const SHOP = /^\/(shop|hall-of-fame|superstar-set|rookie|birthday|grandparents)$/;
const STUDIO = /^\/(studio|locker|proofs|cart|checkout|order-status|help|photo-guide|sports|teams|walk-up-song)$/;
const MOVED = { '/privacy': '/help#privacy', '/terms': '/help#terms', '/delivery': '/help#delivery' };
// Never sent to a visitor: this server, the config files and the endpoint's source.
const PRIVATE = /^\/(server\.js|package(-lock)?\.json|vercel\.json|README\.md|replit\.nix|api\/|node_modules\/)|\/\./i;
const DAY = 'public, max-age=86400, stale-while-revalidate=604800';
const CACHE = [
  [/^\/assets\/.*\.woff2$/, 'public, max-age=31536000, immutable'],
  [/^\/(art|brand|film|audio)\//, DAY],
  [/^\/show\/.*\.(webp|jpg|mp4|m4a|vtt)$/, DAY],
  [/^\/assets\/looks\//, DAY],
  [/^\/(icon\.svg|favicon\.ico|apple-touch-icon\.png)$/, DAY],
];
const packed = new Map();

function baseHeaders(res, p) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const rule = CACHE.find(([re]) => re.test(p));
  if (rule) res.setHeader('Cache-Control', rule[1]);
}

function sendFile(req, res, file, status) {
  const st = fs.statSync(file);
  const ext = path.extname(file).slice(1).toLowerCase();
  const type = TYPES[ext] || 'application/octet-stream';
  const stamp = st.mtime.toUTCString();
  res.setHeader('Content-Type', type);
  res.setHeader('Last-Modified', stamp);
  if (status === 200 && req.headers['if-modified-since'] === stamp) { res.writeHead(304); return res.end(); }
  const head = req.method === 'HEAD';
  const text = /^(text\/|application\/json|image\/svg)/.test(type);
  if (text && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    const key = file + ':' + st.mtimeMs;
    if (!packed.has(key)) packed.set(key, zlib.gzipSync(fs.readFileSync(file)));
    const body = packed.get(key);
    res.writeHead(status, { 'Content-Encoding': 'gzip', 'Vary': 'Accept-Encoding', 'Content-Length': body.length });
    return res.end(head ? undefined : body);
  }
  res.setHeader('Accept-Ranges', 'bytes');
  const m = status === 200 && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
  if (m && (m[1] || m[2])) {
    let start = m[1] ? Number(m[1]) : st.size - Number(m[2]);
    let end = m[1] && m[2] ? Number(m[2]) : st.size - 1;
    if (start < 0) start = 0;
    if (end >= st.size) end = st.size - 1;
    if (start > end) { res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); return res.end(); }
    res.writeHead(206, { 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Content-Length': end - start + 1 });
    return head ? res.end() : fs.createReadStream(file, { start, end }).pipe(res);
  }
  res.writeHead(status, { 'Content-Length': st.size });
  return head ? res.end() : fs.createReadStream(file).pipe(res);
}

function notFound(req, res) {
  res.removeHeader('Cache-Control');
  const page = path.join(ROOT, '404.html');
  if (fs.existsSync(page)) return sendFile(req, res, page, 404);
  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Not found');
}

function relay(req, res, target) {
  const headers = { 'accept-encoding': 'identity', 'user-agent': 'stadiumkid-site' };
  if (req.headers.range) headers.range = req.headers.range;
  const out = https.request(target, { method: req.method === 'HEAD' ? 'HEAD' : 'GET', headers, timeout: 20000 }, up => {
    if (up.statusCode >= 400) { up.resume(); return notFound(req, res); }
    for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'last-modified', 'etag']) {
      if (up.headers[h]) res.setHeader(h, up.headers[h]);
    }
    if (!res.getHeader('Cache-Control')) res.setHeader('Cache-Control', DAY);
    res.writeHead(up.statusCode);
    up.pipe(res);
  });
  out.on('timeout', () => out.destroy(new Error('timeout')));
  out.on('error', () => { if (!res.headersSent) { res.writeHead(502); } res.end(); });
  res.on('close', () => out.destroy());
  out.end();
}

function runQuote(req, res) {
  const chunks = []; let size = 0;
  req.on('data', c => { size += c.length; if (size <= 1024) chunks.push(c); });
  req.on('end', () => {
    const raw = Buffer.concat(chunks).toString('utf8');
    Object.defineProperty(req, 'body', { get() { return raw ? JSON.parse(raw) : undefined; } });
    res.status = code => { res.statusCode = code; return res; };
    res.json = data => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(data)); };
    try { quote(req, res); } catch { if (!res.headersSent) res.statusCode = 500; res.end(); }
  });
}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (p.includes('\0') || p.includes('..')) { res.writeHead(400); return res.end(); }
  baseHeaders(res, p);
  if (p === '/api/quote') return runQuote(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  if (MOVED[p]) { res.writeHead(307, { Location: MOVED[p] }); return res.end(); }
  if (PRIVATE.test(p)) return notFound(req, res);

  const file = path.join(ROOT, p === '/' ? 'index.html' : p);
  if (file.startsWith(ROOT + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, 200);
  if (SHOP.test(p)) return sendFile(req, res, path.join(ROOT, 'index.html'), 200);
  if (STUDIO.test(p)) return sendFile(req, res, path.join(ROOT, 'studio.html'), 200);
  if (p === '/show/unboxing.mp4') return relay(req, res, FILM);
  if (/^\/(assets|models|players)\//.test(p)) {
    // If this copy is ever the main site itself, there is nowhere else to ask.
    if (/(^|\.)stadiumkid\.com$/i.test((req.headers.host || '').split(':')[0])) return notFound(req, res);
    return relay(req, res, UPSTREAM + encodeURI(p));
  }
  return notFound(req, res);
}).listen(PORT, '0.0.0.0', () => console.log(`StadiumKid site on port ${PORT}`));
