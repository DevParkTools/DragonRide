'use strict';
const q=new URLSearchParams(location.search),rival=Math.max(0,Math.min(99999999,parseInt(q.get('c'),10)||0));

function reset(){
Object.assign(G,{t:0,dist:0,score:0,hearts:3,combo:0,comboT:0,gauge:.35,fever:0,boost:0,dash:0,inv:0,firing:false,x:0,y:0,tx:0,ty:0,vx:0,vy:0,flap:0,sq:0,sqv:0,shake:0,hitstop:0,slow:0,zoom:0,flash:0,blur:0,next:0,wave:0,boss:0,crys:0,dead:0,speed:38,coins:0,magnet:0,triple:0,giant:0,double:0,hurts:0,kills:0,gap:1.5,clearT:0,win:false,bossDone:false,nextBoss:40,run:{},autoTheme:0,maxCombo:0,xp:0,xpNext:8,lv:0,pending:0,intro:0,roll:0,fireworks:0,deathFx:0,rise:1.1,praise:0,settled:false});
for(const o of served)o.m.visible=false;skillReset();$('slots-bar').textContent='';
applyStats();setPet(G.auto?11:prof.pet);if(!G.auto){st.coin+=petVal('coin');st.pow+=petVal('pow');st.mag+=petVal('mag');st.fever+=petVal('fever');st.hp+=Math.floor(petVal('hp'))}if(G.mod==='glass')st.hp=1;G.hearts=st.hp;G.shield=st.shield;
for(const o of things)offThing(o);offBoss();setTheme(G.mode==='story'||G.mode==='daily'?G.stage:0);
for(const c of crystals){c.on=false;c.g.visible=false}
for(const r of rings){r.on=false;r.g.visible=false}
for(const r of rockObs){r.on=false;r.g.visible=false}
glow.clear();shards.clear();
for(let i=0;i<isles.length;i++)placeIsle(isles[i],i,-i*16+(G.state==='title'?58:-6));
for(const d of ghosts)d.g.visible=false;
dragon.g.position.set(0,0,0);dragon.g.rotation.set(0,0,0);dragon.g.scale.setScalar(.9);dragon.g.visible=true;
hist.fill(0);ribbonReset();
input.jx=input.jy=0;input.fireBtn=input.touchFire=input.mouseFire=false;
$('toast').classList.remove('show');
hudCache.score=hudCache.hearts=hudCache.combo=hudCache.gauge=hudCache.coins=hudCache.prog=hudCache.buff=hudCache.xp=-1}

function burst(x,y,z,hue,n,power){const h=HUES[hue],q=tier?0.55:1;n=Math.ceil(n*q);
for(let i=0;i<n;i++){const a=Math.random()*6.283,e=Math.random()*2-1,s=Math.sqrt(1-e*e),v=rand(.3,1)*power;
shards.emit(x,y,z,Math.cos(a)*s*v,e*v+4,Math.sin(a)*s*v,rand(.7,1.4),rand(.2,.65),h[0]*.6+.4,h[1]*.6+.4,h[2]*.6+.4,14,.9);
glow.emit(x,y,z,Math.cos(a)*s*v*1.3,e*v*1.3,Math.sin(a)*s*v,rand(.3,.8),rand(.4,1.3),h[0],h[1],h[2],2,2)}
glow.emit(x,y,z,0,0,G.speed*.4,.25,power*.28,h[0]*.7,h[1]*.7,h[2]*.7,0,0)}
function addScore(v){G.score+=Math.round(v*(1+Math.min(G.combo,30)*.1))*(G.fever>0?2:1)*(G.double>0?2:1)}
function addGauge(v){if(G.fever>0)return;G.gauge+=v*(G.mod==='fever'?2.5:1)*(1+sk.blaze*.3);if(G.gauge>=1)startFever()}
function startFever(){stat('fever');G.gauge=1;G.fever=st.fever;G.slow=.55;G.zoom=1;G.flash=.4;G.shake=.7;G.inv=Math.max(G.inv,st.fever+.6);toast('🔥 불쇼 타임');boom(.6,1,2600);for(let i=0;i<5;i++)tone(330*Math.pow(1.26,i),660*Math.pow(1.26,i),.4,.14,i*.07);
for(let i=0;i<90;i++){const a=i/90*6.283;glow.emit(G.x,G.y,0,Math.cos(a)*26,Math.sin(a)*26,0,.6,1.4,1,.55+.4*Math.sin(a),.4+.4*Math.cos(a),0,1.4)}}
function breakCrystal(c){
const x=c.g.position.x,y=c.g.position.y,z=c.z;c.on=false;c.g.visible=false;G.crys++;G.combo++;stat('crys');runXp(1);wave(x,y,z,0xffb060,c.boss?14:3.2,.45);serve(x,y,z,c.hue,c.boss?2.2:1);if(G.crys%5===0)pop('+100',x,y+1,z);G.maxCombo=Math.max(G.maxCombo,G.combo);if(G.crys%4===0)gain(1,x,y,z);G.comboT=2.6;
if(c.boss){burst(x,y,z,c.hue,90,34);for(let h=0;h<4;h++)burst(x+rand(-3,3),y+rand(-3,3),z,h,22,24);G.flash=.8;G.shake=1;G.hitstop=.14;G.slow=.9;G.zoom=1;boom(1,1.5,3200);tone(120,40,.9,.4);toast('육즙 대폭발');addScore(1500);addGauge(.6);
for(let i=0;i<crystals.length;i++){const o=crystals[i];if(o.on&&!o.boss&&o.z<0)breakCrystal(o)}}
else{burst(x,y,z,c.hue,16,15);G.shake=Math.max(G.shake,.22);G.hitstop=Math.max(G.hitstop,.028);G.sqv+=1.2;boom(.22,.22,3000);const n=Math.pow(2,(G.combo%12)/12);tone(880*n,1760*n,.2,.12);tone(1320*n,1320*n,.25,.06,.04);addScore(100);addGauge(.075)}}
function hurt(){if(G.intro>0)return;
if(G.auto||G.inv>0||G.giant>0||G.state!=='play'||G.clearT>0||G.t>0&&G.t<8)return;
if(G.shield>0){G.shield--;G.inv=1.2;G.shake=.5;burst(G.x,G.y,0,0,24,16);tone(900,300,.3,.2);toast('🛡️ 솥뚜껑 방어');return}
G.hurts++;G.hearts--;wave(G.x,G.y,0,0xff3060,6,.5);G.inv=1.4;G.combo=0;G.shake=1;G.flash=.45;G.hitstop=.09;G.sqv-=4;boom(.7,.45,1200);tone(220,60,.35,.3);if(navigator.vibrate&&navigator.userActivation&&navigator.userActivation.hasBeenActive)navigator.vibrate(60);
if(G.hearts<=0){G.state='dead';G.dead=.55;G.slow=.6;G.firing=false;burst(G.x,G.y,0,3,30,18)}}

function autoSteer(){
let best=1e9,tx=0,ty=0;
for(let i=0;i<things.length;i++){const o=things[i];if(o.on&&!KINDS[o.k].hurt&&o.z<-3&&-o.z<best){best=-o.z;tx=o.nx*bx;ty=o.ny*by}}
for(let i=0;i<rings.length;i++){const r=rings[i];if(r.on&&r.z<-2&&-r.z<best){best=-r.z;tx=r.nx*bx;ty=r.ny*by}}
for(let i=0;i<crystals.length;i++){const c=crystals[i];if(c.on&&c.z<-4&&-c.z<best){best=-c.z;tx=c.nx*bx;ty=c.ny*by}}
if(best>1e8){tx=Math.sin(G.t*.9)*bx*.55;ty=Math.sin(G.t*1.3)*by*.4}
G.tx=tx+Math.sin(G.t*2.1)*.5;G.ty=ty+Math.cos(G.t*1.7)*.3}

function emitFire(dt){
const fever=G.fever>0,rate=(fever?360:240)*[1,.65,.45][tier];G.fireAcc=(G.fireAcc||0)+rate*dt;
const mx=G.x,my=G.y+.55,mz=-3.1-Math.random()*.8;
while(G.fireAcc>=1){G.fireAcc--;const sp=fever?9:G.triple>0?11:4*st.wide;const hueRoll=fever?HUES[(Math.random()*4)|0]:null;
glow.emit(mx+rand(-.15,.15),my+rand(-.12,.12),mz,rand(-sp,sp)+G.vx*.6,rand(-sp,sp)*.7+G.vy*.6,-rand(30,48)*(fever?1.35:1),rand(.3,.5),rand(1,2)*(fever?1.2:Math.min(1.5,.7+st.pow*.3)),hueRoll?hueRoll[0]*.55:1.1,hueRoll?hueRoll[1]*.5:rand(.22,.45),hueRoll?hueRoll[2]*.55:.03,0,.6)}}

function world(dt){
const sp=G.speed,dz=sp*dt;G.dist+=dz;
for(let i=0;i<isles.length;i++){const o=isles[i];o.z+=dz;if(o.z>60)placeIsle(o,i,o.z-224);o.g.position.set(o.x+Math.sign(o.x)*(G.state==='title'?14:Math.max(0,bx-7)),o.y+Math.sin(G.wt*.6+o.p)*.6,o.z)}
for(let i=0;i<puffs.length;i++){const p=puffs[i].position;p.z+=dz;if(p.z>60)p.z-=240}
cloudU.off.value=(cloudU.off.value+dz)%4000}
