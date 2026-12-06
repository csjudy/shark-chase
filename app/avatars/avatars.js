// ----- Beast mode avatars -----
const AV={
  bear:{name:'Grizzly',kind:'The Sprinter',tag:'Explodes off the blocks and owns the first 25.',
    stats:[['Start',5],['Top speed',5],['Power',4],['Endurance',2]],best:['50 Free','100 Free','100 Fly','100 Breast'],
    pow:[['Explosive start','first one off the blocks and off every wall.'],['All-out speed','built for short races where every tenth counts.'],['Closer','turns a tight finish into a win.']],
    fact:'Real grizzlies can charge at up to 35 mph in short bursts.',art:'__BEARART__'},
  orca:{name:'Orca',kind:'The Distance Hunter',tag:'Never stops. Never slows. Gets stronger every lap.',
    stats:[['Endurance',5],['Pacing',5],['Top speed',4],['Power',4]],best:['200 Free','500 Free','200 IM','400 IM'],
    pow:[['Negative splits','faster at the end of the race than the start.'],['Relentless pace','wears the competition down lap after lap.'],['Strong turns','every wall is a chance to gain ground.']],
    fact:'Orcas can travel up to 100 miles in a day, and great white sharks clear out when orcas show up.',art:'__ORCAART__'}};
let AVOPEN='bear';
function setAvatar(k){$('f-avatar').value=k;document.querySelectorAll('.avcard').forEach(c=>c.setAttribute('aria-checked',c.dataset.av===k))}
// opened from the pick sheet (a modal dialog, GOAL-10): the page moves into that dialog so it shows on top, and back after
let AVHOME=null;
function showAv(k){const a=AV[k],o=k==='bear'?'orca':'bear';AVOPEN=k;{const pg=$('avpage'),d=document.querySelector('dialog[open]');AVHOME=AVHOME||pg.parentNode;if(d&&pg.parentNode!==d)d.append(pg)}
  $('av-art').innerHTML=a.art;$('av-kind').textContent=a.kind;$('av-h').textContent=a.name;$('av-tag').textContent=a.tag;
  $('av-stats').innerHTML=a.stats.map(([n,v])=>`<div class="av-stat"><span>${n}</span><span class="av-pips" role="img" aria-label="${n}: ${v} out of 5">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'on':''}"></i>`).join('')}</span></div>`).join('');
  $('av-best').innerHTML=a.best.map(e=>`<span>${e}</span>`).join('');
  $('av-pow').innerHTML=a.pow.map(([b,t])=>`<li><b>${b}:</b> ${t}</li>`).join('');
  $('av-fact').textContent=a.fact;
  const chosen=$('f-avatar').value===k,fe=typeof EV!=='undefined'&&EV?` for the ${EV}`:'';$('av-choose').textContent=chosen?`✓ The ${a.name} is your beast${fe}`:`Choose the ${a.name}${fe}`;$('av-choose').setAttribute('aria-pressed',chosen);
  $('av-other').textContent=`See the ${AV[o].name} (${AV[o].kind.replace('The ','')}) ›`;
  const pg=$('avpage');pg.hidden=false;pg.scrollTop=0;document.body.style.overflow='hidden';$('av-h').focus({preventScroll:true})}
function closeAv(){$('avpage').hidden=true;if(AVHOME&&$('avpage').parentNode!==AVHOME)AVHOME.append($('avpage'));document.body.style.overflow='';const c=document.querySelector(`.avcard[data-av="${AVOPEN}"]`);c&&c.focus({preventScroll:true})}
document.querySelectorAll('.avcard').forEach(c=>c.addEventListener('click',()=>showAv(c.dataset.av)));
$('av-back').addEventListener('click',closeAv);
$('av-choose').addEventListener('click',()=>{setAvatar(AVOPEN);showAv(AVOPEN);setTimeout(closeAv,450)});
$('av-other').addEventListener('click',()=>showAv(AVOPEN==='bear'?'orca':'bear'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('avpage').hidden)closeAv()});

// Each event has its own beast: picked with the goal, otherwise sprints get the Grizzly and longer races the Orca.
function defaultBeast(ev){const d=parseInt(ev,10)||0;return d<=100?'bear':'orca'}
function beastFor(ev){const g=(typeof S!=='undefined'&&S&&S.goals||[]).find(x=>x.event===ev);return g&&(g.beast==='bear'||g.beast==='orca')?g.beast:defaultBeast(ev)}
