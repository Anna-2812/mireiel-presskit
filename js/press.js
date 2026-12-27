/* Material de prensa. Para añadir fotos: súbelas a img/press/<grupo>/ (original) y a img/press/<grupo>/t/ (miniatura ~560 px),
   y añade el número de fotos abajo. Los nombres son estudio-01.jpg, directo-01.jpg... */
(function(){
const GROUPS=[
  {k:'estudio',n:17,name:{es:'Estudio',en:'Studio'},zip:'press/DJ-Mireiel-fotos-estudio.zip'},
  {k:'directo',n:11,name:{es:'En directo',en:'Live'},zip:'press/DJ-Mireiel-fotos-directo.zip'}
];
const L=()=>document.documentElement.lang==='en'?'en':'es';
const filt=document.getElementById('pfilt'),grid=document.getElementById('pgrid'),zip=document.getElementById('pzip');
if(!grid)return;
let cur='estudio';
function render(){
  const l=L(),g=GROUPS.find(x=>x.k===cur);
  filt.innerHTML=GROUPS.map(x=>`<button data-k="${x.k}" class="${x.k===cur?'on':''}">${x.name[l]} · ${x.n}</button>`).join('');
  filt.querySelectorAll('button').forEach(b=>b.onclick=()=>{cur=b.dataset.k;render()});
  let h='';
  for(let i=1;i<=g.n;i++){
    const f=`${g.k}-${String(i).padStart(2,'0')}.jpg`;
    h+=`<a class="ph" href="img/press/${g.k}/${f}" download="${f}"><img src="img/press/${g.k}/t/${f}" alt="DJ Mireiel · ${g.name[l]} ${i}" loading="lazy"><span>${l==='es'?'Descargar':'Download'} ↓</span></a>`;
  }
  grid.innerHTML=h;
  zip.href=g.zip;
  zip.querySelector('span').textContent=(l==='es'?'Descargar todas (ZIP) · ':'Download all (ZIP) · ')+g.name[l];
}
render();
document.addEventListener('langchange',render);
})();
