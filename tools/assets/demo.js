'use strict';
const one = s => document.querySelector(s);
function select(s,i) {
  document.querySelectorAll(s).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
}
document.querySelectorAll('[data-copy]').forEach(button=>button.onclick=async()=>{
  const source=one(button.dataset.copy);
  const original=button.textContent;
  button.disabled=true;
  try {
    await navigator.clipboard.writeText(source.innerText);
    button.textContent='已复制 ✓';
  } catch {
    const r=document.createRange();
    r.selectNodeContents(source);
    getSelection().removeAllRanges();
    getSelection().addRange(r);
    button.textContent='已选中，请手动复制';
  }
  setTimeout(()=>{button.textContent=original;button.disabled=false},2100);
});
if(one('.jp')){
 const words=[['夕日 · ゆうひ','名词，指傍晚的太阳。后面的「が」标出句子的主语。'],['湖 · みずうみ','名词，意为湖。这里的「に」表示太阳沉下去的方向。'],['沈む ＋ ていく','「ていく」描绘变化的过程。夕阳一点点沉下去。']];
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
   one('.sound strong').textContent=quiet?'降噪模式':'通透模式';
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
   one('.play strong').textContent=['月亮邮局','潮汐以北','夜班轮渡','夏日残响','最后一班车'][current];
   one('#track').textContent='0'+(current+1)+' / 05　·　'+(seq?'第 '+seq+' 次抽取':'示例歌单');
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
   one('.drive b').textContent=rw?'读写 · RW':'只读 · RO';
   one('#mount').textContent=rw?'还原为只读':'模拟切换为读写';
 };
}
