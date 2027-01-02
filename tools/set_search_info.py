"""Write what search engines and link previews read: page titles, descriptions, preferred addresses and sitemap.xml.
Usage: python3 tools/set_search_info.py
Run it after adding a game (add a line to PAGES first) or after changing one, so that sitemap.xml has the right dates.
Each game needs a picture in img/<folder>.jpg. Printable packs (PDF) are found on their own."""
import datetime, glob, html, os, re, subprocess
SITE = 'https://renataduft.github.io/rowett-games/'
# folder: (title, description)
PAGES = {
    '': ('Rowett educational games: free food and nutrition games',
         'Free educational games about food, nutrition and science for ages 3 to adult, with printable packs for schools and families.'),
    'somethings-fishy': ("Something's Fishy! A food fraud detective game | Rowett games",
         'Is it really salmon? Read the clues, choose the right lab test and decide if a food label is honest, a mistake or a cheat. A free game for age 8 to adult.'),
    'chip-chase': ('The Great Chip Chase: a VO2 max game | Rowett games',
         'Chase a runaway chip along the beach and find out why the same run feels easy for one friend and hard for another. A free VO2 max game for age 8 to adult.'),
    'christmas-dinner': ('Light Up Christmas Dinner: a nutrition game | Rowett games',
         'Build a Christmas dinner, light up the nutrient tree and try some clever swaps with Dougie and Neepy. A free food game for ages 5 and over.'),
    'feed-neepy': ('Feed Neepy: a food game for ages 3 to 5 | Rowett games',
         'Neepy is hungry! A free talking food game for children aged 3 to 5, about first foods and colours. No reading needed.'),
    'mito-power-station': ('Mito Power Station: a mitochondria game | Rowett games',
         'Meet the mitochondria, the tiny power stations in your cells, and find out what exercise does for them. A free game with three levels, from age 4 to university.'),
    'wiggly-fats': ('Wiggly Fats: a science game about fats | Rowett games',
         'Find out why butter is solid and oil is runny. Build saturated and unsaturated fats, melt them and spot them in food. A free game for age 7 to university.'),
    'day-in-the-lab': ('A Day in the Lab: a virtual science lab game | Rowett games',
         'Try chromatography, a microscope, titration, cabbage pH and strawberry DNA in five virtual lab missions. A free science game for ages 7 to 16.'),
    'eatwell-market-dash': ('Eatwell Market Dash: an Eatwell Guide game | Rowett games',
         'A free 3D healthy eating game for children aged 5 to 11. Run around a market, pick up foods and take each one to the right Eatwell Guide stall. Five levels.'),
    'higher-or-lower': ('Higher or Lower? A calorie and sugar game | Rowett games',
         'Has the next food got more or less than the one before? Two quick, free card games about calories and sugar in food, for ages 5 to 11.'),
    'sugar-sleuth': ('Sugar Sleuth: find the hidden sugar in food | Rowett games',
         'Guess the sugar cubes in everyday food and drinks, then learn to read UK traffic light labels. A free game for ages 6 and over.'),
    'meat-id-lab': ('Meat ID Lab: a food fraud mystery game | Rowett games',
         'Help Sherlocow Omics use clues and protein fingerprints to find out which meats are really in our food. A free science game for ages 6 and over.'),
    'honey-detectives': ('Honey Detectives: a food science game | Rowett games',
         'Follow a bee, run an LC-MS and find out which honey labels are telling the truth. A free food chemistry game for ages 7 to 16.'),
    'move-o-meter': ('Move-o-Meter: how much energy does moving use? | Rowett games',
         'Guess how much energy everyday jobs and sports use in one hour, then match it with food. A free game about calories and exercise for ages 7 and over.'),
    'educational-videos': ('Food and health videos for schools and families | Rowett games',
         'Short, captioned videos with Dougie and Neepy: what is VO2 max, is fat bad for you, what is metabolomics and what is insulin resistance? Free, for age 10 and over.'),
}
IMAGES = {'': 'img/chip-chase.jpg'}
START, END = '<!-- search info: tools/set_search_info.py -->', '<!-- /search info -->'

def read(f): return open(f, encoding='utf-8', newline='').read()
def write(f, s):
    if s != read(f): open(f, 'w', encoding='utf-8', newline='').write(s)
def date(path):
    git = lambda *a: subprocess.check_output(['git', *a, '--', path], text=True).strip()
    return datetime.date.today().isoformat() if git('status', '--porcelain') else git('log', '-1', '--format=%cs')

games = {os.path.dirname(f) for f in glob.glob('*/index.html')}
assert games == set(PAGES) - {''}, f'PAGES and the folders differ: {games ^ (set(PAGES) - {""})}'
for folder, (title, desc) in PAGES.items():
    f, url = os.path.join(folder, 'index.html'), SITE + (folder + '/' if folder else '')
    image = IMAGES.get(folder, f'img/{folder}.jpg')
    assert os.path.exists(image), image
    t, d = html.escape(title), html.escape(desc)
    block = '\n'.join([START, f'<title>{t}</title>', f'<meta name="description" content="{d}">',
        f'<link rel="canonical" href="{url}">', '<meta property="og:type" content="website">',
        '<meta property="og:site_name" content="Rowett games">', f'<meta property="og:title" content="{t}">',
        f'<meta property="og:description" content="{d}">', f'<meta property="og:url" content="{url}">',
        f'<meta property="og:image" content="{SITE}{image}">', '<meta name="twitter:card" content="summary_large_image">', END])
    head, body = read(f).split('</head>', 1)
    if START in head:
        head = re.sub(re.escape(START) + '.*?' + re.escape(END), lambda m: block, head, flags=re.S)
    else:
        head = re.sub(r'<meta name="description"[^>]*>\r?\n?', '', head)
        head, n = re.subn(r'<title>.*?</title>', lambda m: block, head, count=1, flags=re.S)
        assert n == 1, f
    write(f, head + '</head>' + body)
# The print pages only exist to make the PDFs, so search results should show the game or the PDF instead.
for f in glob.glob('*/print.html'):
    s = read(f)
    if 'name="robots"' not in s:
        write(f, s.replace('</title>', '</title>\n<meta name="robots" content="noindex">', 1))
entries = [(SITE + (p + '/' if p else ''), date(p or 'index.html')) for p in PAGES]
entries += [(SITE + f, date(f)) for f in sorted(glob.glob('*/*.pdf'))]
open('sitemap.xml', 'w', encoding='utf-8').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + ''.join(f'  <url><loc>{html.escape(u)}</loc><lastmod>{d}</lastmod></url>\n' for u, d in entries) + '</urlset>\n')
print(len(PAGES), 'pages,', len(entries), 'addresses in sitemap.xml')
