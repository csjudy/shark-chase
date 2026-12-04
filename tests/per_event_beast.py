import os,sys;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
import json
seed=open(SEED).read()
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.evaluate("s=>localStorage.setItem('sharkchase.v1',s)",seed)
    pg.goto(URL+'#event/100%20Free');pg.reload();pg.wait_for_timeout(700)
    print('setup has picker:',pg.locator('#setup .avcard').count(),'| planner cards:',pg.locator('#e-planner .avcard').count())
    print('100 Free default:',pg.input_value('#f-avatar'),'| hint:',pg.inner_text('#av-hint'))
    pg.goto(URL+'#event/200%20IM');pg.wait_for_timeout(600);print('200 IM default:',pg.input_value('#f-avatar'),'| hint:',pg.inner_text('#av-hint'))
    pg.goto(URL+'#event/100%20Free');pg.wait_for_timeout(600)
    pg.locator('#e-planner .avfield').scroll_into_view_if_needed();pg.wait_for_timeout(200);pg.locator('#e-planner').screenshot(path=OUT+'/pb_planner.png')
    pg.click('#e-more summary');pg.wait_for_timeout(100)  # beast settings live under More options
    pg.click('#e-planner .avcard[data-av=orca]');pg.wait_for_timeout(300);print('page:',pg.inner_text('#av-h'),'|',pg.inner_text('#av-choose'),'| back:',pg.inner_text('#av-back'))
    pg.click('#av-choose');pg.wait_for_timeout(700);print('picked:',pg.input_value('#f-avatar'))
    pg.wait_for_timeout(100)
    pg.click('#e-gsave');pg.wait_for_timeout(500)
    g=pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).goals");print('goal:',[(x['event'],x['target'],x['by'],x.get('dev'),x.get('beast')) for x in g])
    print('goal card:',pg.inner_text('.goalcard').replace(chr(10),' | '))
    pg.locator('#e-goalbox').screenshot(path=OUT+'/pb_goal.png')
    pg.click('#e-gbswap');pg.wait_for_timeout(400);print('after swap:',pg.inner_text('.gc-beast'),pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).goals[0].beast"))
    pg.click('#e-gbswap');pg.wait_for_timeout(400)
    # Home chase lanes: which beast per lane (events in beast mode)
    pg.goto(URL+'#home');pg.wait_for_timeout(400);pg.click('#h-vchase');pg.wait_for_timeout(800)
    lanes=pg.evaluate("[...document.querySelectorAll('#home-pool .plane')].map(l=>[l.dataset.ev,!!l.querySelector('.bswap'),l.querySelector('.gtv svg')?.innerHTML.includes('oeyeglow')?'orca':(l.querySelector('.bswap')?'bear':'')])")
    print('lanes:',[x for x in lanes if x[1]])
    pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem('sharkchase.v1'));s.goals.push({id:'gx',event:'50 Free',target:'28.00',by:'abc123xyz',start:'28.82',created:'2026-12-01'});localStorage.setItem('sharkchase.v1',JSON.stringify(s))}")
    pg.reload();pg.wait_for_timeout(500);print('repaired:',[(x['event'],x['by']) for x in pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).goals")])
    print(errs)
