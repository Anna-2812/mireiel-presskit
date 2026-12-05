(function(){
const L=()=>document.documentElement.lang==='en'?'en':'es';

/* ---------- map ---------- */
const ZONES={
  marbella:{es:'Marbella',en:'Marbella',v:['Lemmon Marbella','Mantra Marbella','Bésame Marbella','KOA Marbella']},
  costasol:{es:'Málaga & Costa del Sol',en:'Málaga & Costa del Sol',v:['Atrévete <i>· Torremolinos</i>','Clocktower <i>· Benalmádena</i>','Coltán <i>· Fuengirola</i>',{es:'Boat Parties <i>· Málaga y Benalmádena</i>',en:'Boat Parties <i>· Málaga & Benalmádena</i>'}]},
  granada:{es:'Granada & Sierra Nevada',en:'Granada & Sierra Nevada',v:['Taboa','Discoteca Nogal','Babel','Camden','Kasanegra','Chimenea Discoteca <i>· Sierra Nevada</i>']},
  tropical:{es:'Costa Tropical',en:'Costa Tropical',v:['Papaya Beach Club','Bambú Beach Club','Arena Tropical']},
  jaen:{es:'Jaén',en:'Jaén',v:['Festival <i>· Jaén</i>']},
  almeria:{es:'Almería',en:'Almería',v:['Feria de Chirivel']},
  lleida:{es:'Cataluña',en:'Catalonia',v:['Discoteca Collins <i>· Lleida</i>',{es:'<i>Con empresa de eventos en Cataluña</i>',en:'<i>With an events company in Catalonia</i>'}]}
};
const ORDER=['granada','costasol','marbella','tropical','almeria','jaen','lleida'];
const pins=[...document.querySelectorAll('.pin')];
const chips=document.getElementById('zchips');
let cur='granada',auto=null,touched=false;
function txt(x){return typeof x==='string'?x:x[L()]}
function renderChips(){chips.innerHTML=ORDER.map(k=>`<button data-z="${k}" class="${k===cur?'on':''}">${ZONES[k][L()]}</button>`).join('');
  chips.querySelectorAll('button').forEach(b=>b.onclick=()=>{touched=true;stop();sel(b.dataset.z)})}
function sel(k){cur=k;const z=ZONES[k];
  document.getElementById('mz-name').innerHTML=z[L()];
  document.getElementById('mz-list').innerHTML=z.v.map((v,i)=>`<li style="animation-delay:${i*.06}s">${txt(v)}</li>`).join('');
  pins.forEach(p=>p.classList.toggle('sel',p.dataset.z===k));
  chips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.z===k));}
function stop(){clearInterval(auto);auto=null}
pins.forEach(p=>p.addEventListener('click',()=>{touched=true;stop();sel(p.dataset.z)}));
renderChips();sel(cur);
const mw=document.querySelector('.mapwrap');
new IntersectionObserver((es,o)=>es.forEach(e=>{if(!e.isIntersecting)return;o.disconnect();
  ORDER.forEach((k,i)=>setTimeout(()=>document.querySelector(`.pin[data-z="${k}"]`).classList.add('on'),250+i*220));
  let i=0;auto=setInterval(()=>{if(touched)return stop();i=(i+1)%ORDER.length;sel(ORDER[i])},3200);
}),{threshold:.3}).observe(mw);

document.addEventListener('langchange',()=>{renderChips();sel(cur)});
})();
