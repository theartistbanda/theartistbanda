// run.mjs <mode> : coverage | preview | frames <n> <size> <outdir>
import { spawn } from 'node:child_process'; import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const port = 9700 + Math.floor(Math.random() * 200);
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--disable-gpu', '--allow-file-access-from-files', `--remote-debugging-port=${port}`, `--user-data-dir=/tmp/claude-501/fv-${port}`, 'about:blank'], { stdio: 'ignore' });
let t; for (let i = 0; i < 60; i++) { try { t = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break; } catch { await sleep(200); } }
const ws = new WebSocket(t.find(x => x.type === 'page').webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let id = 0; const pend = new Map(); ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id && pend.has(d.id)) { pend.get(d.id)(d.result); pend.delete(d.id); } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; pend.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const ev = async e => (await send('Runtime.evaluate', { expression: e, returnByValue: true })).result.value;
const dir = new URL('.', import.meta.url).pathname;
await send('Page.enable'); await send('Page.navigate', { url: 'file://' + dir + 'harness.html' }); await sleep(800);
const g = JSON.parse(readFileSync(dir + 'glyphs.json')); const G = JSON.stringify([g.D, g.G]); const S = readFileSync(dir + 'strokes.json', 'utf8');
const save = (f, d) => writeFileSync(f, Buffer.from(d.split(',')[1], 'base64'));
const [mode, a, b, out] = process.argv.slice(2);
if (mode === 'coverage') console.log(await ev(`coverage(${G},${S},512)`));
if (mode === 'preview') { save(dir + 'mask.png', await ev(`frame(${G},${S},1,512,true)`)); for (const p of [0.25, 0.5, 0.75]) save(dir + `p${p * 100}.png`, await ev(`frame(${G},${S},${p},512,false)`)); }
if (mode === 'frames') { mkdirSync(out, { recursive: true }); const n = +a; for (let i = 0; i <= n; i++) save(`${out}/f${String(i).padStart(3, '0')}.png`, await ev(`frame(${G},${S},${(i / n).toFixed(4)},${b},false)`)); }
chrome.kill(); process.exit(0);
