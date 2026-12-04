/* Runs relay/worker.js on this machine, to try it before deploying it.
   usage: node tools/relay-local.mjs [port]      then set RELAY in js/relay-config.js to
   http://127.0.0.1:8790 (or the port given). ALLOW_PRIVATE=1 lets it fetch local pages. */
import { createServer } from 'node:http';
import worker from '../relay/worker.js';

const port = +process.argv[2] || 8790;
createServer(async (req, res) => {
  const headers = new Headers();
  for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string' && !k.startsWith(':')) headers.set(k, v);
  const r = await worker.fetch(new Request('http://' + req.headers.host + req.url, { method: req.method, headers }),
    { ALLOW_PRIVATE: process.env.ALLOW_PRIVATE });
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, '127.0.0.1', () => console.log('relay on http://127.0.0.1:' + port));
