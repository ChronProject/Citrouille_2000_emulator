/* Measures every site in js/wiby-index.js in headless Edge or Chrome, and adds to its entry
   [address, title, extract, narrowest, height, narrow height]: the least width the page goes
   to (measured in a 400px window), and its height at the width of Citrouille Search's page
   area (618) and at 400. The browser makes a site's frame that big, so the frame never scrolls
   and its own scroll bar never shows (the machine's bar scrolls it), and keeps a page of a
   fixed width that wide, to be scrolled across.
   A site that does not load, answers with an error, or refuses to be shown in a frame is
   taken out of the list.

   The browser is driven over its DevTools port with its ordinary security on, in a new
   profile that is thrown away afterwards; downloads are refused and dialogs dismissed.

   usage: node tools/measure-sites.mjs            (from the repository's root; Node 22 or later) */

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const WIDTH = 618, NARROW = 400, HEIGHT = 372, TABS = 6, LIMIT = 20000, TALLEST = 30000;
const FILE = 'js/wiby-index.js';
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = process.env.BROWSER_EXE || [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/usr/bin/chromium', '/usr/bin/google-chrome'
].find(existsSync);
if (!browser) { console.error('No Edge or Chrome found; set BROWSER_EXE.'); process.exit(1); }

const lines = readFileSync(FILE, 'utf8').split('\n');
const sites = lines.filter(l => l.startsWith('  [')).map(l => JSON.parse(l.trim().replace(/,$/, '')));

/* what has been measured is kept as it goes, so a run that is cut off carries on */
const SAVE = join(tmpdir(), 'measure-sites-progress.json');
let done_ = {};
try { done_ = JSON.parse(readFileSync(SAVE, 'utf8')); } catch { }

let child, profile, port, starting;
async function launch() {
  profile = mkdtempSync(join(tmpdir(), 'measure-'));
  child = spawn(browser, ['--headless=new', '--disable-gpu', '--mute-audio', '--no-first-run', '--disable-extensions',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
  port = undefined;
  for (let i = 0; i < 100 && !port; i++) {
    await sleep(200);
    try { port = readFileSync(join(profile, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { }
  }
  if (!port) { child.kill(); console.error('The browser did not start.'); process.exit(1); }
}
async function alive() {
  try { await fetch(`http://127.0.0.1:${port}/json/version`, { signal: AbortSignal.timeout(5000) }); return true; }
  catch { return false; }
}
let restarts = 0;
/* the browser can die under so many pages: start another, once for all the tabs */
function restart() {
  if (!starting) {
    starting = (async () => {
      if (++restarts > 20) { console.error('The browser keeps stopping.'); process.exit(1); }
      console.log('restarting the browser');
      child.kill(); await sleep(2000);
      try { rmSync(profile, { recursive: true, force: true }); } catch { }
      await launch();
    })().finally(() => { starting = null; });
  }
  return starting;
}
await launch();

async function tab() {
  const info = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
  let id = 0;
  const waiting = new Map(), listeners = [];
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = waiting.get(m.id); if (w) { waiting.delete(m.id); w(m); } }
    else listeners.forEach(f => f(m));
  };
  const send = (method, params = {}) => new Promise(ok => {
    waiting.set(++id, ok);
    ws.send(JSON.stringify({ id, method, params }));
    setTimeout(() => { if (waiting.delete(id)) ok({ error: 'timed out' }); }, LIMIT);
  });
  await send('Page.enable');
  await send('Network.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await send('Page.setDownloadBehavior', { behavior: 'deny' });
  return { send, listeners, close: () => { ws.close(); return fetch(`http://127.0.0.1:${port}/json/close/${info.id}`); } };
}

/* [width, height], or a word saying why the site is left out */
async function measure(t, url) {
  let response = null, loaded;
  const done = new Promise(ok => { loaded = ok; });
  let frame = null;
  t.listeners.length = 0;
  t.listeners.push(m => {
    if (m.method === 'Page.loadEventFired') loaded();
    if (m.method === 'Page.javascriptDialogOpening') t.send('Page.handleJavaScriptDialog', { accept: false });
    if (m.method === 'Network.responseReceived' && m.params.type === 'Document' && m.params.frameId === frame) response = m.params.response;
  });
  const tree = await t.send('Page.getFrameTree');
  frame = tree.result && tree.result.frameTree.frame.id;
  const nav = await t.send('Page.navigate', { url });
  if (nav.error || !nav.result || nav.result.errorText) return 'did not load';
  await t.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await Promise.race([done, sleep(LIMIT)]);
  await sleep(600);
  if (!response) return 'did not load';
  if (response.status >= 400) return 'error ' + response.status;
  const headers = Object.fromEntries(Object.entries(response.headers).map(([k, v]) => [k.toLowerCase(), String(v)]));
  if (headers['x-frame-options'] || /frame-ancestors(?!\s+\*)/i.test(headers['content-security-policy'] || '')) return 'refuses frames';
  if (!response.url.startsWith('https:')) return 'not https';
  const size = async () => {
    const r = await t.send('Runtime.evaluate', { returnByValue: true, expression:
      '(function () { var d = document.documentElement, b = document.body || d; ' +
      'return [Math.max(d.scrollWidth, b.scrollWidth), Math.max(d.scrollHeight, b.scrollHeight)]; })()' });
    return r.result && r.result.result && r.result.result.value;
  };
  const wide = await size();
  await t.send('Emulation.setDeviceMetricsOverride', { width: NARROW, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
  await sleep(350);
  const narrow = await size();
  if (!wide || !narrow) return 'could not measure';
  const tall = h => Math.min(TALLEST, Math.max(HEIGHT, Math.ceil(h)));
  return [Math.min(2000, Math.max(NARROW, Math.ceil(narrow[0]))), tall(wide[1]), tall(narrow[1])];
}

const results = sites.map(s => done_[s[0]]), why = {};
const left = results.map((r, i) => r === undefined ? i : -1).filter(i => i >= 0);
if (left.length < sites.length) console.log(sites.length - left.length, 'measured already');
let next = 0, finished = sites.length - left.length;
const save = () => writeFileSync(SAVE, JSON.stringify(done_));
async function worker() {
  let t = null;
  while (next < left.length) {
    const i = left[next++];
    let r;
    for (;;) {
      if (starting) await starting;
      try {
        if (!t) t = await tab();
        r = await Promise.race([measure(t, sites[i][0]), sleep(LIMIT * 2).then(() => 'stuck')]);
      } catch { r = 'failed'; }
      /* a dead browser says nothing about the site: ask again in a new one */
      if (await alive()) break;
      t = null;
      await restart();
    }
    if (r === 'stuck' || r === 'failed') { try { await t.close(); } catch { } t = null; }
    results[i] = done_[sites[i][0]] = r;
    if (++finished % 100 === 0) { save(); console.log(finished, 'of', sites.length); }
  }
  if (t) try { await t.close(); } catch { }
}
await Promise.all(Array.from({ length: TABS }, worker));
save();
child.kill();
await sleep(1000);
try { rmSync(profile, { recursive: true, force: true }); } catch { }
results.forEach(r => { if (typeof r === 'string') why[r] = (why[r] || 0) + 1; });

const kept = sites.map((s, i) => Array.isArray(results[i]) ? [s[0], s[1], s[2], ...results[i]] : null).filter(Boolean);
/* so many failures would be this computer's own trouble: leave the list be */
if (kept.length < sites.length * 0.5) {
  console.error('Only', kept.length, 'of', sites.length, 'could be measured; the list is unchanged.', JSON.stringify(why));
  process.exit(1);
}
const head = lines.slice(0, lines.findIndex(l => l.startsWith('var WIBY'))).join('\n');
const note = '/* Each ends with the narrowest width, height and narrow height, by tools/measure-sites.mjs. */';
writeFileSync(FILE, (head.includes('measure-sites') ? head : head + '\n' + note) + '\nvar WIBY = [\n' +
  kept.map(s => '  ' + JSON.stringify(s).replace(/\u2028|\u2029/g, ' ') + ',\n').join('') + '];\n');
try { rmSync(SAVE); } catch { }
console.log(kept.length, 'sites measured;', sites.length - kept.length, 'left out', JSON.stringify(why));
process.exit(0);
