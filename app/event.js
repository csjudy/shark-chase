// ================= event detail, goals, big goal, shark chase lanes, meets, data checks =================
const STROKE=e=>/IM/.test(e)?'IM':/Free/.test(e)?'Free':/Back/.test(e)?'Back':/Breast/.test(e)?'Breast':/Fly/.test(e)?'Fly':'';
const BPCT=()=>(+P().beastPct||3)/100;
let EV=null,CHANIMS=[],IMTIMER=null,GSEL=null,GSHARK=null,GFOCUS='',DREAM=null;
const evHash=ev=>'#event/'+encodeURIComponent(ev);

// ----- shark chase lanes -----
function stopPool(){CHANIMS.forEach(a=>a.cancel());CHANIMS=[];clearInterval(IMTIMER)}
function renderPool(box,list){stopPool();
  if(!list.length){box.innerHTML='<p style="color:#fff;padding:16px;margin:0">No shark time for this event in this age group yet.</p>';return}
  box.innerHTML=list.map(x=>{const gap=x.p.s-x.t.s,done=gap<=0,beast=!done&&gap/x.t.s<=(x.pct||pctFor(x.e))/100;
    return`<div class="plane${done?' goat':''}" data-ev="${esc(x.e)}"><div class="plab">${done?'<span class="gstk" aria-hidden="true">GOAT!</span>':''}<b>${esc(x.e)}</b>${esc(fmt(x.p.s))} · shark ${fmt(x.t.s)}<br>${done?`<span class="ok">GOAT mode: ahead by ${gapTxt(gap)}</span>`:beast?`<span class="bst">BEAST MODE: ${gapTxt(gap)} to catch it</span>`:`<span class="gap">${gapTxt(gap)} to catch it</span>`}</div><div class="water${beast?' fast':''}"></div></div>`}).join('');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  [...box.querySelectorAll('.plane')].forEach((ln,i)=>{const x=list[i],water=ln.querySelector('.water'),W=water.clientWidth;if(!W)return;
    const pct=Math.max(0,(x.p.s-x.t.s)/x.t.s),done=pct<=0,beast=!done&&pct<=(x.pct||pctFor(x.e))/100,SWL=67,SKL=82,gapPx=done?34:Math.round(8+Math.min(1,pct/.15)*Math.max(40,W*.42));
    const swX=done?SKL+gapPx:0,skX=done?0:SWL+gapPx,packW=SWL+gapPx+SKL;
    const pack=document.createElement('div');pack.className='ppack';
    const stk=STROKE(x.e),cls=stk==='IM'?'st-fly':'st-'+stk.toLowerCase();
    pack.innerHTML=uniqIds(`<div class="rot ${cls}${done||beast?' gswap':''}${beast?' bswap':''}"${stk==='IM'?' data-im="1"':''} style="transform:translate(${swX+SWL}px,-14px) rotate(90deg)">${done||beast?`<span class="swv">${SWSVG}</span><span class="gtv">${done?GOAT:(beastFor(x.e)==='orca'?ORCA:BEAST)}</span>${done?'<i class="ghalo"></i>':''}<i class="poof"></i>`:SWSVG}</div><div class="rot" style="transform:translate(${skX+SKL}px,-17px) rotate(90deg)">${SKSVG}</div>`+(done?'<i class="spd"></i><i class="spd s2"></i><i class="spd s3"></i>':'<i class="poo"></i><i class="poo p2"></i><i class="poo p3"></i>'),`${box.id}${i}`);
    water.appendChild(pack);
    pack.querySelectorAll('.poo').forEach(el=>{el.style.left=(skX+4)+'px';el.style.top='-3px'});
    pack.querySelectorAll('.spd').forEach(el=>el.style.left=(SKL+6)+'px');
    if(reduce){pack.style.transform=`translateX(${Math.max(8,(W-packW)/2)}px)`;pack.classList.add('still');return}
    // GOAT: a confetti burst from the goat each time it appears (same colors as the GOAT page)
    if(done){const cx=swX+SWL/2,cols=['#ffd166','#ffffff','#7fe7f5','#ff7ab8','#a6ef7a','#c07ae8'];
      for(let c=0;c<24;c++){const el=document.createElement('i');el.className='conf'+(c%4===0?' rd':'');el.style.background=cols[c%cols.length];el.style.left=cx+'px';pack.appendChild(el);
        const ang=c/24*Math.PI*2+Math.random()*.4,r=30+Math.random()*44,tx=Math.cos(ang)*r*1.3,ty=Math.sin(ang)*r*.7,rot=Math.random()*720-360;
        CHANIMS.push(el.animate([{transform:'translate(0,0) rotate(0)',opacity:0,offset:0},{transform:'translate(0,0) rotate(0)',opacity:0,offset:.3},{transform:'translate(0,0) rotate(0)',opacity:1,offset:.31,easing:'ease-out'},{transform:`translate(${tx}px,${ty}px) rotate(${rot}deg)`,opacity:1,offset:.45},{transform:`translate(${tx-12}px,${ty+14}px) rotate(${rot*1.4}deg)`,opacity:0,offset:.62},{opacity:0,offset:1}],{duration:7000,iterations:Infinity}))}}
    if(beast){for(let c=0;c<8;c++){const el=document.createElement('i');el.className='cspray';el.style.left=(swX+6)+'px';el.style.top=((c%4)*6-10)+'px';pack.appendChild(el);
        CHANIMS.push(el.animate([{transform:'translate(0,0) scaleX(.4)',opacity:0},{transform:'translate(-6px,0) scaleX(1)',opacity:.9,offset:.15},{transform:`translate(${-38-c*5}px,${(c%2?1:-1)*(6+c)}px) scaleX(1.6)`,opacity:0}],{duration:520+c*40,iterations:Infinity,delay:c*70}))}}
    const dur=Math.max(beast?4200:7000,(W+packW)*(beast?7.5:13));
    CHANIMS.push(pack.animate([{transform:`translateX(${-packW-10}px)`},{transform:`translateX(${W+10}px)`}],{duration:dur,iterations:Infinity,delay:-(i*1700%dur)}));
    const v=(W+packW+20)/dur;pack.querySelectorAll('.poo').forEach((el,k)=>{const life=2400,d=v*life;
      CHANIMS.push(el.animate([{transform:'translate(0,0) scale(.6)',opacity:0},{transform:`translate(${-d*.08}px,${k*2-2}px) scale(1)`,opacity:.95,offset:.08},{transform:`translate(${-d}px,${10+k*3}px) scale(.9)`,opacity:0}],{duration:life,iterations:Infinity,delay:k*800,easing:'linear'}))})});
  const order=['st-fly','st-back','st-breast','st-free'];let imk=0;
  if(!reduce&&box.querySelector('[data-im]'))IMTIMER=setInterval(()=>{imk=(imk+1)%4;box.querySelectorAll('[data-im]').forEach(el=>{el.classList.remove(...order);el.classList.add(order[imk])})},3200)}

// ----- event detail -----
function renderEvent(){const ev=EV,rows=D(),a=good(rows,ev),b=bestOf(a);
  $('h-event').textContent=ev;
  {const f=isFav(ev),el=$('e-fav');el.hidden=DEV.access==='view';el.setAttribute('aria-pressed',f);el.innerHTML=STAR(f)+`<span>${f?'Favorite':'Add to favorites'}</span>`}
  if(!b){$('e-best').textContent='No times yet in this event.';$('e-status').textContent='';$('e-pool').innerHTML='';$('e-list').innerHTML='<p class="hint">Add a race in this event and it will show up here.</p>';$('e-goalbox').hidden=true;return}
  $('e-goalbox').hidden=false;
  const x=statusOf(ev,b),lv=levelOf(ev,b.s);
  $('e-best').innerHTML=`<b>${fmt(b.s)}</b><span>Best · ${esc(b.date)} · ${esc(b.meet)}${lv?` · USA ${lv} time`:''}</span>`;
  $('e-status').textContent=x.k==='goat'?`You're ahead of the shark (${fmt(x.t.s)}, ${x.t.label}) by ${gapTxt(x.gap)}. GOAT.`:x.k==='beast'?`Beast mode: ${gapTxt(x.gap)} to catch the shark (${fmt(x.t.s)}, ${x.t.label}).`:x.k==='shark'?`The shark (${fmt(x.t.s)}, ${x.t.label}) is ${gapTxt(x.gap)} ahead. That's ${x.pct.toFixed(1)}%.`:'No shark time for this event in this age group.';
  const hs=[['Sectionals',sectCut(ev).t],['States',P().state==='ny'?stateCut(ev).t:null],...(P().sharks||[]).map(c=>[c.label,c.cuts[ev]])].filter(c=>c[1]);
  $('e-hs').hidden=!hs.length;$('e-hs').innerHTML=hs.map(([n,t])=>{const g=b.s-secs(t);return`<span class="hs ${g<=0?'made':''}">${esc(n)} ${esc(t)} · ${g<=0?'made it!':gapTxt(g)+' to go'}</span>`}).join('');
  // on a computer the lane and the chart show together, so no switch
  const wide=WIDE.matches,showChase=wide||$('e-vchase').getAttribute('aria-pressed')==='true';
  $('e-chase').hidden=!showChase;$('e-chart').hidden=showChase&&!wide;
  if(showChase){renderPool($('e-pool'),x.t?[{e:ev,p:b,t:x.t}]:[]);$('e-chase-note').textContent=x.t?`The gap in the lane grows with how far behind the shark you are. Within ${pctFor(ev)}% the swimmer turns into the ${beastFor(ev)==='orca'?'orca':'grizzly'}. Ahead of the shark, GOAT.`:''}
  if(wide)drawChart();else if(!showChase){stopPool();drawChart()}
  renderGoal(a,b);
  const list=a.concat(rows.filter(r=>r.event===ev&&r.s==null)).sort((p,q)=>(q.d?q.d.t:0)-(p.d?p.d.t:0));
  $('e-list').innerHTML=list.map(r=>`<button type="button" class="race" data-id="${r.id}"><span class="ev">${esc(r.meet)}<span class="nt">${esc(r.date)}${r.note?' · '+esc(r.note):''}</span></span>${r===b?'<span class="tag">Best</span>':''}<span class="tm">${esc(r.time)}</span></button>`).join('')}

function drawChart(){const svg=$('e-svg'),tip=$('e-tip'),W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
  const ev=EV,pts=good(D(),ev).sort((a,b)=>a.d.t-b.d.t),best=bestOf(pts),t=target(ev),narrow=W<520,M={l:narrow?50:60,r:narrow?16:110,t:20,b:34};
  const gs=(S.goals||[]).filter(g=>g.event===ev).map(g=>({s:secs(g.target),t:Date.parse(g.by)})).filter(g=>g.s&&g.t);
  if(!pts.length){svg.innerHTML='';return}
  let lo=Math.min(...pts.map(p=>p.s)),hi=Math.max(...pts.map(p=>p.s));const span0=Math.max(hi-lo,1);gs.forEach(g=>lo=Math.min(lo,g.s));
  let far=null;if(t){if(t.s>=lo-span0*.7)lo=Math.min(lo,t.s);else far=t}
  const pad=(hi-lo||1)*.1;lo-=pad*(far?2.2:1);hi+=pad;
  let x0=Math.min(...pts.map(p=>p.d.t),...gs.map(g=>g.t)),x1=Math.max(...pts.map(p=>p.d.t),...gs.map(g=>g.t));if(x1-x0<30*DAY){x0-=20*DAY;x1+=20*DAY}const xp=(x1-x0)*.05;x0-=xp;x1+=xp;
  const X=v=>M.l+(v-x0)/(x1-x0)*(W-M.l-M.r),Y=s=>M.t+(s-lo)/(hi-lo)*(H-M.t-M.b);
  let g='';const step=[0.5,1,2,5,10,15,30,60].find(s=>(hi-lo)/s<=(narrow?5:7))||60;
  for(let v=Math.ceil(lo/step)*step;v<=hi;v+=step)g+=`<line x1="${M.l}" x2="${W-M.r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${M.l-8}" y="${Y(v)+4}" text-anchor="end" font-size="12" fill="var(--mute)">${fmt(v)}</text>`;
  const ticks=[];for(let y=new Date(x0).getUTCFullYear();y<=new Date(x1).getUTCFullYear()+1;y++)for(const m of(x1-x0>500*DAY?[0]:x1-x0>150*DAY?[0,3,6,9]:[0,1,2,3,4,5,6,7,8,9,10,11])){const v=Date.UTC(y,m,1);if(v>=x0&&v<=x1)ticks.push(v)}
  ticks.forEach(v=>{const d=new Date(v);const lab=x1-x0>500*DAY?d.getUTCFullYear():MN[d.getUTCMonth()]+(narrow?" '"+String(d.getUTCFullYear()).slice(2):' '+d.getUTCFullYear());g+=`<text x="${X(v)}" y="${H-10}" text-anchor="middle" font-size="12" fill="var(--mute)">${lab}</text>`});
  g+=`<text x="${M.l}" y="13" font-size="12" fill="var(--mute)">▲ faster</text>`;
  if(t&&!far){const y=Y(t.s);g+=`<line x1="${M.l}" x2="${W-M.r}" y1="${y}" y2="${y}" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="4 4"/><text x="${narrow?W-M.r:W-M.r+6}" y="${narrow?y-6:y+4}" text-anchor="${narrow?'end':'start'}" font-size="12" fill="var(--mute)">Shark ${fmt(t.s)}</text>`}
  if(far)g+=`<text x="${W-M.r}" y="${M.t+12}" text-anchor="end" font-size="12" fill="var(--mute)">Shark ${fmt(far.s)}: off the top of the chart</text>`;
  if(pts.length>1)g+=`<polyline fill="none" stroke="var(--blue)" stroke-opacity=".35" stroke-width="2" points="${pts.map(p=>X(p.d.t)+','+Y(p.s)).join(' ')}"/>`;
  gs.forEach(q=>{const x=X(q.t),y=Y(q.s);g+=`<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="var(--gold)" stroke-width="2" stroke-dasharray="3 2"/><text x="${Math.min(x,W-8)}" y="${y-14}" text-anchor="${x>W-50?'end':'middle'}" font-size="12" font-weight="700" fill="var(--gold)">Goal ${fmt(q.s)}</text>`;
    if(best)g+=`<line x1="${X(best.d.t)}" y1="${Y(best.s)}" x2="${x}" y2="${y}" stroke="var(--gold)" stroke-width="1.5" stroke-dasharray="2 4"/>`});
  pts.forEach((p,k)=>{const x=X(p.d.t),y=Y(p.s);g+=`<circle cx="${x}" cy="${y}" r="5.5" fill="var(--blue)" stroke="var(--card)" stroke-width="2"/><circle cx="${x}" cy="${y}" r="14" fill="transparent" data-k="${k}" style="cursor:pointer"/>`});
  if(best){const x=X(best.d.t),y=Y(best.s),r=x<W-M.r-90;
    g+=`<path transform="translate(${x-11} ${y-11}) scale(1.22)" d="M9 1l2.4 5 5.4.6-4 3.7 1.1 5.3L9 13l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z" fill="var(--gold)" stroke="var(--card)" stroke-width="1" pointer-events="none"/><text x="${r?x+15:x-15}" y="${y+5}" text-anchor="${r?'start':'end'}" font-size="14" font-weight="700" fill="var(--gold)" pointer-events="none">Best ${esc(best.time)}</text>`}
  svg.innerHTML=g;
  svg.querySelectorAll('[data-k]').forEach(c=>{const p=pts[+c.dataset.k];const show=()=>{
    tip.innerHTML=`<b>${esc(p.time)}</b><br>${esc(p.meet)}<br>${esc(p.date)}${p===best?'<br><b>★ Best time</b>':''}`;
    const bx=+c.getAttribute('cx'),by=+c.getAttribute('cy');tip.style.opacity=1;const tw=tip.offsetWidth,th=tip.offsetHeight;
    tip.style.left=Math.max(4,Math.min(W-tw-4,bx-tw/2))+'px';tip.style.top=(by-th-14<0?by+16:by-th-14)+'px'};
    c.addEventListener('mouseenter',show);c.addEventListener('click',show);c.addEventListener('mouseleave',()=>tip.style.opacity=0)});
  $('e-chart-note').textContent=pts.length<2?'One swim so far. The line appears after the next one.':''}

// ----- goals -----
const AGERATE=a=>a<=13?6:a<=14?5:a<=15?4:a<=16?3:a<=17?2:a<=18?1.5:1;
function ownRate(a){if(a.length<2)return null;const s=a.slice().sort((p,q)=>p.d.t-q.d.t),f=s[0],p=bestOf(a);if(f.s<=p.s)return null;const yrs=(p.d.t-f.d.t)/(365*DAY);return yrs<.25?null:(f.s-p.s)/f.s/yrs*100}
function plan(a,byT){const p=bestOf(a);if(!p)return null;const own=ownRate(a),base=AGERATE(ageNow()),real=own&&own>base?(base+Math.min(own,12))/2:base;
  const rates=[real*.5,real,real*1.6],floors=[.5,1,1.5],months=Math.min(18,Math.max(0,(byT-T)/(30.44*DAY)));
  const pct=rates.map((r,i)=>Math.max(r*months/12,floors[i]));return{p,own,months,pct,times:pct.map(x=>p.s*(1-x/100))}}
const RN=['Comfortable','Realistic','Stretch','Very ambitious'];
function rateOf(pl,s){const drop=(pl.p.s-s)/pl.p.s*100;if(drop<=0)return{k:0,text:'Already done! Pick something faster.'};const e=.02,k=drop<=pl.pct[0]+e?0:drop<=pl.pct[1]+e?1:drop<=pl.pct[2]+e?2:3;
  return{k,text:RN[k]+(k===3?'. Maybe a later date or a smaller step.':'')}}
const goalFor=ev=>(S.goals||[]).find(g=>g.event===ev);
function goalProgress(g,b){const s0=secs(g.start),st=(target(g.event)?.s)||secs(g.target),now=b?b.s:s0;return{now,st,prog:Math.max(0,Math.min(1,(s0-now)/((s0-st)||1))),hit:now<=st,days:Math.round((Date.parse(g.by)-T)/DAY)}}
function renderGoal(a,b){const g=goalFor(EV);
  if(g&&!(NEXT&&NEXT.ev===EV)){const q=goalProgress(g,b);
    $('e-goal').innerHTML=`<div class="goalcard"><p class="gc-k">${esc(target(EV)?.label==='your goal'?'Your own time':target(EV)?.label||'Your own time')}</p><p class="gc-h">${esc(fmt(target(EV)?.s||secs(g.target)))} <span>by ${esc(normDate(g.by))}</span></p><div class="gbar"><i style="width:${Math.round(q.prog*100)}%"></i></div>
      <p class="gc-m"><b>${q.hit?`Goal hit! ${esc(fmt(q.now))}.`:q.days<0?'The date has passed. Every race still counts, so pick a new date when you\'re ready.':`${q.days} days to go. ${gapTxt(q.now-q.st)} left to cut.`}</b></p>
      <p class="hint">Started at ${esc(g.start)}${g.focus?` · Focus: ${esc(g.focus)}`:''}</p><p class="gc-beast"><span>Beast: <b>${beastFor(EV)==='orca'?'Orca':'Grizzly'}</b>, starts within</span><select class="gc-pct edit-only" id="e-gbpct" aria-label="Beast mode starts within">${[2,3,4,5].map(n=>`<option value="${n}"${n===pctFor(EV)?' selected':''}>${n}%</option>`).join('')}</select><button type="button" class="gc-swap edit-only" id="e-gbswap">Switch to the ${beastFor(EV)==='orca'?'Grizzly':'Orca'}</button></p><button class="btn edit-only" type="button" id="e-gdel">${q.hit?'Clear this goal':'Remove goal'}</button></div>`;
    $('e-planner').hidden=true;$('e-gbpct').onchange=ev2=>{const n=+ev2.target.value;commit(()=>{g.beastPct=n},`Beast mode now starts within ${n}% in the ${EV}.`)};$('e-gbswap').onclick=()=>{const nb=beastFor(EV)==='orca'?'bear':'orca';commit(()=>{g.beast=nb},`The ${nb==='orca'?'Orca':'Grizzly'} is your ${EV} beast.`)};$('e-gdel').onclick=()=>commit(()=>{S.goals=S.goals.filter(x=>x!==g)},'Goal removed.',true);return}
  $('e-goal').innerHTML='';$('e-planner').hidden=false;
  if($('f-avatar').dataset.ev!==EV){$('f-avatar').dataset.ev=EV;setAvatar(beastFor(EV));$('e-gbp').value=String(pctFor(EV));GSHARK=null;$('e-gtime').value='';GSEL=null}
  // coming from the GOAT celebration: the next shark is already picked
  if(NEXT&&NEXT.ev===EV&&!NEXT.set){NEXT.set=1;GSHARK=NEXT.key;const o=sharkOpts(EV).find(x=>x.key===NEXT.key);$('e-gtime').value=o?o.t:'';GSEL=o?o.s:null}
  beastHint();
  const opts=[['4 weeks',28],['8 weeks',56],['12 weeks',84]].map(([l,d])=>[l,new Date(T+d*DAY).toISOString().slice(0,10)]);
  upcomingMeets().filter(m=>m.t>T+6*DAY).slice(0,4).forEach(m=>opts.push([`${m.meet} · ${shortDate(m.t)}`,new Date(m.t).toISOString().slice(0,10)]));
  $('e-dates').innerHTML=opts.map(([l,v])=>`<button type="button" class="chip pick-date" data-v="${v}" aria-pressed="${$('e-by').value===v}">${esc(l)}</button>`).join('');
  if(!$('e-by').value)$('e-by').value=opts[1][1];
  planner(a)}
function planner(a=good(D(),EV)){const byT=Date.parse($('e-by').value),pl=byT>T?plan(a,byT):null;
  if(!pl){$('e-gnow').textContent='Pick a date in the future.';$('e-picks').innerHTML='';$('e-grate').textContent='';return}
  const wk=Math.round((byT-T)/(7*DAY)),t=target(EV);
  $('e-gnow').innerHTML=`Best now: <b>${fmt(pl.p.s)}</b>. That's about <b>${wk} week${wk===1?'':'s'}</b> away.`;
  const opts=sharkOpts(EV);
  if(GSHARK==null){const nx=nextShark(EV,pl.p.s);GSHARK=nx?nx.key:'time';$('e-gtime').value=nx?nx.t:''}  // the closest faster cut
  // one shark on show; every other one (beaten ones ticked) and your own time are in the dropdown
  const cur=opts.find(o=>o.key===GSHARK),beat=o=>pl.p.s<=o.s,grp=k=>LEVELS.includes(k)?'USA Swimming':k.startsWith('c:')?'Your cuts':'High school';
  const optHtml=o=>`<option value="${esc(o.key)}"${GSHARK===o.key?' selected':''}>${beat(o)?'✓ ':''}${esc(o.label)} · ${esc(o.t)} · ${beat(o)?'beaten':'cut '+gapTxt(pl.p.s-o.s)}</option>`;
  const groups=[...new Set(opts.map(o=>grp(o.key)))];
  $('e-sharks').innerHTML=(cur?`<div class="shcard${beat(cur)?' beat':''}"><span class="sh-l">${esc(cur.label)}</span><b>${esc(cur.t)}</b><span class="sh-g">${beat(cur)?'<i aria-hidden="true">✓</i> Already beaten':'cut '+gapTxt(pl.p.s-cur.s)}</span></div>`
      :`<div class="shcard own"><span class="sh-l">Your own time</span><b>${GSEL?esc(fmt(GSEL)):'✎'}</b><span class="sh-g">${GSEL&&GSEL<pl.p.s?'cut '+gapTxt(pl.p.s-GSEL):'pick or type one below'}</span></div>`)
    +`<label class="shchange"><span>Change shark</span><select id="e-shsel">${groups.map(g=>`<optgroup label="${g}">${opts.filter(o=>grp(o.key)===g).map(optHtml).join('')}</optgroup>`).join('')}<optgroup label="Custom"><option value="time"${GSHARK==='time'?' selected':''}>My own time…</option></optgroup></select></label>`;
  $('e-shsel').onchange=()=>{GSHARK=$('e-shsel').value;const o=opts.find(x=>x.key===GSHARK);if(o){$('e-gtime').value=o.t;GSEL=o.s}else{$('e-gtime').value='';GSEL=null}planner(a);if(GSHARK==='time')$('e-gtime').focus()};
  $('e-own').hidden=GSHARK!=='time';
  const picks=pl.times.map((s,i)=>({label:RN[i],s}));
  $('e-picks').innerHTML=picks.map((q,i)=>`<button type="button" class="pick" data-i="${i}" aria-pressed="${GSHARK==='time'&&GSEL!=null&&Math.abs(GSEL-q.s)<.006}"><span>${esc(q.label)}</span><b>${fmt(q.s)}</b><span>cut ${gapTxt(pl.p.s-q.s)}</span></button>`).join('');
  $('e-picks').querySelectorAll('.pick').forEach(b=>b.onclick=()=>{GSHARK='time';GSEL=Math.round(picks[+b.dataset.i].s*100)/100;$('e-gtime').value=fmt(GSEL);planner(a)});
  const n=normTime($('e-gtime').value),s=n.ok?secs(n.t):null;
  if(s){GSEL=s;const r=rateOf(pl,s);$('e-grate').innerHTML=`<span class="rate r${r.k}">${esc(r.text)}</span>`}else $('e-grate').textContent='—';
  $('e-focus').innerHTML=(FOCUS[STROKE(EV)]||[]).map(f=>`<button type="button" class="chip" aria-pressed="${GFOCUS===f}">${esc(f)}</button>`).join('');
  $('e-focus').querySelectorAll('.chip').forEach(b=>b.onclick=()=>{GFOCUS=GFOCUS===b.textContent?'':b.textContent;planner(a)})}

// ----- big goal (long-term) -----
function project(a){const p=bestOf(a),own=ownRate(a),out=[[],[],[]];
  [.5,1,1.6].forEach((mu,k)=>{let t=p.s;for(let m=0;m<=72;m++){const tm=T+m*30.44*DAY,am=ageAt(P().birth,tm);out[k].push({m,t:tm,age:am,s:t});let base=AGERATE(am);if(m<12&&own&&own>base)base=(base+Math.min(own,12))/2;t*=1-base*mu/1200}});
  return{p,paths:out}}
function dream(){const n=normTime($('e-dream').value),tgt=n.ok?secs(n.t):null,a=good(D(),EV);if(!tgt||!a.length){$('e-dout').hidden=false;$('e-dsum').textContent='Type a time like 25.00 or 1:02.50.';$('e-dnote').hidden=true;$('e-dtab').innerHTML='';DREAM=null;return}
  const{p,paths}=project(a);
  if(tgt>=p.s){$('e-dout').hidden=false;$('e-dsum').textContent=`You've already beaten ${fmt(tgt)}. Dream bigger!`;$('e-dnote').hidden=true;$('e-dtab').innerHTML='';DREAM=null;return}
  const reach=paths.map(ps=>ps.find(x=>x.s<=tgt)),r=reach[1],st=reach[2];
  const when=x=>`${MN[new Date(x.t).getUTCMonth()]} ${new Date(x.t).getUTCFullYear()} (age ${x.age})`;
  let sum=`${fmt(p.s)} to ${fmt(tgt)} is ${gapTxt(p.s-tgt)} (${((p.s-tgt)/p.s*100).toFixed(1)}%). `;
  if(r)sum+=`On a realistic path, that's around <b>${when(r)}</b>${st&&st.m<r.m?`, or <b>${when(st)}</b> on a stretch path`:''}.`;
  else if(st)sum+=`It's a stretch dream: a realistic path gets to about <b>${fmt(paths[1][72].s)}</b> in six years, but a stretch path gets there around <b>${when(st)}</b>.`;
  else sum+=`That's a big one: even a stretch path only gets to about <b>${fmt(paths[2][72].s)}</b> in six years. The steps below still point the right way.`;
  const use=r?1:st?2:1,end=(reach[use]||paths[use][72]).t,cps=[];
  for(let y=today.getFullYear();cps.length<7;y++){const d=Date.UTC(y,1,28);if(d<=T+20*DAY)continue;if(d>end+365*DAY)break;const m=Math.round((d-T)/(30.44*DAY));if(m>72)break;const pt=paths[use][m];cps.push({d,age:ageAt(P().birth,d),s:Math.max(tgt,pt.s)});if(pt.s<=tgt)break}
  $('e-dsum').innerHTML=sum+' Each step below is a goal for that season.';
  $('e-dtab').innerHTML=`<tr><td><b>End of season</b></td><td><b>Age</b></td><td><b>Step</b></td></tr>`+cps.map(c=>{const lv=levelOf(EV,c.s,agFor(c.age)),sc=stateCut(EV).t&&c.s<=secs(stateCut(EV).t);const se=sectCut(EV).t&&c.s<=secs(sectCut(EV).t);
    return`<tr><td>Feb ${new Date(c.d).getUTCFullYear()}${c.s<=tgt?' ★':''}</td><td>${c.age}</td><td><b>${fmt(c.s)}</b>${lv?` <span class="opt">USA ${lv}</span>`:''}${sc?' <span class="opt">state cut</span>':se?' <span class="opt">sectionals</span>':''}</td></tr>`}).join('');
  $('e-dout').hidden=false;$('e-dnote').hidden=false;DREAM={tgt,cps,p}}  // GOAL-08

// ----- meets -----
function meetsSorted(){return(S.schedule||[]).map(m=>({...m,t:pdate(m.date)?.t})).filter(m=>m.t!=null).sort((a,b)=>a.t-b.t)}
const upcomingMeets=()=>meetsSorted().filter(m=>m.t>=T);
// MEETS-03..05: the intro is full until there are meets, then one line; the meet sheet card waits (dashed, no Print)
// until there's a meet and a race; the list and its heading show once there are meets.
const MT_INTRO='Add your season’s meets. Each one becomes a goal date, a one-tap pick when you add times, and a reminder on Home to add times after it. Your meet sheet is built from them too.';
const MT_LINE='Your meets set goal dates and fill your meet sheet.';
function renderMeets(){const all=meetsSorted(),past=$('mt-past').checked,list=all.filter(m=>past||m.t>=T),any=all.length>0,races=evsWith(D()).length>0;
  $('mt-intro').textContent=any?MT_LINE:MT_INTRO;
  $('mt-sheet').classList.toggle('wait',!(any&&races));
  $('mt-sheet-t').textContent=!any?'Add a meet and your meet sheet will be ready here: every event, your best time, the shark to beat, and space to write times at each meet. Print it for the pool deck.'
    :!races?'Add some races and your meet sheet will be ready here: every event, your best time, the shark to beat, and space to write times at each meet.'
    :'Every event, your best time, the shark to beat, and space to write times at each meet.';
  $('mt-lh').hidden=$('mt-pastbox').hidden=!any;$('mt-lh').textContent=past?'All meets':'Upcoming meets';
  $('mt-list').innerHTML=list.length?list.map(m=>{const d=Math.round((m.t-T)/DAY);return`<div class="mt${m.t<T?' past':''}"><div class="mt-d"><b>${MN[new Date(m.t).getUTCMonth()]}</b>${new Date(m.t).getUTCDate()}</div>${DEV.access==='full'?`<button type="button" class="mt-b mt-e" data-id="${esc(m.id)}" aria-label="Edit ${esc(m.meet)}">`:'<div class="mt-b">'}<b>${esc(m.meet)}</b><span>${esc(['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][new Date(m.t).getUTCDay()])}${m.start?' · '+esc(m.start):''}${m.where?' · '+esc(m.where):''}${d>=0?` · ${d===0?'today':d===1?'tomorrow':'in '+d+' days'}`:''}</span>${DEV.access==='full'?'</button>':'</div>'}<button type="button" class="mt-x full-only" data-id="${esc(m.id)}" aria-label="Remove ${esc(m.meet)}">✕</button></div>`}).join('')
    :any?'<p class="hint mt-none">No upcoming meets. Turn on Show past meets to see earlier ones.</p>':'';
  $('mt-tip').hidden=!list.length}
// the Add meet form opens in place under the button (MEETS-03)
function mtForm(open,tab){$('mt-form').hidden=!open;$('mt-open').hidden=open;$('mt-open').setAttribute('aria-expanded',open);
  if(tab!=null){[1,2].forEach(i=>{$('mt-t'+i).setAttribute('aria-selected',i===tab);$('mt-p'+i).hidden=i!==tab})}
  if(open)$('mt-fh').focus();else $('mt-open').focus()}
function icsParse(text){const lines=text.replace(/\r?\n[ \t]/g,'').split(/\r?\n/),out=[];let e=null;const un=v=>v.replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim();
  for(const l of lines){if(l==='BEGIN:VEVENT'){e={};continue}if(l==='END:VEVENT'){if(e)out.push(e);e=null;continue}if(!e)continue;const i=l.indexOf(':');if(i<0)continue;const k=l.slice(0,i).split(';')[0].toUpperCase(),v=l.slice(i+1);e[k]=k==='DTSTART'?v:un(v)}
  return out.map(ev=>{const m=String(ev.DTSTART||'').match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2}))?/);if(!m)return null;const hh=m[4]?+m[4]:0,mm=m[5]||'00';
    return{id:'ics-'+String(ev.UID||(m[0]+ev.SUMMARY)).slice(-50).replace(/[^A-Za-z0-9_.:@+~-]/g,'_'),date:`${MN[+m[2]-1]} ${+m[3]}, ${m[1]}`,start:m[4]&&!(hh===0&&mm==='00')?`${hh%12||12}:${mm} ${hh<12?'AM':'PM'}`:'',meet:(ev.SUMMARY||'Meet').slice(0,80),where:(ev.LOCATION||'').slice(0,80)}}).filter(Boolean)}
function buildSheet(){const p=P(),rows=D(),evs=evsWith(rows),meets=upcomingMeets().slice(0,6),ag=agNow();
  const cols=meets.length?meets:[{meet:'',t:null},{meet:'',t:null},{meet:'',t:null},{meet:'',t:null}];
  const head=`<tr><th>Event</th><th>Best</th><th>Date</th>${cols.map(m=>`<th>${m.t?`${esc(m.meet)}<br><small>${shortDate(m.t)}</small>`:'Meet:<br><small>&nbsp;</small>'}</th>`).join('')}<th>Shark</th></tr>`;
  const body=evs.map(ev=>{const b=bestOf(good(rows,ev)),t=target(ev);return`<tr><td><b>${esc(ev)}</b></td><td>${fmt(b.s)}</td><td>${esc(shortDate(b.d.t))} '${String(new Date(b.d.t).getUTCFullYear()).slice(2)}</td>${cols.map(()=>'<td class="w"></td>').join('')}<td>${t?fmt(t.s):'—'}</td></tr>`}).join('')+[1,2].map(()=>`<tr><td class="w"></td><td></td><td></td>${cols.map(()=>'<td class="w"></td>').join('')}<td></td></tr>`).join('');
  $('print-sheet').innerHTML=`<h1>${esc(p.name)}'s meet sheet</h1><p>${esc(ag)} ${esc(p.sex)} · Shark = each event's goal (${esc(SHARKFALL(p))} without one) · Printed ${MN[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}</p><table>${head}${body}</table><p class="ps">Write your time in the box after each race. Circle it if it's a new best!</p>`}

// ----- data checks -----
function checks(){const rows=D(),out=[],dis=new Set(S.dismissed||[]);
  rows.forEach(r=>{const key=r.id;if(dis.has(key))return;
    if(!r.d)out.push({r,why:'The date isn\'t readable. Tap to fix it.'});
    if(!isEvent(r.event))out.push({r,why:'Unknown event name.'});
    if(r.s==null&&!/^(DQ|NS|DNF|SCR)$/.test(r.time))out.push({r,why:'The time isn\'t readable.'});
    if(r.s!=null&&r.d&&!r.relay){const dup=rows.find(o=>o!==r&&o.event===r.event&&o.time===r.time&&o.d&&o.d.lo<=r.d.hi&&r.d.lo<=o.d.hi&&rows.indexOf(o)<rows.indexOf(r));if(dup)out.push({r,why:`Same event, time and date as another race (${dup.meet}). Possible duplicate.`});
      const prev=bestOf(good(rows,r.event).filter(o=>o.d.t<r.d.t));if(prev&&(prev.s-r.s)/prev.s>.1&&r.d.t-prev.d.t<400*DAY)out.push({r,why:`More than 10% faster than the best before it (${fmt(prev.s)}). Double-check the time.`});
      const aaaa=usaCut(P().sex,agFor(ageAt(P().birth,r.d.t)),r.event,'AAAA');if(aaaa&&r.s<secs(aaaa)*.97)out.push({r,why:'Faster than a USA AAAA time. Could be a typo.'})}
    if(/confirm|typo|changed to/i.test(r.note||''))out.push({r,why:'Has a note to confirm.'})});
  return out}
let CHKONLY=false;

// ----- wiring -----
$('e-vchase').addEventListener('click',()=>{$('e-vchase').setAttribute('aria-pressed','true');$('e-vchart').setAttribute('aria-pressed','false');renderEvent()});
$('e-vchart').addEventListener('click',()=>{$('e-vchart').setAttribute('aria-pressed','true');$('e-vchase').setAttribute('aria-pressed','false');renderEvent()});
$('e-list').addEventListener('click',e=>{const b=e.target.closest('.race');if(b)openEdit(b.dataset.id)});
$('e-dates').addEventListener('click',e=>{const b=e.target.closest('.pick-date');if(!b)return;$('e-by').value=b.dataset.v;$('e-dates').querySelectorAll('.pick-date').forEach(x=>x.setAttribute('aria-pressed',x===b));planner()});
$('e-by').addEventListener('change',()=>planner());$('e-gtime').addEventListener('input',()=>{GSHARK='time';planner()});
$('e-gtime').addEventListener('blur',()=>{const n=normTime($('e-gtime').value);if(n.ok&&n.t)$('e-gtime').value=n.t});
$('e-gsave').addEventListener('click',()=>{const n=normTime($('e-gtime').value),by=$('e-by').value,b=bestOf(good(D(),EV));
  if(!by||!n.ok||!n.t){toast(GSHARK==='time'?'Pick a date and type your own time first.':'Pick a date and a shark first.');return}
  const sk=GSHARK&&GSHARK!=='time'?GSHARK:'time',lab=sk==='time'?'Your own time':(sharkTime(EV,sk)?.label||'');
  NEXT=null;commit(()=>{S.goals=(S.goals||[]).filter(g=>g.event!==EV);S.goals.push({id:uid(),event:EV,shark:sk,sharkLabel:lab,target:n.t,by,start:fmt(b.s),focus:GFOCUS,beast:$('f-avatar').value,beastPct:+$('e-gbp').value,created:isoToday()})},`Your ${EV} shark: ${sk==='time'?n.t:lab+' '+n.t}.`,true);
  $('e-gtime').value='';GSEL=null;GSHARK=null;GFOCUS='';NEXT=null;$('f-avatar').dataset.ev=''});
$('e-dgo').addEventListener('click',dream);$('e-dream').addEventListener('keydown',e=>{if(e.key==='Enter')dream()});
$('e-dgoal').addEventListener('click',()=>{if(!DREAM||!DREAM.cps.length)return;const c=DREAM.cps[0];
  commit(()=>{S.goals=(S.goals||[]).filter(g=>g.event!==EV);S.goals.push({id:uid(),event:EV,target:fmt(c.s),by:new Date(c.d).toISOString().slice(0,10),start:fmt(DREAM.p.s),focus:`Step 1 toward ${fmt(DREAM.tgt)}`,shark:'time',sharkLabel:'Your own time',beast:beastFor(EV),beastPct:pctFor(EV),created:isoToday()})},'First step saved as the goal.',true);$('e-goalbox').scrollIntoView({block:'start'})});
$('mt-past').addEventListener('change',renderMeets);
$('mt-open').addEventListener('click',()=>{$('e-ics').textContent='';mtForm(true,1)});$('mt-close').addEventListener('click',()=>mtForm(false));
$('mt-t1').addEventListener('click',()=>mtForm(true,1));$('mt-t2').addEventListener('click',()=>mtForm(true,2));
$('mt-list').addEventListener('click',e=>{const ed=e.target.closest('.mt-e');if(ed){openMeet(ed.dataset.id);return}const b=e.target.closest('.mt-x');if(!b)return;const m=(S.schedule||[]).find(x=>x.id===b.dataset.id);commit(()=>{S.schedule=S.schedule.filter(x=>x!==m)},`Removed ${m.meet}.`,true)});
$('mt-add').addEventListener('click',()=>{const d=$('mt-date').value,n=$('mt-name').value.trim();if(!d||!n){toast('Add a date and a meet name.');return}
  commit(()=>{(S.schedule=S.schedule||[]).push({id:uid(),date:normDate(d),meet:n,where:$('mt-where').value.trim(),start:''})},`Added ${n}.`,true);$('mt-date').value=$('mt-name').value=$('mt-where').value='';mtForm(false)});
// edit a meet: same pattern as the race dialog. Start times are stored like "4:30 PM".
let MTED=null;
const to24=s=>{const m=String(s||'').match(/^(\d{1,2}):(\d{2})\s*([AP])M$/i);if(!m)return'';const h=+m[1]%12+(/p/i.test(m[3])?12:0);return`${String(h).padStart(2,'0')}:${m[2]}`};
const from24=s=>{const m=String(s||'').match(/^(\d{2}):(\d{2})/);if(!m)return'';const h=+m[1];return`${h%12||12}:${m[2]} ${h<12?'AM':'PM'}`};
function openMeet(id){const m=(S.schedule||[]).find(x=>x.id===id);if(!m||DEV.access!=='full')return;MTED=id;
  $('mted-date').value=txtToIso(m.date);$('mted-start').value=to24(m.start);$('mted-name').value=m.meet;$('mted-where').value=m.where||'';
  $('e-mted').textContent='';$('mted-ics').hidden=!String(id).startsWith('ics-');$('mted').showModal();$('mted-h').focus()}
$('mted-f').addEventListener('submit',e=>{if(e.submitter&&e.submitter.value!=='save')return;const d=$('mted-date').value,n=$('mted-name').value.trim();
  if(!d||!n){e.preventDefault();$('e-mted').textContent='Date and meet name are needed.';return}
  const id=MTED,st=$('mted-start').value;
  commit(()=>{const m=(S.schedule||[]).find(x=>x.id===id);if(!m)return;
    // keep the original text when a field wasn't changed (date ranges like "Feb 12–14", start times the picker can't show)
    Object.assign(m,{date:d===txtToIso(m.date)?m.date:normDate(d),start:st?(st===to24(m.start)?m.start:from24(st)):(to24(m.start)?'':m.start||''),meet:n,where:$('mted-where').value.trim()})},`Updated ${n}.`,true);
  setTimeout(()=>{const b=document.querySelector(`.mt-e[data-id="${CSS.escape(id)}"]`);if(b)b.focus()},30)});
$('mted-del').addEventListener('click',()=>{const id=MTED,m=(S.schedule||[]).find(x=>x.id===id);$('mted').close();if(!m)return;commit(()=>{S.schedule=S.schedule.filter(x=>x.id!==id)},`Removed ${m.meet}.`,true)});
$('mt-ics').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';$('e-ics').textContent='';if(!f)return;
  try{const evs=icsParse(await f.text());if(!evs.length){$('e-ics').textContent='No events found in that file.';return}const have=new Set((S.schedule||[]).map(x=>x.id)),upd=evs.filter(n=>have.has(n.id)).length,add=evs.length-upd;
    commit(()=>{S.schedule=S.schedule||[];evs.forEach(n=>{const o=S.schedule.find(x=>x.id===n.id);if(o)Object.assign(o,n);else S.schedule.push(n)})},`Calendar imported: ${add} added${upd?`, ${upd} updated`:''}.`,true);mtForm(false)}
  catch(x){$('e-ics').textContent='Couldn\'t read that calendar file.'}});
$('mt-print').addEventListener('click',()=>{if(!evsWith(D()).length){toast('Add some races first.');return}buildSheet();window.print()});
$('r-chk').addEventListener('click',()=>{CHKONLY=!CHKONLY;renderRaces()});

function beastHint(){$('av-hint').textContent=`Get within ${$('e-gbp').value}% of the shark in the ${EV} and you turn into this beast. Tap one to meet it.`}
$('e-gbp').addEventListener('change',beastHint);

// every lane gets its own gradient ids, so a lane never borrows colors from a copy in a hidden view
function uniqIds(html,p){return html.replace(/id="([^"]+)"/g,`id="${p}-$1"`).replace(/url\(#([^)]+)\)/g,`url(#${p}-$1)`)}

$('e-fav').addEventListener('click',()=>toggleFav(EV));
