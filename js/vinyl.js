/* Spinnable vinyl with the logo. Drag to spin/scratch; it keeps turning and slows down. */
(function(){
const v=document.getElementById('vinyl'),disc=document.getElementById('disc');if(!v)return;
const IDLE=36;               // idle speed, degrees per second
let ang=0,vel=IDLE,drag=false,last=null,lastT=0,ac=null,src=null,filt=null,gain=null;
function center(){const r=v.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}
function aAt(e){const[cx,cy]=center();return Math.atan2(e.clientY-cy,e.clientX-cx)*180/Math.PI}
function audio(){
  if(ac)return;try{
  ac=new (window.AudioContext||window.webkitAudioContext)();
  const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),d=buf.getChannelData(0);
  // noise with a little tonal ripple: sounds like a needle on a record when filtered
  for(let i=0;i<len;i++){d[i]=(Math.random()*2-1)*.6+Math.sin(i/9)*.25*Math.sin(i/3000)}
  src=ac.createBufferSource();src.buffer=buf;src.loop=true;
  filt=ac.createBiquadFilter();filt.type='bandpass';filt.Q.value=2.2;filt.frequency.value=600;
  gain=ac.createGain();gain.gain.value=0;
  src.connect(filt).connect(gain).connect(ac.destination);src.start();
  }catch(e){ac=null}
}
function unlock(){ // iOS only allows audio that starts inside a touch/click
  audio();if(!ac)return;
  if(ac.state!=='running')ac.resume();
  try{const b=ac.createBuffer(1,1,22050),n=ac.createBufferSource();n.buffer=b;n.connect(ac.destination);n.start(0)}catch(e){}
}
function sound(speed){ // speed in deg/s relative to idle
  if(!ac)return;const s=Math.min(Math.abs(speed-IDLE)/450,1),t=ac.currentTime;
  gain.gain.setTargetAtTime(drag?.06+s*.6:s*.2,t,.03);
  filt.frequency.setTargetAtTime(350+s*2600,t,.03);
  src.playbackRate.setTargetAtTime(.5+s*1.8*(speed<0?.7:1),t,.03);
}
v.addEventListener('pointerdown',e=>{drag=true;v.setPointerCapture(e.pointerId);last=aAt(e);lastT=performance.now();v.classList.add('used');unlock()});
['touchstart','touchend','click'].forEach(ev=>v.addEventListener(ev,unlock,{passive:true}));
v.addEventListener('pointermove',e=>{if(!drag)return;const a=aAt(e),now=performance.now();let d=a-last;if(d>180)d-=360;if(d<-180)d+=360;
  ang+=d;const dt=Math.max(now-lastT,8)/1000;vel=vel*.5+(d/dt)*.5;last=a;lastT=now;sound(vel)});
const up=()=>{if(!drag)return;drag=false;if(Math.abs(vel)<60)vel+=420};
v.addEventListener('pointerup',up);v.addEventListener('pointercancel',up);
let prev=performance.now();
(function loop(now){const dt=Math.min((now-prev)/1000,.05);prev=now;
  if(!drag){vel+= (IDLE-vel)*Math.min(dt*1.1,1);ang+=vel*dt;sound(vel)}
  disc.style.transform=`rotate(${ang}deg)`;requestAnimationFrame(loop)})(prev);
})();
