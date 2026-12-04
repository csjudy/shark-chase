// ----- Your own shark speeds: named sets of cuts pasted in from anywhere -----
const csEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const CS_EVENTS=['50 Free','100 Free','200 Free','500 Free','1000 Free','1650 Free','50 Back','100 Back','200 Back','50 Breast','100 Breast','200 Breast','50 Fly','100 Fly','200 Fly','100 IM','200 IM','400 IM'];
let CS=[],CS_EDIT=null;
const csFind=(list,t)=>/^c:/.test(t||'')?(list||[]).find(x=>'c:'+x.id===t)||null:null;
function customShark(p){return csFind(p&&p.sharks,p&&p.target)}
// how the shark is described in sentences ("… where there is one, otherwise USA B")
function SHARKFALL(p){const t=p.target,c=customShark(p);
  if(c)return`${c.label} where there is one, otherwise USA B`;
  if(t==='state')return p.state==='none'?'USA B':'state cuts where there is one, otherwise USA B';
  if(t==='sect')return'NY Sectionals (Division 1) cuts where there is one, otherwise USA B';
  return'USA '+t}
// read pasted text into {event: time}
function csParse(text){const cuts={};let found=0,skipped=0,multi=0,pending=null;
  const TIME=/\b\d{1,2}:\d{2}(?:\.\d{1,2})?\b|\b\d{1,2}\.\d{1,2}\b/g;
  const STROKE=[[/\b(free(style)?|fr|fs)\b/,'Free'],[/\b(breast(stroke)?|br|brst)\b/,'Breast'],[/\b(back(stroke)?|bk|ba)\b/,'Back'],[/\b(butterfly|fly|fl)\b/,'Fly'],[/\b(i\.?m\.?|individual medley|medley)\b/,'IM']];
  String(text||'').split(/\r?\n|;/).forEach(line=>{const l=line.toLowerCase().replace(/[–—]/g,'-');if(!l.trim())return;
    if(/relay/.test(l)){skipped++;pending=null;return}
    const times=(l.match(TIME)||[]).filter(x=>!/^\d{1,2}\.\d$/.test(x)||true),rest=l.replace(TIME,' ');
    const dm=rest.match(/\b(50|100|200|400|500|1000|1650)\b/),sm=STROKE.find(([re])=>re.test(rest));
    const ev=dm&&sm?`${dm[1]} ${sm[1]}`:null;
    if(ev&&!CS_EVENTS.includes(ev)){skipped++;pending=null;return}
    if(ev&&!times.length){pending=ev;return}          // event on one line, time on the next
    const use=ev||pending;pending=null;
    if(!use||!times.length){if(l.replace(/[^a-z0-9]/g,'').length>2)skipped++;return}
    const n=normTime(times[0]);if(!n.ok||!n.t){skipped++;return}
    if(times.length>1)multi++;
    if(!cuts[use])found++;cuts[use]=n.t});
  return{cuts,found,skipped,multi}}
function csGrid(cuts){const g=$('cs-grid');g.innerHTML='';CS_EVENTS.forEach(e=>{const w=document.createElement('div'),l=document.createElement('label'),i=document.createElement('input');
  const id='cs-'+e.replace(/\s+/g,'-');l.htmlFor=id;l.textContent=e;i.id=id;i.dataset.ev=e;i.inputMode='decimal';i.autocomplete='off';i.placeholder='—';i.value=(cuts&&cuts[e])||'';
  w.append(l,i);g.append(w)});csCount()}
function csCount(){const n=[...$('cs-grid').querySelectorAll('input')].filter(i=>i.value.trim()).length;$('cs-gridsum').textContent=n?`Check or type the times (${n} event${n===1?'':'s'})`:'Check or type the times'}
function csRender(keep){const sel=$('f-target'),v=keep||sel.value,grp=$('cs-group');
  grp.innerHTML=CS.map(c=>`<option value="c:${c.id}">${csEsc(c.label)}</option>`).join('');grp.hidden=!CS.length;
  sel.value=[...sel.options].some(o=>o.value===v&&!o.disabled)?v:'B';
  $('cs-list').innerHTML=CS.map(c=>{const n=Object.keys(c.cuts).length;return`<li><span><b>${csEsc(c.label)}</b> · ${n} event${n===1?'':'s'}</span><button type="button" class="cs-edit" data-id="${c.id}">Edit</button></li>`}).join('');
  $('cs-add').hidden=!$('cs-editor').hidden}
function csOpen(id){CS_EDIT=id||null;const c=CS.find(x=>x.id===id);
  $('cs-h').textContent=c?'Edit cuts':'Add your own cuts';$('cs-name').value=c?c.label:'';$('cs-paste').value='';$('cs-msg').textContent='';err('e-cs');
  csGrid(c?c.cuts:{});$('cs-gridbox').open=!!c;$('cs-del').hidden=!c;$('cs-editor').hidden=false;$('cs-add').hidden=true;$('cs-name').focus()}
function csClose(){$('cs-editor').hidden=true;CS_EDIT=null;csRender();$('cs-add').focus({preventScroll:true})}
let csT;$('cs-paste').addEventListener('input',()=>{clearTimeout(csT);csT=setTimeout(()=>{const r=csParse($('cs-paste').value);
  if(!$('cs-paste').value.trim()){$('cs-msg').textContent='';return}
  if(!r.found){$('cs-msg').textContent="Couldn't find any events and times in that. Try one event per line, like 100 Free 52.19, or type them below.";$('cs-gridbox').open=true;return}
  $('cs-grid').querySelectorAll('input').forEach(i=>{if(r.cuts[i.dataset.ev])i.value=r.cuts[i.dataset.ev]});csCount();$('cs-gridbox').open=true;
  $('cs-msg').textContent=`Found ${r.found} event${r.found===1?'':'s'}. Check them below.`+(r.multi?` Some lines had more than one time, so the first one was used.`:'')+(r.skipped?` Skipped ${r.skipped} line${r.skipped===1?'':'s'} that weren't an event and a time (relays are skipped).`:'')},250)});
$('cs-grid').addEventListener('input',csCount);
$('cs-add').addEventListener('click',()=>csOpen());
$('cs-list').addEventListener('click',e=>{const b=e.target.closest('.cs-edit');if(b)csOpen(b.dataset.id)});
$('cs-cancel').addEventListener('click',csClose);
$('cs-save').addEventListener('click',()=>{err('e-cs');const label=$('cs-name').value.trim(),cuts={},bad=[];
  $('cs-grid').querySelectorAll('input').forEach(i=>{const n=normTime(i.value);i.classList.toggle('bad',!n.ok);if(!n.ok)bad.push(i.dataset.ev);else if(n.t){i.value=n.t;cuts[i.dataset.ev]=n.t}});
  if(!label){err('e-cs','Give these cuts a name, like Indiana HS Sectionals.');$('cs-name').focus();return}
  if(bad.length){$('cs-gridbox').open=true;err('e-cs',`Check the time for ${bad.join(', ')}. Use minutes:seconds.hundredths, like 1:05.20, or seconds like 27.40.`);return}
  if(!Object.keys(cuts).length){$('cs-gridbox').open=true;err('e-cs','Paste or type at least one time.');return}
  let id=CS_EDIT;if(id){const c=CS.find(x=>x.id===id);c.label=label;c.cuts=cuts}else{id=Date.now().toString(36);CS.push({id,label,cuts})}
  $('cs-editor').hidden=true;CS_EDIT=null;csRender('c:'+id);$('f-target').focus({preventScroll:true})});
$('cs-del').addEventListener('click',()=>{const id=CS_EDIT;CS=CS.filter(x=>x.id!==id);$('cs-editor').hidden=true;CS_EDIT=null;csRender($('f-target').value==='c:'+id?'B':undefined);$('cs-add').focus({preventScroll:true})});
function csLoad(p){CS=JSON.parse(JSON.stringify((p&&p.sharks)||[]));$('cs-editor').hidden=true;CS_EDIT=null;csRender(p&&p.target)}
