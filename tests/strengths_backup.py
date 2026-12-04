import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
url=URL
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME)
    ctx=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,accept_downloads=True);pg=ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(url);pg.evaluate("""localStorage.setItem('sharkchase.v1',JSON.stringify({v:1,profile:{name:'Sam',birth:'2012-04',sex:'boys',state:'ny',customCuts:null,course:'SCY',target:'B',beastPct:3},rows:[],goals:[],schedule:[]}))""")
    pg.goto(url+'#more');pg.wait_for_timeout(300);pg.set_input_files('#m-import',ROWS);pg.wait_for_timeout(300)
    print('bkstat',pg.inner_text('#m-bkstat'))
    pg.goto(url+'#home');pg.reload();pg.wait_for_timeout(400)
    if pg.is_visible('#home-goat'):pg.click('#ng-x');pg.wait_for_timeout(300)  # Home shows one notice at a time; the GOAT banner comes first
    print('reminder',pg.is_visible('#home-bk'),pg.inner_text('#home-bk-t'))
    pg.screenshot(path=OUT+'/s_bk.png')
    pg.click('#h-vstr');pg.wait_for_timeout(300);pg.screenshot(path=OUT+'/s_str.png',full_page=True)
    print([t.split('\n')[0] for t in pg.locator('#home-str .sh').all_inner_texts()])
    with pg.expect_download() as d: pg.click('#home-bk-save')
    pg.wait_for_timeout(300);print('after backup visible',pg.is_visible('#home-bk'))
    pg.goto(url+'#more');pg.wait_for_timeout(200);print('bkstat',pg.inner_text('#m-bkstat'),'install hidden on file://',pg.is_hidden('#m-install'))
    print(errs)
