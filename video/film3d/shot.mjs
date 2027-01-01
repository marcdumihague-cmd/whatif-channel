// node shot.mjs <width> <outDir> "t,from,to,p" ...   (one picture each)
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import http from 'http'; import fs from 'fs'; import path from 'path';
const dir = import.meta.dirname, [w, out, ...shots] = process.argv.slice(2);
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': f.endsWith('js') ? 'text/javascript' : 'text/html' }), r.end(d))); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
p.on('console', (m) => ['error', 'warning'].includes(m.type()) && console.log(m.text().slice(0, 600))); p.on('pageerror', (e) => console.log('ERR', e.message));
await p.goto(`http://localhost:${srv.address().port}/?w=${w}`); await p.waitForFunction('window.ready', null, { timeout: 60000 }); fs.mkdirSync(out, { recursive: true });
for (const s of shots) { const a = s.split(',').map(Number), T = Date.now(), u = await p.evaluate((a) => window.frame(...a), a); fs.writeFileSync(`${out}/${s.replaceAll(',', '_')}.jpg`, Buffer.from(u.split(',')[1], 'base64')); console.log(s, Date.now() - T, 'ms'); }
await b.close(); srv.close();
