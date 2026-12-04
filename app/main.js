// ================= main app: home, add races, races list, more =================
const ORDER=['50 Free','100 Free','200 Free','500 Free','1000 Free','1650 Free','50 Back','100 Back','200 Back','50 Breast','100 Breast','200 Breast','50 Fly','100 Fly','200 Fly','100 IM','200 IM','400 IM'];
const RELAYS=['200 FR-R (Split)','200 FR-R (Anchor)','200 MED-R (Back)','200 MED-R (Breast)','200 MED-R (Fly)','200 MED-R (Free)','200 MED-R (Anchor)','400 FR-R (Split)','400 FR-R (Anchor)','100 FR-R (Split)','100 FR-R (Anchor)','100 MED-R (Back)','100 MED-R (Breast)','100 MED-R (Fly)','100 MED-R (Free)','100 MED-R (Anchor)','400 MED-R (Back)','400 MED-R (Breast)','400 MED-R (Fly)','400 MED-R (Free)'];
const VIEWS=['home','add','races','meets','more','event'],DAY=864e5,MON=Object.fromEntries(MN.map((m,i)=>[m,i]));
const secs=t=>{const m=String(t??'').trim().match(/^(?:(\d+):)?(\d{1,2}\.\d{2})$/);return m?(m[1]?+m[1]*60:0)+ +m[2]:null};
const fmt=s=>{if(s==null)return'—';s=Math.round(s*100)/100;const m=Math.floor(s/60),r=(s-m*60).toFixed(2);return m?m+':'+r.padStart(5,'0'):r};
const gapTxt=s=>(Math.round(Math.abs(s)*100)/100).toFixed(2)+'s';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>'r'+Math.random().toString(36).slice(2,9);
const cap=x=>x[0].toUpperCase()+x.slice(1,3).toLowerCase();
const isoToday=()=>`${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,'0')}-${String(today.getDate()).padStart(2,'0')}`;
function pdate(d){d=String(d||'').trim();let m;
  if(m=d.match(/^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/)){const t=Date.UTC(+m[3],MON[m[1]],+m[2]);return{t,lo:t,hi:t}}
  if(m=d.match(/^([A-Z][a-z]{2}) (\d{1,2})\s*[–-]\s*([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/)){const lo=Date.UTC(+m[5],MON[m[1]],+m[2]);return{t:lo,lo,hi:Date.UTC(+m[5],MON[m[3]],+m[4])}}
  if(m=d.match(/^([A-Z][a-z]{2}) (\d{1,2})\s*[–-]\s*(\d{1,2}), (\d{4})$/)){const lo=Date.UTC(+m[4],MON[m[1]],+m[2]);return{t:lo,lo,hi:Date.UTC(+m[4],MON[m[1]],+m[3])}}
  if(m=d.match(/^([A-Z][a-z]{2}) (\d{4})$/)){const lo=Date.UTC(+m[2],MON[m[1]],1);return{t:lo+14*DAY,lo,hi:Date.UTC(+m[2],MON[m[1]]+1,0)}}
  return null}
function normDate(s){s=String(s||'').trim();if(!s)return'';let m;
  if(m=s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))return`${MN[+m[2]-1]} ${+m[3]}, ${m[1]}`;
  if(m=s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})$/)){const y=m[3].length==2?'20'+m[3]:m[3];return`${MN[+m[1]-1]} ${+m[2]}, ${y}`}
  if(m=s.match(/^([A-Za-z]{3})[a-z]*\.? (\d{1,2})\s*[–-]\s*([A-Za-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})$/))return`${cap(m[1])} ${+m[2]}–${cap(m[3])} ${+m[4]}, ${m[5]}`;
  if(m=s.match(/^([A-Za-z]{3})[a-z]*\.? (\d{1,2})\s*[–-]\s*(\d{1,2}),? (\d{4})$/))return`${cap(m[1])} ${+m[2]}–${+m[3]}, ${m[4]}`;
  if(m=s.match(/^([A-Za-z]{3})[a-z]*\.? (\d{1,2}),? (\d{4})$/))return`${cap(m[1])} ${+m[2]}, ${m[3]}`;
  if(m=s.match(/^([A-Za-z]{3})[a-z]* (\d{4})$/))return`${cap(m[1])} ${m[2]}`;return s}
const txtToIso=t=>{const d=pdate(t);return d?new Date(d.lo).toISOString().slice(0,10):''};
const shortDate=t=>{const d=new Date(t);return`${MN[d.getUTCMonth()]} ${d.getUTCDate()}`};
function normEvent(s){s=String(s||'').trim();if(ORDER.includes(s)||RELAYS.includes(s))return s;
  const rel=/relay|-R\b/i.test(s);const d=(s.match(/\b(25|50|100|200|400|500|1000|1650)\b/)||[])[1];
  const st=/medley|\bIM\b/i.test(s)&&!rel?'IM':/free|\bFR\b/i.test(s)?'Free':/back|\bBK\b/i.test(s)?'Back':/breast|\bBR\b/i.test(s)?'Breast':/fly|butter|\bFL\b/i.test(s)?'Fly':'';
  if(rel){const med=/medley|MED/i.test(s);const leg=/anchor/i.test(s)?'Anchor':'Split';return med?`${d||200} MED-R (${st&&st!=='IM'?st:'Breast'})`:`${d||200} FR-R (${leg})`}
  return d&&st?`${d} ${st}`:s}
const raceTime=v=>{const u=String(v||'').trim().toUpperCase();if(/^(DQ|NS|DNF|SCR)$/.test(u))return{ok:true,t:u};const n=normTime(v);return n.t?n:{ok:false,t:''}};
const isRelay=e=>RELAYS.includes(e)||/^\d+ (FR|MED)-R \((Split|Anchor|Back|Breast|Fly|Free)\)$/.test(e);
const isEvent=e=>ORDER.includes(e)||isRelay(e);

// ----- state -----
let S=null,TAB='home',RECENT=[],PENDING=null,EDIT=null,PREV=[];
const P=()=>S.profile;
function persist(){if(!save(S))toast('This browser blocked saving. Turn off private browsing, then try again.')}
function commit(fn,msg,undoable){const snap=JSON.stringify({rows:S.rows,goals:S.goals||[],schedule:S.schedule||[],dismissed:S.dismissed||[]}),before=snapCols();
  fn();stamp(before);S.dirty=(S.dirty||0)+1;persist();renderAll();
  toast(msg,undoable?()=>{const b2=snapCols();Object.assign(S,JSON.parse(snap));stamp(b2);persist();renderAll();toast('Undone')}:null)}
let tt;function toast(m,undo){$('t-msg').textContent=m;$('t-undo').hidden=!undo;$('t-undo').onclick=()=>{$('toast').hidden=true;undo&&undo()};$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>$('toast').hidden=true,undo?6500:3500)}
const D=()=>S.rows.map(r=>({...r,d:pdate(r.date),s:secs(r.time),relay:isRelay(r.event)}));
const good=(rows,ev)=>rows.filter(r=>r.event===ev&&r.s!=null&&r.d);
const bestOf=a=>a.length?a.reduce((m,r)=>r.s<m.s||(r.s===m.s&&r.d.t<m.d.t)?r:m):null;
const latestOf=a=>a.length?a.reduce((m,r)=>r.d.t>=m.d.t?r:m):null;
const ageNow=()=>ageAt(P().birth,T),agNow=()=>agFor(ageNow());
function sectCut(ev){const p=P();return p.state==='ny'&&NYSECT[p.sex]?{t:NYSECT[p.sex][ev],label:'NY Sectionals'}:{}}
function stateCut(ev){const p=P();if(p.state==='ny')return{t:NYSPHSAA[p.sex]?.[ev],label:'NY state cut'};if(p.state==='custom'&&p.customCuts)return{t:p.customCuts.cuts[ev],label:p.customCuts.label};return{}}
// a shark is a time standard (USA level, Sectionals, state, a set you added) or your own time
function sharkTime(ev,key,ag=agNow()){const p=P();
  if(LEVELS.includes(key)){const u=usaCut(p.sex,ag,ev,key);return u?{s:secs(u),t:u,label:`USA ${key}`}:null}
  if(key==='sect'){const c=sectCut(ev);return c.t?{s:secs(c.t),t:c.t,label:'NY Sectionals'}:null}
  if(key==='state'){const c=stateCut(ev);return c.t?{s:secs(c.t),t:c.t,label:c.label}:null}
  if(/^c:/.test(key||'')){const c=csFind(p.sharks,key);return c&&c.cuts[ev]?{s:secs(c.cuts[ev]),t:c.cuts[ev],label:c.label}:null}
  return null}
function sharkOpts(ev){const o=[];LEVELS.forEach(l=>{const x=sharkTime(ev,l);if(x)o.push({key:l,...x})});
  ['sect','state'].forEach(k=>{const x=sharkTime(ev,k);if(x)o.push({key:k,...x})});
  (P().sharks||[]).forEach(c=>{const x=sharkTime(ev,'c:'+c.id);if(x)o.push({key:'c:'+c.id,...x})});return o}
const goalOf=ev=>(S&&S.goals||[]).find(g=>g.event===ev);
const pctFor=ev=>+(goalOf(ev)?.beastPct)||+P().beastPct||3;
function target(ev,ag=agNow()){const p=P(),g=goalOf(ev);
  if(g){const x=g.shark&&g.shark!=='time'?sharkTime(ev,g.shark,ag):null;if(x)return{s:x.s,label:x.label};const s=secs(g.target);if(s)return{s,label:'your goal'}}
  if(p.target==='state'){const c=stateCut(ev);if(c.t)return{s:secs(c.t),label:c.label}}
  if(p.target==='sect'){const c=sectCut(ev);if(c.t)return{s:secs(c.t),label:c.label}}
  const cs=customShark(p);if(cs&&cs.cuts[ev])return{s:secs(cs.cuts[ev]),label:cs.label};
  const lv=/^(state|sect)$|^c:/.test(p.target)?'B':p.target,u=usaCut(p.sex,ag,ev,lv);return u?{s:secs(u),label:`USA ${lv}`}:null}
function levelOf(ev,s,ag=agNow()){let got='';LEVELS.forEach(l=>{const u=usaCut(P().sex,ag,ev,l);if(u&&s<=secs(u))got=l});return got}
function statusOf(ev,b){const t=target(ev);if(!t||!b)return{k:'none'};const gap=b.s-t.s,pct=gap/t.s*100;
  return{k:gap<=0?'goat':pct<=pctFor(ev)?'beast':'shark',gap,pct,t}}
const evsWith=rows=>{const h=new Set(rows.filter(r=>!r.relay&&r.s!=null&&r.d).map(r=>r.event));return ORDER.filter(e=>h.has(e)).concat([...h].filter(e=>!ORDER.includes(e)))};
const FIN='<svg class="fin" viewBox="0 0 60 40" aria-hidden="true"><path d="M2 24 C14 14 30 12 44 16 L52 6 L54 18 C57 19 59 21 59 24 C52 30 30 32 14 30 L4 36 L7 27 Z" fill="#5f768b" stroke="#0a1220" stroke-width="2.5" stroke-linejoin="round"/><circle cx="48" cy="22" r="2" fill="#0a1220"/></svg>';

// ----- home -----
function renderHome(){const rows=D(),p=P(),evs=evsWith(rows);
  $('h-home').textContent=`Hi ${p.name}`;
  $('home-empty').hidden=!!evs.length;$('cards').innerHTML='';$('home-chips').innerHTML='';
  const st=evs.map(ev=>{const a=good(rows,ev);return{ev,a,b:bestOf(a),l:latestOf(a)}}).map(o=>({...o,x:statusOf(o.ev,o.b)}));
  const goats=st.filter(o=>o.x.k==='goat').length,beasts=st.filter(o=>o.x.k==='beast').length;
  const lastT=Math.max(...rows.filter(r=>r.d).map(r=>r.d.t),0);
  $('home-line').textContent=!evs.length?'Let\'s get some race times in.':goats?`You're ahead of the shark in ${goats} event${goats>1?'s':''}. Keep it up.`:beasts?`The shark is within reach in ${beasts} event${beasts>1?'s':''}.`:'Every swim gets you closer. Here\'s where the shark is.';
  if(evs.length){const ch=[[`${evs.length} event${evs.length>1?'s':''}`,''],[`${rows.filter(r=>r.s!=null).length} swims`,'']];
    if(goats)ch.push([`${goats} GOAT`,'st-goat']);if(beasts)ch.push([`${beasts} beast mode`,'st-beast']);
    if(lastT)ch.push([`Last meet ${shortDate(lastT)}`,'']);
    $('home-chips').innerHTML=ch.map(([t,c])=>`<span class="chip ${c}">${esc(t)}</span>`).join('')}
  const nb=nextBday(p.birth),na=ageAt(p.birth,nb),days=Math.round((nb-T)/DAY);
  $('home-bday').hidden=!(agFor(na)!==agNow()&&days<=120);
  if(!$('home-bday').hidden)$('home-bday').textContent=`${p.name} turns ${na} in ${MN[new Date(nb).getUTCMonth()]} and moves up to ${agFor(na)}. The shark gets faster then, so times that beat it now may not later.`;
  const cutoff=T-365*DAY,recent=st.filter(o=>o.l.d.t>=cutoff),older=st.filter(o=>o.l.d.t<cutoff);
  let olderBox=null;if(older.length){olderBox=document.createElement('details');olderBox.className='older';olderBox.innerHTML=`<summary>Older events (${older.length}) · not swum in the last year</summary><div class="cards"></div>`}
  [...recent,...older].forEach(o=>{const{ev,a,b,l,x}=o,c=document.createElement('article');c.className='card st-'+x.k;c.tabIndex=0;c.dataset.ev=ev;c.setAttribute('role','link');c.setAttribute('aria-label',`${ev}: open details`);
    const prev=bestOf(a.filter(r=>r!==l&&r.d.t<=l.d.t));
    let last;if(a.length===1)last='First swim in this event. The next one shows if you\'re getting faster.';
    else if(l===b&&prev)last=`<span class="up">Latest swim was a new best!</span> ${gapTxt(prev.s-b.s)} faster than before.`;
    else{const d=l.s-b.s;last=`Latest: <b>${fmt(l.s)}</b> on ${shortDate(l.d.t)}. ${d<.005?'Tied your best.':`<span class="down">${gapTxt(d)} off your best.</span>`}`}
    let pos,gap,badge='';
    if(x.k==='goat'){pos=90;gap=`You beat the shark by <span class="num">${gapTxt(x.gap)}</span>.`;badge='<span class="c-badge st-goat">GOAT</span>'}
    else if(x.k==='beast'){pos=88-Math.min(x.pct,10)*6.8;gap=`Beast mode: just <span class="num">${gapTxt(x.gap)}</span> to catch the shark.`;badge='<span class="c-badge st-beast">Beast mode</span>'}
    else if(x.k==='shark'){pos=88-Math.min(x.pct,10)*6.8;gap=`The shark is <span class="num">${gapTxt(x.gap)}</span> ahead.`}
    else gap='No shark time for this event in this age group yet.';
    const lv=levelOf(ev,b.s);
    c.innerHTML=`<div class="c-top"><h3 class="c-ev">${esc(ev)}</h3>${badge}</div>
      <p class="c-best">${fmt(b.s)}<small>Best · ${esc(b.date)} · ${esc(b.meet)}</small></p>
      ${x.k!=='none'?`<div class="lane" role="img" aria-label="${x.k==='goat'?'Ahead of the shark':'Shark ahead by '+gapTxt(x.gap)}"><span class="fin" style="left:${x.k==='goat'?72:90}%">${FIN}</span><span class="me" style="left:${Math.max(8,pos)}%"></span></div>`:''}
      <p class="c-gap">${gap}</p>${x.t?`<p class="c-std">Shark: ${fmt(x.t.s)} (${esc(x.t.label)})${lv?` · Your best is a USA ${lv} time`:''}</p>`:''}
      <p class="c-last">${last}</p>${(()=>{const gl=goalFor(ev);if(!gl)return'';const q=goalProgress(gl,b);return`<div class="c-goal"><span>${q.hit?'Goal hit!':`Goal ${esc(gl.target)} by ${esc(normDate(gl.by).replace(/, \d{4}$/,''))}`}</span><div class="gbar"><i style="width:${Math.round(q.prog*100)}%"></i></div></div>`})()}${l.d.t<cutoff?`<p class="c-old">Last swum ${esc(l.date)}</p>`:''}`;
    (l.d.t<cutoff?olderBox.querySelector('.cards'):$('cards')).append(c)});
  if(olderBox)$('cards').after(olderBox);document.querySelectorAll('#v-home .older').forEach(d=>d!==olderBox&&d.remove());
  const ck=checks().length;$('home-chk').hidden=!ck;if(ck)$('home-chk').textContent=`${ck} thing${ck>1?'s':''} to check in your races. Tap to review.`;
  const chase=$('h-vchase').getAttribute('aria-pressed')==='true',strv=$('h-vstr').getAttribute('aria-pressed')==='true';$('cards').hidden=chase||strv;$('home-pool').hidden=!chase;$('home-str').hidden=!strv;document.querySelectorAll('#v-home .older').forEach(d=>d.hidden=chase||strv);if(strv)renderStrengths(rows,st);
  backupNotice();goatNotice(st);
  if(chase)renderPool($('home-pool'),st.filter(o=>o.x.t&&o.l.d.t>=cutoff).map(o=>({e:o.ev,p:o.b,t:o.x.t})));else stopPool();
  $('home-seg').hidden=!evs.length;
  $('home-std').textContent=evs.length?`Each event's shark is its goal. Events without a goal use ${SHARKFALL(p)} for ${agNow()} ${p.sex}. Set a goal on any event to pick its shark and beast.`:''}

// ----- New GOAT! banner on Home: once per beaten shark, per phone (a faster shark beaten later counts again) -----
const GKEY='sharkchase.goats';let NEWGOATS=[];
const goatsSeen=()=>{try{return JSON.parse(localStorage.getItem(GKEY))||{}}catch(x){return{}}};
function goatNotice(st){const seen=goatsSeen();NEWGOATS=st.filter(o=>o.x.k==='goat'&&seen[o.ev]!==o.x.t.s);
  $('home-goat').hidden=!NEWGOATS.length;if(!NEWGOATS.length)return;const n=NEWGOATS.map(o=>o.ev);
  $('ng-t').textContent=n.length===1?`You beat the shark in the ${n[0]} at ${NEWGOATS[0].b.meet}.`:`You beat the shark in the ${n.slice(0,-1).join(', ')} and ${n[n.length-1]}.`}
function goatsDone(){const seen=goatsSeen();NEWGOATS.forEach(o=>seen[o.ev]=o.x.t.s);try{localStorage.setItem(GKEY,JSON.stringify(seen))}catch(x){}$('home-goat').hidden=true}
$('ng-see').addEventListener('click',()=>{const g=NEWGOATS.slice();goatsDone();showCel(g)});

// ----- See the GOAT: a celebration page. One new GOAT shows it big with the next shark to chase;
// two or more show a card for each. "Chase" opens that event's goal planner with the next shark picked. -----
let NEXT=null; // {ev,key,set}: the shark to pre-pick in the goal planner
function nextShark(ev,s){return sharkOpts(ev).filter(o=>o.s<s-.004).sort((a,b)=>b.s-a.s)[0]||null}
const SAYS=['You worked for this. Enjoy it. Then go find a faster shark.','Greatest of all time. For now. The next shark is already circling.','That\'s what all those early practices were for.'];
function chase(ev){const n=nextShark(ev,bestOf(good(D(),ev)).s);NEXT={ev,key:n?n.key:'time'};closeCel();location.hash=evHash(ev);
  setTimeout(()=>{const p=$('e-planner');p&&!p.hidden&&p.scrollIntoView({block:'start'})},60)}
function showCel(list){if(!list.length)return;const one=list.length===1,o=list[0],nums=['','one','two','three','four','five','six'];
  $('gc-stamp').hidden=one;$('gc-stamp').innerHTML=one?'':`${list.length} new<br>GOATs!`;
  $('gc-eye').hidden=!one;$('gc-time').hidden=!one;$('gc-say').hidden=!one;$('gc-next').hidden=!one;$('gc-go').hidden=!one;
  $('gc-cards').hidden=one;$('gc-dots').hidden=one;
  if(one){const n=nextShark(o.ev,o.b.s);
    $('gc-eye').textContent=`${o.ev} · ${o.b.meet}`;$('gc-h').textContent='You\'re the GOAT!';
    $('gc-time').innerHTML=`<b>${esc(fmt(o.b.s))}</b> ${esc(gapTxt(-o.x.gap))} faster than your shark (${esc(o.x.t.label)} ${esc(fmt(o.x.t.s))}).`;
    $('gc-say').textContent=SAYS[o.ev.length%SAYS.length];
    $('gc-next').innerHTML=n?`<p class="gn-k">Next shark</p><p class="gn-t">${esc(n.t)}</p><p class="gn-l">${esc(n.label)} · ${esc(gapTxt(o.b.s-n.s))} to go</p>`:
      `<p class="gn-k">Next shark</p><p class="gn-l">You've beaten every cut we have for the ${esc(o.ev)}. Pick your own time next.</p>`;
    $('gc-go').textContent=n?'Chase the next shark ›':'Set your own time ›';$('gc-go').onclick=()=>chase(o.ev)}
  else{$('gc-h').textContent=`Rare air, ${P().name}.`;
    $('gc-say').hidden=false;$('gc-say').textContent=`Most swimmers never catch their shark. You caught ${nums[list.length]||list.length}.`;
    $('gc-cards').innerHTML=list.map(g=>{const n=nextShark(g.ev,g.b.s);return`<div class="gcard"><p class="gk-top"><b>${esc(g.ev)}</b><b class="gk-t">${esc(fmt(g.b.s))}</b></p>
      <p class="gk-m">Beat ${esc(g.x.t.label)} by ${esc(gapTxt(-g.x.gap))}</p><p class="gk-n"><b>Next:</b> ${n?`${esc(n.label)} ${esc(n.t)} · ${esc(gapTxt(g.b.s-n.s))} to go`:'your own time'}</p>
      <button type="button" class="gc-go edit-only" data-ev="${esc(g.ev)}">Set my next goal ›</button></div>`}).join('');
    $('gc-dots').innerHTML=list.map((_,i)=>`<i${i?'':' class="on"'}></i>`).join('');
    $('gc-cards').querySelectorAll('.gc-go').forEach(b=>b.onclick=()=>chase(b.dataset.ev))}
  const c=$('gcel');c.hidden=false;c.scrollTop=0;$('gc-cards').scrollLeft=0;document.body.style.overflow='hidden';$('gc-h').focus({preventScroll:true})}
function closeCel(){$('gcel').hidden=true;document.body.style.overflow=''}
$('gc-x').addEventListener('click',closeCel);$('gc-home').addEventListener('click',()=>{closeCel();location.hash='home'});
$('gc-cards').addEventListener('scroll',()=>{const c=$('gc-cards'),w=c.firstElementChild?c.firstElementChild.offsetWidth+12:1,i=Math.round(c.scrollLeft/w);
  [...$('gc-dots').children].forEach((d,j)=>d.classList.toggle('on',j===i))},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('gcel').hidden)closeCel()});
$('ng-x').addEventListener('click',goatsDone);

// ----- computer layout (1024px and wider): the app bar becomes a sidebar with the tabs, next meet and sample bar -----
const WIDE=matchMedia('(min-width:1024px)');
function sideNext(){const m=upcomingMeets()[0],el=$('side-next');el.hidden=!m;if(!m)return;const d=Math.round((m.t-T)/DAY);
  el.innerHTML=`<p class="sn-k">Next meet</p><p class="sn-m">${esc(m.meet)}</p><p class="sn-d">${esc(shortDate(m.t))}${m.start?' · '+esc(m.start):''} · ${d<=0?'today':d===1?'tomorrow':`in ${d} days`}</p>`}
WIDE.addEventListener('change',()=>{if(S&&!$('main').hidden)renderAll()});

// ----- add one -----
const evOptions=sel=>`<optgroup label="Individual">${ORDER.map(e=>`<option${e===sel?' selected':''}>${e}</option>`).join('')}</optgroup><optgroup label="Relay splits">${RELAYS.map(e=>`<option${e===sel?' selected':''}>${e}</option>`).join('')}</optgroup>`;
function meetsList(){const m=[...new Set(S.rows.slice().reverse().map(r=>r.meet).filter(Boolean))];$('meets').innerHTML=m.slice(0,40).map(x=>`<option value="${esc(x)}">`).join('')}
function findDupe(row,rows=D()){const d=pdate(row.date);return rows.find(r=>r.event===row.event&&r.time===row.time&&r.d&&d&&r.d.lo<=d.hi&&d.lo<=r.d.hi&&r.id!==row.id)}
function addOne(force){const date=$('a-date').value,ev=$('a-ev').value,tm=raceTime($('a-time').value),meet=$('a-meet').value.trim();
  $('e-a-time').textContent='';$('e-a-meet').textContent='';let ok=true;
  if(!tm.ok){$('e-a-time').textContent='Type the time like 1:05.20, or seconds like 27.40. DQ and NS work too.';ok=false}
  if(!meet){$('e-a-meet').textContent='Add the meet name. It groups races together.';ok=false}
  if(!date){ok=false;$('a-date').focus()}
  if(!ok)return;
  const row={id:uid(),date:normDate(date),event:ev,meet,time:tm.t,note:$('a-note').value.trim()};
  const dup=findDupe(row);
  if(dup&&!force){PENDING=row;$('a-dupe').hidden=false;$('a-dupe').innerHTML=`Looks like this is already here: <b>${esc(dup.event)} ${esc(dup.time)}</b> at ${esc(dup.meet)} (${esc(dup.date)}).<br><button type="button" id="a-anyway">Add it anyway</button><button type="button" id="a-skip">Don't add</button>`;
    $('a-anyway').onclick=()=>addOne(true);$('a-skip').onclick=()=>{$('a-dupe').hidden=true;PENDING=null;$('a-time').value='';$('a-time').focus()};return}
  $('a-dupe').hidden=true;
  const s=secs(row.time),pb=bestOf(good(D(),ev));
  commit(()=>{S.rows.push(row);RECENT.unshift(row.id)},s!=null&&pb&&s<pb.s&&!RELAYS.includes(ev)?`New best in ${ev}! ${gapTxt(pb.s-s)} faster.`:`Added ${ev} ${row.time}.`,true);
  $('a-time').value='';$('a-note').value='';$('a-time').focus()}
function renderRecent(){const rs=RECENT.map(id=>S.rows.find(r=>r.id===id)).filter(Boolean).slice(0,8);
  $('a-recent').innerHTML=rs.length?`<p class="ja-h">Just added</p>`+rs.map(r=>`<div class="ja-row"><span>${esc(r.event)} <span class="opt">· ${esc(r.meet)}</span></span><b>${esc(r.time)}</b></div>`).join(''):''}

// ----- paste -----
function parseBulk(text,meet,date){const out=[];let cols=null;
  const dateRe=/((?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.? \d{1,2}(?:\s*[–-]\s*\d{1,2})?,? \d{4}|\d{1,2}\/\d{1,2}\/\d{2,4}|\d{4}-\d{2}-\d{2})/i;
  const timeRe=/(?:^|\s)(\d{1,2}:\d{2}[.:]\d{2}|\d{1,2}\.\d{2}|DQ|NS|DNF|SCR)(?=\s|$|[A-Za-z])/gi;
  const evRe=/\b(25|50|100|200|400|500|1000|1650)\s*(?:Y|yd|yds|yard|yards|SCY|M)?\.?\s*(freestyle relay|medley relay|free relay|freestyle|free|fr|backstroke|back|bk|breaststroke|breast|br|butterfly|fly|fl|individual medley|im)\b/i;
  text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).forEach(l=>{
    const tabs=l.split('\t');if(tabs.length>=4&&/date/i.test(tabs[0])&&tabs.some(t=>/^time$/i.test(t.trim()))){cols=tabs.map(t=>t.trim().toLowerCase());return}
    if(tabs.length>=4&&!evRe.test(tabs[0])){const c=n=>{const i=cols?cols.findIndex(h=>h.includes(n)):-1;return i>=0?tabs[i]:undefined};
      out.push(cols?{date:c('date'),event:c('event'),meet:c('match')??c('meet'),time:c('time'),note:c('note')||c('flag')||''}:tabs.length>=6?{date:tabs[0],event:tabs[1],meet:tabs[2],time:tabs[4],note:tabs[5]||''}:{date:tabs[0],event:tabs[1],meet:tabs[2],time:tabs[3],note:tabs[4]||''});return}
    const em=l.match(evRe),tms=[...l.matchAll(timeRe)].map(m=>m[1]),dm=l.match(dateRe);
    if(!em||!tms.length){if(dm){date=normDate(dm[1]);const rest=l.replace(dm[0],'').replace(/[–-]\s*$/,'').trim();if(rest.length>3)meet=rest}else if(!/^(event|time|place|swimmer|name|best|course)\b/i.test(l))meet=l;return}
    let rest=l.replace(em[0],'');tms.forEach(t=>rest=rest.replace(t,''));if(dm)rest=rest.replace(dm[0],'');rest=rest.replace(/\s{2,}|\t/g,' ').replace(/^[\s·|,-]+|[\s·|,-]+$/g,'').trim();
    const rel=/relay/i.test(em[2]);
    out.push({date:dm?normDate(dm[1]):date,event:rel?(/medley/i.test(em[2])?'200 MED-R (Breast)':'200 FR-R (Split)'):em[1]+' '+em[2],meet:rest.length>3&&/[a-z]{3}/i.test(rest)?rest:meet,time:tms[tms.length-1],note:''})});
  return out}
function prepRow(r){const tm=raceTime(r.time),row={id:uid(),date:normDate(r.date),event:normEvent(r.event),meet:String(r.meet||'').trim(),time:tm.ok?tm.t:String(r.time||'').trim(),note:String(r.note||'').trim()};
  const probs=[];if(!pdate(row.date))probs.push('date');if(!isEvent(row.event))probs.push('event');if(!tm.ok)probs.push('time');if(!row.meet)probs.push('meet');return{row,probs}}
function classify(){const rows=D(),seen=[];PREV.forEach(p=>{const q=prepRow(p.row);p.row={...q.row,id:p.row.id};p.probs=q.probs;
  p.dup=!p.probs.length&&(findDupe(p.row,rows)||seen.find(r=>r.event===p.row.event&&r.time===p.row.time&&r.date===p.row.date));
  if(!p.probs.length)seen.push(p.row);if(p.on==null)p.on=!p.probs.length&&!p.dup;if(p.probs.length)p.on=false})}
function renderPrev(){classify();const n=PREV.filter(p=>p.on).length,dups=PREV.filter(p=>p.dup).length,fix=PREV.filter(p=>p.probs.length).length;
  $('b-sum').textContent=`Found ${PREV.length} swim${PREV.length>1?'s':''}`+(dups?` · ${dups} already here`:'')+(fix?` · ${fix} to fix`:'');
  $('b-rows').innerHTML=PREV.map((p,i)=>{const r=p.row,k=p.probs.length?'fix':p.on?'':'skip';
    return`<div class="pv ${k}" data-i="${i}"><input type="checkbox" aria-label="Add this swim" ${p.on?'checked':''} ${p.probs.length?'disabled':''}>
      <div class="pv-main"><select data-k="event" aria-label="Event">${isEvent(r.event)?'':`<option selected>${esc(r.event||'Pick event')}</option>`}${evOptions(r.event)}</select>
      <input data-k="time" value="${esc(r.time)}" aria-label="Time" inputmode="decimal">
      <input data-k="meet" class="wide" value="${esc(r.meet)}" aria-label="Meet" placeholder="Meet name" list="meets">
      <input data-k="date" class="wide" value="${esc(r.date)}" aria-label="Date" placeholder="Jan 31, 2026"></div>
      <p class="pv-st">${p.probs.length?'Fix the '+p.probs.join(', ')+' to add this one.':p.dup?'Already here, so it\'s skipped. Tick it to add anyway.':'New'}</p></div>`}).join('');
  $('b-add').textContent=n?`Add ${n} swim${n>1?'s':''}`:'Nothing selected';$('b-add').disabled=!n;$('b-prev').hidden=false}
// ----- races list -----
function renderRaces(){const rows=D(),f=$('r-ev').value,q=$('r-q').value.trim().toLowerCase();
  const evs=[...new Set(rows.map(r=>r.event))].sort((a,b)=>(ORDER.indexOf(a)+1||99+RELAYS.indexOf(a))-(ORDER.indexOf(b)+1||99+RELAYS.indexOf(b)));
  $('r-ev').innerHTML=`<option value="">All events</option>`+evs.map(e=>`<option${e===f?' selected':''}>${esc(e)}</option>`).join('');
  const bestIds=new Set(evsWith(rows).map(ev=>bestOf(good(rows,ev))?.id));
  const ck=checks(),why=new Map();ck.forEach(c=>why.set(c.r.id,(why.get(c.r.id)?why.get(c.r.id)+' ':'')+c.why));
  $('r-chk').hidden=!ck.length&&!CHKONLY;$('r-chk').textContent=CHKONLY?'Show all races':`${ck.length} thing${ck.length>1?'s':''} to check`;$('r-chk').classList.toggle('on',CHKONLY);
  if(CHKONLY&&!ck.length)CHKONLY=false;
  const list=rows.filter(r=>(!f||r.event===f)&&(!q||r.meet.toLowerCase().includes(q))&&(!CHKONLY||why.has(r.id)));
  $('r-count').textContent=rows.length?`${list.length} of ${rows.length} races. Tap one to change or delete it.`:'';
  const groups=new Map();list.forEach(r=>{const k=(r.d?r.d.t:0)+'|'+r.meet;if(!groups.has(k))groups.set(k,[]);groups.get(k).push(r)});
  const ks=[...groups.keys()].sort((a,b)=>+b.split('|')[0]-+a.split('|')[0]);
  $('r-list').innerHTML=!rows.length?'<div class="empty"><p>No races yet.</p><a class="btn pri full-only" href="#add">Add race times</a></div>':!list.length?'<p class="hint">No races match.</p>':ks.map(k=>{const g=groups.get(k).sort((a,b)=>(ORDER.indexOf(a.event)+1||99)-(ORDER.indexOf(b.event)+1||99));
    return`<div class="meet"><div class="meet-h"><b>${esc(g[0].meet||'No meet name')}</b><span>${esc(g[0].date)}</span></div>`+g.map(r=>`<button type="button" class="race${why.has(r.id)?' flag':''}" data-id="${r.id}"><span class="ev">${esc(r.event)}${r.note?`<span class="nt">${esc(r.note)}</span>`:''}${CHKONLY&&why.has(r.id)?`<span class="why">${esc(why.get(r.id))}</span>`:''}</span>${bestIds.has(r.id)?'<span class="tag">Best</span>':''}<span class="tm">${esc(r.time)}</span></button>${CHKONLY&&why.has(r.id)?`<button type="button" class="okbtn full-only" data-ok="${r.id}">Looks fine, stop flagging it</button>`:''}`).join('')+'</div>'}).join('')}
function openEdit(id){const r=S.rows.find(x=>x.id===id);if(!r)return;EDIT=id;
  $('ed-date').value=txtToIso(r.date);$('ed-ev').innerHTML=(isEvent(r.event)?'':`<option selected>${esc(r.event)}</option>`)+evOptions(r.event);
  $('ed-time').value=r.time;$('ed-meet').value=r.meet;$('ed-note').value=r.note||'';$('e-ed').textContent='';edAccess();$('ed').showModal();$('ed-h').focus()}
// ----- more -----
function renderMore(){const p=P(),a=ageNow(),nb=nextBday(p.birth),na=ageAt(p.birth,nb);
  const facts=[['Name',p.name],['Age',`${a} (${agFor(a)} ${p.sex})`],['Next birthday',`Turns ${na} in ${MN[new Date(nb).getUTCMonth()]} ${new Date(nb).getUTCFullYear()}`],['Default shark',SHARKNAME(p.target,p)],['High school cuts',p.state==='ny'?'New York (NYSPHSAA)':p.state==='custom'&&p.customCuts?p.customCuts.label:'None']];
  $('m-facts').innerHTML=facts.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');
  if(!$('m-ag').options.length){$('m-ag').innerHTML=['10 & under','11-12','13-14','15-16','17-18'].map(g=>`<option>${g}</option>`).join('');$('m-lv').innerHTML=LEVELS.map(l=>`<option>${l}</option>`).join('')}
  if(!$('m-ag').dataset.touched){$('m-ag').value=agNow();$('m-lv').value=/^(state|sect)$|^c:/.test(p.target)?'B':p.target}
  const lb=S.lastBackup?new Date(S.lastBackup):null;$('m-bkstat').textContent=lb?`Last backup: ${MN[lb.getMonth()]} ${lb.getDate()}, ${lb.getFullYear()}${S.dirty?` · ${S.dirty} change${S.dirty>1?'s':''} since`:' · up to date'}`:'No backup saved yet.';
  installUI();
  renderStd()}
function renderStd(){const p=P(),ag=$('m-ag').value,lv=$('m-lv').value,sc=p.state!=='none',se=!!sectCut('100 Free').t,mine=p.sharks||[];
  $('m-std-note').textContent=`USA Swimming ${lv} times for ${ag} ${p.sex}`+(sc?`, with ${p.state==='ny'?(se?'New York Sectionals (Division 1) and state cuts':'New York state cuts'):(p.customCuts?.label||'your state cuts')} where there is one`:'')+(mine.length?`, plus your own shark speeds`:'')+'.';
  const cols=[[`USA ${lv}`,ev=>usaCut(p.sex,ag,ev,lv)]];if(se)cols.push(['Sect.',ev=>sectCut(ev).t]);if(sc)cols.push(['State',ev=>stateCut(ev).t]);mine.forEach(c=>cols.push([c.label,ev=>c.cuts[ev]]));
  const evs=Object.keys(USA[p.sex][ag]);mine.forEach(c=>Object.keys(c.cuts).forEach(e=>{if(!evs.includes(e))evs.push(e)}));
  $('m-std').innerHTML=(cols.length>1?`<tr><td><b>Event</b></td>${cols.map(([h])=>`<td><b>${esc(h)}</b></td>`).join('')}</tr>`:'')+evs.map(ev=>`<tr><td>${esc(ev)}</td>${cols.map(([,f])=>`<td>${esc(f(ev)||'')}</td>`).join('')}</tr>`).join('')}
function download(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download=name;document.body.append(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
const fileTag=()=>`${P().name.replace(/[^A-Za-z0-9]+/g,'-')}-${isoToday()}`;
// ----- routing -----
function renderAll(){if(!S||$('main').hidden)return;meetsList();sideNext();
  ({home:renderHome,add:renderRecent,races:renderRaces,meets:renderMeets,more:renderMore,event:renderEvent})[TAB]()}
function route(){let v=location.hash.slice(1);if(!v.startsWith('event/'))NEXT=null;if(v.startsWith('event/')){EV=decodeURIComponent(v.slice(6));v='event'}else if(v==='event')v='home';if(!VIEWS.includes(v))return;if(v==='add'&&DEV.access!=='full'){location.replace('#home');return}if(v!=='event'&&v!=='home')stopPool();
  if($('main').hidden){if(!S)S=load();if(!S)return;showMain(location.hash.slice(1));return}
  TAB=v;VIEWS.forEach(x=>{$('v-'+x).hidden=x!==v});const tv=v==='event'?'home':v;document.querySelectorAll('.tabbar a').forEach(a=>a.dataset.v===tv?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  renderAll();window.scrollTo(0,0)}
function showMain(v){S=load();if(!S)return;sampleUI();$('launch').hidden=true;document.body.style.overflow='';$('app').hidden=true;$('main').hidden=false;$('m-who').textContent=`${P().name} · ${agNow()}`;
  if(!$('a-date').value)$('a-date').value=isoToday();if(!$('a-ev').options.length)$('a-ev').innerHTML=evOptions('50 Free');
  if(location.hash.slice(1)!==v)location.hash=v;else route()}
function afterSetup(s){S=s;const hv=location.hash.slice(1);if(s.rows&&s.rows.length)showMain(VIEWS.includes(hv)||hv.startsWith('event/')?hv:'home');else{$('main').hidden=true;$('app').hidden=false;showReady(s)}}
window.addEventListener('hashchange',route);
// ----- wire up -----
$('p-one').addEventListener('submit',e=>{e.preventDefault();addOne(false)});
$('a-time').addEventListener('blur',()=>{const n=raceTime($('a-time').value);if(n.ok&&n.t)$('a-time').value=n.t});
['t-one','t-paste'].forEach(id=>$(id).addEventListener('click',()=>{const one=id==='t-one';$('t-one').setAttribute('aria-selected',one);$('t-paste').setAttribute('aria-selected',!one);$('p-one').hidden=!one;$('p-paste').hidden=one}));
$('b-read').addEventListener('click',()=>{$('e-b').textContent='';const rows=parseBulk($('b-text').value,$('b-meet').value.trim(),normDate($('b-date').value));
  if(!rows.length){$('e-b').textContent='No swims found. Each line needs an event (like 100 Free) and a time.';$('b-prev').hidden=true;return}
  PREV=rows.map(r=>({row:{...r,id:uid()},on:null}));renderPrev();$('b-prev').scrollIntoView({block:'start'})});
$('b-rows').addEventListener('change',e=>{const el=e.target,pv=el.closest('.pv');if(!pv)return;const p=PREV[+pv.dataset.i];
  if(el.type==='checkbox'){p.on=el.checked;renderPrev();return}
  p.row[el.dataset.k]=el.value;if(p.probs.length)p.on=null;renderPrev()});
$('b-add').addEventListener('click',()=>{const add=PREV.filter(p=>p.on&&!p.probs.length).map(p=>({...p.row,id:uid()}));if(!add.length)return;
  commit(()=>{S.rows.push(...add);RECENT.unshift(...add.map(r=>r.id))},`Added ${add.length} swim${add.length>1?'s':''}.`,true);
  PREV=[];$('b-prev').hidden=true;$('b-text').value='';location.hash='races'});
$('r-ev').addEventListener('change',renderRaces);$('r-q').addEventListener('input',renderRaces);
$('r-list').addEventListener('click',e=>{const ok=e.target.closest('[data-ok]');if(ok){const id=ok.dataset.ok;commit(()=>{S.dismissed=[...(S.dismissed||[]),id]},'Marked as fine.',true);return}const b=e.target.closest('.race');if(b)openEdit(b.dataset.id)});
$('cards').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)location.hash=evHash(c.dataset.ev)});
$('v-home').addEventListener('keydown',e=>{const c=e.target.closest('.card');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();location.hash=evHash(c.dataset.ev)}});
$('v-home').addEventListener('click',e=>{const c=e.target.closest('.older .card');if(c)location.hash=evHash(c.dataset.ev)});
['h-vcards','h-vchase','h-vstr'].forEach(id=>$(id).addEventListener('click',()=>{['h-vcards','h-vchase','h-vstr'].forEach(x=>$(x).setAttribute('aria-pressed',x===id));renderHome()}));
$('home-pool').addEventListener('click',e=>{const l=e.target.closest('.plane');if(l)location.hash=evHash(l.dataset.ev)});
let RW=0;new ResizeObserver(()=>{const w=document.body.clientWidth;if(Math.abs(w-RW)>20){RW=w;if(!$('main').hidden&&(TAB==='event'||TAB==='home'))renderAll()}}).observe(document.body);
$('ed-f').addEventListener('submit',e=>{if(e.submitter&&e.submitter.value!=='save')return;const tm=raceTime($('ed-time').value);
  if(!tm.ok||!$('ed-date').value||!$('ed-meet').value.trim()){e.preventDefault();$('e-ed').textContent=!tm.ok?'Type the time like 1:05.20, or seconds like 27.40.':'Date and meet are needed.';return}
  const id=EDIT;commit(()=>{const r=S.rows.find(x=>x.id===id);Object.assign(r,{date:$('ed-date').value===txtToIso(r.date)?r.date:normDate($('ed-date').value),event:$('ed-ev').value,time:tm.t,meet:$('ed-meet').value.trim(),note:$('ed-note').value.trim()})},'Race updated.',true);
  setTimeout(()=>{const b=document.querySelector(`.race[data-id="${id}"]`);if(b){b.classList.add('flash');b.focus()}},30)});
$('ed-del').addEventListener('click',()=>{const id=EDIT,r=S.rows.find(x=>x.id===id);$('ed').close();S.goals=S.goals||[];commit(()=>{S.rows=S.rows.filter(x=>x.id!==id)},`Deleted ${r.event} ${r.time}.`,true)});
$('m-ag').addEventListener('change',()=>{$('m-ag').dataset.touched=1;renderStd()});$('m-lv').addEventListener('change',()=>{$('m-ag').dataset.touched=1;renderStd()});
$('m-edit').addEventListener('click',()=>{fill(P());$('main').hidden=true;$('app').hidden=false;$('ready').hidden=true;$('setup').hidden=false;history.replaceState(null,'',location.pathname);window.scrollTo(0,0);$('f-name').focus()});
$('m-export').addEventListener('click',()=>{download(`shark-chase-backup-${fileTag()}.json`,JSON.stringify({...payload(),exported:new Date().toISOString()}),'application/json');S.lastBackup=new Date().toISOString();S.dirty=0;S.backupSnooze=null;persist();renderAll();toast('Backup saved. Keep the file somewhere safe, like iCloud Drive or Google Drive.')});
$('m-csv').addEventListener('click',()=>{const q=v=>/[",\n]/.test(v)?`"${String(v).replace(/"/g,'""')}"`:v;
  download(`shark-chase-races-${fileTag()}.csv`,[['Date','Swim Event','Name of Match','Time','Flag / Notes'],...S.rows.map(r=>[r.date,r.event,r.meet,r.time,r.note||''])].map(a=>a.map(q).join(',')).join('\n'),'text/csv')});
$('m-wipe').addEventListener('click',()=>{$('m-wipe2').hidden=false;$('m-wipe-yes').focus()});
$('m-wipe-yes').addEventListener('click',()=>{try{localStorage.removeItem(KEY);localStorage.removeItem('sharkchase.device')}catch(x){}location.replace(location.pathname)});

// iPhone home-screen app (navigator.standalone is iOS-only): see the full-height rule in main.css
if(navigator.standalone===true)document.documentElement.classList.add('ios-app');

// phones only: hide the fixed tab bar while the keyboard is up
const touch=matchMedia('(pointer:coarse)').matches,typeable=el=>el&&(el.matches('textarea,select')||(el.matches('input')&&!/^(checkbox|radio|file|button|submit)$/.test(el.type)));
if(touch){document.addEventListener('focusin',e=>{if(typeable(e.target))document.body.classList.add('typing')});document.addEventListener('focusout',()=>setTimeout(()=>{if(!typeable(document.activeElement))document.body.classList.remove('typing')},60))}
