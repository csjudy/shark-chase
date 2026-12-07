"""Builds the "Shark Chase has moved" page into dist/ (REL-21). Run:  python3 build.py
The app itself lives at https://github.com/swim-dad/shark-chase; this repo only publishes the page that points there.
dist/ gets index.html (with the shark art inlined), 404.html (the same page, so any old address lands on it),
sw.js (replaces the old app's service worker), manifest.webmanifest and icons/."""
import os,re,hashlib,shutil,sys
R=os.path.dirname(os.path.abspath(__file__));A=os.path.join(R,'app');D=os.path.join(R,'dist')
def rd(*p):
    with open(os.path.join(A,*p),encoding='utf-8') as f:return f.read()
sys.path.insert(0,os.path.join(R,'tools'));from changelog import parse as notes_parse
NOTES=notes_parse()
LAST_APP=max(e['v'] for e in NOTES[1:]) if len(NOTES)>1 else 0   # the old app's last version, written into saved files
shark=rd('shark.svg').replace('class="avfull"','class="art" role="img" aria-label="The shark"',1)
page=rd('moved.html').replace('__SHARK__',shark).replace('__LASTVER__',str(LAST_APP))
left=re.findall(r'__[A-Z]+__',page)
if left:sys.exit('unfilled placeholders: '+', '.join(sorted(set(left))))
if os.path.exists(D):shutil.rmtree(D)
os.makedirs(os.path.join(D,'icons'))
for name in ('index.html','404.html'):
    with open(os.path.join(D,name),'w',encoding='utf-8') as f:f.write(page)
for f in sorted(os.listdir(os.path.join(R,'icons'))):
    if f.endswith(('.png','.svg')):shutil.copy(os.path.join(R,'icons',f),os.path.join(D,'icons',f))
ver='sc-moved-'+hashlib.sha1(page.encode()).hexdigest()[:10]
with open(os.path.join(D,'sw.js'),'w',encoding='utf-8') as f:f.write(rd('sw_src.js').replace('__VERSION__',ver).replace('__APPVER__',str(NOTES[0]['v'])))
for a,b in (('manifest.webmanifest','manifest.webmanifest'),('LICENSE','LICENSE'),('site_README.md','README.md')):shutil.copy(os.path.join(A,a),os.path.join(D,b))
print('built dist/',ver,f'{len(page)//1024} KB')
