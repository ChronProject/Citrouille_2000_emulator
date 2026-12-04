"""Lists the words with accents that Chron's two wikis use, in titles or text, under the same
words without them, and writes js/wiki-words.js. The wikis' own search takes "worterbuch" and
"wörterbuch" for different words, so Citrouille Search looks the accented ones up as well.

Run it again when the wikis have gained new accented words. One request at a time.

usage: python tools/build-wiki-words.py          (from the repository's root)
"""
import io, json, re, time, unicodedata, urllib.parse, urllib.request

WIKIS = {'weltenzyklopadie': [0, 3002, 3004], 'weltworterbuch': [0, 3000, 3002]}   # as in js/wikireader.js
MOST = 4                                           # spellings kept for one word
SPECIAL = {'ø': 'o', 'æ': 'ae', 'œ': 'oe', 'ß': 'ss', 'đ': 'd', 'ł': 'l'}


def fold(word):
    """the word without its accents; js/wikireader.js folds what is typed the same way"""
    plain = ''.join(c for c in unicodedata.normalize('NFD', word) if not unicodedata.combining(c))
    return ''.join(SPECIAL.get(c, c) for c in plain)


def ask(wiki, params):
    url = 'https://%s.miraheze.org/w/api.php?%s' % (wiki, urllib.parse.urlencode(
        dict(params, format='json', formatversion=2)))
    req = urllib.request.Request(url, headers={'User-Agent': 'generic-client/1.0'})
    with urllib.request.urlopen(req, timeout=90) as r:
        return json.load(r)


def pages(wiki, namespace):
    """each page's title and wikitext"""
    more = {}
    while True:
        got = ask(wiki, dict({'action': 'query', 'generator': 'allpages', 'gapnamespace': namespace,
                              'gapfilterredir': 'nonredirects', 'gaplimit': 50, 'prop': 'revisions',
                              'rvprop': 'content', 'rvslots': 'main'}, **more))
        for page in got.get('query', {}).get('pages', []):
            rev = page.get('revisions')
            yield page['title'], rev[0]['slots']['main']['content'] if rev else ''
        if 'continue' not in got:
            return
        more = got['continue']
        time.sleep(0.5)


count = {}
for wiki, spaces in WIKIS.items():
    read = 0
    for namespace in spaces:
        for title, text in pages(wiki, namespace):
            read += 1
            for word in re.findall(r"[^\W\d_]{3,}", unicodedata.normalize('NFC', title + ' ' + text).lower()):
                plain = fold(word)
                if plain != word and re.fullmatch('[a-z]+', plain):
                    spelt = count.setdefault(plain, {})
                    spelt[word] = spelt.get(word, 0) + 1
    print(wiki, read, 'pages read')

words = {plain: sorted(spelt, key=lambda w: (-spelt[w], w))[:MOST] for plain, spelt in sorted(count.items())}
with io.open('js/wiki-words.js', 'w', encoding='utf-8', newline='\n') as f:
    f.write('/* Written by tools/build-wiki-words.py on %s; do not edit by hand.\n' % time.strftime('%Y-%m-%d'))
    f.write('   The accented words of the two wikis, the commonest spelling first, under the same words\n')
    f.write('   without accents. */\n')
    f.write('var WIKI_WORDS = {\n')
    f.write(',\n'.join('  %s: %s' % (json.dumps(k), json.dumps(v, ensure_ascii=False)) for k, v in words.items()))
    f.write('\n};\n')
print(len(words), 'words')
