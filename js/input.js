'use strict';
const padEl=$('pad'),knob=$('knob');
let padId=null,dragId=null,lastX=0,lastY=0,downT=0,moved=0,capAt=0;
function padMove(e){const r=padEl.getBoundingClientRect(),R=r.width/2;let dx=(e.clientX-r.left-R)/(R*.7),dy=(e.clientY-r.top-R)/(R*.7);const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}input.jx=dx;input.jy=-dy;knob.style.transform=`translate(${dx*padEl.clientWidth*.275}px,${dy*padEl.clientWidth*.275}px)`}
padEl.addEventListener('pointerdown',e=>{e.preventDefault();padId=e.pointerId;padEl.setPointerCapture(e.pointerId);padMove(e)});
padEl.addEventListener('pointermove',e=>{if(e.pointerId===padId)padMove(e)});
const padUp=e=>{if(e.pointerId!==padId)return;padId=null;input.jx=input.jy=0;knob.style.transform=''};
padEl.addEventListener('pointerup',padUp);padEl.addEventListener('pointercancel',padUp);padEl.addEventListener('lostpointercapture',padUp);
const fireEl=$('bfire');
fireEl.addEventListener('pointerdown',e=>{e.preventDefault();fireEl.setPointerCapture(e.pointerId);input.fireBtn=true;fireEl.classList.add('on')});
const fireUp=()=>{input.fireBtn=false;fireEl.classList.remove('on')};
fireEl.addEventListener('pointerup',fireUp);fireEl.addEventListener('pointercancel',fireUp);fireEl.addEventListener('lostpointercapture',fireUp);
$('bdash').addEventListener('pointerdown',e=>{e.preventDefault();dash()});
$('app').addEventListener('pointerdown',()=>{downT=performance.now();moved=0},true);
canvas.addEventListener('pointerdown',e=>{audioInit();lastX=e.clientX;lastY=e.clientY;
if(e.pointerType==='mouse'){if(e.button===2){dash();return}input.mouseFire=true;return}
if(dragId!==null)return;dragId=e.pointerId;canvas.setPointerCapture(e.pointerId);input.touchFire=true});
addEventListener('pointermove',e=>{
if(e.pointerType==='mouse'){if(G.state==='play'&&!G.auto&&!capMode){const r=canvas.getBoundingClientRect();G.tx=clamp(((e.clientX-r.left)/r.width*2-1)*1.25,-1,1)*bx;G.ty=clamp((1-(e.clientY-r.top)/r.height*2)*1.3,-1,1)*by}return}
if(e.pointerId!==dragId)return;const k=1/Math.min(innerWidth,innerHeight);moved+=Math.abs(e.clientX-lastX)+Math.abs(e.clientY-lastY);
if(G.state==='play'&&!G.auto){G.tx=clamp(G.tx+(e.clientX-lastX)*k*bx*3*CTRL.sens,-bx,bx);G.ty=clamp(G.ty-(e.clientY-lastY)*k*by*3*CTRL.sens,-by,by)}lastX=e.clientX;lastY=e.clientY});
function pointerEnd(e){if(e.pointerType==='mouse'){input.mouseFire=false;return}if(e.pointerId!==dragId)return;dragId=null;input.touchFire=false}
addEventListener('pointerup',pointerEnd);addEventListener('pointercancel',pointerEnd);
$('app').addEventListener('click',e=>{if(capMode&&performance.now()-capAt>450&&performance.now()-downT<600&&moved<12&&(e.target===canvas||e.target===$('app')))cycleCapture()});
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('touchstart',()=>document.body.classList.add('touch'),{passive:true});
if(matchMedia('(pointer:coarse)').matches)document.body.classList.add('touch');
addEventListener('keydown',e=>{
if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
if(e.repeat)return;keys[e.code]=true;audioInit();
if(G.state==='pick'){const n=['Digit1','Digit2','Digit3'].indexOf(e.code);if(n>=0)choose(n);e.preventDefault();return}
if(G.state==='chest')return;
if(e.code==='KeyC'){cycleCapture();return}
if(e.code==='Escape'){if(capMode){setCapture(0);return}if(G.state==='play'){if(G.auto)goTitle();else pause()}else if(G.state==='pause')resume();return}
if((e.code==='KeyR'||e.code==='Space'||e.code==='Enter')&&G.state==='result'){e.preventDefault();start(false);return}
if(e.code==='KeyR'&&(G.state==='play'||G.state==='dead')){G.state==='play'&&!G.auto&&G.t>3&&settle();start(G.auto);return}
if(e.code==='KeyP'){G.state==='pause'?resume():pause()}
if(e.code==='ShiftLeft'||e.code==='ShiftRight')dash()});
addEventListener('keyup',e=>{keys[e.code]=false});
addEventListener('blur',releaseInput);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(G.state==='play'&&!G.auto)pause();else releaseInput();if(actx)actx.suspend()}else if(actx)actx.resume()});
