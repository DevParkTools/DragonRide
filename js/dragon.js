'use strict';
function makeIsland(v){const g=new THREE.Group();const R=[1,1.2,.8][v];
const t=new THREE.Mesh(trayGeo,food);t.scale.setScalar(R);g.add(t);
if(v<2){const d=new THREE.Mesh(ductGeo,ductMat);d.position.y=8.5;g.add(d)}
return g}
const isles=[];
for(let i=0;i<14;i++){const g=makeIsland(i%3);scene.add(g);isles.push({g,x:0,y:0,z:0,p:rand(0,6)})}
function placeIsle(o,i,z){const side=i%2?1:-1;o.x=side*rand(21,48);o.y=rand(-11,5);o.z=z;o.g.scale.setScalar(rand(.7,1.5))}

const dragonColors={body:lam(0xe8482a,0x4a1008),belly:lam(0xffd36b,0x5a3300),wing:rimmed(new THREE.MeshPhongMaterial({color:0xff6f7d,vertexColors:true,emissive:0x8a1f4a,side:THREE.DoubleSide,transparent:true,opacity:.96}),.7),horn:lam(0xfff0d0,0x55401a),eye:new THREE.MeshBasicMaterial({color:0xfff36a}),suit:lam(0x2f8a4a,0x0c2a14),skin:lam(0xffc9a0,0x44200c),tie:lam(0xe8ecec,0x444444),bag:lam(0x8a5230,0x2a1200)};
const sph=G3.sph;
const coneG=G3.cone;
const wingIn=G3.wingIn;
const wingOut=G3.wingOut;

function makeDragon(ghost){
const M=ghost?new Proxy({},{get:()=>ghost}):dragonColors;
const g=new THREE.Group();
const add=(geo,mat,x,y,z,sx,sy,sz,par)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);(par||g).add(m);return m};
add(G3.torso,M.body,0,0,0,1,1,1);
add(G3.belly,M.belly,0,-.04,0,1,1,1);
const head=new THREE.Group();head.position.set(0,.65,-2.35);g.add(head);
add(G3.head,M.body,0,0,0,1,1,1,head);
const jaw=add(G3.jaw,M.belly,0,-.24,-.38,1,1,1,head);
for(const s of [-1,1]){const h=add(G3.horn,M.horn,s*.24,.5,.36,.13,.85,.13,head);h.rotation.set(1,0,-s*.35);add(sph,M.eye,s*.33,.12,-.27,.085,.095,.085,head)}
const tail=[];
for(let i=0;i<9;i++){const k=1-i/11;tail.push(add(G3.tail,M.body,0,0,1.3+i*.46,.4*k,.36*k,.56))}
const tip=add(coneG,M.wing,0,0,5.6,.55,.9,.08);tip.rotation.x=Math.PI/2;
const wings=[];
for(const s of [-1,1]){const root=new THREE.Group();root.position.set(s*.45,.25,-.35);root.scale.x=s;g.add(root);
add(wingIn,M.wing,0,0,0,1,1,1,root);
const a=add(G3.bone,M.body,.95,.08,-.75,2.05,.16,.18,root);a.rotation.y=.26;
const outer=new THREE.Group();outer.position.set(1.9,0,0);root.add(outer);
add(wingOut,M.wing,0,0,0,1,1,1,outer);
const b=add(G3.bone,M.body,.75,.14,-.86,1.55,.12,.13,outer);b.rotation.y=-.2;
wings.push({root,outer,s})}
const rider=new THREE.Group();rider.position.set(0,.72,.1);g.add(rider);
add(G3.jacket,M.suit,0,.28,0,1,1,1,rider).rotation.x=-.25;
add(sph,M.skin,0,.75,-.12,.23,.23,.23,rider);
add(sph,M.bag,0,.86,-.08,.25,.16,.25,rider);
const tie=new THREE.Group();tie.position.set(.42,.5,-.2);rider.add(tie);for(const s of [-1,1])add(boxGeo,M.tie,s*.07,.45,-.25,.05,1.1,.12,tie).rotation.set(-.5,0,-s*.12);
if(!ghost){add(dish([[cRing(.36,.1,24),0xfffaf0,[0,0,0],[1.45,0,0]],[cRing(.37,.045,24),0xd2281c,[0,.03,0],[1.45,0,0]],[cDome(.37),0xfffaf0,[0,.02,0],0,[1,.75,1]],[cBox(.36,.09,.13),0xfffaf0,[.2,-.05,.46],[0,.5,-.5]],[cBox(.36,.09,.13),0xfffaf0,[-.2,-.05,.46],[0,-.5,.5]]]),food,0,.42,.12,1.25,1.25,1.25,head);
const ap=add(new THREE.CylinderGeometry(1,1,1,24,1,true,-1.5,3),lam(0x1f1a18,0x0c0a08),0,.1,.1,.86,1.9,.86);ap.geometry=whiten(ap.geometry);ap.material.side=THREE.DoubleSide;ap.rotation.set(Math.PI/2,0,0);
const nm=plaque('용사장',1.5,.62,'#d2281c','#fff6e2',130);nm.position.set(0,-.42,-1.95);nm.rotation.set(.35,Math.PI,0);g.add(nm)}
for(const s of [-1,1])add(boxGeo,M.suit,s*.3,.02,-.05,.15,.5,.18,rider).rotation.z=s*.5;
return{g,head,jaw,tail,tip,wings,rider,tie}
}
function poseDragon(d,flap,t,fire){
const a=Math.sin(flap)*.62+.08,b=Math.sin(flap-1.1)*.55;
for(let i=0;i<2;i++){const w=d.wings[i];w.root.rotation.z=w.s*a;w.outer.rotation.z=b}
for(let i=0;i<9;i++){const m=d.tail[i];m.position.x=Math.sin(t*3-i*.55)*i*.055;m.position.y=Math.sin(flap-i*.6)*i*.045}
d.tip.position.x=Math.sin(t*3-5.2)*.5;d.tip.position.y=Math.sin(flap-5.4)*.4;
d.head.rotation.x=fire?.12:Math.sin(flap)*.08;d.jaw.position.y=fire?-.36:-.24;
d.tie.rotation.x=Math.sin(t*14)*.22}
const dragon=makeDragon();
scene.add(dragon.g);
const ghosts=[];
for(let i=0;i<4;i++){const d=makeDragon(basicAdd([0xffb04a,0xff7a2a,0xff5a1f,0xffd257][i],.022-i*.004));d.g.visible=false;scene.add(d.g);ghosts.push(d)}
const HN=64,hist=new Float32Array(HN*5);let hi=0;

const RN=28;
function makeRibbon(color){const pos=new Float32Array(RN*6),col=new Float32Array(RN*6),c=new THREE.Color(color),idx=[];
for(let i=0;i<RN;i++){const k=Math.pow(1-i/RN,1.6);for(let j=0;j<2;j++){col[i*6+j*3]=c.r*k;col[i*6+j*3+1]=c.g*k;col[i*6+j*3+2]=c.b*k}if(i<RN-1){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setIndex(idx);
const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));m.frustumCulled=false;scene.add(m);return{pos,g,m}}
const ribbons=[makeRibbon(0xffb050),makeRibbon(0xff6a2a)];
const vA=new THREE.Vector3();
function ribbonReset(){for(let r=0;r<2;r++){const w=dragon.wings[r].outer;dragon.g.updateMatrixWorld(true);vA.set(2.6,0,.45);w.localToWorld(vA);const p=ribbons[r].pos;for(let i=0;i<RN;i++){p[i*6]=p[i*6+3]=vA.x;p[i*6+1]=p[i*6+4]=vA.y;p[i*6+2]=p[i*6+5]=vA.z}ribbons[r].g.attributes.position.needsUpdate=true}}
function ribbonUpdate(dz){const rv=G.state!=='title';for(const r of ribbons)r.m.visible=rv;if(!rv)return;dragon.g.updateMatrixWorld(true);for(let r=0;r<2;r++){const p=ribbons[r].pos;p.copyWithin(6,0,(RN-1)*6);for(let i=1;i<RN;i++){p[i*6+2]+=dz;p[i*6+5]+=dz}vA.set(2.6,0,.45);dragon.wings[r].outer.localToWorld(vA);p[0]=vA.x;p[1]=vA.y+.09;p[2]=vA.z;p[3]=vA.x;p[4]=vA.y-.09;p[5]=vA.z;ribbons[r].g.attributes.position.needsUpdate=true}}
