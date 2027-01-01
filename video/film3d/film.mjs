// node film.mjs <width> <outDir> <part> <parts>: the 12 steps as one drive, resumable (existing pictures are skipped)
import { createRequire } from 'module'; const { chromium } = createRequire(import.meta.url)('playwright'); import http from 'http'; import fs from 'fs'; import path from 'path';
const dir = import.meta.dirname, [w, out, part, parts] = process.argv.slice(2), FPS = 30, WIPE = 0.5;
const cues = [[0, 12], [1.6, 0], ...Array.from({ length: 12 }, (_, i) => [3.0 + i * 0.95, i + 1])], END = 16; // [second, level]
export const state = (t) => { let i = cues.findLastIndex((c) => t >= c[0]); return [cues[Math.max(0, i - 1)][1], cues[i][1], i ? Math.min(1, (t - cues[i][0]) / WIPE) : 1]; };
const srv = http.createServer((q, r) => { const f = path.join(dir, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => e ? (r.writeHead(404), r.end()) : (r.writeHead(200, { 'content-type': f.endsWith('js') ? 'text/javascript' : 'text/html' }), r.end(d))); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage();
await p.goto(`http://localhost:${srv.address().port}/?w=${w}`); await p.waitForFunction('window.ready', null, { timeout: 90000 }); fs.mkdirSync(out, { recursive: true });
for (let f = +part; f < END * FPS; f += +parts) { const o = `${out}/${String(f).padStart(4, '0')}.jpg`; if (fs.existsSync(o)) continue; const t = f / FPS, u = await p.evaluate((a) => window.frame(...a), [t, ...state(t)]); fs.writeFileSync(o + '.tmp', Buffer.from(u.split(',')[1], 'base64')); fs.renameSync(o + '.tmp', o); }
await b.close(); srv.close(); console.log('FILM-DONE', part);
