import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(2600);pg.click('#l-go');pg.wait_for_timeout(1800)
    print('onb visible',pg.is_visible('#onb'),'next:',pg.inner_text('#onb-next'))
    pg.screenshot(path=OUT+'/onb0.png')
    for i in(1,2,3,4):
        pg.click('#onb-next');pg.wait_for_timeout(900);pg.screenshot(path=f'{OUT}/onb{i}.png');print(i,pg.inner_text('#onb-next'))
    print('pick note',pg.locator('.onb-pick').count())
    pg.click('#onb-dots button:nth-child(5)');pg.wait_for_timeout(900);pg.locator('.avslide[data-k=goat]').evaluate('e=>e.scrollTop=e.scrollHeight');pg.wait_for_timeout(300);pg.screenshot(path=OUT+'/onb3b.png')
    pg.click('#onb-next');pg.wait_for_timeout(500)
    print('onb hidden',pg.is_hidden('#onb'),'setup visible',pg.is_visible('#f-name'))
    pg.click('#onb-open');pg.wait_for_timeout(500);print('reopen',pg.is_visible('#onb'),pg.inner_text('#onb-next'))
    pg.click('#onb-skip');pg.wait_for_timeout(300);print('closed',pg.is_hidden('#onb'))
    # swipe by scrolling
    d=b.new_page(viewport={'width':1280,'height':800});d.on('pageerror',lambda e:errs.append(str(e)))
    d.goto(URL);d.wait_for_timeout(2600);d.click('#l-go');d.wait_for_timeout(1800);d.screenshot(path=OUT+'/onbd0.png')
    d.keyboard.press('ArrowRight');d.wait_for_timeout(900);d.screenshot(path=OUT+'/onbd1.png')
    print(errs)
