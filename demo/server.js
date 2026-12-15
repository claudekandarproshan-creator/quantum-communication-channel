// Live phone-to-phone demo relay. Zero dependencies: `node demo/server.js`
// Serves the whole repo (so the story site works too) and relays messages
// between the laptop screen and the phones over Server-Sent Events.
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), os = require('os');
const PORT = +process.env.PORT || 8080;
const ROOT = path.resolve(__dirname, '..');
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8',
  '.css':'text/css', '.json':'application/json', '.woff2':'font/woff2', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.txt':'text/plain', '.md':'text/plain' };

const clients = new Map();            // connId -> {res, kind, id}
const roles = { sender: null, receiver: null };   // sticky phone ids: Alice (sender) and Bob (receiver)
let busy = false;

function lanUrls() {
  const out = [];
  for (const [name, list] of Object.entries(os.networkInterfaces()))
    for (const i of list || []) if (i.family === 'IPv4' && !i.internal) {
      const private_ = /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(i.address);
      out.push({ ip: i.address, name, rank: private_ ? 0 : 1 });
    }
  out.sort((a, b) => a.rank - b.rank);
  return out.map(o => `http://${o.ip}:${PORT}`);
}
const isLive = id => id && [...clients.values()].some(c => c.id === id);
function roster() { return { type: 'roster', sender: isLive(roles.sender) ? 1 : 0, receiver: isLive(roles.receiver) ? 1 : 0, busy }; }
function roleOf(id) { return roles.sender === id ? 'sender' : roles.receiver === id ? 'receiver' : 'spectator'; }
function send(c, msg) { try { c.res.write(`data: ${JSON.stringify(msg)}\n\n`); } catch (e) {} }
function broadcast(msg, filter) { for (const c of clients.values()) if (!filter || filter(c)) send(c, msg); }
function pushRoster() {
  const r = roster();
  broadcast(r);
  for (const c of clients.values()) if (c.kind === 'phone') send(c, { ...r, type: 'role', role: roleOf(c.id) });
}
function body(req) { return new Promise(r => { let s = ''; req.on('data', d => { s += d; if (s.length > 1e5) req.destroy(); }); req.on('end', () => { try { r(JSON.parse(s || '{}')); } catch (e) { r({}); } }); }); }

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  res.setHeader('Cache-Control', 'no-store');
  if (u.pathname === '/api/info') {
    res.setHeader('Content-Type', 'application/json');
    return res.end(JSON.stringify({ urls: lanUrls(), port: PORT, ...roster() }));
  }
  if (u.pathname === '/api/events') {
    const kind = u.searchParams.get('kind') === 'laptop' ? 'laptop' : 'phone';
    const id = (u.searchParams.get('id') || '').slice(0, 40) || String(Math.random());
    const conn = Math.random().toString(36).slice(2);
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', 'Connection': 'keep-alive', 'X-Accel-Buffering': 'no' });
    res.write('retry: 1000\n\n');
    clients.set(conn, { res, kind, id });
    if (kind === 'phone' && roleOf(id) === 'spectator') {
      if (!roles.sender) roles.sender = id; else if (!roles.receiver) roles.receiver = id;
    }
    const ka = setInterval(() => { try { res.write(': ping\n\n'); } catch (e) {} }, 15000);
    pushRoster();
    req.on('close', () => { clearInterval(ka); clients.delete(conn);
      setTimeout(() => { for (const r of ['sender', 'receiver']) if (roles[r] && !isLive(roles[r])) roles[r] = null; pushRoster(); }, 4000); });
    return;
  }
  if (u.pathname === '/api/send' && req.method === 'POST') {          // sender phone -> laptop
    const b = await body(req); const num = String(b.num || '').replace(/\D/g, '').slice(0, 9);
    res.setHeader('Content-Type', 'application/json');
    if (!num) { res.statusCode = 400; return res.end('{"error":"no number"}'); }
    if (busy) { res.statusCode = 409; return res.end('{"error":"busy"}'); }
    busy = true; pushRoster();
    broadcast({ type: 'send', num, t: Date.now() });
    return res.end('{"ok":true}');
  }
  if (u.pathname === '/api/progress' && req.method === 'POST') {       // laptop -> phones
    const b = await body(req); broadcast({ type: 'progress', pct: +b.pct || 0, stage: String(b.stage || '') }, c => c.kind === 'phone');
    return res.end('{"ok":true}');
  }
  if (u.pathname === '/api/deliver' && req.method === 'POST') {        // laptop -> receiver phone
    const b = await body(req); const num = String(b.num || '').replace(/\D/g, '').slice(0, 9);
    broadcast({ type: 'deliver', num, key: String(b.key || ''), t: Date.now() });
    busy = false; pushRoster();
    return res.end('{"ok":true}');
  }
  if (u.pathname === '/api/reset' && req.method === 'POST') {          // laptop: new session / swap
    const b = await body(req); busy = false;
    if (b.swap) [roles.sender, roles.receiver] = [roles.receiver, roles.sender];
    broadcast({ type: 'reset' }); pushRoster();
    return res.end('{"ok":true}');
  }
  // static files
  let p = decodeURIComponent(u.pathname); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT + path.sep) && f !== ROOT) { res.statusCode = 403; return res.end('forbidden'); }
  fs.stat(f, (e, st) => {
    if (e || !st.isFile()) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('Content-Type', MIME[path.extname(f).toLowerCase()] || 'application/octet-stream');
    fs.createReadStream(f).pipe(res);
  });
});
server.listen(PORT, '0.0.0.0', () => {
  const urls = lanUrls();
  console.log('\n  QUANTUM-SAFE PHONE DEMO  (simulation)\n');
  console.log('  1. On the laptop open:   http://localhost:' + PORT + '/demo/');
  console.log('  2. Phones (same Wi-Fi) scan the QR code on that page.');
  console.log('     or type:            ' + (urls[0] || 'http://<laptop-ip>:' + PORT) + '/demo/phone.html');
  if (urls.length > 1) console.log('     other addresses:    ' + urls.slice(1).join('  '));
  console.log('');
});
