import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
seed=open(SEED).read()
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.evaluate("s=>localStorage.setItem('sharkchase.v1',s)",seed)
    pg.goto(URL+'#event/100%20Breast');pg.reload();pg.wait_for_timeout(900)
    print('status before:',pg.inner_text('#e-status'))
    print('opts:',pg.inner_text('#e-sharks').replace('\n',' '))
    print('preselected:',pg.evaluate("[...document.querySelectorAll('.sopt')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.k)"),'gtime',pg.input_value('#e-gtime'),'own hidden',pg.is_hidden('#e-own'))
    pg.locator('#e-planner').screenshot(path=OUT+'/sg_planner.png')
    # choose own time, then a standard again
    pg.click('.sopt.own');pg.wait_for_timeout(200);print('own shown',pg.is_visible('#e-own'))
    pg.click('.sopt[data-k=sect]') if pg.locator('.sopt[data-k=sect]').count() else None;pg.wait_for_timeout(200)
    print('chosen:',pg.evaluate("[...document.querySelectorAll('.sopt')].filter(b=>b.getAttribute('aria-pressed')==='true').map(b=>b.dataset.k)"),pg.input_value('#e-gtime'))
    pg.click('#e-more summary');pg.wait_for_timeout(100)  # beast settings live under More options
    pg.select_option('#e-gbp','5');pg.wait_for_timeout(100);print('hint:',pg.inner_text('#av-hint'))
    pg.click('#e-gsave');pg.wait_for_timeout(500)
    g=pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).goals");print('goal:',[(x['event'],x.get('shark'),x.get('sharkLabel'),x['target'],x['by'],x.get('beast'),x.get('beastPct')) for x in g])
    print('card:',pg.inner_text('.goalcard').replace('\n',' | '))
    print('status after:',pg.inner_text('#e-status'))
    pg.locator('#e-goalbox').screenshot(path=OUT+'/sg_goal.png')
    pg.select_option('#e-gbpct','2');pg.wait_for_timeout(400);print('pct now:',pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).goals[0].beastPct"))
    # thumbnails colored? sample a pixel from the bear thumb
    pg.goto(URL+'#event/50%20Back');pg.wait_for_timeout(700);pg.locator('#e-planner .avpick').scroll_into_view_if_needed();pg.wait_for_timeout(200);pg.locator('#e-planner .avpick').screenshot(path=OUT+'/sg_thumbs.png')
    pg.goto(URL+'#home');pg.wait_for_timeout(500);print('home std:',pg.evaluate("document.getElementById('home-std').textContent"))
    print(errs)
