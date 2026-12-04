// ----- Walkthrough: how it works, then the shark and the two beasts -----
AV.shark={name:'The Shark',kind:'Your goal',tag:'The shark is your goal. It swims your goal time and never slows down.',
  stats:[['Hunger',5],['Patience',5],['Mercy',0]],
  bestTitle:'Pick it for each event',best:['USA B to AAAA','Sectionals','States','Your own cuts','Your own time'],
  powTitle:'How the chase works',pow:[['Set it','when you set a goal for an event, pick its shark: a time standard or your own time.'],['Chase it','each race shows how far behind the shark you are.'],['Beast mode','get close and you turn into your Grizzly or Orca. You pick how close.'],['GOAT mode','beat it and you are the GOAT. Then pick a faster shark.']],
  fact:'Great white sharks can swim in bursts of up to 25 mph.',art:'__SHARKART__'};
AV.goat={name:'The GOAT',kind:'Ahead of the shark',tag:'You beat the shark. Now you are the greatest of all time.',
  stats:[['Speed',5],['Swagger',5],['Focus',5]],
  bestTitle:'How to unlock',best:['Beat your shark','Any event','Any stroke'],
  powTitle:'GOAT powers',pow:[['Out in front','your lane shows the GOAT ahead of the shark.'],['Level up','pick a faster shark and start a new chase.'],['Rare air','goats climb where nothing else can. So can your times.']],
  fact:'Mountain goats climb cliffs so steep they look straight up, and their babies can stand within minutes of being born.',art:'__GOATART__'};
const ONB_ORDER=['shark','bear','orca','goat'];let ONB_DONE=null,ONB_I=0;
function onbSlide(k,i){const a=AV[k],n=ONB_ORDER.length+1,beast=k==='bear'||k==='orca';
  return`<article class="onb-slide avslide" data-k="${k}" aria-roledescription="slide" aria-label="${i+1} of ${n}: ${a.name}">
  <div class="av-art">${a.art.replace(/id="/g,`id="o${k}`).replace(/url\(#/g,`url(#o${k}`)}</div><div class="av-body">
  <p class="av-kind">${a.kind}</p><h2 class="av-h" tabindex="-1">${a.name}</h2><p class="av-tag">${a.tag}</p>
  <div class="av-stats">${a.stats.map(([s,v])=>`<div class="av-stat"><span>${s}</span><span class="av-pips" role="img" aria-label="${s}: ${v} out of 5">${[1,2,3,4,5].map(j=>`<i class="${j<=v?'on':''}"></i>`).join('')}</span></div>`).join('')}</div>
  <h3 class="av-sh">${a.bestTitle||'Best for'}</h3><div class="av-best">${a.best.map(e=>`<span>${e}</span>`).join('')}</div>
  <h3 class="av-sh">${a.powTitle||'Superpowers'}</h3><ul class="av-pow">${a.pow.map(([b,t])=>`<li><b>${b}:</b> ${t}</li>`).join('')}</ul>
  <p class="av-fact">${a.fact}</p>
  ${beast?`<p class="onb-pick"><b>Your pick, event by event.</b> When you set a goal for an event, you choose its beast and how close you need to get. Until then, 50s and 100s get the Grizzly and longer races get the Orca.</p>`:''}
  </div></article>`}
function onbSync(){document.querySelectorAll('.onb-choose').forEach(b=>{const k=b.dataset.av,on=$('f-avatar').value===k;b.textContent=on?`✓ The ${AV[k].name} is your beast`:`Choose the ${AV[k].name}`;b.setAttribute('aria-pressed',on)})}
(function(){const tr=$('onb-track');tr.insertAdjacentHTML('beforeend',ONB_ORDER.map((k,i)=>onbSlide(k,i+1)).join(''));
  const n=tr.children.length;$('onb-dots').innerHTML=[...Array(n)].map((_,i)=>`<button type="button" aria-label="Page ${i+1}"></button>`).join('');
  const go=i=>{i=Math.max(0,Math.min(n-1,i));tr.scrollTo({left:i*tr.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
  const upd=()=>{const i=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));if(i===ONB_I&&tr.dataset.ready)return;ONB_I=i;tr.dataset.ready=1;
    [...$('onb-dots').children].forEach((d,j)=>d.setAttribute('aria-current',j===i?'step':'false'));
    [...tr.children].forEach((s,j)=>{s.setAttribute('aria-hidden',j!==i);s.inert=j!==i});
    $('onb-next').textContent=i===n-1?'Set up ›':'Next ›';$('onb-skip').style.visibility=i===n-1?'hidden':'visible'};
  let t;tr.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(upd,60)},{passive:true});
  addEventListener('resize',()=>{if(!$('onb').hidden)tr.scrollLeft=ONB_I*tr.clientWidth});
  $('onb-dots').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go([...b.parentNode.children].indexOf(b))});
  $('onb-next').addEventListener('click',()=>ONB_I>=n-1?onbClose():go(ONB_I+1));
  $('onb-skip').addEventListener('click',onbClose);
  tr.addEventListener('click',e=>{const b=e.target.closest('.onb-choose');if(!b)return;setAvatar(b.dataset.av);onbSync()});
  document.addEventListener('keydown',e=>{if($('onb').hidden)return;if(e.key==='ArrowRight')go(ONB_I+1);else if(e.key==='ArrowLeft')go(ONB_I-1);else if(e.key==='Escape')onbClose()});
  window.onbGo=go;window.onbUpd=upd})();
function showOnb(done){ONB_DONE=done||null;onbSync();const o=$('onb'),tr=$('onb-track');o.hidden=false;document.body.style.overflow='hidden';
  tr.scrollLeft=0;[...tr.children].forEach(s=>s.scrollTop=0);delete tr.dataset.ready;ONB_I=-1;onbUpd();
  const h=o.querySelector('.onb-h');h&&h.focus({preventScroll:true})}
function onbClose(){$('onb').hidden=true;document.body.style.overflow='';const d=ONB_DONE;ONB_DONE=null;if(d)d();else{const l=$('onb-open');l&&l.focus({preventScroll:true})}}
$('onb-open')&&$('onb-open').addEventListener('click',()=>showOnb());
