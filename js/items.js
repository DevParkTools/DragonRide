'use strict';
const flat=c=>new THREE.MeshBasicMaterial({color:c,fog:false});
const TM={coin:lam(0xffc020,0x905800),gold:flat(0xffd030),red:lam(0xff4050,0x801020),dark:lam(0x302040,0x100818),white:lam(0xfff8e8,0x606050),orange:lam(0xff8030,0x903000),cyan:flat(0x70f0ff),green:lam(0x50e080,0x106030),pink:flat(0xff80c0),brown:lam(0x8a5a30,0x301800)};
const DISC=G3.disc,HEARTG=G3.crystal1,BIGT=whiten(new THREE.TorusGeometry(2.8,.2,12,64));
function part(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);m.rotation.set(rx||0,ry||0,rz||0);g.add(m);return m}
function itemShell(g,color){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.setScalar(3.6);g.add(s);part(g,TOR,flat(color),0,0,0,1.05,1.05,1.05)}
const THING={
coin:[[cCyl(.8,.8,.2,24),0xffc020,[0,0,0],[1.5708,0,0]],[cRing(.76,.09),0xffe890],[cBox(.42,.12,.26),0xb87400,[0,.16,0]],[cBox(.42,.12,.26),0xb87400,[0,-.1,0]]],
balloon:[[cBall(1,16,12),0xfff6e4,[0,-.1,0],0,[1.05,.95,1.05]],...[0,1,2,3,4].map(i=>[cBall(.55,12,8),i%2?0xf0dcc8:0xfffaf0,[Math.cos(i*1.26)*.62,-.15,Math.sin(i*1.26)*.62],0,[1,1.4,1]]),[cCyl(.1,.3,.9,10),0xe8d8b0,[0,1.15,0]]],
bomb:[[cCyl(.7,.7,1.9,20),0xf0c420,[0,-.1,0]],[cCyl(.72,.72,.7,20),0xd2281c,[0,-.1,0]],[cCyl(.4,.7,.3,20),0xd8dcdc,[0,1,0]],[cCyl(.22,.22,.35,12),0xffffff,[0,1.3,0]],[cCyl(.72,.72,.12,20),0xb0b4b4,[0,-1.08,0]],[cBox(.12,.62,.1),0xffffff,[0,-.02,.72]],[cBox(.12,.13,.1),0xffffff,[0,-.45,.72]]],
lantern:[[cCyl(.5,.62,1.9,16),0xfff0d8,[0,-.4,0]],[cDome(1),0xb87a48,[0,.45,0],0,[1,.75,1]],[cCyl(.98,.9,.14,20),0xe8cfa4,[0,.43,0]]],
clock:[[cCyl(1.1,.8,1,20),0x2a211e,[0,-.1,0]],[cRing(1.1,.12),0x4a3c36,[0,.4,0],[1.5708,0,0]],[cCyl(1,1,.1,20),0xc07a30,[0,.42,0]],[cBox(.45,.35,.45),0xfff6e0,[-.3,.52,.2],[0,.4,.1]],[cBox(.4,.35,.4),0xfff6e0,[.4,.52,-.2],[0,1,0]],[cBall(.17),0xd2281c,[.15,.55,.6]],[cBall(.17),0x4fa83a,[-.1,.55,-.5]]],
paper:[...[0,1,2,3,4,5].map(i=>[cCyl(1.15,.7,.26,22),i%2?0xe8e4da:0xffffff,[Math.sin(i*2)*.15,i*.32-.9,0],[.05,0,Math.cos(i)*.08]]),[cBall(.4,10,6),0xb83a1a,[.3,1.05,.1],0,[1.3,.3,1]],[cBox(1.6,.07,.12),0xc8cccc,[0,1.2,.3],[0,.6,.1]]],
meteor:[[cBall(.95,8,6),0x2a2220,[0,0,0],0,[1.1,.9,1]],...[0,1,2,3,4].map(i=>[cBall(.34,8,6),0xff6a1e,[Math.cos(i*1.3)*.7,Math.sin(i*1.9)*.55,.6]]),[cCyl(0,.7,2.4,10),0xff8a30,[.85,.9,-.7],[-.5,0,-.75]]],
saw:[[cBox(.34,2.1,.12),0xe4e8e8,[.18,.75,0],[0,0,-.16]],[cBox(.34,2.1,.12),0xc8cece,[-.18,.75,.08],[0,0,.16]],[cBall(.17),0x5a5a5a,[0,-.1,.12]],[cRing(.42,.14,20),0xd2281c,[.5,-.95,0]],[cRing(.42,.14,20),0xd2281c,[-.5,-.95,.08]]],
mover:[[cCyl(.8,.8,2.3,20),0xe02a20,[0,-.2,0]],[cDome(.8),0xe02a20,[0,.95,0],0,[1,.6,1]],[cCyl(.24,.24,.4,12),0x2a2624,[0,1.5,0]],[cBox(1,.16,.28),0x2a2624,[.25,1.72,0],[0,0,.2]],[cRing(.62,.1,18,3.1),0x2a2624,[.75,.95,0],[0,0,-1.6]],[cCyl(.1,.24,.7,10),0x2a2624,[1.25,.2,0]],[cBox(.9,.8,.1),0xfff6e2,[0,-.1,.78]],[cBox(.55,.14,.12),0xd2281c,[0,.05,.8]]],
gate:[[cRing(2.8,.24,56),0xffc820],...[-2,-1,0,1,2].map(i=>[cBox(.09,Math.sqrt(7.6-i*i*.95)*2,.09),0xffe890,[i*.95,0,-.2]])],
heart:[[cBall(.7,14,10),0x6cc24a,[0,0,0],0,[1.1,.85,.9]],[cBall(.6,14,10),0x9ade62,[.1,.2,.15],0,[1,.7,.9]],[cBall(.32),0xa04a1e,[0,.55,.15]],[cBall(.17),0xd2281c,[.25,.7,.25]],[cBall(.15),0xfff6e4,[-.25,.7,.2]]],
magnet:[[cBox(.16,1.5,.2),0xe0e4e4,[.28,0,0],[0,0,-.2]],[cBox(.16,1.5,.2),0xe0e4e4,[-.28,0,0],[0,0,.2]],[cBox(.36,.36,.3),0xd2281c,[.42,.72,0],[0,0,-.2]],[cBox(.36,.36,.3),0x3a6ad8,[-.42,.72,0],[0,0,.2]],[cBall(.2),0x5a5a5a,[0,-.72,0]]],
shield:[[cDome(.85),0x3a3230,[0,-.2,0],[.6,0,0],[1,.55,1]],[cRing(.85,.08),0x5a504c,[0,-.2,0],[2.17,0,0]],[cBall(.2),0xb8804a,[0,.22,.3]]],
triple:[-1,0,1].flatMap(i=>[[cCyl(.24,.24,1.3,8),0x2a2422,[i*.42,.05*i,0],[.2,0,i*.25]],[cCyl(.17,.17,1.36,8),0xff6a1e,[i*.42,.05*i,0],[.2,0,i*.25]]]),
giant:[[cCyl(.72,.45,.62,20),0xd8dcdc,[0,-.28,0]],[cRing(.72,.05),0xf6fafa,[0,.03,0],[1.5708,0,0]],[cDome(.68),0xfffdf6,[0,0,0],0,[1,.85,1]]],
star:[0,1,2,3,4].map(i=>[cCyl(0,.32,.85,4),0xffd23c,[Math.sin(i*1.2566)*.42,Math.cos(i*1.2566)*.42,0],[0,0,-i*1.2566],[1,1,.6]]).concat([[cBall(.4),0xffd23c,[0,0,0],0,[1,1,.5]]])};
const SHELLS={heart:0x7ae04a,magnet:0x60a0ff,shield:0xffb060,triple:0xff6a1e,giant:0xffffff,star:0xffe040};
const BUILD={};
for(const id in THING){const geo=dish(THING[id]);BUILD[id]=g=>{if(SHELLS[id])itemShell(g,SHELLS[id]);g.add(new THREE.Mesh(geo,food))}}
const things=[];
for(const k of KINDS){const n=k.id==='coin'?36:k.hurt?6:4;for(let i=0;i<n;i++){const g=new THREE.Group();BUILD[k.id](g);g.visible=false;scene.add(g);things.push({on:false,k:k.i,g,nx:0,ny:0,z:0,hp:0,t:0})}}
function spawnThing(id,nx,ny,z){const k=typeof id==='string'?K[id]:id;for(let i=0;i<things.length;i++){const o=things[i];if(o.on||o.k!==k)continue;o.on=true;o.nx=nx;o.ny=ny;o.z=z;o.hp=KINDS[k].hp;o.t=Math.random()*6;o.g.visible=true;o.g.scale.setScalar(1);o.g.rotation.set(0,0,0);o.g.position.set(nx*bx,ny*by,z);return o}return null}
function offThing(o){o.on=false;o.g.visible=false}
function gain(n,x,y,z){const v=n*st.coin*(G.mod==='coin'?2:1);G.coins+=v;stat('coin',Math.round(v));for(let i=0;i<Math.min(n*4,20);i++)glow.emit(x,y,z,rand(-7,7),rand(-3,9),rand(2,12),rand(.3,.6),rand(.3,.6),1,.75,.15,12,1)}
function blast(x,y,z){burst(x,y,z,3,50,26);G.flash=Math.max(G.flash,.45);G.shake=1;G.hitstop=Math.max(G.hitstop,.08);boom(.9,.9,2800);
for(let i=0;i<crystals.length;i++){const c=crystals[i];if(c.on&&!c.boss&&Math.abs(c.z-z)<60)breakCrystal(c)}
for(let i=0;i<things.length;i++){const o=things[i];if(o.on&&KINDS[o.k].hurt&&Math.abs(o.z-z)<60){burst(o.g.position.x,o.g.position.y,o.z,2,8,12);offThing(o)}}
eclear();if(boss.on)boss.hp-=2}
function burnThing(o){const k=KINDS[o.k].id,p=o.g.position;offThing(o);stat('burn');runXp(1);wave(p.x,p.y,p.z,0xffd060,5,.45);pop('+200',p.x,p.y+1,p.z);G.combo++;G.comboT=2.6;addScore(200);
if(k==='bomb'){blast(p.x,p.y,p.z);return}
burst(p.x,p.y,p.z,k==='balloon'?1:3,18,16);boom(.25,.25,2600);
if(k==='balloon')gain(5,p.x,p.y,p.z);else if(k==='lantern')addGauge(.3);else if(k==='clock'){G.slow=2.2;toast('🍲 뜨끈하다');tone(900,300,.6,.16)}else gain(2,p.x,p.y,p.z);tone(700,1400,.2,.12)}
function touchThing(o){const k=KINDS[o.k],id=k.id,p=o.g.position;
if(k.hurt){if(G.fever>0||G.giant>0||G.auto){burnThing(o);return}offThing(o);burst(p.x,p.y,0,2,14,14);hurt();return}
offThing(o);
if(id==='coin'){runXp(.25);gain(1,p.x,p.y,0);tone(1200+(G.coins%6)*120,2400,.12,.09);addScore(20);return}
if(id==='balloon'){gain(3,p.x,p.y,0);return}
if(id==='lantern'){addGauge(.2);return}
if(id==='clock')return;
if(id==='gate'){gain(8,p.x,p.y,0);G.boost=2;G.zoom=.6;addScore(500);toast('🌟 황금 석쇠');tone(600,1800,.5,.18);return}
stat('item');runXp(1);wave(p.x,p.y,0,0xffffff,4,.4);burst(p.x,p.y,0,3,16,12);tone(520,1560,.35,.18);tone(780,2340,.35,.1,.08);toast(k.e+' '+k.n);
if(id==='heart')G.hearts=Math.min(st.hp,G.hearts+1);else if(id==='magnet')G.magnet=9;else if(id==='shield')G.shield=Math.min(2,G.shield+1);else if(id==='triple')G.triple=10;else if(id==='giant'){G.giant=7;G.sqv+=5}else if(id==='star')G.double=10}
function updateThings(dt){
const fever=G.fever>0,range=fever?70:36,mag=st.mag+(G.magnet>0?9:0)+(fever?5:0);
for(let i=0;i<things.length;i++){const o=things[i];if(!o.on)continue;const k=KINDS[o.k],id=k.id,prev=o.z;o.z+=G.speed*dt;o.t+=dt;
let x=o.nx*bx,y=o.ny*by;
if(id==='mover')x+=Math.sin(o.t*2)*bx*.45;else if(id==='meteor'){const f=Math.max(0,-o.z/60);x+=f*7;y+=f*8}else if(id==='balloon'||id==='lantern')y+=Math.sin(o.t*2.4)*.5;
if(mag>0&&id==='coin'&&o.z>-24&&o.z<0){const ex=G.x-x,ey=G.y-y;if(ex*ex+ey*ey<mag*mag*2){const m=clamp(1+o.z/24,0,1);x+=ex*m;y+=ey*m}}
o.g.position.set(x,y,o.z);
if(id==='saw')o.g.rotation.z+=dt*5;else if(id==='coin')o.g.rotation.y+=dt*5;else if(id!=='gate'&&id!=='paper')o.g.rotation.y=Math.sin(o.t*2)*.5;
if(G.firing&&k.hp>0&&o.z<-1&&o.z>-range){const reach=(fever?5:1.8*st.wide)+(G.triple>0?3:0)+(-o.z)*.05,ex=x-G.x,ey=y-G.y-.3;if(ex*ex+ey*ey<reach*reach){o.hp-=dt*(fever?30:5*st.pow);o.g.scale.setScalar(1.15);if(o.hp<=0){burnThing(o);continue}}}
if(prev<0&&o.z>=0){const ex=x-G.x,ey=y-G.y,r=k.r+(G.giant>0?1.4:0);if(ex*ex+ey*ey<r*r){touchThing(o);continue}if(k.hurt&&ex*ex+ey*ey<(r+1.6)*(r+1.6)&&!G.auto){pop('아슬아슬',G.x,G.y+2,-1);addScore(300);addGauge(.06);runXp(1);G.slow=Math.max(G.slow,.18);tone(1400,700,.15,.1)}}
if(o.z>12)offThing(o)}}
