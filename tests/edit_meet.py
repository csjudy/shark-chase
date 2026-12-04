"""Edit a meet from the Meets tab: change fields, keep untouched text (date ranges, odd start times),
validation, cancel, delete, the calendar-import hint, and no editing on 'goals'/'view' phones."""
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
seed=json.loads(open(SEED).read())
seed['schedule']=[
  {'id':'m1','date':'Jan 16, 2027','start':'4:30 PM','meet':'v. Team C','type':'HS dual','where':'Home Pool','home':True,'url':''},
  {'id':'m2','date':'Feb 12–14, 2027','start':'','meet':'Championships','type':'HS championship','where':'','home':False,'url':''},
  {'id':'ics-abc','date':'Jan 20, 2027','start':'Warm-ups 3:45','meet':'Calendar meet','type':'','where':'Away Pool','home':False,'url':''},
  {'id':'m4','date':'Jan 25, 2027','start':'','meet':'Delete me','type':'','where':'','home':False,'url':''}]
bad=[]
def check(label,ok,got=''):
    print(('ok  ' if ok else 'FAIL'),label,got if not ok else '')
    if not ok:bad.append(label)
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.evaluate("s=>localStorage.setItem('sharkchase.v1',s)",json.dumps(seed))
    pg.goto(URL+'#meets');pg.reload();pg.wait_for_timeout(800)
    pg.check('#mt-past');pg.wait_for_timeout(200)
    M=lambda i:next(x for x in pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).schedule") if x['id']==i)
    check('tip shown',pg.is_visible('#mt-tip'))
    check('every meet is editable',pg.locator('.mt-e').count()==4,pg.locator('.mt-e').count())

    # open: fields filled from the meet
    pg.click('.mt-e[data-id=m1]');pg.wait_for_timeout(200)
    check('dialog open',pg.is_visible('#mted'))
    got=[pg.input_value(s) for s in ('#mted-date','#mted-start','#mted-name','#mted-where')]
    check('fields filled',got==['2027-01-16','16:30','v. Team C','Home Pool'],got)
    check('no calendar hint for a typed-in meet',pg.is_hidden('#mted-ics'))
    pg.screenshot(path=OUT+'/mted_dialog.png')

    # change name, start, where; date untouched
    pg.fill('#mted-name','v. Team C (Senior Night)');pg.fill('#mted-start','18:00');pg.fill('#mted-where','Lakeview HS')
    pg.click('#mted-save');pg.wait_for_timeout(400)
    m=M('m1')
    check('saved name/start/where, date text kept',(m['meet'],m['start'],m['where'],m['date'])==('v. Team C (Senior Night)','6:00 PM','Lakeview HS','Jan 16, 2027'),m)
    check('other fields kept',(m['type'],m['home'])==('HS dual',True),m)
    check('sync stamps on changed fields only',set((m.get('fu') or {}).keys())=={'meet','start','where'},m.get('fu'))
    check('dialog closed',pg.is_hidden('#mted'))
    check('list shows new name',pg.locator('.mt-e[data-id=m1]').inner_text().startswith('v. Team C (Senior Night)'))
    pg.screenshot(path=OUT+'/mted_list.png')

    # change the date, clear the start
    pg.click('.mt-e[data-id=m1]');pg.fill('#mted-date','2027-01-10');pg.fill('#mted-start','');pg.click('#mted-save');pg.wait_for_timeout(300)
    m=M('m1');check('new date, start cleared',(m['date'],m['start'])==('Jan 10, 2027',''),m)

    # validation: no name keeps the dialog open
    pg.click('.mt-e[data-id=m1]');pg.fill('#mted-name','  ');pg.click('#mted-save');pg.wait_for_timeout(200)
    check('needs a name',pg.is_visible('#mted') and 'needed' in pg.inner_text('#e-mted'),pg.inner_text('#e-mted'))
    pg.click('#mted-f [value=cancel]');pg.wait_for_timeout(200)
    check('cancel changes nothing',M('m1')['meet']=='v. Team C (Senior Night)' and pg.is_hidden('#mted'))

    # a date range stays a range when only the name changes
    pg.click('.mt-e[data-id=m2]');pg.fill('#mted-name','Sectional Championships');pg.click('#mted-save');pg.wait_for_timeout(300)
    m=M('m2');check('date range kept',(m['meet'],m['date'])==('Sectional Championships','Feb 12–14, 2027'),m)

    # calendar meet: hint shown, a start time the picker can't show is kept
    pg.click('.mt-e[data-id=ics-abc]');pg.wait_for_timeout(200)
    check('calendar hint shown',pg.is_visible('#mted-ics'))
    pg.fill('#mted-where','Away Pool, lane 3 side');pg.click('#mted-save');pg.wait_for_timeout(300)
    m=M('ics-abc');check('odd start text kept',(m['start'],m['where'])==('Warm-ups 3:45','Away Pool, lane 3 side'),m)

    # delete from the dialog
    pg.click('.mt-e[data-id=m4]');pg.click('#mted-del');pg.wait_for_timeout(300)
    ids=[x['id'] for x in pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1')).schedule")]
    check('deleted',('m4' not in ids) and len(ids)==3,ids)

    # a phone limited to goals and notes can't edit meets
    pg.goto(URL+'#more');pg.wait_for_timeout(200);pg.check('input[name=acc][value=goals]');pg.wait_for_timeout(200)
    pg.goto(URL+'#meets');pg.wait_for_timeout(300)
    check('goals phone: no edit buttons',pg.locator('.mt-e').count()==0,pg.locator('.mt-e').count())
    check('goals phone: no tip',pg.is_hidden('#mt-tip'))
    b.close()
print('failed:',bad) if bad else None
print(errs if not bad else ['checks failed'])
