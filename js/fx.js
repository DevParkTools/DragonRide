'use strict';
const WAVES=[];
for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.TorusGeometry(1,.09,6,48),basicAdd(0xffffff,0));m.visible=false;scene.add(m);WAVES.push({m,t:1,dur:1,size:1,flat:false})}
let waveI=0;
function wave(x,y,z,color,size,dur,flatOn){const w=WAVES[waveI=(waveI+1)%WAVES.length];w.t=0;w.dur=dur||.6;w.size=size;w.m.position.set(x,y,z);w.m.material.color.setHex(color);w.m.rotation.set(flatOn?Math.PI/2:0,0,0);w.m.visible=true}
const LABELS=['+100','+200','+500','+1000','노릇노릇','육즙 폭발','굽기의 신','불판 전설','아슬아슬','LEVEL UP','퇴치','비법 완성','100인분'];
const labelMats=LABELS.map((s,i)=>{const c=document.createElement('canvas');c.width=384;c.height=96;const x=c.getContext('2d');x.font='900 62px Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=12;x.lineJoin='round';x.strokeStyle='#5c1406';x.strokeText(s,192,50);x.fillStyle=i<4?'#ffd257':i<9?'#fff6e2':'#ffb070';x.fillText(s,192,50);return new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthTest:false,depthWrite:false,fog:false})});
const PL={};LABELS.forEach((s,i)=>PL[s]=i);
const pops=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(labelMats[0]);s.visible=false;s.renderOrder=20;scene.add(s);pops.push({s,t:1,y:0,k:1})}
let popI=0;
function pop(label,x,y,z,k){const p=pops[popI=(popI+1)%pops.length];p.t=0;p.y=y;p.k=k||1;p.s.material=labelMats[PL[label]];p.s.position.set(x,y,z);p.s.visible=true}
const SL=70,slPos=new Float32Array(SL*6),slGeo=new THREE.BufferGeometry();
for(let i=0;i<SL;i++){const a=rand(0,6.283),r=rand(6,17),o=i*6;slPos[o]=slPos[o+3]=Math.cos(a)*r;slPos[o+1]=slPos[o+4]=Math.sin(a)*r;slPos[o+2]=rand(-60,0);slPos[o+5]=slPos[o+2]-rand(3,8)}
slGeo.setAttribute('position',new THREE.BufferAttribute(slPos,3).setUsage(THREE.DynamicDrawUsage));
const slMat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false});
const speedLines=new THREE.LineSegments(slGeo,slMat);speedLines.frustumCulled=false;scene.add(speedLines);
function fxUpdate(dt){serveUpdate(dt);
for(let i=0;i<WAVES.length;i++){const w=WAVES[i];if(!w.m.visible)continue;w.t+=dt;const k=w.t/w.dur;if(k>=1){w.m.visible=false;continue}w.m.scale.setScalar(.2+w.size*(1-(1-k)*(1-k)));w.m.material.opacity=(1-k)*.18}
for(let i=0;i<pops.length;i++){const p=pops[i];if(!p.s.visible)continue;p.t+=dt;if(p.t>.9){p.s.visible=false;continue}const e=p.t<.18?p.t/.18*1.35:p.t<.3?1.35-(p.t-.18)*2.9:1;p.s.position.y=p.y+p.t*2.2;p.s.scale.set(3.6*p.k*e,.9*p.k*e,1)}
const fast=G.state==='play'&&(G.boost>0||G.fever>0||G.intro>0);slMat.opacity=lerp(slMat.opacity,fast?.08:0,.1);speedLines.visible=slMat.opacity>.02;
if(speedLines.visible){for(let i=0;i<SL;i++){const o=i*6,dz=G.speed*dt*2.4;slPos[o+2]+=dz;slPos[o+5]+=dz;if(slPos[o+5]>8){slPos[o+2]-=68;slPos[o+5]-=68}}slGeo.attributes.position.needsUpdate=true}
if(G.fireworks>0){G.fireworks-=dt;G.fwT-=dt;if(G.fwT<=0){G.fwT=.16;const x=rand(-12,12),y=rand(1,10),z=rand(-32,-16),h=(Math.random()*4)|0;burst(x,y,z,h,24,18);wave(x,y,z,0xffffff,5,.5);tone(rand(400,900),rand(1200,2400),.2,.08)}}
if(G.deathFx>0){G.deathFx-=dt;G.dfT-=dt;if(G.dfT<=0){G.dfT=.11;const x=G.bx+rand(-5,5),y=G.by+rand(-4,4),z=G.bz+rand(-3,3);burst(x,y,z,(Math.random()*4)|0,26,24);wave(x,y,z,0xffd060,6,.45);G.shake=Math.max(G.shake,.6);boom(.5,.35,2400)}}}
