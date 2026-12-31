'use strict';
const $=id=>document.getElementById(id), out=$('result'), action=$('action');
const strings=JSON.parse($('words').textContent);
async function copyValue(value,success){
  try{await navigator.clipboard.writeText(value); $('status').textContent=success}
  catch{window.prompt(action.textContent,value)}
}
if($('iso')){
  const params=new URLSearchParams(location.search);
  const controls=['ev','iso','f'];
  for(const id of controls){
    const el=$(id);
    if([...el.options].some(o=>o.value===params.get(id))) el.value=params.get(id);
    el.onchange=update;
  }
  function update(){
    const ev=Number($('ev').value),iso=Number($('iso').value),f=Number($('f').value);
    const speed=2**ev*iso/100/(f*f);
    const stops=[.5,1,2,4,8,15,30,60,125,250,500,1000,2000,4000,8000,16000,32000,64000,128000];
    const nearest=stops.reduce((a,b)=>Math.abs(Math.log2(a/speed))<Math.abs(Math.log2(b/speed))?a:b);
    out.textContent=(nearest>1?'1/'+nearest:1/nearest)+' s';
    $('reading').textContent='EV '+ev+'   ·   ISO '+iso+'   ·   ƒ/'+f;
    $('status').textContent='';
    $('warn').hidden=nearest<=1000;
    $('meter').style.setProperty('--angle',(Math.log2(nearest)-7)*5+'deg');
    const url=new URL(location.href);
    for(const id of controls)url.searchParams.set(id,$(id).value);
    try{history.replaceState(null,'',url)}catch{}
    action.onclick=()=>copyValue(url.href,strings[9]);
  }
  update()
}else if($('prev')){
  const calculate=()=>{
    const a=Number($('prev').value),b=Number($('now').value);
    const fmt=v=> (v>0?'+':'')+v.toLocaleString(document.documentElement.lang,{maximumFractionDigits:2});
    const valid=[a,b].every(n=>Number.isFinite(n)&&n>=0.001&&n<=9999);
    out.textContent=valid?fmt(Math.round((b-a)*1000))+' g':'—';
    $('reading').textContent=valid?fmt(Math.round((b-a)*10000/a)/100)+'%':strings[4]
  };
  $('prev').oninput=$('now').oninput=calculate;
  action.onclick=()=>{ $('prev').value=$('now').value='';calculate();$('prev').focus() };
  calculate()
}else if($('note')){
  $('note').oninput=()=>{out.textContent=$('note').value.trim();action.disabled=!out.textContent;$('status').textContent=''};
  action.onclick=()=>copyValue(out.textContent,strings[3]);
  $('note').oninput()
}else{
  const video=$('movie'), scrub=$('scrub');
  let blob, end=0;
  const stop=()=>{video.pause();action.textContent=strings[2]};
  const seek=()=>{stop();video.currentTime=Number(scrub.value);out.textContent=Number(scrub.value).toFixed(2)+' s'};
  const fail=()=>{stop();scrub.disabled=action.disabled=true;out.textContent='—';$('status').textContent=strings[3]};
  $('pick').onchange=()=>{
    const file=$('pick').files[0];if(!file)return;
    stop();scrub.disabled=action.disabled=true;$('status').textContent='';
    if(blob)URL.revokeObjectURL(blob);
    video.src=blob=URL.createObjectURL(file)
  };
  video.onerror=fail;
  video.onloadedmetadata=()=>{
    if(!Number.isFinite(video.duration)||video.duration<0.3)return fail();
    scrub.max=video.duration-0.01;scrub.value=Math.min(1.5,video.duration/2);
    scrub.disabled=action.disabled=false;seek()
  };
  scrub.oninput=seek;
  action.onclick=async()=>{
    if(!video.paused){stop();return}
    const start=Math.max(0,Math.min(video.duration-3,Number(scrub.value)-1.5));
    end=start+3;video.currentTime=start;
    try{await video.play();action.textContent=strings[4]}catch(e){if(e.name!=='AbortError')fail()}
  };
  video.ontimeupdate=()=>{if(!video.paused&&video.currentTime>=end)seek()};
  video.onended=seek
}
