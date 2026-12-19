(()=>{
'use strict';
const d=document,by=id=>d.getElementById(id),root=d.documentElement,stage=by('stage'),clear=by('clear'),film=by('film'),snow=by('snow'),screen=by('screen'),watch=by('watch'),close=by('close'),download=by('download');
const mediaMotion=matchMedia('(prefers-reduced-motion: reduce)'),portrait=matchMedia('(orientation: portrait)');
const select=(key,val)=>d.querySelectorAll('[data-'+key+']').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===val)));
let visible=true;
let snowing=!mediaMotion.matches,retainedBlob='';
const en=()=>root.lang==='en';
function nameOf(el,val){el.title=val;el.setAttribute('aria-label',val)}
function updateLabels(){
 const hidden=stage.classList.contains('clear');
 nameOf(clear,hidden?(en()?'Show titles':'Вернуть текст'):(en()?'View panorama':'Смотреть панораму'));
 clear.setAttribute('aria-pressed',String(hidden));
 nameOf(snow,en()?'Snowfall':'Снегопад');snow.setAttribute('aria-pressed',String(snowing));
 nameOf(close,en()?'Close':'Закрыть');nameOf(film,en()?'Game teaser':'Тизер игры');
}
by('languages').setAttribute('aria-label',en()?'Language':'Язык');
by('lights').setAttribute('aria-label',en()?'Lighting':'Освещение');
watch.href='/'+root.lang+'/teaser/';
const activeLang=d.querySelector('[data-lang="'+root.lang+'"]');
if(!activeLang.hasAttribute('aria-current'))activeLang.setAttribute('aria-current','true');
function loadScene(time){
 const template=by('load-'+time);
 if(template)template.replaceWith(template.content);
}
d.querySelectorAll('[data-time]').forEach(b=>{
 const time=b.dataset.time;
 b.onpointerenter=b.onfocus=()=>loadScene(time);
 b.onclick=()=>{loadScene(time);root.dataset.view=time;select('time',time)};
});
clear.onclick=()=>{const v=stage.classList.toggle('clear');d.querySelectorAll('.layer').forEach(layer=>layer.inert=v);updateLabels()};
d.addEventListener('keydown',e=>{if(e.key==='Escape'&&stage.classList.contains('clear'))clear.click()});
updateLabels();
function movie(key){
 const bin=by('embedded-'+key);
 if(!bin)return '/assets/'+key+'.mp4';
 const part=bin.textContent.trim(),buffers=[];
 for(let i=0;i<part.length;i+=65536){
   const b=atob(part.slice(i,i+65536)),u=new Uint8Array(b.length);
   for(let j=0;j<b.length;j++)u[j]=b.charCodeAt(j);
   buffers.push(u)
 }
 retainedBlob=URL.createObjectURL(new Blob(buffers,{type:'video/mp4'}));
 return retainedBlob
}
watch.onclick=event=>{
 if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!film.showModal)return;
 event.preventDefault();
 const tall=portrait.matches;
 screen.classList.toggle('portrait',tall);
 const key='snow-'+root.lang+(tall?'-v':'');
 download.hidden=true;screen.src=download.href=movie(key);
 film.showModal();updateWeather();
 screen.play().catch(()=>{if(film.open)screen.controls=true})
};
screen.onerror=()=>{if(film.open)download.hidden=false};
close.onclick=()=>film.close();
film.addEventListener('click',e=>{if(e.target===film)film.close()});
film.addEventListener('close',()=>{
 screen.pause();screen.removeAttribute('src');screen.load();download.removeAttribute('href');
 if(retainedBlob){URL.revokeObjectURL(retainedBlob);retainedBlob=''}
 updateWeather();watch.focus({preventScroll:true})
});
const c=by('flakes'),g=c.getContext('2d');
const flakes=Array.from({length:220},()=>[Math.random(),Math.random(),Math.random()]);
let w=0,h=0,px,previous=0,cycle=null,clock=0;
function resize(){
 if(!g)return;w=stage.clientWidth;h=stage.clientHeight;px=Math.min(devicePixelRatio||1,2);
 c.width=Math.round(w*px);c.height=Math.round(h*px);
 g.setTransform(px,0,0,px,0,0)
}
function updateWeather(){
 if(!g)return;
 if(cycle!==null){cancelAnimationFrame(cycle);cycle=null}
 if(!visible||!snowing||d.hidden||film.open){g.clearRect(0,0,w,h);return}
 previous=performance.now();cycle=requestAnimationFrame(draw)
}
function draw(now){
 cycle=requestAnimationFrame(draw);
 if(now-previous<31)return;
 clock+=Math.min(.1,(now-previous)/1000);previous=now;
 g.clearRect(0,0,w,h);g.fillStyle='white';
 for(let i=0;i<Math.min(flakes.length,Math.round(w*h/5900));i++){
  let [u,v,z]=flakes[i],x=(u*w+20*Math.sin(clock*.54+v*8)+clock*(5+z*13))%(w+50)-23,y=(v*h+clock*(12+z*33))%(h+6)-3;
  g.globalAlpha=.22+z*.51;g.beginPath();g.arc(x,y,.5+z*1.12,0,Math.PI*2);g.fill()
 }
}
if('IntersectionObserver' in window){
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;updateWeather()}).observe(stage);
}
resize();addEventListener('resize',resize);
mediaMotion.addEventListener('change',()=>{snowing=!mediaMotion.matches;updateLabels();updateWeather()});
snow.onclick=()=>{snowing=!snowing;updateLabels();updateWeather()};
d.addEventListener('visibilitychange',updateWeather);updateWeather();
})();
