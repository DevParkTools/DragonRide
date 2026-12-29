'use strict';
let eid=0;
const orbs=[];for(let i=0;i<6;i++){const m=new THREE.Mesh(sph,flat(0xffa030));m.scale.setScalar(.34);m.visible=false;scene.add(m);orbs.push(m)}
const missiles=[];for(let i=0;i<24;i++)missiles.push({on:false,x:0,y:0,z:0,vx:0,vy:0,t:0,big:false});
const tg={type:0,o:null,x:0,y:0,z:0};
function nearest(x,y,z,skip){
let best=1e9;tg.o=null;
for(let i=0;i<crystals.length;i++){const c=crystals[i];if(!c.on||c.z>-3||c.z<-75||c.mark===skip)continue;const d=Math.abs(c.z-z)+Math.abs(c.g.position.x-x)+Math.abs(c.g.position.y-y);if(d<best){best=d;tg.type=1;tg.o=c;tg.x=c.g.position.x;tg.y=c.g.position.y;tg.z=c.z}}
for(let i=0;i<things.length;i++){const o=things[i];if(!o.on||o.z>-3||o.z<-75||o.mark===skip||!(KINDS[o.k].hp>0||KINDS[o.k].hurt))continue;const d=Math.abs(o.z-z)+Math.abs(o.g.position.x-x)+Math.abs(o.g.position.y-y);if(d<best){best=d;tg.type=2;tg.o=o;tg.x=o.g.position.x;tg.y=o.g.position.y;tg.z=o.z}}
if(boss.on&&boss.z>-60&&boss.mark!==skip){const d=Math.abs(boss.z-z)*.6;if(d<best){tg.type=3;tg.o=boss;tg.x=boss.x;tg.y=boss.y;tg.z=boss.z}}
return tg.o!==null}
function hit(type,o,dmg){
if(type===1){o.hp-=dmg;o.hit=1;if(o.hp<=0&&o.on)breakCrystal(o)}
else if(type===2){o.hp-=dmg;if(o.on&&o.hp<=(KINDS[o.k].hp>0?0:-2))burnThing(o)}
else if(boss.on){boss.hp-=dmg*.55;boss.hit=1}}
function missile(big){for(let i=0;i<missiles.length;i++){const m=missiles[i];if(m.on)continue;m.on=true;m.big=big;m.x=G.x;m.y=G.y+.5;m.z=-1;m.t=0;m.vx=rand(-14,14);m.vy=rand(4,12);return}}
function zap(x0,y0,z0,x1,y1,z1){for(let k=0;k<=18;k++){const t=k/18,j=k%18?1:0;glow.emit(lerp(x0,x1,t)+rand(-.6,.6)*j,lerp(y0,y1,t)+rand(-.6,.6)*j,lerp(z0,z1,t),0,0,0,.2,rand(.7,1.2),.45,.75,1,0,0)}}
function skillUpdate(dt){
const n=sk.orb*2;
for(let i=0;i<6;i++){const m=orbs[i];m.visible=i<n;if(i>=n)continue;const a=G.wt*3.6+i*6.283/n,R=3+sk.wide*.3;m.position.set(G.x+Math.cos(a)*R,G.y+Math.sin(a)*R*.6,Math.sin(a)*1.4-1.5);if(Math.random()<dt*30)glow.emit(m.position.x,m.position.y,m.position.z,0,0,8,.25,1,1,.45,.05,0,0);
for(let j=0;j<things.length;j++){const o=things[j];if(o.on&&KINDS[o.k].hurt&&Math.abs(o.z+1.5)<3.5&&Math.abs(o.g.position.x-m.position.x)<2&&Math.abs(o.g.position.y-m.position.y)<2)hit(2,o,9)}
for(let j=0;j<crystals.length;j++){const c=crystals[j];if(c.on&&!c.boss&&Math.abs(c.z+1.5)<3.5&&Math.abs(c.g.position.x-m.position.x)<2&&Math.abs(c.g.position.y-m.position.y)<2)hit(1,c,9)}}
if(n&&boss.on)boss.hp-=dt*n*.07;
if(sk.homing){cd.homing-=dt;if(cd.homing<=0){cd.homing=1.25-sk.homing*.22;missile(false);if(sk.homing>2)missile(false)}}
if(sk.phoenix){cd.phoenix-=dt;if(cd.phoenix<=0){cd.phoenix=3.5;for(let i=0;i<5;i++)missile(true);wave(G.x,G.y,0,0xff7020,7,.5);tone(300,1200,.4,.15)}}
if(sk.bolt){cd.bolt-=dt;if(cd.bolt<=0){cd.bolt=sk.storm?1.3:3.2-sk.bolt*.35;eid++;let x=G.x,y=G.y+1,z=-1;const count=sk.bolt*2+(sk.storm?4:0);let any=false;for(let i=0;i<count;i++){if(!nearest(x,y,z,eid))break;tg.o.mark=eid;zap(x,y,z,tg.x,tg.y,tg.z);x=tg.x;y=tg.y;z=tg.z;hit(tg.type,tg.o,tg.type===3?2.2:3);any=true}if(any){G.flash=Math.max(G.flash,.1);tone(1800,200,.18,.12);boom(.18,.15,3800)}}}
if(sk.nova){cd.nova-=dt;if(cd.nova<=0){cd.nova=sk.storm?4.5:9-sk.nova*1.4;const R=26+sk.nova*10;wave(G.x,G.y,-2,0x80e0ff,18,.7);wave(G.x,G.y,-2,0xffffff,11,.5);for(let i=0;i<things.length;i++){const o=things[i];if(o.on&&KINDS[o.k].hurt&&o.z>-R&&o.z<2)hit(2,o,9)}for(let i=0;i<crystals.length;i++){const c=crystals[i];if(c.on&&!c.boss&&c.z>-R&&c.z<2)hit(1,c,9)}eclear();if(boss.on)boss.hp-=sk.nova*.5;boom(.5,.5,1800);G.shake=Math.max(G.shake,.4)}}
if(sk.rain){cd.rain-=dt;if(cd.rain<=0){cd.rain=.9-sk.rain*.18;if(nearest(rand(-bx,bx),rand(-by,by),rand(-50,-20),-1)){zap(tg.x+6,tg.y+14,tg.z-4,tg.x,tg.y,tg.z);wave(tg.x,tg.y,tg.z,0xffe080,3,.35);burst(tg.x,tg.y,tg.z,3,6,10);hit(tg.type,tg.o,tg.type===3?.8:2)}}}
if(sk.guard){cd.guard-=dt;if(cd.guard<=0){cd.guard=26-sk.guard*5;if(G.shield<2){G.shield++;wave(G.x,G.y,0,0x70f0ff,3,.5)}}}
for(let i=0;i<missiles.length;i++){const m=missiles[i];if(!m.on)continue;m.t+=dt;
if(nearest(m.x,m.y,m.z,-1)){const k=Math.min(1,m.t*2.5);m.vx=lerp(m.vx,(tg.x-m.x)*6,k*.2);m.vy=lerp(m.vy,(tg.y-m.y)*6,k*.2);m.z-=Math.min(60*dt,Math.max(0,m.z-tg.z));
if(Math.abs(m.z-tg.z)<2.5&&Math.abs(m.x-tg.x)<2.4&&Math.abs(m.y-tg.y)<2.4){hit(tg.type,tg.o,m.big?3:1.4);burst(m.x,m.y,m.z,3,m.big?14:5,12);if(m.big)wave(m.x,m.y,m.z,0xff8030,4,.35);m.on=false;continue}}else m.z-=50*dt;
m.x+=m.vx*dt;m.y+=m.vy*dt;if(m.t>2.2||m.z<-80){m.on=false;continue}
glow.emit(m.x,m.y,m.z,0,0,4,.2,m.big?2.4:1.3,1,m.big?.25:.55,.08,0,0)}}
function skillReset(){for(const s of SKILLS){sk[s.id]=0;cd[s.id]=1}for(const m of orbs)m.visible=false;for(const m of missiles)m.on=false;for(const w of WAVES)w.m.visible=false;for(const p of pops)p.s.visible=false;slMat.opacity=0;speedLines.visible=false}

const choices=[];
function runXp(n){if(G.state!=='play'||G.clearT>0)return;G.xp+=n*(1+petVal('xp'));if(G.xp>=G.xpNext){G.xp-=G.xpNext;G.lv++;G.xpNext=10+G.lv*8;G.pending++}}
function petVal(k){if(G.auto||petOn<0)return 0;const p=PETS[petOn];return p.k===k?p.v*(1+((prof.pets[petOn]||1)-1)*.25):0}
function rollChoices(){
choices.length=0;
if(sk.homing>=3&&sk.pow>=3&&!sk.phoenix)choices.push(12);if(sk.bolt>=3&&sk.nova>=3&&!sk.storm)choices.push(13);
const pool=[];for(let i=0;i<12;i++)if(sk[SKILLS[i].id]<3)pool.push(i);
const first=G.lv===1;
while(choices.length<3&&pool.length){const early=first?pool.filter(i=>i<5):pool,from=early.length?early:pool;const i=from[Math.random()*from.length|0];choices.push(i);pool.splice(pool.indexOf(i),1)}}
function takeSkill(i){
const s=SKILLS[i];sk[s.id]++;cd[s.id]=Math.min(cd[s.id],.6);
if(s.id==='heart'){st.hp++;G.hearts=Math.min(st.hp,G.hearts+2)}else if(s.id==='pow')st.pow+=.35;else if(s.id==='wide')st.wide+=.3;else if(s.id==='gold')st.coin+=.4;else if(s.id==='mag')st.mag+=2.5;
if(!G.auto&&prof.skills.indexOf(i)<0)prof.skills.push(i);
pop(i>=12?'비법 완성':'LEVEL UP',G.x,G.y+2,-2,1.3);wave(G.x,G.y,0,0xffe060,9,.7,true);wave(G.x,G.y,0,0xff70d0,6,.6);
for(let k=0;k<50;k++)glow.emit(G.x+rand(-1.2,1.2),G.y-3+rand(0,2),rand(-1,1),0,rand(8,22),0,rand(.4,.8),rand(.4,1),1,.8,.25,0,1);
G.flash=Math.max(G.flash,.25);G.zoom=.7;for(let k=0;k<4;k++)tone(523*Math.pow(1.335,k),1046*Math.pow(1.335,k),.25,.13,k*.06);
$('slots-bar').textContent=SKILLS.filter(q=>sk[q.id]).map(q=>q.e+(q.max>1?sk[q.id]:'★')).join('')}
function levelCheck(){
if(!G.pending||G.state!=='play')return;G.pending--;rollChoices();if(!choices.length){G.coins+=20;return}
if(G.auto||MP.on){takeSkill(choices[0]);return}
G.state='pick';releaseInput();tone(600,1200,.3,.15);
const box=$('cards');box.textContent='';
choices.forEach((i,n)=>{const s=SKILLS[i],c=el('button','card'+(i>=12?' evo':''));c.style.animationDelay=n*.09+'s';c.appendChild(el('b','',s.e));const t=el('span');t.appendChild(el('strong','',s.n));t.appendChild(el('small','',s.d));c.appendChild(t);c.appendChild(el('em','',i>=12?'완성':sk[s.id]?'Lv.'+(sk[s.id]+1):'NEW'));c.onclick=()=>choose(n);box.appendChild(c)});
G.pickAt=performance.now();show('pick');$('hud').classList.remove('hidden')}
function choose(n){if(G.state!=='pick'||performance.now()-G.pickAt<350||choices[n]===undefined)return;G.state='play';show(null);G.inv=Math.max(G.inv,1.2);takeSkill(choices[n])}
