/* YouTube sessions. To add or edit one, change SESSIONS below.
   id = the YouTube video id (the part after youtu.be/ or watch?v=)
   styles = filter keys from FILTERS (a session can have several) */
(function(){
const FILTERS=[
  ['all',{es:'Todas',en:'All'}],
  ['urban',{es:'Urbano / Reggaetón',en:'Urban / Reggaeton'}],
  ['house',{es:'House / Dance',en:'House / Dance'}],
  ['live',{es:'En directo',en:'Live'}]
];
const SESSIONS=[
  {id:'9maAhHKe2QI',title:'Urban Neon',styles:['urban'],
   tags:{es:['Urbano','Reggaetón','Electro latino'],en:['Urban','Reggaeton','Latin electro']},
   text:{es:'Sesión urbana para pistas que quieren perreo y temas que todo el mundo canta.',en:'An urban set for floors that want reggaeton and songs everyone sings.'},
   ideal:{es:'Ideal para: clubs y peak time',en:'Best for: clubs and peak time'}},
  {id:'nxHUYlqm364',title:'Solarium',styles:['house'],
   tags:{es:['House','Dance','Pop'],en:['House','Dance','Pop']},
   text:{es:'Sesión luminosa y bailable, con house y temas de verano.',en:'A bright, danceable set with house and summer tracks.'},
   ideal:{es:'Ideal para: beach clubs, boat parties y tardeo',en:'Best for: beach clubs, boat parties and day parties'}},
  {id:'9qUhsxR31w8',title:'Halloween Set Live 2026',styles:['live'],
   tags:{es:['En directo','Comercial'],en:['Live','Commercial']},
   text:{es:'Set grabado en directo en una noche de Halloween.',en:'A set recorded live on a Halloween night.'},
   ideal:{es:'Ideal para: fiestas temáticas y clubs',en:'Best for: themed parties and clubs'}}
];
const L=()=>document.documentElement.lang==='en'?'en':'es';
const t=x=>typeof x==='string'?x:x[L()];
const grid=document.getElementById('sgrid'),filt=document.getElementById('sfilt');
let cur='all';
function render(){
  filt.innerHTML=FILTERS.map(([k,n])=>`<button data-k="${k}" class="${k===cur?'on':''}">${n[L()]}</button>`).join('');
  filt.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.k;apply()});
  grid.innerHTML=SESSIONS.map(s=>`<article class="sc" data-st="${s.styles.join(' ')}">
    <div class="vid" data-id="${s.id}" style="background-image:url(https://i.ytimg.com/vi/${s.id}/hqdefault.jpg)" role="button" aria-label="${L()==='es'?'Reproducir':'Play'} ${s.title}"><span class="play"></span></div>
    <div class="bd"><div class="tg">${s.tags[L()].map(x=>`<span>${x}</span>`).join('')}</div>
      <h3>${s.title}</h3><p>${t(s.text)}</p>
      <div class="meta"><span>${t(s.ideal)}</span><a href="https://youtu.be/${s.id}" target="_blank" rel="noopener">YouTube ↗</a></div></div></article>`).join('');
  grid.querySelectorAll('.vid').forEach(v=>v.onclick=()=>{
    if(v.querySelector('iframe'))return;
    v.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="YouTube"></iframe>`;
    v.style.cursor='default';
  });
  apply();
}
function apply(){
  filt.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.k===cur));
  grid.querySelectorAll('.sc').forEach(c=>c.classList.toggle('off',cur!=='all'&&!c.dataset.st.split(' ').includes(cur)));
}
render();
document.addEventListener('langchange',render);
})();
