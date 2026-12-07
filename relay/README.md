# Citrouille Search relay

A page may not see the address of another site shown in a frame inside it, so without a relay
the browser's address box cannot follow links on real websites. This Cloudflare Worker passes
pages through and tells the emulator each one's address, title and size, and where it is
right-clicked. With it:

- the address box, tab title, History, Back and Forward follow links;
- the browser's own scroll bar scrolls every page;
- plain `http` sites can be shown, the relay being `https`;
- right-clicking a page opens the emulator's menu, and its pictures, sounds and videos can be
  saved on the machine's disk, up to 3 MB each (the relay fetches those whose own server will not
  let the emulator read them, under `/m/`).

Sites that forbid being framed are still not shown: for those, and for sites that do not
answer, the browser puts up its own "The page cannot be displayed" page. The relay answers only frames inside the
origins listed as `ALLOWED` at the top of `worker.js` (and, for files to be saved, scripts of
those origins), fetches with GET only and carries no cookies. It sees which pages are visited through it.

A page that moves itself with a script written into the page or one of its handlers
(`location.href = ...`, `location.assign(...)`) is followed: the relay rewrites those. One that does
it from a script file the site serves leaves the relay, and the address box stays where it was.

## Deploying it

1. Sign in at https://dash.cloudflare.com/ (the free plan is enough).
2. Workers & Pages > Create > Create Worker. Give it a name and Deploy.
3. Edit code: replace what is there with the whole of `worker.js`, then Deploy.
4. Copy the Worker's address (`https://<name>.<account>.workers.dev`) into
   `js/relay-config.js`:

       var RELAY = 'https://<name>.<account>.workers.dev';

5. Publish the emulator. With `RELAY` left empty, sites are framed directly as before.

To try it first, run `node tools/relay-local.mjs` and set `RELAY` to `http://127.0.0.1:8790`.
