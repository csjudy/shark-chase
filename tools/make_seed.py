import os,sys;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','tests'));from _common import *
import json
from playwright.sync_api import sync_playwright
seed=json.load(open(str(ROOT/'private'/'old_board_seed.json')))
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844});pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(1700);pg.click('#l-go');pg.wait_for_timeout(1700);pg.click('#onb-skip');pg.wait_for_timeout(200)
    pg.fill('#f-name','Sam');pg.fill('#f-birth','2012-04');pg.check('input[value=boys]');pg.click('button[type=submit]');pg.wait_for_timeout(500)
    pg.goto(URL+'#more');pg.wait_for_timeout(300);pg.set_input_files('#m-import',ROWS);pg.wait_for_timeout(500)
    pg.evaluate("""sch=>{const s=JSON.parse(localStorage.getItem('sharkchase.v1'));s.schedule=sch.schedule;s.dismissed=sch.dismissed;s.lastBackup=Date.now();s.dirty=0;localStorage.setItem('sharkchase.v1',JSON.stringify(s))}""",{'schedule':seed['schedule'],'dismissed':seed['dismissed']})
    pg.reload();pg.wait_for_timeout(600)
    st=pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1'))")
    for k in ('u','fu','by'):pass
    print('rows',len(st['rows']),'sched',len(st['schedule']),'profile',st['profile']['name'],st['profile']['target'])
    pg.goto(URL+'#meets');pg.wait_for_timeout(400);print('meets text:',pg.inner_text('#v-meets')[:160].replace('\n',' | ') if pg.locator('#v-meets').count() else '?')
    json.dump(st,open(SEED,'w'))
    print(errs)
