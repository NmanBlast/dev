(()=>{
'use strict';
const $=s=>document.querySelector(s),on=(s,fn)=>$(s).addEventListener('click',fn);
const txt=(a,b)=>document.documentElement.lang==='en'?b:a;
const opts=window.shopSettings||{}, priced=Number.isFinite(opts.priceUSD)&&opts.priceUSD>0;
let url;
try{const u=new URL(opts.wiseURL);if(priced && u.protocol==='https:'&&['wise.com','www.wise.com'].includes(u.host)&&!u.username&&!u.password&&u.pathname.length>1) url=u.href}catch{}
if(url){$('#pay').href=url;$('#manual').hidden=true;$('#direct').hidden=false}
const price=()=>priced?'$'+opts.priceUSD.toFixed(2)+' USD':'';
const tiers=[[19, 0, 100, "Carbón", "Coal"], [27, 1000, 95, "Carbón", "Coal"], [35, 2500, 90, "Hierro en bruto", "Raw iron"], [43, 5000, 85, "Hierro en bruto", "Raw iron"], [51, 9500, 80, "Hierro", "Iron"], [59, 18000, 75, "Hierro", "Iron"], [67, 32000, 70, "Oro en bruto", "Raw gold"], [75, 55000, 65, "Oro", "Gold"], [87, 90000, 60, "Esmeralda", "Emerald"], [99, 150000, 55, "Netherita", "Netherite"]];
let chosen=2;
function demo(i){
 chosen=i;
 $('.levels').querySelectorAll('button').forEach((el,k)=>{el.setAttribute('aria-pressed',String(i===k));el.setAttribute('aria-label',txt('Nivel ','Level ')+(k+1))});
 const [size,cost,chance,es,en]=tiers[i],format=n=>n.toLocaleString(txt('es-ES','en-GB'),{useGrouping:true});

 $('#level').textContent=txt('NIVEL ','LEVEL ')+(i+1);
 $('#grid span').style.width=(size/tiers[tiers.length-1][0]*100)+'%';
 $('#size').textContent=[size,size,size].join(' × ');
 $('#area').textContent=format(size**3)+txt(' bloques',' blocks');
 $('#chance').textContent=txt(es,en)+' · '+chance+txt('% de éxito','% success');
 $('#coins').textContent=i?format(cost)+txt(' monedas',' coins'):txt('Nivel inicial','Initial level');
}
tiers.forEach((s,i)=>{const b=document.createElement('button');b.textContent=i+1;b.onclick=()=>demo(i);$('.levels').append(b)});
function order(){
 const v=$('#software').value.trim(),p=priced?' ('+price()+')':'';
 $('#request').value=txt('Hola NmanBlast, quiero comprar VoidClaims 2.9.0-beta1','Hi NmanBlast, I’d like to buy VoidClaims 2.9.0-beta1')+p+'. '+(v?txt('Uso ','I use ')+v+'. ':'')+txt('¿Me confirmas compatibilidad, precio, licencia y cómo pagar por Wise?','Could you confirm compatibility, price, license and how to pay via Wise?');
 $('#notice').textContent='';
}
function refresh(){
 document.querySelectorAll('[data-alt]').forEach(el=>{el.dataset.es??=el.textContent;el.textContent=txt(el.dataset.es,el.dataset.alt)});
 $('#buyText').textContent=priced?txt('Comprar · ','Buy · ')+price():txt('Pedir VoidClaims','Order VoidClaims');
 $('#total').textContent=price()||txt('Precio por consulta','Request a quote');
 demo(chosen);order();
}
document.querySelectorAll('[data-lang]').forEach(el=>el.addEventListener('click',refresh));refresh();
for(const id of ['#purchase','#buyAgain'])on(id,()=>{$('#order').showModal()});
on('.exit',()=>$('#order').close());$('#software').oninput=order;
on('#copyOrder',async()=>{
 const el=$('#request');let ok=false;
 try{await navigator.clipboard.writeText(el.value);ok=true}catch{el.select();try{ok=document.execCommand('copy')}catch{}}
 $('#notice').textContent=ok?txt('Copiado. Pégalo en Discord y envíalo a NmanBlast.','Copied. Paste it into Discord and send it to NmanBlast.'):txt('Selecciona el mensaje y cópialo.','Select the message and copy it.');
});
function menu(b){$('.header nav').classList.toggle('open',b);$('#burger').setAttribute('aria-expanded',String(b))}
function panel(b){$('#panel').hidden=!b;$('#listen').setAttribute('aria-expanded',String(b))}
on('#burger',()=>{menu(!$('.header nav').classList.contains('open'));panel(false)});
on('.header nav',()=>menu(false));
on('#listen',()=>{panel($('#panel').hidden);menu(false)});on('#hidePlayer',()=>panel(false));
document.addEventListener('click',e=>{if(!e.target.closest('.player'))panel(false);if(!e.target.closest('.header'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){panel(false);menu(false)}});
const audio=$('#sound'),tracks=(window.musicFiles||[]).filter(n=>/^[^/\\]+\.(mp3|wav|ogg|m4a|opus)$/i.test(n)).map(n=>({label:n,path:'music/'+encodeURIComponent(n)}));
let index=0;
function play(i){
 index=i;$('#audioStatus').textContent='';
 audio.src=tracks[i].path;audio.play().catch(e=>{if(e.name!=='AbortError')$('#audioStatus').textContent=txt('No se pudo reproducir esta pista.','This track could not be played.')});
 [...$('#tracks').children].forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
}
function list(){
 $('#tracks').replaceChildren();
 tracks.forEach(({label},i)=>{const b=document.createElement('button');b.textContent='▷  '+label.replace(/\.[^.]*$/,'').replaceAll('_',' ');b.onclick=()=>play(i);$('#tracks').append(b)});
}
audio.volume=.22;list();if(tracks.length){
 audio.src=tracks[0].path;
 function clearRetry(){
   document.removeEventListener('click',retry,true);
   document.removeEventListener('keydown',retry,true);
 }
 function retry(e){
   if(!e.isTrusted||e.target.closest('#panel')||e.ctrlKey||e.altKey||e.metaKey)return;
   clearRetry();
   audio.play().catch(()=>{});
 }
 audio.addEventListener('play',clearRetry,{once:true});
 audio.play().catch(err=>{
   if(err.name==='NotAllowedError'&&audio.paused){
     document.addEventListener('click',retry,true);
     document.addEventListener('keydown',retry,true);
   }
 });
}
audio.onended=()=>{if(tracks.length)play((index+1)%tracks.length)};
audio.onplaying=()=>$('.player').classList.add('playing');
audio.onpause=()=>$('.player').classList.remove('playing');
$('#files').onchange=e=>{const start=tracks.length;for(const f of e.target.files)tracks.push({label:f.name,path:URL.createObjectURL(f)});list();if(tracks.length>start)play(start)};
for(let i=0;i<55;i++){let b=document.createElement('i');b.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*100+'%;animation-delay:-'+Math.random()*6+'s';$('#dust').append(b)}
})();
