"""Asks Wiby (https://wiby.me/), a search engine for small old-style pages, for the sites it
finds for a list of everyday words (the first five pages of each), and writes them to js/wiby-index.js, which Citrouille
Search searches. Wiby's search service cannot be called from the emulator itself (it sends
no cross-origin permission), so this is done ahead of time. Its terms: use at your own risk,
and show a link to wiby.me with the results. Pages it marks as not safe for work are left
out. One request a second.

A page served over https may not show a plain http one, so each http address is then tried
over https, and the https address is kept where it gives the same page. A site that is only
plain http is left out.

usage: python tools/build-wiby-index.py          (from the repository's root)
       python tools/build-wiby-index.py --https  (only the https check, on the list there is)
"""
import html, io, json, re, subprocess, sys, time, urllib.parse, urllib.request
from concurrent.futures import ThreadPoolExecutor

WORDS = """pumpkin halloween garden flowers computer retro games chess puzzles music guitar radio electronics linux
programming space astronomy science physics mathematics history maps geography travel weather volcano ocean castle
train railway cars bicycle aviation ships recipes cooking baking cats dogs birds fish fishing camping hiking art
comics animation poetry books film photography stamps coins collecting knitting woodworking magic dragons fantasy
language homepage webring christmas""".split()


def clean(text, limit):
    text = re.sub(r'<[^>]*>', ' ', html.unescape(text or ''))
    text = re.sub(r'\s+', ' ', text).strip()
    return text if len(text) <= limit else text[:limit].rsplit(' ', 1)[0] + '...'


PAGES = 5          # of results for each word, up to 12 to a page


def search_wiby():
    sites, seen = [], set()
    for word, page in [(w, p) for w in WORDS for p in range(1, PAGES + 1)]:
        url = 'https://wiby.me/json/?' + urllib.parse.urlencode({'q': word, 'p': page})
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'generic-client/1.0'})
            found = json.load(urllib.request.urlopen(req, timeout=30))
        except Exception as e:
            print(word, 'failed:', e)
            found = []
        for r in found:
            if not isinstance(r, dict):
                continue
            link, title = (r.get('URL') or '').strip(), clean(r.get('Title'), 90)
            key = re.sub(r'^https?://(www\.)?', '', link).rstrip('/').lower()
            if not re.match(r'^https?://[^\s"<>]+$', link) or not title or key in seen:
                continue
            seen.add(key)
            sites.append([link, title, clean(r.get('Snippet') or r.get('Description'), 160)])
        time.sleep(1)
    return sites


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'generic-client/1.0'})
    with urllib.request.urlopen(req, timeout=15) as r:
        body = r.read(400000)
        t = re.search(rb'<title[^>]*>(.*?)</title>', body, re.I | re.S)
        return r.geturl(), len(body), t.group(1).strip().lower() if t else b''


def secure(site):
    """the site with its https address, if that gives the same page over https"""
    link = site[0]
    if not link.startswith('http://'):
        return site
    try:
        at, size, title = fetch('https://' + link[7:])
        if not at.startswith('https://'):
            return site                          # it sends https visitors back to http
        _, plain_size, plain_title = fetch(link)
    except Exception:
        return site
    same = title == plain_title and title != b'' or abs(size - plain_size) <= max(size, plain_size) * 0.1
    return ['https://' + link[7:], site[1], site[2]] if same else site


def listed():
    with io.open('js/wiby-index.js', encoding='utf-8') as f:
        return [json.loads(line.strip().rstrip(',')) for line in f if line.startswith('  [')]


sites = listed() if '--https' in sys.argv else search_wiby()
before = sum(s[0].startswith('http://') for s in sites)
with ThreadPoolExecutor(8) as pool:
    sites = list(pool.map(secure, sites))
after = sum(s[0].startswith('http://') for s in sites)
sites = [s for s in sites if s[0].startswith('https://')]
print('https found for', before - after, 'of', before, 'plain http sites;', after, 'http only, left out')

with io.open('js/wiby-index.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* Written by tools/build-wiby-index.py on %s; do not edit by hand.\n' % time.strftime('%Y-%m-%d'))
    f.write('   Sites found by Wiby, https://wiby.me/ : [address, title, extract]. The titles and\n')
    f.write('   extracts are the sites\' own words. */\n')
    f.write('var WIBY = [\n')
    for s in sites:
        f.write('  ' + json.dumps(s, ensure_ascii=False).replace('\u2028', ' ').replace('\u2029', ' ') + ',\n')
    f.write('];\n')
print(len(sites), 'sites')
# the sizes the browser frames them at; this also drops what cannot be shown in a frame
subprocess.run(['node', 'tools/measure-sites.mjs'], check=True)
# and what the relay would not show
subprocess.run(['node', 'tools/check-relay.mjs'], check=True)
