import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);pg=b.new_page(viewport={'width':390,'height':844})
    pg.goto(URL);pg.wait_for_timeout(10500);pg.screenshot(path=OUT+'/launch_end.png')
    pg.click('#l-go');seen=[]
    for k in range(40):
        pg.wait_for_timeout(50)
        v=pg.evaluate("()=>{const L=document.getElementById('launch'),o=document.getElementById('onb');const lo=L.hidden?0:+getComputedStyle(L).opacity;return [lo,!o.hidden]}")
        seen.append(v)
    # setup would show only if launch is gone/transparent while the walkthrough is hidden
    bad=[v for v in seen if v[0]<.95 and not v[1]]
    print('frames where setup shows:',len(bad),'final',seen[-1])
    print([] if not bad else ['setup showed through'])
