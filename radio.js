(()=>{
'use strict';
const $=id=>document.getElementById(id),a=$('sound'),box=$('radio'),tr=(es,en)=>document.documentElement.lang==='en'?en:es;
const clock=n=>isFinite(n)?Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'):'0:00';
const icons={prev:'M5 5v14M19 5 8 12l11 7z',next:'M19 5v14M5 5l11 7-11 7z',play:'M7 4l12 8-12 8z',pause:'M8 5v14M16 5v14',mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',sound:'M3 9h4l5-4v14l-5-4H3z M16 9q3 3 0 6M19 6q6 6 0 12',shuffle:'M3 6h3c6 0 6 12 12 12h3m-3-3 3 3-3 3M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-3-3 3 3-3 3',min:'M5 12h14',queue:'M3 5h18M3 11h10M3 17h8M17 11l5 4-5 4z'};
function label(el,v){el.title=v;el.setAttribute('aria-label',v)}
function icon(id,k,es,en){const el=$(id);el.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';label(el,tr(es,en))}
function track(entry,local){
 const o=typeof entry==='string'?{file:entry}:entry;
 const f=o.file,clean=f.replace(/\.[^.]+$/,'').replace(/\s*\[[\w-]{11}\]\s*$/,'').replaceAll('_',' ').trim();
 const split=clean.split(/\s+[-–—]\s+/), artist=split.length>1?split.shift():'';
 const sample=!local&&f==='Gymnopedie.mp3';
 return {file:f,src:local||'music/'+encodeURIComponent(f),title:o.title||(sample?'Gymnopédie n.º 1':split.join(' – ')),artist:o.artist||(sample?'Erik Satie · Teknopazzo':artist),album:o.album,year:o.year};
}
const tracks=(window.musicFiles||[]).filter(v=>/^[^/\\]+\.(mp3|wav|ogg|m4a|opus)$/i.test(typeof v==='string'?v:v?.file)).map(v=>track(v));
let random=true,cur=-1,queue=[],past=[],waiting=false,failed=false;
function mix(arr){for(let i=arr.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
function cycle(){
 const ids=tracks.map((_,i)=>i);
 if(!random)return ids.slice(cur+1).concat(ids.slice(0,cur+1));
 mix(ids);if(ids.length>1&&ids[0]===cur)ids.push(ids.shift());return ids
}
function expanded(open){
 $('radioMore').hidden=!open;
 for(const id of ['rqueue','rtoggle'])$(id).setAttribute('aria-expanded',String(open));
 if(open){box.classList.remove('mini');const el=$('rlist').querySelector('[aria-pressed=true]');if(el)$('rlist').scrollTop=el.offsetTop-$('rlist').offsetTop}
}
function volume(){
 const n=a.muted?0:Math.round(a.volume*100);
 $('rvol').value=n;$('rvol').style.setProperty('--val',n+'%');$('rpercent').textContent=n+'%';
 n?icon('rmute','sound','Silenciar','Mute'):icon('rmute','mute','Activar sonido','Unmute')
}
function time(){
 const d=a.duration, t=a.currentTime||0;
 $('rnow').textContent=clock(t);$('rend').textContent=clock(d);
 const seek=$('rseek');seek.disabled=!d||!isFinite(d);seek.value=seek.disabled?0:1000*t/d;seek.style.setProperty('--val',seek.value/10+'%');
 const item=tracks[cur];if(item)$('rmeta').textContent=[item.album,item.year,item.file.split('.').pop().toUpperCase(),d?clock(d):'',tr('Pista ','Track ')+(cur+1)+' / '+tracks.length].filter(Boolean).join(' · ');
}
function status(){
 box.classList.toggle('playing',!a.paused);
 a.paused?icon('rplay','play','Reproducir','Play'):icon('rplay','pause','Pausar','Pause');
 const item=tracks[cur];
 $('rby').textContent=failed?tr('Pista no disponible','Track unavailable'):waiting?tr('Pulsa para reproducir','Press play to listen'):item?.artist||tr('Música','Music');
}
function draw(){
 const item=tracks[cur];
 $('rname').textContent=$('rtitle').textContent=item?.title||tr('Añadir música','Add music');
 $('rartist').textContent=item?.artist||'';
 $('rcount').textContent=tracks.length;
 icon('rprev','prev','Anterior','Previous');icon('rnext','next','Siguiente','Next');icon('rqueue','queue','Lista y detalles','Playlist and details');icon('rmin','min','Minimizar','Minimize');icon('rshuffle','shuffle','Orden aleatorio','Shuffle');
 label($('rtoggle'),tr('Lista y detalles','Playlist and details'));
 $('rshuffle').setAttribute('aria-pressed',String(random));
 $('rlist').replaceChildren(...tracks.map((t,i)=>{
  const b=document.createElement('button');b.textContent=(cur===i?'♫  ':'')+t.title;b.setAttribute('aria-pressed',String(cur===i));
  if(t.artist){const sm=document.createElement('small');sm.textContent=t.artist;b.append(sm)}
  b.onclick=()=>{queue=queue.filter(n=>n!==i);start(i)};return b
 }));
 status();time();volume()
}
function run(){
 waiting=false;failed=false;
 a.play().catch(e=>{if(e.name==='AbortError')return;waiting=e.name==='NotAllowedError';failed=!waiting;status()});
}
function start(i,remember=true){
 if(!tracks.length){expanded(true);return}
 if(remember&&cur>=0&&cur!==i){past.push(cur);if(past.length>200)past.shift()}
 cur=i;a.src=tracks[i].src;run();draw()
}
function next(){if(!queue.length)queue=cycle();start(queue.shift())}
$('rprev').onclick=()=>{if(!past.length){a.currentTime=0;return}queue.unshift(cur);start(past.pop(),false)};
$('rnext').onclick=next;
$('rplay').onclick=()=>{if(cur<0)return expanded(true);if(a.paused)run();else a.pause()};
$('rshuffle').onclick=()=>{random=!random;queue=random?mix(tracks.map((_,i)=>i).filter(i=>i!==cur)):cycle();draw()};
$('rmute').onclick=()=>{if(!a.volume){a.volume=.1;a.muted=false}else a.muted=!a.muted;volume()};
$('rseek').oninput=e=>{if(isFinite(a.duration))a.currentTime=a.duration*e.target.value/1000;time()};
$('rvol').oninput=e=>{a.muted=false;a.volume=e.target.value/100;volume()};
$('rtoggle').onclick=$('rqueue').onclick=()=>expanded($('radioMore').hidden);
$('rmin').onclick=()=>{expanded(false);box.classList.add('mini')};
$('rclose').onclick=()=>expanded(false);
$('files').onchange=e=>{
 const before=tracks.length;
 for(const file of e.target.files)tracks.push(track(file.name,URL.createObjectURL(file)));
 if(tracks.length>before){queue=tracks.map((_,i)=>i).filter(n=>n!==before);if(random)mix(queue);start(before)}
 e.target.value=''
};
a.onplaying=()=>{waiting=failed=false;status()};a.onpause=status;a.ontimeupdate=a.ondurationchange=time;a.onvolumechange=volume;a.onended=next;
a.onerror=()=>{failed=true;status()};
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',draw));
document.addEventListener('click',e=>{if(!e.composedPath().includes(box))expanded(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expanded(false)});
function retry(e){if(waiting&&e.isTrusted&&!box.contains(e.target)&&!e.ctrlKey&&!e.altKey&&!e.metaKey)run()}
document.addEventListener('click',retry,true);document.addEventListener('keydown',retry,true);
a.volume=.1;if(tracks.length)next();else draw();
})();
