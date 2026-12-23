"""Change the authorship credit everywhere: the games, the home page, the videos page and the printable packs.
Usage: python3 tools/set_credit.py "New credit text"
The credit is every <span class="credit">...</span>, and the @bottom-center text (the foot of each printed page).
Afterwards, print each print.html to its PDF again. The video has the credit in its picture, so it needs a new export.Feed Neepy keeps its credit in feed-neepy/js/credit.js."""
import glob, html, re, sys
text = sys.argv[1]
assert not set(text) & set('"\'`\\$'), 'Please use a text without quotes, backslashes or dollar signs'
for f in glob.glob('**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    new = re.sub(r'(<span class="credit">).*?(</span>)', lambda m: m[1] + html.escape(text) + m[2], s)
    new = re.sub(r'(@bottom-center\{content:")[^"]*(")', lambda m: m[1] + text + m[2], new)
    if new != s: open(f, 'w', encoding='utf-8').write(new)
    print(new.count('class="credit"') + new.count('@bottom-center'), f)
f = 'feed-neepy/js/credit.js'
s = open(f, encoding='utf-8').read()
new, n = re.subn(r'(var CREDIT = ")[^"]*(")', lambda m: m[1] + text + m[2], s)
if new != s: open(f, 'w', encoding='utf-8').write(new)
print(n, f)
