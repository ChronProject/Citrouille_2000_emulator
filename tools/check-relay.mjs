/* Opens every site in js/wiby-index.js through the relay (js/relay-config.js), as the emulator's
   browser would, and takes out those it would only show a notice or an error for: a site may
   answer the relay differently from the browser that measured it.

   usage: node tools/check-relay.mjs               (from the repository's root; Node 18 or later)
          node tools/check-relay.mjs <address> ...  (only says what each gives; changes nothing) */

import { readFileSync, writeFileSync } from 'node:fs';
import http from 'node:http';
import https from 'node:https';

const FILE = 'js/wiby-index.js', AT_ONCE = 6, LIMIT = 30000;
const sleep = ms => new Promise(r => setTimeout(r, ms));

const relay = (/var RELAY = '([^']*)'/.exec(readFileSync('js/relay-config.js', 'utf8')) || [])[1];
if (!relay) { console.log('No relay set; nothing to check.'); process.exit(0); }

/* '' if the page would be shown, else why not */
function ask(url) {
  return new Promise(done => {
    const to = relay + '/p/' + url;
    const request = (to.startsWith('https:') ? https : http).get(to,
      { headers: { 'Sec-Fetch-Dest': 'iframe', 'User-Agent': 'generic-client/1.0' }, timeout: LIMIT }, reply => {
        let head = '';
        const judge = () => {
          const failed = /<meta name="c2k-fail" content="(\w+)">/.exec(head);
          if (failed && failed[1] === 'refused') done('refuses frames');
          else if (reply.statusCode >= 400) done('error ' + reply.statusCode);
          else if (failed) done('cannot be displayed');
          else done('');
          reply.destroy();
        };
        reply.setEncoding('utf8');
        reply.on('data', d => { head += d; if (head.length >= 600) judge(); });
        reply.on('end', judge);
      });
    request.on('timeout', () => request.destroy(new Error('slow')));
    request.on('error', () => done('did not answer'));
  });
}
/* a failure is asked about once more, so a passing fault does not lose a site */
async function verdict(url) {
  let why = await ask(url);
  if (why && why !== 'refuses frames') { await sleep(3000); why = await ask(url); }
  return why;
}

const given = process.argv.slice(2);
if (given.length) {
  for (const url of given) console.log(url, '-', (await verdict(url)) || 'shown');
  process.exit(0);
}

const lines = readFileSync(FILE, 'utf8').split('\n');
const entries = lines.filter(l => l.startsWith('  ['));
const results = new Array(entries.length), why = {};
let next = 0, finished = 0;
await Promise.all(Array.from({ length: AT_ONCE }, async () => {
  while (next < entries.length) {
    const i = next++;
    results[i] = await verdict(JSON.parse(entries[i].trim().replace(/,$/, ''))[0]);
    if (results[i]) why[results[i]] = (why[results[i]] || 0) + 1;
    if (++finished % 100 === 0) console.log(finished, 'of', entries.length);
  }
}));
const kept = entries.filter((e, i) => !results[i]);
/* so many failures would be the relay's own trouble (or its daily allowance): leave the list be */
if (kept.length < entries.length * 0.6) {
  console.error('Only', kept.length, 'of', entries.length, 'could be shown; the list is unchanged.', JSON.stringify(why));
  process.exit(1);
}
const start = lines.findIndex(l => l.startsWith('var WIBY'));
writeFileSync(FILE, lines.slice(0, start + 1).join('\n') + '\n' + kept.map(l => l + '\n').join('') + '];\n');
console.log(kept.length, 'sites kept;', entries.length - kept.length, 'left out', JSON.stringify(why));
process.exit(0);
