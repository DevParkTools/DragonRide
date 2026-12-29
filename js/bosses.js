'use strict';
const bossModels=[];
const eyeW=flat(0xffffff),eyeB=flat(0x180820);
for(let i=0;i<12;i++){const b=BOSSES[i],g=new THREE.Group(),m=rimmed(new THREE.MeshPhongMaterial({color:b.c,vertexColors:true,emissive:new THREE.Color(b.c).multiplyScalar(.16),shininess:70}),.8),parts=[];
const P2=(geo,mat,x,y,z,sx,sy,sz,rx,ry,rz)=>part(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz);
const spin=o=>{parts.push(o);return o};
const s=b.shape;
const D=(parts,x,y,z)=>P2(dish(parts),food,x||0,y||0,z||0,1,1,1);
if(s===0){D([0,1,2,3,4,5,6].map(k=>[cBox(5.4,[.5,.7,1,.55,1.1,.5,.9][k],2.6),[0xf6c8a8,0xfff0e4,0xf0626c,0xfff0e4,0xe85462,0xfff0e4,0xf0626c][k],[Math.sin(k)*.12,2.4-k*.78,0]]).concat([0,1,2,3,4,5].map(k=>[cBox(.9,.9,.9),0xd0f2ff,[(k%2?1:-1)*(2.4+k*.1),2.7-k,1],[.4,k,.5]])));for(let k=0;k<6;k++)spin(new THREE.Mesh(RAW[0],food)),g.add(parts[k])}
else if(s===1){D([[cBall(2.7,24,16),0xd8842c,[0,-.3,0],0,[1,1.05,.85]],[cBall(1.5,18,12),0xe8a044,[0,2.2,0]],...[-1,1].flatMap(q=>[[cBall(1.05),0xc87020,[q*1.5,-2.5,.4],0,[.8,1.3,.8]],[cCyl(.2,.2,1.3,10),0xfff4de,[q*1.6,-3.9,.4]],[cBall(.32),0xfff4de,[q*1.6-.2,-4.5,.4]],[cBall(.32),0xfff4de,[q*1.6+.2,-4.5,.4]]]),...[0,1,2,3,4,5,6,7,8,9].map(k=>[cBall(.34,8,6),0xf6c060,[Math.cos(k*2.4)*1.7,Math.sin(k*1.7)*1.6-.4,1.85]]),[cBox(1.5,.2,.3),0xd2281c,[0,3.7,0]],[cCyl(0,.4,1,8),0xffb020,[0,2,1.6],[1.5708,0,0]]]);for(const q of[-1,1]){const w=D([[cBall(1,14,10),0xc87020,[q*1,0,0],0,[1.5,.7,.6]]],q*2.2,.4,0);spin(w)}}
else if(s===2){D([[cCyl(1.9,1.9,4.8,26),0xe02a20,[0,-.6,0]],[cDome(1.9),0xe02a20,[0,1.8,0],0,[1,.6,1]],[cCyl(.5,.5,.8,14),0x2a2624,[0,3.2,0]],[cBox(2.6,.35,.7),0x2a2624,[.5,3.7,0],[0,0,.2]],[cCyl(1.94,1.94,.5,26),0x8a1410,[0,-2.4,0]],[cBox(2.2,1.1,.2),0xfff6e2,[0,-1.2,1.85]]]);for(const q of[-1,1])spin(D([[cRing(1.3,.26,20,3.1),0x2a2624,[q*1.2,0,0],[0,0,q>0?-1.57:1.57]],[cCyl(.25,.6,1.4,12),0x2a2624,[q*2.4,-1.4,0]]],q*1.6,.8,0));for(let k=0;k<5;k++)spin(P2(sph,eyeW,0,0,0,.6,.6,.6))}
else if(s===3){D([[cCap(1.9,1.6),0xc8482a,[0,0,0],[0,0,1.57]],...[-1,0,1].map(k=>[cBox(.24,1.6,.3),0xf0a070,[k*.9,1.3,1.1],[-.6,0,.4]])],0,0,.3);for(let k=0;k<8;k++)spin(D([[cCap(1.25-k*.09,.9),k%2?0xe87050:0xc8482a,[0,0,0],[0,0,1.2]]]));for(const q of[-1,1])P2(coneG,TM.white,q*1.1,-1.5,1.6,.3,1,.3,Math.PI,0,0)}
else if(s===4){D([[cCyl(1.7,2,3.2,24),0xfff0d8,[0,-1.7,0]],[cDome(4),0x9a5a30,[0,-.2,0],0,[1,.75,1]],[cCyl(3.95,3.5,.4,30),0xf0dab4,[0,-.3,0]],[cBox(3.6,.3,.5),0xfff0d8,[0,2.55,.9],[.3,0,.5]],[cBox(3.6,.3,.5),0xfff0d8,[0,2.55,.9],[.3,0,-.5]]])}
else if(s===5){D([[cCyl(3.9,1.8,3.2,34),0xd6dcde,[0,-1,0]],[cRing(3.9,.2,40),0xffffff,[0,.6,0],[1.5708,0,0]],[cDome(3),0x8a6a54,[0,.4,0],0,[1,.75,1]],...[0,1,2,3].map(k=>[cRing(1+k*.55,.15,30),0xa88a70,[0,2.55-k*.42,0],[1.5708,0,0]]),[cBall(1.05),0xfffdf4,[-.7,2.9,.6],0,[1,.6,1]],[cBall(.55),0xffb020,[-.7,3.3,.7],0,[1,.6,1]],[cBox(1.6,.3,.8),0xb05a40,[1.1,2.8,.5],[0,.5,.2]],...[0,1,2].map(k=>[cBox(.9,.9,.9),0xd0f4ff,[(k-1)*2.4,1.1,1.9],[.4,k,.4]])]);for(let k=0;k<8;k++)spin(D([[cCyl(.16,.16,4.4,8),0x9a7a64,[0,-1.6,0]]],(k-3.5)*.95,-1.6,k%2?1:.3))}
else if(s===6){D([[cBall(2.7,24,16),0xc08490,[0,.7,0],0,[1,1.15,.9]],[cBall(2.1,20,12),0xb87480,[0,-1.4,0],0,[1.2,.6,1]],[cRing(2.4,.3,30),0xfffaf0,[0,1.7,.1],[1.45,0,0]],[cBall(.5),0xd2281c,[0,1.75,2.35]]]);for(let k=0;k<8;k++)spin(D([[cCyl(.5,.12,4,10),0xc08490,[0,-1.8,0]],...[0,1,2,3].map(j=>[cBall(.18),0xf6d8d8,[0,-.6-j*.8,.38-j*.08]])],(k-3.5)*.72,-1.6,k%2?.7:-.2))}
else if(s===7){for(let k=0;k<9;k++)spin(P2(sph,m,(k%3-1)*2.1,(k/3|0)*.7-.7,-(k%2),1.9,1.4,1.4));D([[cBox(5,.5,2),0xb8bcbc,[0,-2.3,0]],...[0,1,2,3,4,5].map(k=>[cBox(.5,.25,2.1),0x3a3634,[(k-2.5)*.8,-2.3,.05]]),[cCyl(1,1.5,1,18),0xb8bcbc,[0,-1.7,0]]])}
else if(s===8){D([[cDome(3.7),0x2c2624,[0,-.9,0],0,[1,.85,1]],[cRing(3.7,.28,40),0x4a403c,[0,-.9,0],[1.5708,0,0]],[cCyl(3.6,3,.8,30),0x1c1816,[0,-1.4,0]],[cRing(.8,.2,20,3.14),0x4a403c,[0,2.2,0]],[cBox(2,.4,1.6),0x120e0c,[0,-1.4,2.6]],...[-1,0,1].map(k=>[cCyl(0,.22,.5,6),0xffffff,[k*.55,-1.3,3.4],[3.14,0,0]])]);for(const q of[-1,1])spin(D([[cRing(1,.32,20),0x4a403c]],q*4.1,-1,0))}
else if(s===9){D([[cBox(4.4,6.6,2.6),0xd0d8dc,[0,.6,0]],[cBox(4.5,.14,2.7),0x6a7478,[0,1.4,0]],[cBox(.22,1.4,.3),0x4a5458,[1.7,2.5,1.45]],[cBox(.22,2,.3),0x4a5458,[1.7,-.2,1.45]],[cBox(4,.5,2.2),0x3a4246,[0,-2.9,0]],...[0,1,2,3,4,5,6].map(k=>[cCyl(.28,0,.8+(k%3)*.4,6),0xb8f0ff,[(k-3)*.65,.95-(k%3)*.2,1.35]]),...[-1,1].map(q=>[cBox(1.3,.9,1.3),0xc8f4ff,[q*1.3,4.3,0],[.1,q,.1]])]);for(const q of[-1,1])spin(D([[cBox(1.2,3.4,1.2),0xb8c4c8,[0,-.8,0]],[cBox(1.5,1.1,1.5),0xc8f4ff,[0,-2.9,0],[.1,.3,.1]]],q*3.4,.6,0))}
else if(s===10){D([[cBox(5,5.8,.4),0x8a2018,[0,0,-.7]],[cBox(4.6,5.4,1.2),0xfff8e4,[0,0,0]],[cBox(5,5.8,.4),0xa82a1e,[0,0,.8]],[cBox(.7,5.9,2),0x6a1410,[-2.4,0,.05]],...[0,1,2,3,4].map(k=>[cRing(.34,.09,16),0xe0e4e4,[-2.6,2.2-k*1.1,.9],[0,1.57,0]])]);const t=plaque('외상 장부',3.4,1,'#fff6e2','#5c0f08',130);t.position.set(.3,-1.5,1.06);g.add(t);for(let k=0;k<10;k++)spin(D([[cBox(1.1,1.4,.08),0xfffbee],...[0,1,2].map(j=>[cBox(.75,.08,.1),0x8a2018,[0,.35-j*.3,.02]])]))}
else{D([[cDome(3),0xf8f6ff,[0,.4,0],0,[1,1.15,.85]],[cCyl(3,3.3,3.4,28),0xf8f6ff,[0,-1.3,0],0,[1,1,.85]],...[0,1,2,3,4,5,6].map(k=>[cBall(.62),0xe4e0f4,[Math.cos(k*.9)*2.7,-3.1,Math.sin(k*.9)*2.2]]),[cBall(.6),0x2a2030,[0,-.7,2.65],0,[1,1.3,.3]]]);const t=plaque('예약 40명',3.4,1.1,'#d2281c','#fff6e2',130);t.position.set(0,-2.3,2.95);g.add(t);for(const q of[-1,1])spin(D([[cBall(1,14,10),0xf8f6ff,[q*.8,0,0],0,[1.5,.6,.6]]],q*2.9,-.3,.4))}
const ey=s===4?-1.6:s===9?2.6:s===10?1:s===5?-.7:s===0?.7:.6,ez=[1.4,2.35,1.75,2.1,1.85,3.05,2.35,2.3,2.9,1.4,1.1,2.4][s],ex=.95;
for(const q of[-1,1]){P2(sph,eyeW,q*ex,ey,ez,.6,.7,.3);P2(sph,eyeB,q*ex*.94,ey-.05,ez+.27,.28,.36,.14);P2(boxGeo,TM.dark,q*ex,ey+.82,ez+.2,1.1,.2,.2,0,0,q*.35)}
g.visible=false;scene.add(g);bossModels.push({g,parts,s})}
const boss={on:false,id:0,hp:1,max:1,t:0,cool:0,x:0,y:0,z:-90,hit:0,ai:0,dying:0};
const EN=110,eb=new Float32Array(EN*7);let ebN=0;
const ebMesh=new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1,1),flat(0xff3a14),EN);ebMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);ebMesh.count=0;ebMesh.frustumCulled=false;scene.add(ebMesh);
function eclear(){ebN=0;ebMesh.count=0}
function eshot(x,y,tx,ty){if(ebN>=EN)return;const o=ebN++*7,T=1.35-Math.min(.35,boss.id*.03),z=boss.z+3;eb[o]=x;eb[o+1]=y;eb[o+2]=z;eb[o+3]=(tx-x)/T;eb[o+4]=(ty-y)/T;eb[o+5]=-z/T;eb[o+6]=0}
function attack(a){
const x=boss.x,y=boss.y,px=G.x,py=G.y;
if(a===0)eshot(x,y,px,py);
else if(a===1)for(let i=-2;i<=2;i++)eshot(x,y,px+i*3,py);
else if(a===2)for(let i=0;i<9;i++)eshot(x,y,px+Math.cos(i*.698)*3.4,py+Math.sin(i*.698)*3.4);
else if(a===3){const gap=(Math.random()*7|0)-3;for(let i=-4;i<=4;i++)if(Math.abs(i-gap)>1)eshot(x,y,i/4*bx,py)}
else if(a===4){const gap=(Math.random()*5|0)-2;for(let i=-3;i<=3;i++)if(Math.abs(i-gap)>1)eshot(x,y,px,i/3*by)}
else if(a===5)for(let i=0;i<7;i++){const q=boss.t*2+i*.9;eshot(x,y,Math.cos(q)*bx*(i/7),Math.sin(q)*by*(i/7))}
else if(a===6)for(let i=0;i<8;i++)eshot(rand(-bx,bx),by+8,rand(-bx,bx),rand(-by,by));
else if(a===7){eshot(x-3,y,px-1.4,py);eshot(x+3,y,px+1.4,py)}
else if(a===8)for(let i=-2;i<=2;i++){eshot(x,y,px+i*2.4,py+i*2);if(i)eshot(x,y,px+i*2.4,py-i*2)}
else{spawnThing('meteor',rand(-.8,.8),rand(-.7,.7),-80);spawnThing('bomb',rand(-.8,.8),rand(-.7,.7),-95);eshot(x,y,px,py)}}
function startBoss(i){boss.on=true;boss.id=i;boss.max=boss.hp=BOSSES[i].hp*(G.mode==='rush'?.8:1);boss.t=0;boss.cool=2.2;boss.z=-95;boss.x=0;boss.y=0;boss.ai=0;boss.dying=0;for(let k=0;k<12;k++)bossModels[k].g.visible=k===i;if(prof.seen.indexOf(i)<0&&!G.auto)prof.seen.push(i);$('banner').textContent=BOSSES[i].e+' '+BOSSES[i].n;document.body.classList.add('cine');G.intro=1.7;eclear();tone(110,55,1.2,.3);G.shake=.6}
function offBoss(){boss.on=false;eclear();for(let k=0;k<12;k++)bossModels[k].g.visible=false}
function killBoss(){const x=boss.x,y=boss.y,z=boss.z;offBoss();runXp(12);G.deathFx=1.3;G.dfT=0;G.bx=x;G.by=y;G.bz=z;pop('퇴치',x,y+2,z,2.6);wave(x,y,z,0xffffff,26,.9);wave(x,y,z,0xff60c0,18,1.1);stat('boss');G.kills++;
burst(x,y,z,0,90,36);for(let h=0;h<4;h++)burst(x+rand(-4,4),y+rand(-4,4),z,h,24,24);
for(let i=0;i<18;i++)spawnThing('coin',Math.cos(i*.9)*.6,Math.sin(i*.9)*.5,-30-i*3);
G.flash=.85;G.shake=1;G.hitstop=.16;G.slow=1;G.zoom=1;boom(1,1.7,3400);tone(130,30,1.2,.45);toast(BOSSES[boss.id].n+' 퇴치');addScore(3000);addGauge(.7);gain(20+boss.id*5,x,y,z)}
function updateBoss(dt){
if(!boss.on){return}
const d=BOSSES[boss.id],m=bossModels[boss.id];boss.t+=dt;boss.z=lerp(boss.z,-28,1-Math.exp(-dt*1.6));boss.hit=Math.max(0,boss.hit-dt*5);
boss.x=Math.sin(boss.t*.7)*bx*.55;boss.y=Math.sin(boss.t*1.1)*by*.3+1.4;
const g=m.g;g.position.set(boss.x,boss.y,boss.z);g.scale.setScalar((portrait?1.35:1.55)*(1+boss.hit*.07+Math.sin(boss.t*3)*.02));g.rotation.set(Math.sin(boss.t*1.3)*.08,Math.sin(boss.t*.9)*.18,Math.sin(boss.t*1.7)*.06);
const p=m.parts,n=p.length;
for(let i=0;i<n;i++){const q=p[i],a=boss.t*1.6+i*6.283/n;
if(m.s===0)q.position.set(Math.cos(a)*5,Math.sin(a*2)*1.4,Math.sin(a)*3);
else if(m.s===2&&i>1)q.position.set(Math.sin(a*2)*.6,3+((boss.t*2+i*.6)%3),0);
else if(m.s===3)q.position.set(Math.sin(boss.t*3-i*.7)*(i+1)*.5,Math.cos(boss.t*3-i*.7)*(i+1)*.28,-i*1.1-1);
else if(m.s===5||m.s===6)q.rotation.z=Math.sin(boss.t*4+i)*.35;
else if(m.s===7)q.position.y=(i/3|0)*.7-.7+Math.sin(a*2)*.3;
else if(m.s===10)q.position.set(Math.cos(a)*5.2,Math.sin(a)*3.4,Math.sin(a*3));
else q.rotation.z=Math.sin(boss.t*5)*.3*(i?1:-1)}
if(G.firing&&boss.z>-60){const reach=(G.fever>0?11:5.2*st.wide)+(G.triple>0?3:0),ex=boss.x-G.x,ey=boss.y-G.y;if(ex*ex+ey*ey<reach*reach){boss.hp-=dt*st.pow*(G.fever>0?2.6:G.triple>0?1.5:1)*(G.auto?3:1);boss.hit=1;if(Math.random()<dt*22)burst(boss.x+rand(-2,2),boss.y+rand(-2,2),boss.z+3,3,2,10)}}
if(boss.hp<=0){killBoss();return}
if(G.intro>0)return;boss.cool-=dt;if(boss.cool<.45&&Math.random()<dt*40)glow.emit(boss.x+rand(-3,3),boss.y+rand(-3,3),boss.z+3,0,0,0,.3,rand(1,2.4),1,.2,.3,0,0);
if(boss.cool<=0&&boss.z>-45){attack(d.atk[boss.ai++%d.atk.length]);boss.cool=Math.max(.95,2-boss.id*.08);tone(200,90,.25,.14)}}
function updateShots(dt){
const q=camera.quaternion;
for(let i=0;i<ebN;i++){let o=i*7;const prev=eb[o+2];eb[o]+=eb[o+3]*dt;eb[o+1]+=eb[o+4]*dt;eb[o+2]+=eb[o+5]*dt;eb[o+6]+=dt;let dead=eb[o+2]>10;
if(prev<0&&eb[o+2]>=0){const ex=eb[o]-G.x,ey=eb[o+1]-G.y,r=G.giant>0?2:1.25;if(ex*ex+ey*ey<r*r){dead=true;if(G.fever<=0&&!G.auto)hurt()}}
if(dead){ebN--;if(i<ebN){eb.copyWithin(o,ebN*7,ebN*7+7);i--}continue}
P.set(eb[o],eb[o+1],eb[o+2]);S.setScalar(.42+Math.sin(eb[o+6]*18)*.07);M4.compose(P,q,S);M4.toArray(ebMesh.instanceMatrix.array,i*16);
if(Math.random()<dt*24)glow.emit(eb[o],eb[o+1],eb[o+2],0,0,6,.22,1.2,1,.08,.3,0,0)}
ebMesh.count=ebN;ebMesh.instanceMatrix.needsUpdate=true}
