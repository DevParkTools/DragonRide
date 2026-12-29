'use strict';
function palette(){
const a=PAL[G.palCur],k=G.state==='shot'?1:.04;
skyU.top.value.lerp(a.top,k);skyU.mid.value.lerp(a.mid,k);skyU.hor.value.lerp(a.hor,k);skyU.night.value=lerp(skyU.night.value,a.night,k);
cloudU.cl.value.lerp(a.cl,k);skyU.cl.value.copy(cloudU.cl.value);gfx.sunColor.copy(cloudU.cl.value);cloudU.cs.value.lerp(a.cs,k);cloudU.hor.value.copy(skyU.hor.value);scene.fog.color.copy(skyU.hor.value)}

function update(rdt){
G.wt+=rdt;
if(MP.hold||G.state==='pause'||G.state==='gallery'||G.state==='pick')return;
let dt=rdt;
if(G.hitstop>0){G.hitstop-=rdt;dt=rdt*.03}else if(G.slow>0){G.slow-=rdt;dt=rdt*.38}
G.flash=Math.max(0,G.flash-rdt*1.9);G.shake=Math.max(0,G.shake-rdt*2.4);G.zoom=Math.max(0,G.zoom-rdt*.9);
const playing=G.state==='play';
if(G.state==='dead'){G.dead-=rdt;dragon.g.rotation.z+=dt*9;dragon.g.position.y-=dt*9;if(G.dead<=0&&G.state==='dead')finish()}
if(playing){
G.t+=dt;G.inv-=dt;G.dash-=dt;G.boost-=dt;
G.magnet-=dt;G.triple-=dt;G.giant-=dt;G.double-=dt;
if(G.fever>0){G.fever-=dt;G.gauge=Math.max(0,G.fever/st.fever);if(G.fever<=0){G.gauge=0;G.inv=Math.max(G.inv,1)}}
if(G.comboT>0){G.comboT-=dt;if(G.comboT<=0)G.combo=0}
if(G.auto){autoSteer();if(G.fever<=0&&G.t>3.2&&G.t<3.4)startFever();else if(G.fever<=0&&G.t>8)addGauge(dt*.06)}
else{const kx=(keys.ArrowRight||keys.KeyD?1:0)-(keys.ArrowLeft||keys.KeyA?1:0)+input.jx,ky=(keys.ArrowUp||keys.KeyW?1:0)-(keys.ArrowDown||keys.KeyS?1:0)+input.jy;G.tx+=clamp(kx,-1,1)*15*dt;G.ty+=clamp(ky,-1,1)*13*dt}
G.tx=clamp(G.tx,-bx,bx);G.ty=clamp(G.ty,-by,by);
const px=G.x,py=G.y,k=1-Math.exp(-dt*9);G.x=lerp(G.x,G.tx,k);G.y=lerp(G.y,G.ty,k);
if(dt>0){G.vx=lerp(G.vx,(G.x-px)/dt,.25);G.vy=lerp(G.vy,(G.y-py)/dt,.25)}
G.firing=G.auto||G.t<1.6||input.fireBtn||input.touchFire||input.mouseFire||!!keys.Space||G.fever>0;
const target=(38+Math.min(18,G.t*.22))*(G.fever>0?1.75:G.boost>0?1.5:1);G.speed=lerp(G.speed,target,1-Math.exp(-dt*5));
G.blur=lerp(G.blur,G.fever>0?.8:G.boost>0?1:0,.12);
world(dt);addScoreTick(dt);stageFlow(dt);stat('dist',G.speed*dt);
G.next-=G.speed*dt;if(G.next<=0){spawnWave();G.next+=G.fever>0?28:G.mode==='party'?30:34}
if(G.firing)emitFire(dt);
updateThings(dt);updateBoss(dt);updateShots(dt);skillUpdate(dt);
if(G.intro>0){G.intro-=rdt;G.inv=Math.max(G.inv,.3);if(G.intro<=0)document.body.classList.remove('cine')}
if(G.combo>=G.praise+10){G.praise=Math.floor(G.combo/10)*10;pop(G.praise>=100?'100인분':G.praise>=50?'불판 전설':G.praise>=30?'굽기의 신':G.praise>=20?'육즙 폭발':'노릇노릇',G.x,G.y-2.2,-1,1.2)}else if(G.combo===0)G.praise=0;
levelCheck();
const fever=G.fever>0,range=fever?70:36;
for(let i=0;i<crystals.length;i++){const c=crystals[i];if(!c.on)continue;const prev=c.z;c.z+=G.speed*dt*(c.boss&&c.z>-30&&c.z<-9?.4:1);
const g=c.g.position;g.set(c.nx*bx,c.ny*by,c.z);c.g.rotation.y+=dt*(c.boss?.8:2.2);c.hit=Math.max(0,c.hit-dt*6);c.g.scale.setScalar(c.size*(1+c.hit*.18));
if(G.firing&&c.z<0&&c.z>-range){const reach=(fever?5:1.9*st.wide)+(G.triple>0?3:0)+(-c.z)*.06+(c.boss?3:0),ex=g.x-G.x,ey=g.y-G.y-.3;if(ex*ex+ey*ey<reach*reach){c.hp-=dt*(fever?40:7*st.pow);c.hit=Math.max(c.hit,.6+.4*Math.sin(G.wt*40));if(c.boss&&Math.random()<dt*25)burst(g.x+rand(-2,2),g.y+rand(-2,2),c.z+2,c.hue,2,9);if(c.hp<=0){breakCrystal(c);continue}}}
if(prev<0&&c.z>=0){const ex=g.x-G.x,ey=g.y-G.y,rr=c.boss?4.2:G.giant>0?3:1.45;if(ex*ex+ey*ey<rr*rr){if(c.boss||fever||G.auto){breakCrystal(c);if(c.boss&&!fever)hurt();continue}hurt()}}
if(c.z>12){c.on=false;c.g.visible=false}}
for(let i=0;i<rings.length;i++){const r=rings[i];if(!r.on)continue;const prev=r.z;r.z+=G.speed*dt;r.g.position.set(r.nx*bx,r.ny*by,r.z);r.g.rotation.z+=dt*1.5;
if(r.pass>0){r.pass+=dt*5;r.g.scale.setScalar(1+r.pass*.22)}
if(prev<0&&r.z>=0){const ex=r.g.position.x-G.x,ey=r.g.position.y-G.y;if(ex*ex+ey*ey<7.3){r.pass=.01;stat('ring');runXp(1);wave(r.g.position.x,r.g.position.y,0,0xffd860,6,.5);G.boost=1.6;G.combo++;G.maxCombo=Math.max(G.maxCombo,G.combo);G.comboT=2.8;G.sqv+=3.5;G.zoom=Math.max(G.zoom,.45);G.flash=Math.max(G.flash,.12);addScore(150);addGauge(.09);tone(523,1046,.25,.16);tone(784,1568,.3,.1,.06);
for(let k=0;k<30;k++){const a=k/30*6.283;glow.emit(G.x+Math.cos(a)*2.1,G.y+Math.sin(a)*2.1,0,Math.cos(a)*9,Math.sin(a)*9,3,.45,.6,.8,.55,.15,0,2)}}else G.combo=0}
if(r.z>10||r.pass>.9){r.on=false;r.g.visible=false}}
for(let i=0;i<rockObs.length;i++){const r=rockObs[i];if(!r.on)continue;const prev=r.z;r.z+=G.speed*dt;r.g.position.set(r.nx*bx,r.ny*by,r.z);r.g.rotation.y+=dt*.5;
if(prev<0&&r.z>=0){const ex=r.g.position.x-G.x,ey=r.g.position.y-.6-G.y;if(ex*ex+ey*ey<5){if(fever||G.giant>0){burst(r.g.position.x,r.g.position.y,0,2,30,22);r.on=false;r.g.visible=false;addScore(200);boom(.5,.4,1500);G.shake=.6;continue}hurt()}}
if(r.z>12){r.on=false;r.g.visible=false}}
}else if(G.state==='title'||G.state==='slots'||G.state==='menu'){
G.speed=20;world(dt);updateShots(0);const tk=G.state==='title'?.12:1;G.x=Math.sin(G.wt*.7)*2.2*tk;G.y=Math.sin(G.wt*1.1)*.8*tk;G.vx=Math.cos(G.wt*.7)*1.5*tk;G.vy=Math.cos(G.wt*1.1)*.9*tk;G.firing=false;titleGrill(dt)}
else if(G.state==='dead'||G.state==='result'){world(dt*.35);G.blur=0}
if(playing||G.state!=='title')spit.visible=false;if(G.state!=='dead'&&G.state!=='result')flyDragon(dt);
else if(G.state==='result')dragon.g.visible=false;
glow.update(dt);shards.update(dt);fxUpdate(dt);petFly();
palette();updateCamera(rdt);music();
weather(dt);
const fv=playing&&G.fever>0;if(hudCache.fv!==fv){hudCache.fv=fv;document.body.classList.toggle('fever',fv)}
if(playing){const x=Math.round(clamp(G.xp/G.xpNext,0,1)*100);if(hudCache.xp!==x){hudCache.xp=x;$('xfill').style.transform='scaleX('+x/100+')'}}
if(playing)hud()}
const spit=new THREE.Group(),spitMeat=new THREE.Mesh(RAW[0],food);spit.add(spitMeat);spit.visible=false;scene.add(spit);let spitT=0,spitI=0;
function titleGrill(dt){const on=G.state==='title';spit.visible=on;if(!on)return;spitT+=dt;if(spitT>3.4){spitT=0;spitI=(spitI+1)%4}const hot=spitT>.5&&spitT<2.5;G.firing=hot;spitMeat.geometry=(spitT>1.7?DONE:RAW)[spitI];
const e=spitT<.35?spitT/.35:spitT>3.1?Math.max(0,(3.4-spitT)/.3):1;spit.position.set(-.7,.1+Math.sin(G.wt*2)*.12,-5.6);spit.rotation.set(0,-.5+Math.sin(G.wt*1.4)*.25,0);spit.scale.setScalar(.66*e);
if(hot)for(let i=0;i<3;i++){const s=rand(5,8);glow.emit(G.x+rand(-.1,.1),G.y+.5,-3.2,-.32*s+rand(-.6,.6),rand(-.9,.5),-s*.75,rand(.3,.45),rand(.8,1.5),1.1,rand(.25,.5),.04,0,.3)}
else if(spitT>2.5&&Math.random()<dt*14)glow.emit(-1.1+rand(-.8,.8),.6,-5.6,0,2,0,.6,.7,.5,.4,.3,0,0)}
function addScoreTick(dt){G.st=(G.st||0)+dt*(G.fever>0?120:40);const n=G.st|0;G.score+=n;G.st-=n}
