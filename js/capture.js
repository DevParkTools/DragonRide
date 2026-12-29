'use strict';
const SHOTS=[
{pal:0,cam:[0,2.6,10.5,0,.4,-12,62],x:0,y:0,set(){spawnRing(0,0,-9);spawnRing(.12,.1,-24);spawnRing(.24,.18,-40);spawnRing(.3,.2,-58)},steps:8,speed:30},
{pal:6,cam:[11,3.5,5,0,.3,-5,62],x:0,y:0,fire:true,set(){for(let i=0;i<5;i++)spawnCrystal((i-2)*.13,Math.sin(i*2)*.25,-19-i*3,i&3,false)},steps:30,speed:6},
{pal:8,cam:[-5,3.5,10,0,0,-6,64],x:0,y:0,fire:true,fever:true,set(){for(let i=0;i<6;i++)spawnCrystal(Math.cos(i)*.6,Math.sin(i)*.6,-30-i*4,i&3,false)},steps:36,speed:40},
{pal:2,cam:[0,3,11,0,0,-16,64],x:-2,y:-1,set(){},steps:14,speed:4,after(){burst(5,1,-18,1,45,22);burst(-6,3,-20,0,35,20);burst(6,-1,-19,3,30,18);burst(-4,-2,-18,2,25,16)},post:12},
{pal:1,cam:[2,3,12,0,0,-10,62],x:2.5,y:1,roll:-.55,set(){spawnRock(-.45,-.2,-12);spawnRock(.7,.6,-30);spawnRock(-.6,.5,-44);spawnRing(.1,0,-26)},steps:12,speed:20},
{pal:11,cam:[-3.6,.4,-6.5,0,.6,0,56],x:0,y:0,set(){},steps:30,speed:36,boost:true},
{pal:4,cam:[0,13,7,0,-2,-6,58],x:0,y:0,set(){spawnRing(0,0,-18);for(let i=0;i<4;i++)spawnCrystal(i%2?.5:-.5,-.1,-10-i*6,i,false)},steps:20,speed:12},
{pal:5,cam:[10.5,2.5,8,-1,1,-6,58],x:-1,y:.5,fire:true,set(){spawnCrystal(-.1,.1,-24,3,true)},steps:26,speed:3}
];
const SHOTX=[null,()=>{for(let i=0;i<6;i++)spawnThing('balloon',(i-3)*.22,Math.sin(i)*.4,-20-i*4)},null,()=>{startBoss(8);boss.z=-30},null,null,()=>{for(let i=0;i<9;i++)spawnThing('coin',Math.sin(i*.7)*.4,0,-4-i*3)},()=>{startBoss(11);boss.z=-34}];
const LOOKS=[[0,0],[5,0],[11,2],[0,0],[1,5],[6,0],[2,6],[3,7]];
let shotFiles=[];
function makeShots(){
audioInit();
const keepOpt={bloom:opt.bloom,flash:opt.flash},keepTier=tier,keepMute=opt.sound;
opt.bloom=true;opt.flash=false;opt.sound=false;tier=0;noResize=true;
renderer.setPixelRatio(1);renderer.setSize(1080,1080,false);sizeTargets(1080,1080);setView(1);
shotFiles=[];const box=$('shots');box.textContent='';
for(let i=0;i<SHOTS.length;i++){const s=SHOTS[i];reset();setTheme(s.pal);setPet([-1,-1,5,-1,6,-1,-1,-1][i]);applyLook(LOOKS[i][0],LOOKS[i][1]);G.state='shot';G.x=G.tx=s.x;G.y=G.ty=s.y;G.vx=s.roll?-s.roll*16:0;G.vy=0;G.firing=!!s.fire;G.fever=s.fever?6:0;G.boost=s.boost?1:0;G.blur=s.boost?.5:s.fever?.6:0;G.speed=s.speed;G.flap=i*.9;camOv=s.cam;s.set();if(SHOTX[i]){SHOTX[i]();if(boss.on){boss.x=i===3?0:-2.5;boss.y=2;bossModels[boss.id].g.position.set(boss.x,boss.y,boss.z)}}
for(let k=0;k<s.steps;k++)shotStep(1/60);
if(s.after)s.after();
for(let k=0;k<(s.post||0);k++)shotStep(1/60);
updateCamera(0);camera.updateMatrixWorld();glow.update(0);shards.update(0);palette();render();
const url=canvas.toDataURL('image/png'),name='yongsajang-post-'+(i+1)+'.png';
shotFiles.push({name,data:dataBytes(url)});
const a=document.createElement('a'),im=document.createElement('img');a.href=url;a.download=name;im.src=url;im.alt='장면 '+(i+1);a.appendChild(im);box.appendChild(a)}
opt.bloom=keepOpt.bloom;opt.flash=keepOpt.flash;opt.sound=keepMute;tier=keepTier;noResize=false;camOv=null;G.state='title';G.mode='story';G.stage=0;applyLook(0,0);reset();G.state='gallery';resize();show('gallery')}
function shotStep(dt){
const dz=G.speed*dt;G.wt+=dt;world(dt);
for(const o of things)if(o.on){o.z+=dz;o.g.position.set(o.nx*bx,o.ny*by,o.z)}
weather(dt);for(const c of crystals)if(c.on){c.z+=dz;c.g.position.set(c.nx*bx,c.ny*by,c.z);c.g.rotation.y+=dt*2}
for(const r of rings)if(r.on){r.z+=dz;r.g.position.set(r.nx*bx,r.ny*by,r.z)}
for(const r of rockObs)if(r.on){r.z+=dz;r.g.position.set(r.nx*bx,r.ny*by,r.z)}
if(G.firing)emitFire(dt);
flyDragon(dt);glow.update(dt);shards.update(dt)}

function setCapture(m){capMode=m;document.body.classList.toggle('cap',m>0);releaseInput();resize()}
function cycleCapture(){setCapture((capMode+1)%3);if(capMode===0&&G.state==='title')show('title')}
