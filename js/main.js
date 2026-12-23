const PHONE="34661877230";
const MSG={
 es:"¡Hola Mireiel! 👋 He visto tu press kit y me gustaría consultar tu disponibilidad para un evento.\n\n📅 Fecha: \n📍 Lugar / sala: \n🎉 Tipo de evento: \n⏱️ Horario: \n\n¡Gracias!",
 en:"Hi Mireiel! 👋 I saw your press kit and I'd like to check your availability for an event.\n\n📅 Date: \n📍 Venue / city: \n🎉 Type of event: \n⏱️ Set time: \n\nThanks!"};
const PDF={es:"DJ-Mireiel-Press-Kit-ES.pdf",en:"DJ-Mireiel-Press-Kit-EN.pdf"};
const QR={es:"img/qr-whatsapp-es.svg",en:"img/qr-whatsapp-en.svg"};
const VENUES=["Lemmon Marbella","Mantra Marbella","Bésame Marbella","KOA Marbella","Atrévete","Clocktower","Coltán","Boat Parties","Legend","Khimera","Taboa","Discoteca Nogal","Babel","Camden","Kasanegra","Chimenea Discoteca","Papaya Beach Club","Bambú Beach Club","Arena Tropical","Discoteca Collins"];

// marquee
const tr=document.getElementById('track');
const HT=`<svg class="hm" viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.5C5 15.3 1.5 11.6 1.5 7.4 1.5 4.2 4 1.7 7 1.7c2.1 0 3.8 1.1 5 2.9 1.2-1.8 2.9-2.9 5-2.9 3 0 5.5 2.5 5.5 5.7 0 4.2-3.5 7.9-10.5 13.1z" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`;
const seq=VENUES.map(v=>`<span>${v}</span><b>${HT}</b>`).join('');
tr.innerHTML=seq+seq;

// name letters
const nm=document.getElementById('name');
nm.innerHTML=[...nm.textContent].map((c,i)=>`<span class="ch" style="animation-delay:${2.0+i*.06}s">${c}</span>`).join('');

// language
function setLang(l,save){
  document.documentElement.lang=l;
  document.querySelectorAll('[data-'+l+']').forEach(el=>el.innerHTML=el.getAttribute('data-'+l));
  document.querySelectorAll('.wa').forEach(a=>a.href=`https://wa.me/${PHONE}?text=${encodeURIComponent(MSG[l])}`);
  document.getElementById('qrwa').src=QR[l];
  document.querySelectorAll('.pdf').forEach(a=>a.href=PDF[l]);
  document.querySelectorAll('.lang button').forEach(b=>b.classList.toggle('on',b.dataset.l===l));
  if(save)try{localStorage.setItem('lang2',l)}catch(e){}
  document.dispatchEvent(new CustomEvent('langchange',{detail:l}));
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.l,true));
let start='es';
try{const saved=localStorage.getItem('lang2');if(saved==='en'||saved==='es')start=saved}catch(e){}
if(location.hash==='#en')start='en';
setLang(start);

// reveal + counters
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in-view');e.target.querySelectorAll('.clip').forEach(c=>c.classList.add('in-view'));
  e.target.querySelectorAll('.cnt').forEach(count);
  io.unobserve(e.target);
}),{threshold:.15,rootMargin:'0px 0px -6% 0px'});
document.querySelectorAll('.rv,.sh,.pics,.booking').forEach(el=>io.observe(el));
function count(el){
  const to=parseFloat(el.dataset.to),dec=+(el.dataset.dec||0),t0=performance.now(),d=1600;
  (function f(t){const p=Math.min((t-t0)/d,1),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f)})(t0);
}

// nav + fab
const nav=document.getElementById('nav'),fab=document.querySelector('.fab'),bk=document.getElementById('booking');
function onScroll(){
  const y=scrollY;nav.classList.toggle('solid',y>40);
  const r=bk.getBoundingClientRect();
  fab.classList.toggle('show',y>innerHeight*.7&&!(r.top<innerHeight&&r.bottom>0));
}
addEventListener('scroll',onScroll,{passive:true});onScroll();

// venue card spotlight
document.querySelectorAll('.v').forEach(c=>c.addEventListener('pointermove',e=>{
  const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px');
}));
