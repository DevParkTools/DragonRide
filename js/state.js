'use strict';
const G={state:'title',auto:false,t:0,dist:0,score:0,hearts:3,combo:0,comboT:0,gauge:0,fever:0,boost:0,dash:0,inv:0,firing:false,x:0,y:0,tx:0,ty:0,vx:0,vy:0,flap:0,sq:0,sqv:0,shake:0,hitstop:0,slow:0,zoom:0,flash:0,blur:0,next:0,wave:0,boss:0,crys:0,dead:0,slot:0,pal:0,speed:38,wt:0,mode:'story',stage:0,mod:'',coins:0,shield:0,magnet:0,triple:0,giant:0,double:0,hurts:0,kills:0,gap:0,clearT:0,win:false,bossDone:false,nextBoss:40,run:{},palCur:0,autoTheme:0,maxCombo:0,xp:0,xpNext:8,lv:0,pending:0,pickAt:0,intro:0,roll:0,fireworks:0,fwT:0,deathFx:0,dfT:0,bx:0,by:0,bz:0,rise:0,near:0,praise:0,chestT:0,chestBack:null,settled:true,ups:0};
const keys=Object.create(null);
const input={fireBtn:false,touchFire:false,mouseFire:false,jx:0,jy:0};
let camOv=null,toastAt=0;

function toast(s){const e=$('toast');e.textContent=s;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');toastAt=G.wt}
function spawnCrystal(nx,ny,z,hue,boss){for(let i=0;i<crystals.length;i++){const c=crystals[i];if(c.on)continue;c.on=true;c.nx=nx;c.ny=ny;c.z=z;c.hue=hue;c.boss=boss;c.size=boss?3.4:1;c.hp=c.max=boss?9:1;c.hit=0;c.m.geometry=RAW[hue];c.halo.material=haloMats[hue];c.halo.scale.setScalar(boss?3.2:4);c.g.visible=true;c.g.scale.setScalar(c.size);c.g.position.set(nx*bx,ny*by,z);return c}return null}
function spawnRing(nx,ny,z){for(let i=0;i<rings.length;i++){const r=rings[i];if(r.on)continue;r.on=true;r.nx=nx;r.ny=ny;r.z=z;r.pass=0;r.g.visible=true;r.g.scale.setScalar(1);r.g.position.set(nx*bx,ny*by,z);return}}
function spawnRock(nx,ny,z){for(let i=0;i<rockObs.length;i++){const r=rockObs[i];if(r.on)continue;r.on=true;r.nx=nx;r.ny=ny;r.z=z;r.g.visible=true;r.g.position.set(nx*bx,ny*by,z);return}}
function cluster(cx,cy,z,n){for(let i=0;i<n;i++){const a=i/n*6.283;spawnCrystal(clamp(cx+Math.cos(a)*.22,-.9,.9),clamp(cy+Math.sin(a)*.3,-.8,.8),z-i*2.2,(i+G.wave)&3,false)}}
