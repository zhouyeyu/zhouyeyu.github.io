'use strict';
const one = s => document.querySelector(s);
const ui=JSON.parse(one('#strings').textContent),d=ui.demo;
if(one('.compare')){
 const slider=one('.compare input');
 slider.oninput=()=>one('.compare').style.setProperty('--cut',slider.value+'%');
}
function closeMenus(e){
 document.querySelectorAll('header details[open]').forEach(el=>{
  if(!el.contains(e.target)||e.target.closest('a')||e.key==='Escape')el.open=false;
 });
}
document.addEventListener('click',closeMenus);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus(e)});
function select(s,i) {
  document.querySelectorAll(s).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
  const source=one(button.dataset.copy);
  const original=button.textContent;
  button.disabled=true;
  try {
    await navigator.clipboard.writeText(source.innerText);
    button.textContent=ui.copied;
  } catch {
    const r=document.createRange();
    r.selectNodeContents(source);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    button.textContent=ui.selected;
  }
  setTimeout(()=>{button.textContent=original;button.disabled=false},2100);
});
if(one('.jp')){
 const words=[['夕日 · ゆうひ',d[3]],['湖 · みずうみ',d[4]],['沈む ＋ ていく',d[5]]];
 document.querySelectorAll('.jp button').forEach((b,i)=>b.onclick=()=>{
   select('.jp button',i);
   one('#gloss b').textContent=words[i][0];
   one('#gloss p').textContent=words[i][1];
 });
}
if(one('.sound')){
 let quiet=false,last=-1,key='';
 function toggle(to=!quiet){
   quiet=to;
   one('.sound').classList.toggle('quiet',quiet);
   one('.sound strong').textContent=quiet?d[2]:d[1];
   select('.switch button',Number(quiet));
 }
 one('#option').onclick=()=>toggle();
 document.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>toggle(!!i));
 window.addEventListener('keyup',e=>{
   if(e.key!=='Alt')return;
   if(key===e.code && e.timeStamp-last<=350){
     toggle(); key='';
   } else { key=e.code;last=e.timeStamp; }
 });
}
if(one('.dice')){
 let mode=0,current=0,seq=0,seed=0;
 function reset(){
   seed=2166136261;
   for(const c of one('input').value)seed=Math.imul(seed^c.charCodeAt(0),16777619);
   current=seq=0; draw();
 }
 function draw(){
   one('.play strong').textContent=d[8+current];
   one('#track').textContent='0'+(current+1)+' / 05　·　'+(seq?d[2].replace('#',seq):d[1]);
   one('.record').style.transform='rotate('+seq*150+'deg)';
 }
 document.querySelectorAll('.switch button').forEach((b,i)=>b.onclick=()=>{mode=i;select('.switch button',i)});
 one('#skip').onclick=()=>{
   let v=seed=(seed+0x6D2B79F5)|0;
   v=Math.imul(v^v>>>15,v|1);
   v^=v+Math.imul(v^v>>>7,v|61);
   const next=Math.floor(((v^v>>>14)>>>0)/4294967296*(5-mode));
   current=mode && next>=current ? next+1 : next;
   seq++;draw();
 };
 one('form').onsubmit=e=>{e.preventDefault();reset()};
 reset();
}
if(one('.drive')){
 one('#mount').onclick=()=>{
   const rw=one('.drive').classList.toggle('rw');
   one('.drive b').textContent=rw?d[3]+' · RW':d[2]+' · RO';
   one('#mount').textContent=rw?d[7]:d[6];
 };
}
