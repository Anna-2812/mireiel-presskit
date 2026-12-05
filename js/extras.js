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

/* ---------- monta tu noche ---------- */
const EV=[['club',{es:'Club',en:'Club'}],['beach',{es:'Beach club',en:'Beach club'}],['boat',{es:'Boat party',en:'Boat party'}],['private',{es:'Evento privado',en:'Private event'}],['fair',{es:'Feria / festival',en:'Fair / festival'}]];
const SL=[['warm',{es:'Warm-up',en:'Warm-up'}],['peak',{es:'Peak time',en:'Peak time'}],['close',{es:'Cierre',en:'Closing'}]];
let ev='club',sl='peak';
const vb=document.getElementById('o-vb');
function opts(id,list,get,set){const el=document.getElementById(id);
  el.innerHTML=list.map(([k,n])=>`<button data-k="${k}" class="${k===get()?'on':''}">${n[L()]}</button>`).join('');
  el.querySelectorAll('button').forEach(b=>b.onclick=()=>{set(b.dataset.k);el.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));update()})}
function bpmY(b){return 20+(140-b)*2.5}
function curve(){const v=vb.value/100,lo=88+v*20,hi=110+v*20,mid=lo+(hi-lo)*.5;
  let p;
  if(sl==='warm')p=[lo-6,lo-4,lo,lo+3,mid-2,mid+1,mid+4,mid+7];
  else if(sl==='peak')p=[mid-6,mid-2,hi-8,hi-3,hi+1,hi-2,hi+2,hi+4];
  else p=[hi+2,hi+3,hi-1,hi-5,mid+2,mid-2,lo+4,lo];
  if(ev==='private'||ev==='fair')p=p.map(x=>x-3);
  p=p.map(x=>Math.max(82,Math.min(138,x)));
  const xs=p.map((_,i)=>i*(400/(p.length-1)));
  let d=`M${xs[0]},${bpmY(p[0])}`;
  for(let i=1;i<p.length;i++){const cx=(xs[i-1]+xs[i])/2;d+=` C${cx},${bpmY(p[i-1])} ${cx},${bpmY(p[i])} ${xs[i]},${bpmY(p[i])}`}
  document.getElementById('r-line').setAttribute('d',d);
  document.getElementById('r-area').setAttribute('d',d+` L400,170 L0,170 Z`);
  const dot=document.getElementById('r-dot');dot.setAttribute('cx',400);dot.setAttribute('cy',bpmY(p[p.length-1]));
  const a=Math.round(Math.min(...p)),b=Math.round(Math.max(...p));
  document.getElementById('r-bpm').innerHTML=`${a}<i>–</i>${b} <span class="lbl">BPM</span>`;
  return [a,b];
}
function mix(){const v=vb.value/100;
  const w={reg:(1-v)*48+6,pop:18,lat:(1-v)*16+8,house:v*42+4,dance:v*18+6};
  if(ev==='beach'||ev==='boat'){w.lat+=8;w.pop+=6}
  if(ev==='private'||ev==='fair'){w.pop+=14}
  if(ev==='club'&&sl==='peak'){w.dance+=8}
  if(sl==='warm'){w.pop+=6}
  const N={reg:{es:'Reggaetón',en:'Reggaeton'},pop:{es:'Pop',en:'Pop'},lat:{es:'Electro latino',en:'Latin electro'},house:{es:'House',en:'House'},dance:{es:'Dance',en:'Dance'}};
  const tot=Object.values(w).reduce((a,b)=>a+b,0);
  const rows=Object.entries(w).map(([k,x])=>[k,Math.round(x/tot*100)]).sort((a,b)=>b[1]-a[1]);
  const el=document.getElementById('r-mix');
  el.innerHTML=rows.map(([k,pc])=>`<div class="r"><span>${N[k][L()]}</span><span class="b"><i style="width:0"></i></span><span class="pc">${pc}%</span></div>`).join('');
  requestAnimationFrame(()=>el.querySelectorAll('.b i').forEach((i,n)=>i.style.width=rows[n][1]*1.6+'%'));
  return rows;
}
const D={
  es:{ev:{club:'una noche de club',beach:'una tarde-noche de beach club',boat:'una boat party',private:'un evento privado',fair:'una feria o festival'},
      sl:{warm:'Abre la noche subiendo poco a poco: temas reconocibles y tempo suave para que la gente vaya entrando.',peak:'Momento de máxima energía: los temas que todo el mundo canta y drops que mantienen la pista llena.',close:'Mantiene arriba la pista y la va llevando al final con himnos para cerrar a lo grande.'},
      vb:v=>v<.35?'Más reggaetón y latino.':v>.65?'Más house y dance.':'Mezcla de latino, pop y house.'},
  en:{ev:{club:'a club night',beach:'a beach club session',boat:'a boat party',private:'a private event',fair:'a fair or festival'},
      sl:{warm:'Opens the night building up slowly: recognisable tracks and a gentle tempo while people arrive.',peak:'Peak energy: the songs everyone sings and drops that keep the floor packed.',close:'Keeps the floor up and steers it to the end with anthems for a big finish.'},
      vb:v=>v<.35?'More reggaeton and Latin.':v>.65?'More house and dance.':'A mix of Latin, pop and house.'}
};
function update(){const [a,b]=curve();mix();const l=L(),d=D[l],v=vb.value/100;
  const slName=SL.find(x=>x[0]===sl)[1][l],evName=EV.find(x=>x[0]===ev)[1][l];
  document.getElementById('r-desc').textContent=(l==='es'?`${slName} para ${d.ev[ev]}. `:`${slName} for ${d.ev[ev]}. `)+d.sl[sl]+' '+d.vb(v);
  const style=l==='es'?(v<.35?'más reggaetón':v>.65?'más house':'mezcla'):(v<.35?'more reggaeton':v>.65?'more house':'a mix');
  const msg=l==='es'
   ?`¡Hola Mireiel! 👋 He montado mi noche en tu web:\n\n🎉 Evento: ${evName}\n⏱️ Momento: ${slName}\n🎶 Estilo: ${style} (${a}–${b} BPM)\n\n📅 Fecha: \n📍 Lugar: \n\n¿Tienes disponibilidad?`
   :`Hi Mireiel! 👋 I built my night on your website:\n\n🎉 Event: ${evName}\n⏱️ Time slot: ${slName}\n🎶 Vibe: ${style} (${a}–${b} BPM)\n\n📅 Date: \n📍 Venue: \n\nAre you available?`;
  document.getElementById('r-book').href='https://wa.me/34661877230?text='+encodeURIComponent(msg);
}
function build(){opts('o-ev',EV,()=>ev,k=>ev=k);opts('o-sl',SL,()=>sl,k=>sl=k);update()}
vb.addEventListener('input',update);
build();
document.addEventListener('langchange',()=>{renderChips();sel(cur);build()});
})();
