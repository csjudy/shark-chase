"""The "Shark Chase has moved" page (REL-21), served from dist/ over http.
Checks: the link; in an installed app, how to get the new app and delete the old icon (REL-22); to the new site; no save box without a swimmer (or with only the sample swimmer); with a swimmer,
Save my races downloads a format-2 file with every race, goal and meet; an old app address lands on the page;
nothing overlaps or runs off the screen on a phone (390) and a computer (1280). Screenshots go to tests/out/.
Last line is [] when everything passes."""
import json,os,pathlib,threading,functools,http.server,socketserver
from playwright.sync_api import sync_playwright
ROOT=pathlib.Path(__file__).resolve().parent.parent;DIST=ROOT/'dist';OUT=ROOT/'tests'/'out';OUT.mkdir(exist_ok=True)
class Pages(http.server.SimpleHTTPRequestHandler):   # like GitHub Pages: a missing address gets 404.html
    def log_message(self,*a):pass
    def send_error(self,code,message=None,explain=None):
        if code!=404:return super().send_error(code,message,explain)
        body=(DIST/'404.html').read_bytes();self.send_response(404);self.send_header('Content-Type','text/html; charset=utf-8')
        self.send_header('Content-Length',str(len(body)));self.end_headers();self.wfile.write(body)
H=functools.partial(Pages,directory=str(DIST))
srv=socketserver.TCPServer(('127.0.0.1',0),H);threading.Thread(target=srv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{srv.server_address[1]}/'
NEW='https://swim-dad.github.io/shark-chase/'
# a made-up swimmer (TECH-09)
SAM={'v':1,'profile':{'name':'Sam','birth':'2011-04','sex':'boys','state':'none','course':'SCY','target':'A'},
  'rows':[{'id':'r1','date':'Nov 2, 2026','event':'100 Free','meet':'Fall Classic','type':'','time':'58.40','note':''},
          {'id':'r2','date':'Nov 16, 2026','event':'200 Free','meet':'Turkey Splash','type':'','time':'2:09.11','note':''}],
  'goals':[{'id':'g1','event':'100 Free','shark':'AA','target':'55.89','by':''}],
  'schedule':[{'id':'m1','date':'Dec 20, 2026','meet':'Holiday Invite'}],'dismissed':[],'tomb':{}}
bad=[]
def check(c,cond,msg):
    if not cond:bad.append(f'{c}: {msg}')
def overlaps(pg):
    return pg.evaluate("""()=>{const els=[...document.querySelectorAll('.frame,h1,.copy>p,#bring:not([hidden]),.go,.url')].filter(e=>e.offsetParent);
      const r=els.map(e=>[e,e.getBoundingClientRect()]),out=[];
      r.forEach(([e,a])=>{if(a.left<-1||a.right>innerWidth+1)out.push(e.className||e.tagName+' off screen')});
      for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i][1],b=r[j][1];
        if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1&&!r[i][0].contains(r[j][0])&&!r[j][0].contains(r[i][0]))out.push(`${r[i][0].className||r[i][0].tagName} / ${r[j][0].className||r[j][0].tagName}`)}
      return out}""")
with sync_playwright() as p:
    b=p.chromium.launch(**({'executable_path':os.environ['PW_CHROMIUM']} if os.environ.get('PW_CHROMIUM') else {}))
    for w,h,dev in ((390,844,'phone'),(1280,800,'computer')):
        for case,data in (('empty',None),('sample',{**SAM,'sample':True}),('swimmer',SAM),('app_empty',None),('app_swimmer',SAM)):
            app=case.startswith('app')
            c=f'{dev} {case}';ctx=b.new_context(viewport={'width':w,'height':h},accept_downloads=True,service_workers='block');pg=ctx.new_page()
            errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            if app:ctx.add_init_script("Object.defineProperty(navigator,'standalone',{get:()=>true})")   # an installed app (REL-22)
            if data:ctx.add_init_script(f"if(!localStorage.getItem('sharkchase.v1'))localStorage.setItem('sharkchase.v1',{json.dumps(json.dumps(data))});localStorage.setItem('sharkchase.device',JSON.stringify({{id:'dev-1',name:'Sam phone'}}))")
            pg.goto(URL+('event/100%20Free' if case=='empty' else '#event/100%20Free'));pg.wait_for_timeout(500)
            check(c,pg.locator('h1').inner_text().replace('\n',' ').upper()=='SHARK CHASE HAS MOVED','heading')
            check(c,'Keep chasing the shark at the new site.' in pg.inner_text('body'),'message')
            check(c,pg.get_attribute('#go','href')==NEW,'link to the new site')
            check(c,pg.locator('.frame svg').is_visible(),'shark art shows')
            shows=pg.locator('#bring').is_visible()
            check(c,shows==(data is SAM),f'save box visible={shows}')
            check(c,pg.locator('#oldapp').is_visible()==(case=='app_empty'),'old app note only in an installed app with nothing to save')
            if data is SAM:check(c,pg.locator('.app-only').is_visible()==app,'delete-the-old-icon step only in an installed app')
            o=overlaps(pg);check(c,not o,f'overlap {o}')
            if data is SAM:
                check(c,'Bring Sam’s races' in pg.inner_text('#bring'),'names the swimmer')
                with pg.expect_download() as d:pg.click('#save')
                dl=d.value;f=json.loads(pathlib.Path(dl.path()).read_text())
                check(c,dl.suggested_filename.startswith('shark-chase-backup-Sam-') and dl.suggested_filename.endswith('.json'),dl.suggested_filename)
                check(c,f.get('kind')=='sharkchase' and f.get('v')==2,'format 2 file')
                check(c,f['profile']['name']=='Sam' and f['rows']==SAM['rows'] and f['goals']==SAM['goals'] and f['schedule']==SAM['schedule'],'every race, goal and meet')
                check(c,f['from']['id']=='dev-1','phone id')
                check(c,pg.locator('#saved').is_visible() and 'Saved' in pg.inner_text('#save'),'saved state')
                check(c,json.loads(pg.evaluate("localStorage.getItem('sharkchase.v1')"))==SAM,'phone data untouched')
            pg.screenshot(path=str(OUT/f'moved_{dev}_{case}.png'),full_page=True)
            check(c,not errs,f'page errors {errs}');ctx.close()
    # the service worker installs and takes over (it replaces the old app's worker)
    ctx=b.new_context();pg=ctx.new_page();pg.goto(URL)
    ok=pg.evaluate("navigator.serviceWorker.ready.then(r=>!!r.active).catch(()=>false)")
    check('service worker',ok,'installs');ctx.close();b.close()
srv.shutdown();print(bad)
