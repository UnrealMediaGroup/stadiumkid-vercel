// Runs the site anywhere Node runs (Replit, a laptop), with the same routing vercel.json gives it on Vercel.
// No dependencies. Start: node server.js   Port: $PORT, or 5000.
const http = require('node:http');
const https = require('node:https');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const quote = require('./api/quote.js');
const order = require('./api/order.js');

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
const PAGES = { '/order': 'order.html', '/order/thanks': 'thanks.html', '/studio': 'make.html', '/locker': 'locker.html', '/sports': 'designs.html', '/teams': 'teams.html', '/walk-up-song': 'songs.html', '/help': 'help.html', '/photo-guide': 'guide.html' };
const MOVED = { '/privacy': '/help#privacy', '/terms': '/help#terms', '/delivery': '/help#delivery', '/proofs': '/studio', '/cart': '/order', '/checkout': '/order', '/order-status': '/locker', '/designs': '/sports' };
// Never sent to a visitor: this server, the config files and the endpoint's source.
const PRIVATE = /^\/(server\.js|package(-lock)?\.json|vercel\.json|README\.md|replit\.nix|api\/|launch\/|node_modules\/)|\/\./i;
const DAY = 'public, max-age=86400, stale-while-revalidate=604800';
const CACHE = [
  [/^\/assets\/.*\.woff2$/, 'public, max-age=31536000, immutable'],
  [/^\/(art|brand|film|audio|photo|gift|guide|cards\/(art|kids|pic))\//, DAY],
  [/^\/cards\/(fonts|logo|tx|six-art|face)\//, 'public, max-age=2592000'],
  [/^\/show\/.*\.(webp|jpg|mp4|m4a|vtt)$/, DAY],
  [/^\/assets\/looks\//, DAY],
  [/^\/(icon\.svg|favicon\.ico|apple-touch-icon\.png)$/, DAY],
];
const packed = new Map();

// ---- Ordering switched on for a test run on this computer: ORDERS_OPEN=1 ORDER_BACKEND=demo node server.js ----
// The files on disk always say ordering is closed. With the switch on, pages are sent with the wording in
// launch/open-copy.json swapped in, so the open site can be tried without changing what would be published.
const OPEN = process.env.ORDERS_OPEN === '1' && !process.env.VERCEL;
const DEMO = OPEN && process.env.ORDER_BACKEND === 'demo' ? require('./launch/backend-demo.js') : null;
const COPY = OPEN ? JSON.parse(fs.readFileSync(path.join(ROOT, 'launch', 'open-copy.json'), 'utf8')).rules : [];
const fits = (rule, name) => rule.in.some(g => g === name || (g.startsWith('*') && name.endsWith(g.slice(1))));
function opened(file, buf) {
  const name = path.basename(file);
  let s = buf.toString('utf8');
  for (const r of COPY) if (fits(r, name)) s = s.split(r.from).join(r.to);
  return Buffer.from(s);
}
if (OPEN) {
  const files = fs.readdirSync(ROOT).filter(f => /\.(html|js)$/.test(f) && f !== 'server.js');
  const text = Object.fromEntries(files.map(f => [f, fs.readFileSync(path.join(ROOT, f), 'utf8')]));
  const lost = COPY.filter(r => !files.some(f => fits(r, f) && text[f].includes(r.from)));
  console.log(`Ordering is ON for this test run (${COPY.length} wording changes${lost.length ? ', ' + lost.length + ' NOT FOUND' : ''}).`);
  for (const r of lost) console.log('  not found: ' + r.from.slice(0, 90));
}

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
  // The photo tool's packed files are already brotli: send them as they are.
  if (file.includes(path.join('cards', 'face', 'z') + path.sep)) { res.writeHead(status, { 'Content-Encoding': 'br', 'Content-Length': st.size }); return head ? res.end() : fs.createReadStream(file).pipe(res); }
  // Text, and the photo tool's large model files, are sent compressed.
  const text = /^(text\/|application\/json|image\/svg|application\/wasm)/.test(type) || /^(onnx|tflite|binarypb|data)$/.test(ext);
  if (OPEN && (ext === 'html' || ext === 'js') && path.dirname(file) === ROOT) {
    const body = opened(file, fs.readFileSync(file));
    res.removeHeader('Last-Modified'); res.setHeader('Cache-Control', 'no-store');
    res.writeHead(status, { 'Content-Length': body.length });
    return res.end(head ? undefined : body);
  }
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
  // Ask for a compressed copy of code and model files when the visitor's browser can take one.
  const zip = !req.headers.range && /\bgzip\b/.test(req.headers['accept-encoding'] || '') && /\.(js|css|wasm|onnx|json|svg)(\?|$)/.test(target);
  const headers = { 'accept-encoding': zip ? 'gzip' : 'identity', 'user-agent': 'stadiumkid-site' };
  if (req.headers.range) headers.range = req.headers.range;
  const out = https.request(target, { method: req.method === 'HEAD' ? 'HEAD' : 'GET', headers, timeout: 20000 }, up => {
    if (up.statusCode >= 400) { up.resume(); return notFound(req, res); }
    for (const h of ['content-type', 'content-length', 'content-range', 'accept-ranges', 'last-modified', 'etag', 'content-encoding']) {
      if (up.headers[h]) res.setHeader(h, up.headers[h]);
    }
    if (zip) res.setHeader('Vary', 'Accept-Encoding');
    if (!res.getHeader('Cache-Control')) res.setHeader('Cache-Control', DAY);
    // The other site sends these big files uncompressed, so they are compressed on the way through.
    if (zip && !up.headers['content-encoding'] && up.statusCode === 200 && req.method !== 'HEAD') {
      res.removeHeader('content-length');
      res.setHeader('Content-Encoding', 'gzip');
      res.writeHead(200);
      return up.pipe(zlib.createGzip({ level: 6 })).pipe(res);
    }
    res.writeHead(up.statusCode);
    up.pipe(res);
  });
  out.on('timeout', () => out.destroy(new Error('timeout')));
  out.on('error', () => { if (!res.headersSent) { res.writeHead(502); } res.end(); });
  res.on('close', () => out.destroy());
  out.end();
}

// Runs one of the api/ files the way the public host would: a parsed body, a query, status() and json().
function run(handler, req, res, max) {
  const chunks = []; let size = 0;
  req.on('data', c => { size += c.length; if (size <= max) chunks.push(c); });
  req.on('end', async () => {
    const raw = size <= max ? Buffer.concat(chunks) : Buffer.alloc(0);
    req.raw = raw; req.tooBig = size > max;
    req.query = Object.fromEntries(new URL(req.url, 'http://x').searchParams);
    Object.defineProperty(req, 'body', { get() { return raw.length ? JSON.parse(raw.toString('utf8')) : undefined; } });
    res.status = code => { res.statusCode = code; return res; };
    res.json = data => { res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(JSON.stringify(data)); };
    try { await handler(req, res); } catch { if (!res.headersSent) res.statusCode = 500; res.end(); }
  });
}
// The test backend's two extra steps: take the photo, and a pretend payment page. Never on the public host.
async function demoPhoto(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'PUT') return res.status(405).json({ error: 'Not allowed' });
  const type = (req.headers['content-type'] || '').split(';')[0].trim();
  if (req.tooBig) return res.status(413).json({ error: 'That photo is too large to send.' });
  if (!/^image\/(png|webp|jpeg)$/.test(type) || req.raw.length < 100) return res.status(415).json({ error: 'That photo could not be read.' });
  return (await DEMO.photo(req.query.o, req.query.k || '', req.raw, type)) ? res.status(200).json({ ok: true }) : res.status(404).json({ error: 'We couldn’t find that order.' });
}
async function demoPay(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Not allowed' });
  let b; try { b = req.body || {}; } catch { b = {}; }
  const o = await DEMO.pay(String(b.o || ''), String(b.k || ''));
  if (!o) return res.status(404).json({ error: 'We couldn’t find that order.' });
  if (o.error) return res.status(409).json({ error: 'The photo for this order did not arrive. Go back and try again.' });
  return res.status(200).json({ next: `/order/thanks?o=${o.id}&k=${o.key}` });
}

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400); return res.end(); }
  if (p.includes('\0') || p.includes('..')) { res.writeHead(400); return res.end(); }
  baseHeaders(res, p);
  if (p === '/api/quote') return run(quote, req, res, 1024);
  if (p === '/api/order') return run(order, req, res, 16384);
  if (DEMO && p === '/api/demo/photo') return run(demoPhoto, req, res, 8 * 1024 * 1024);
  if (DEMO && p === '/api/demo/pay') return run(demoPay, req, res, 1024);
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405, { Allow: 'GET, HEAD' }); return res.end(); }
  if (MOVED[p]) { res.writeHead(307, { Location: MOVED[p] }); return res.end(); }
  if (DEMO && p === '/pay-demo') return sendFile(req, res, path.join(ROOT, 'launch', 'pay.html'), 200);
  if (DEMO && p === '/pay-demo.js') return sendFile(req, res, path.join(ROOT, 'launch', 'pay.js'), 200);
  if (PRIVATE.test(p)) return notFound(req, res);

  const file = path.join(ROOT, p === '/' ? 'index.html' : p);
  if (file.startsWith(ROOT + path.sep) && fs.existsSync(file) && fs.statSync(file).isFile()) return sendFile(req, res, file, 200);
  if (SHOP.test(p)) { const own = path.join(ROOT, p.slice(1) + '.html'); return sendFile(req, res, fs.existsSync(own) ? own : path.join(ROOT, 'index.html'), 200); }
  if (PAGES[p]) return sendFile(req, res, path.join(ROOT, PAGES[p]), 200);
  if (p === '/show/unboxing.mp4') return relay(req, res, FILM);
  if (/^\/(assets|models|players)\//.test(p)) {
    // If this copy is ever the main site itself, there is nowhere else to ask.
    if (/(^|\.)stadiumkid\.com$/i.test((req.headers.host || '').split(':')[0])) return notFound(req, res);
    return relay(req, res, UPSTREAM + encodeURI(p));
  }
  return notFound(req, res);
}).listen(PORT, '0.0.0.0', () => console.log(`StadiumKid site on port ${PORT}`));
