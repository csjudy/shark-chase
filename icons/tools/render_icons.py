# Renders the PNG app icons from the SVGs that icon2_src.py writes. Run icon2_src.py first.
import os
from playwright.sync_api import sync_playwright
HERE=os.path.dirname(os.path.abspath(__file__));ICONS=os.path.dirname(HERE)
FULL=os.path.join(HERE,'_icon_full.svg');MASK=os.path.join(HERE,'_icon_mask.svg')
jobs=[(FULL,180,'apple-touch-icon.png'),(FULL,192,'icon-192.png'),(FULL,512,'icon-512.png'),(MASK,512,'icon-maskable-512.png'),(FULL,32,'favicon-32.png')]
CHROME={'executable_path':os.environ['CHROME']} if os.environ.get('CHROME') else {}
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME)
    for src,sz,name in jobs:
        pg=b.new_page(viewport={'width':sz,'height':sz});svg=open(src).read()
        svg=svg.replace('<svg ','<svg width="%d" height="%d" '%(sz,sz),1)
        pg.set_content('<html><body style="margin:0;background:transparent">'+svg+'</body></html>')
        pg.screenshot(path=os.path.join(ICONS,name),omit_background=True);pg.close()
print('ok')
