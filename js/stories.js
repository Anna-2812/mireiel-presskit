/* Gig stories (Instagram-style).
   To add a story: add an object to STORIES.
   - Photo story: { img:'img/file.jpg', title:'Venue', sub:{es:'City', en:'City'}, hl:'Highlight name' }
   - Text story:  { list:['Venue <i>· City</i>', ...], title:{es:'Zone',en:'Zone'}, hl:'...' }
   `hl` (optional) creates a highlight bubble that opens the stories at that slide. */
(function(){
const STORIES=[
  {img:'img/hero.jpg', title:'Atrévete', sub:{es:'Torremolinos · Málaga',en:'Torremolinos · Málaga'}, hl:{es:'Destacado',en:'Featured'}},
  {title:'Marbella', list:['Lemmon Marbella','Mantra Marbella','Bésame Marbella','KOA Marbella'], hl:'Marbella'},
  {img:'img/boat-party.jpg', title:'Boat Party', sub:{es:'Benalmádena · Costa del Sol',en:'Benalmádena · Costa del Sol'}, pos:'center 25%', hl:'Boat Party'},
  {title:'Costa del Sol', list:['Atrévete <i>· Torremolinos</i>','Clocktower <i>· Benalmádena</i>','Coltán <i>· Fuengirola</i>',{es:'Boat Parties <i>· Málaga y Benalmádena</i>',en:'Boat Parties <i>· Málaga &amp; Benalmádena</i>'}], hl:'Costa del Sol'},
  {title:'Granada', list:['Taboa','Discoteca Nogal','Babel','Camden','Kasanegra','Chimenea Discoteca <i>· Sierra Nevada</i>'], hl:'Granada'},
  {img:'img/cabina.jpg', title:{es:'En cabina',en:'Behind the decks'}, sub:'@Mireiel_', pos:'center 10%'},
  {title:'Costa Tropical', list:['Papaya Beach Club','Bambú Beach Club','Arena Tropical'], hl:'Costa Tropical'},
  {title:{es:'Ferias y festivales',en:'Fairs & festivals'}, list:['Feria de Chirivel <i>· Almería</i>','Festival <i>· Jaén</i>'], hl:{es:'Festivales',en:'Festivals'}},
  {title:{es:'Cataluña',en:'Catalonia'}, list:['Discoteca Collins <i>· Lleida</i>'], hl:{es:'Cataluña',en:'Catalonia'}},
  {title:{es:'¿Tu sala es la siguiente?',en:'Is your venue next?'}, cta:true}
];
const DUR=5000;
const L=()=>document.documentElement.lang==='en'?'en':'es';
const t=x=>x==null?'':typeof x==='string'?x:x[L()];
const HP=(document.querySelector('.bgheart path.o')||{}).getAttribute?.('d')||'';
const HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.5C5 15.3 1.5 11.6 1.5 7.4 1.5 4.2 4 1.7 7 1.7c2.1 0 3.8 1.1 5 2.9 1.2-1.8 2.9-2.9 5-2.9 3 0 5.5 2.5 5.5 5.7 0 4.2-3.5 7.9-10.5 13.1z" fill="currentColor"/></svg>';
const sv=document.getElementById('sv'),slides=document.getElementById('svslides'),bars=document.getElementById('svbars'),zone=document.getElementById('svzone'),row=document.getElementById('hlrow');
let idx=0,t0=0,elapsed=0,raf=null,paused=false;
const seen=new Set();

function waLink(){return typeof PHONE!=='undefined'&&typeof MSG!=='undefined'?`https://wa.me/${PHONE}?text=${encodeURIComponent(MSG[L()])}`:'#booking'}
function render(){
  slides.innerHTML=STORIES.map((s,i)=>{
    if(s.img) return `<div class="ss" data-i="${i}"><div class="ph" style="background-image:url(${s.img});background-position:${s.pos||'center'}"></div><div class="sh"></div>
      <div class="cap"><span class="k">${HEART}${L()==='es'?'Ha pinchado en':'Played at'}</span><h4>${t(s.title)}</h4><p>${t(s.sub)}</p></div></div>`;
    const bh=HP?`<svg class="bh" viewBox="0 0 1000 1000"><path pathLength="1" d="${HP}"/></svg>`:'';
    if(s.cta) return `<div class="ss tx" data-i="${i}">${bh}<div class="cap"><span class="k">${HEART}Booking</span><h4>${t(s.title)}</h4>
      <p>${L()==='es'?'Escríbele y reserva tu fecha.':'Message her and book your date.'}</p><a class="btn p" href="${waLink()}" target="_blank" rel="noopener">${L()==='es'?'Reservar por WhatsApp':'Book on WhatsApp'}</a></div></div>`;
    return `<div class="ss tx" data-i="${i}">${bh}<div class="cap"><span class="k">${HEART}${L()==='es'?'Ha pinchado en':'Played at'}</span><h4>${t(s.title)}</h4><ul>${s.list.map(v=>`<li>${t(v)}</li>`).join('')}</ul></div></div>`;
  }).join('');
  bars.innerHTML=STORIES.map(()=>'<span><i></i></span>').join('');
  row.innerHTML=STORIES.map((s,i)=>s.hl?`<button class="hlb${seen.has(i)?' seen':''}" data-i="${i}"><span class="rg"><span class="in" style="${s.img?`background-image:url(${s.img});background-position:${s.pos||'center'}`:''}">${s.img?'':HEART}</span></span>${t(s.hl)}</button>`:'').join('');
  row.querySelectorAll('.hlb').forEach(b=>b.onclick=()=>open(+b.dataset.i));
}
function show(i){
  if(i<0)i=0;
  if(i>=STORIES.length){close();return}
  idx=i;seen.add(i);
  slides.querySelectorAll('.ss').forEach(s=>s.classList.toggle('on',+s.dataset.i===i));
  bars.querySelectorAll('i').forEach((b,n)=>b.style.width=n<i?'100%':'0');
  zone.textContent=STORIES[i].hl?t(STORIES[i].hl):'';
  elapsed=0;t0=performance.now();
}
function tick(now){
  if(!paused){elapsed+=now-t0;}
  t0=now;
  const b=bars.querySelectorAll('i')[idx];
  if(b)b.style.width=Math.min(100,elapsed/DUR*100)+'%';
  if(elapsed>=DUR&&!STORIES[idx].cta)show(idx+1);
  raf=requestAnimationFrame(tick);
}
function open(i){render();sv.classList.add('open');sv.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';show(i);cancelAnimationFrame(raf);t0=performance.now();raf=requestAnimationFrame(tick)}
function close(){sv.classList.remove('open');sv.setAttribute('aria-hidden','true');document.body.style.overflow='';cancelAnimationFrame(raf);render()}
document.getElementById('svnext').onclick=()=>show(idx+1);
document.getElementById('svprev').onclick=()=>show(idx-1);
document.getElementById('svx').onclick=close;
sv.addEventListener('click',e=>{if(e.target===sv)close()});
['pointerdown'].forEach(ev=>sv.addEventListener(ev,()=>paused=true));
['pointerup','pointercancel','pointerleave'].forEach(ev=>sv.addEventListener(ev,()=>paused=false));
document.addEventListener('keydown',e=>{if(!sv.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
document.querySelectorAll('.svopen').forEach(b=>b.onclick=e=>{e.stopPropagation();open(+b.dataset.start||0)});
let sy=null;sv.addEventListener('touchstart',e=>sy=e.touches[0].clientY,{passive:true});
sv.addEventListener('touchend',e=>{if(sy!==null&&e.changedTouches[0].clientY-sy>90)close();sy=null});
document.addEventListener('langchange',()=>{if(!sv.classList.contains('open'))render()});
render();
})();
