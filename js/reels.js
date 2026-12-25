/* Instagram reels. To add or edit one, change REELS below.
   img = cover image shown before playing (portrait, ~720 px wide). Replace the file in img/reels/ to change it.
   id = the part of the reel link after instagram.com/reel/ (before the "?") */
(function(){
const REELS=[
  {id:'De7YBLFIn6q',img:'img/reels/barco.jpg',title:{es:'Fiesta en barco',en:'Boat party'},
   tags:{es:['En directo','Boat party'],en:['Live','Boat party']},
   text:{es:'Set en directo en plena boat party, con el público entregado y la pista saltando.',en:'A live set at a boat party, with the crowd fully into it and the floor jumping.'}},
  {id:'DeXCgLcoaK3',img:'img/reels/internacional.jpg',title:{es:'Mezcla internacional',en:'International mix'},
   tags:{es:['En directo','Mezcla'],en:['Live','Mix']},
   text:{es:'Bad Romance × Where Is My Husband, mezclados en cabina.',en:'Bad Romance × Where Is My Husband, mixed live behind the decks.'}},
  {id:'DfFm2yoIzXD',img:'img/reels/reggaeton.jpg',title:{es:'Reggaetón antiguo',en:'Old-school reggaeton'},
   tags:{es:['En directo','Mezcla'],en:['Live','Mix']},
   text:{es:'Mezcla de reggaetón de los de siempre, de los que hacen cantar a toda la pista.',en:'A mix of classic reggaeton that gets the whole floor singing.'}},
  {id:'DZu6ow3oB3u',img:'img/reels/mashup.jpg',title:{es:'Mashup propio',en:'Original mashup'},
   tags:{es:['Mashup','Estudio'],en:['Mashup','Studio']},
   text:{es:'Pa ti toa (Lola Índigo & Ana Mena) × Rain Over Me (Pitbull). Mashup propio, enseñado desde el estudio.',en:'Pa ti toa (Lola Índigo & Ana Mena) × Rain Over Me (Pitbull). An original mashup, shown from the studio.'}}
];
const L=()=>document.documentElement.lang==='en'?'en':'es';
const grid=document.getElementById('rgrid');
if(!grid)return;
function render(){
  const l=L();
  grid.innerHTML=REELS.map(r=>`<article class="sc rc">
    <div class="vid" data-id="${r.id}" style="background-image:url(${r.img})" role="button" aria-label="${l==='es'?'Reproducir':'Play'} ${r.title[l]}"><span class="play"></span></div>
    <div class="bd"><div class="tg">${r.tags[l].map(x=>`<span>${x}</span>`).join('')}</div>
      <h3>${r.title[l]}</h3><p>${r.text[l]}</p>
      <div class="meta"><span></span><a href="https://www.instagram.com/reel/${r.id}/" target="_blank" rel="noopener">${l==='es'?'Ver en Instagram':'View on Instagram'} ↗</a></div></div></article>`).join('');
  grid.querySelectorAll('.vid').forEach(v=>v.onclick=()=>{
    if(v.querySelector('iframe'))return;
    v.innerHTML=`<iframe src="https://www.instagram.com/reel/${v.dataset.id}/embed" allow="autoplay; encrypted-media; fullscreen" allowfullscreen loading="lazy" title="Instagram"></iframe>`;
    v.style.cursor='default';
  });
}
render();
document.addEventListener('langchange',render);
})();
