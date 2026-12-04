import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
seed=open(SEED).read()
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.evaluate("s=>localStorage.setItem('sharkchase.v1',s)",seed);pg.reload();pg.wait_for_timeout(500)
    pg.click('#h-vchase');pg.wait_for_timeout(600)   # home lanes render first (the hidden copy later)
    pg.goto(URL+'#event/200%20IM');pg.wait_for_timeout(900)
    print('ids:',pg.evaluate("[...document.querySelectorAll('#e-pool [id]')].slice(0,3).map(e=>e.id)"))
    pg.wait_for_timeout(2600);pg.locator('#e-pool').screenshot(path=OUT+'/lane_orca.png')
    pg.goto(URL+'#event/100%20Free');pg.wait_for_timeout(3500);pg.locator('#e-pool').screenshot(path=OUT+'/lane_bear.png')
    print(errs)
