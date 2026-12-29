'use strict';
function seedOfDay(){const d=new Date();return d.getFullYear()*372+d.getMonth()*31+d.getDate()}
const KEYS_ITEM=['heart','magnet','shield','triple','giant','star'];
function coinTrail(cx,cy,z,shape){for(let i=0;i<7;i++){const a=i/6*3.14;spawnThing('coin',clamp(cx+(shape===1?Math.cos(a*2)*.3:shape===2?(i-3)*.13:0),-.9,.9),clamp(cy+(shape===1?Math.sin(a*2)*.35:shape===3?Math.sin(a)*.4:0),-.8,.8),z-i*3)}}
const SOFT=['balloon','lantern','clock','gate'];
const HAZ=[['paper'],['saw'],['meteor'],['mover'],['bomb']];
function spawnWave(){
const w=G.wave++,cx=Math.sin(w*1.7)*.55,cy=Math.sin(w*2.3+1)*.45,z=-135,th=G.palCur,m=G.mode;
if(G.auto){
if(G.t>9+G.boss*14){G.boss++;spawnCrystal(0,0,z-10,(G.boss)&3,true);cluster(0,0,z,6);toast('🥩 통고기 입고');return}
if(w%3===2)coinTrail(cx,cy,z,w%4);else if(w%3===1)cluster(cx,cy,z,5);else for(let i=0;i<3;i++)spawnRing(cx*(1-i*.3),cy*.8,z-i*14);
if(w%4===1)spawnThing('balloon',-cx,-cy,z-20);if(w%5===3)spawnThing('lantern',-cx,cy,z-8);return}
if(boss.on){if(w%3===0)spawnThing(Math.random()<.5?KEYS_ITEM[Math.random()*6|0]:'lantern',cx,cy,z);else if(w%3===1)coinTrail(cx,cy,z,w%4);return}
if(m==='party'){coinTrail(cx,cy,z,w%4);spawnThing('balloon',-cx,-cy,z-10);if(w%3===0)spawnThing('balloon',cy,cx,z-22);if(w%7===3)spawnThing('gate',cx*.5,cy*.5,z-24);if(w%9===5)spawnThing('magnet',-cx,cy,z-15);return}
if(m==='rush'){coinTrail(cx,cy,z,w%4);if(w%2)spawnThing(KEYS_ITEM[w%6],-cx,-cy,z-12);return}
const k=w%7;
if(k===0){for(let i=0;i<3;i++)spawnRing(clamp(cx+i*.16*(cx>0?-1:1),-.8,.8),cy*.8,z-i*14)}
else if(k===1||k===4)cluster(cx,cy,z,G.mod==='crys'?8:5);
else if(k===2){coinTrail(cx,cy,z,1+w%3);if(G.t>6)spawnThing(HAZ[(th+w)%5][0],-cx-(cx>0?.1:-.1),-cy,z-16)}
else if(k===3){const soft=SOFT[(w/7|0)%4];spawnThing(soft,cx*.7,cy*.7,z);cluster(-cx,-cy,z-18,3)}
else if(k===5){if(G.t>8){spawnThing(HAZ[th%5][0],cx,cy,z);spawnThing(HAZ[(th+2)%5][0],-cx,-cy,z-12);if(th>3&&G.t>20)spawnRock(cy,cx,z-24)}coinTrail(-cx,cy,z-30,3)}
else{spawnThing(KEYS_ITEM[(w/7|0)%6],cx,cy,z);for(let i=0;i<2;i++)spawnRing(-cx*.6,-cy*.6,z-14-i*14);if(th>6&&G.t>14)spawnRock(cx*.3,-cy,z-22)}
if(G.mod==='bomb'&&w%2)spawnThing('bomb',-cx,cy,z-26)}

function stageFlow(dt){
if(G.auto){if(G.boss!==G.autoTheme){G.autoTheme=G.boss;setTheme((G.boss*2)%12)}return}
if(G.clearT>0){G.clearT-=dt;if(G.clearT<=0){G.win=true;G.state='dead';G.dead=.01}return}
const m=G.mode;
if(m==='story'||m==='daily'){const s=STAGES[G.stage];if(!G.bossDone&&!boss.on&&G.t>=s.dur){G.bossDone=true;startBoss(G.stage)}else if(G.bossDone&&!boss.on){G.clearT=3;G.fireworks=2.8;G.fwT=.4;G.roll=1.6;eclear();toast('완판')}}
else if(m==='rush'){if(!boss.on){G.gap-=dt;if(G.kills>=12){G.clearT=3;G.fireworks=2.8;G.fwT=0;G.roll=1.6}else if(G.gap<=0){G.gap=4;setTheme(G.kills);startBoss(G.kills)}}}
else if(m==='party'){if(G.t>=60){G.clearT=.8;toast('재료 소진')}}
else{const i=(G.t/32|0)%12;if(!boss.on)setTheme(i);if(G.t>G.nextBoss&&!boss.on){startBoss(G.kills%12);G.nextBoss=G.t+60}}}

const SKILLS=[
['orb','🔥','도는 숯불','숯덩이가 주위를 돌아요'],['homing','🕯️','추적 토치','가까운 고기를 쫓아가요'],['bolt','⚡','불꽃 튀기기','여러 점을 한 번에 지져요'],['nova','🪭','부채질','주변을 한 번에 쓸어요'],
['rain','🧂','소금 소나기','하늘에서 소금이 쏟아져요'],['pow','🌶️','매운 숨','불길 세기 +35%'],['wide','🍳','불판 확장','불길 너비 +30%'],['heart','🍚','공깃밥 추가','최대 체력 +1, 회복'],
['guard','🛡️','솥뚜껑 방어','일정 시간마다 막아요'],['gold','💰','현금 할인','매출 +40%'],['mag','🧲','긴 집게','자석 범위 증가'],['blaze','🛢️','기름 붓기','피버 충전 +30%'],
['phoenix','🎆','사장님 불쇼','추적 토치 3 + 매운 숨 3 진화'],['storm','🌪️','환풍기 폭주','불꽃 튀기기 3 + 부채질 3 진화']
].map((s,i)=>({id:s[0],e:s[1],n:s[2],d:s[3],max:i>=12?1:3}));
const sk={},cd={};for(const s of SKILLS){sk[s.id]=0;cd[s.id]=0}
const PETS=[['콩나물','🌱',0xffe890,0,'coin',.1],['김치','🌶️',0xe84a30,1,'xp',.1],['동치미','🥣',0xe0f4f0,2,'fever',.6],['쌈장','🟤',0xa85a28,3,'pow',.08],['깻잎','🍃',0x4a9a4a,1,'mag',.7],['젓갈','🦐',0xff9a80,2,'coin',.15],
['계란찜','🥚',0xffd84a,0,'xp',.15],['얼음 식혜','🧊',0xe8d8b0,3,'fever',1],['도토리묵','🟫',0x7a5238,0,'pow',.15],['잡채','🍝',0xc89048,2,'coin',.3],['공깃밥','🍚',0xfffdf4,1,'hp',.5],['간장게장','🦀',0xe8702a,3,'pow',.25]
].map((p,i)=>({n:p[0],e:p[1],c:p[2],shape:p[3],k:p[4],v:p[5],rar:i<5?0:i<8?1:i<10?2:3}));
const RAR=[['일반','#c8d0e0'],['희귀','#60c0ff'],['영웅','#c080ff'],['전설','#ffd040']];
const PETK={coin:'매출',xp:'경험치',fever:'피버 시간',pow:'불길',mag:'자석',hp:'체력'};
const petMeshes=PETS.map((p,i)=>{const g=new THREE.Group(),m=lam(p.c,new THREE.Color(p.c).multiplyScalar(.4).getHex());
part(g,sph,m,0,0,0,.42,.4,.42);for(const s of[-1,1]){part(g,sph,eyeB,s*.15,.06,.37,.07,.09,.05);const w=part(g,wingIn,m,s*.3,.05,0,s*.35,1,.4);g.userData[s]=w}
if(p.shape===1)for(const s of[-1,1])part(g,coneG,m,s*.18,.45,0,.1,.4,.1);else if(p.shape===2)part(g,TOR,TM.gold,0,.55,0,.22,.22,.22,Math.PI/2);else if(p.shape===3)part(g,coneG,TM.gold,0,.5,0,.14,.42,.14);else part(g,sph,m,0,.36,0,.2,.18,.2);
g.visible=false;scene.add(g);return g});
let petOn=-1;
function setPet(i){for(let k=0;k<12;k++)petMeshes[k].visible=k===i;petOn=i}
function petFly(){if(petOn<0)return;const g=petMeshes[petOn],t=G.wt;g.position.set(G.x+(portrait?1.9:2.8)+Math.sin(t*2)*.3,G.y+1.1+Math.sin(t*3.4)*.3,.6);g.rotation.y=Math.PI+Math.sin(t*1.6)*.5;g.userData[1].rotation.z=Math.sin(t*14)*.7;g.userData[-1].rotation.z=-Math.sin(t*14)*.7}
