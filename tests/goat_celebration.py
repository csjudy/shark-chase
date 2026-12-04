"""The GOAT celebration: the Sea Stack art with confetti (walkthrough + GOAT page), GOAT lanes in the shark chase
(purple with a gold edge, GOAT! sticker, halo, confetti burst) and the New GOAT! banner on Home, which shows once
per beaten shark on this phone and comes back when the sample is reset."""
import os,sys,json;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from _common import *
from playwright.sync_api import sync_playwright
bad=[]
def check(label,ok,got=''):
    print(('ok  ' if ok else 'FAIL'),label,'' if ok else got)
    if not ok:bad.append(label)
with sync_playwright() as p:
    b=p.chromium.launch(**CHROME);errs=[]
    pg=b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(URL);pg.wait_for_timeout(300);pg.click('#l-go');pg.wait_for_timeout(1700)
    # walkthrough: last slide is the GOAT, with confetti and fireworks
    slide=pg.locator('.onb-slide[data-k=goat]')
    check('walkthrough GOAT art has confetti and fireworks',slide.locator('.gcf').count()>=40 and slide.locator('.gfw').count()==4,slide.locator('.gcf').count())
    for _ in range(4):pg.click('#onb-next');pg.wait_for_timeout(450)
    pg.wait_for_timeout(600);pg.screenshot(path=OUT+'/goat_walkthrough.png')
    pg.click('#onb-next');pg.wait_for_timeout(300)

    pg.click('#f-sample');pg.wait_for_timeout(800)
    check('New GOAT banner on Home',pg.is_visible('#home-goat'))
    t=pg.inner_text('#ng-t');check('banner names both GOATs',t=='You beat the shark in the 50 Free and 50 Back.',t)
    pg.wait_for_timeout(3200);pg.screenshot(path=OUT+'/goat_banner.png')

    pg.click('#ng-see');pg.wait_for_timeout(500)
    check('GOAT page open',pg.is_visible('#avpage') and pg.text_content('#av-h')=='The GOAT')
    check('no beast picking on the GOAT page',pg.is_hidden('#av-choose') and pg.is_hidden('#av-other'))
    check('GOAT page headings',pg.text_content('#av-best-h')=='How to unlock' and pg.text_content('#av-pow-h')=='GOAT powers',(pg.text_content('#av-best-h'),pg.text_content('#av-pow-h')))
    check('GOAT page confetti',pg.locator('#av-art .gcf').count()>=40)
    pg.wait_for_timeout(800);pg.screenshot(path=OUT+'/goat_page.png')
    pg.click('#av-back');pg.wait_for_timeout(300)
    check('banner gone after seeing it',pg.is_hidden('#home-goat'))
    pg.reload();pg.wait_for_timeout(800)
    check('banner stays gone after reload',pg.is_hidden('#home-goat'))

    # the bear and orca pages still offer their buttons
    pg.goto(URL+'#event/100%20Free');pg.wait_for_timeout(600)
    pg.evaluate("showAv('bear')");pg.wait_for_timeout(200)
    check('bear page keeps Choose and the other beast',pg.is_visible('#av-choose') and pg.is_visible('#av-other') and pg.text_content('#av-best-h')=='Best for')
    pg.click('#av-back')

    # shark chase lanes
    pg.goto(URL+'#home');pg.wait_for_timeout(400);pg.click('#h-vchase');pg.wait_for_timeout(600)
    g=pg.locator('#home-pool .plane.goat')
    evs=[g.nth(i).get_attribute('data-ev') for i in range(g.count())]
    check('GOAT lanes styled',sorted(evs)==['50 Back','50 Free'],evs)
    check('GOAT! sticker on GOAT lanes only',pg.locator('#home-pool .gstk').count()==2)
    check('halo and speed lines',pg.locator('#home-pool .ghalo').count()==2 and pg.locator('#home-pool .spd').count()==6)
    check('confetti burst',pg.locator('#home-pool .plane.goat .conf').count()==48,pg.locator('#home-pool .plane.goat .conf').count())
    check('beast lane not purple',pg.locator('#home-pool .plane[data-ev="100 Free"]').get_attribute('class')=='plane')
    pg.wait_for_timeout(2600);pg.screenshot(path=OUT+'/goat_lanes.png')
    pg.goto(URL+'#event/50%20Free');pg.wait_for_timeout(2600)
    check('event page GOAT lane',pg.locator('#e-pool .plane.goat .gstk').count()==1)
    pg.locator('#e-chase').screenshot(path=OUT+'/goat_event_lane.png')

    # reset sample: the banner comes back
    pg.goto(URL+'#home');pg.wait_for_timeout(300);pg.click('#sb-reset');pg.wait_for_timeout(600)
    check('banner back after Reset sample',pg.is_visible('#home-goat'))
    pg.click('#ng-x');pg.wait_for_timeout(200);check('dismiss hides it',pg.is_hidden('#home-goat'))

    # reduced motion: no burst, everything still visible
    rm=b.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
    rm.goto(URL);rm.evaluate("s=>localStorage.setItem('sharkchase.v1',s)",json.dumps(pg.evaluate("JSON.parse(localStorage.getItem('sharkchase.v1'))")))
    rm.goto(URL+'#event/50%20Free');rm.reload();rm.wait_for_timeout(800)
    check('reduced motion: GOAT lane still, no confetti burst',rm.locator('#e-pool .ppack.still').count()==1 and rm.locator('#e-pool .conf').count()==0)
    b.close()
print('failed:',bad) if bad else None
print(errs if not bad else ['checks failed'])
