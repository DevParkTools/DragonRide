'use strict';
const extra={wings:new THREE.Group(),halo:null,spikes:new THREE.Group(),hats:[]};
for(const s of[-1,1]){const w=new THREE.Mesh(wingIn,dragonColors.wing);w.position.set(s*.35,.1,.9);w.scale.set(s*.8,1,.7);w.rotation.z=s*.3;extra.wings.add(w)}
extra.halo=part(dragon.g,TOR,TM.gold,0,1.6,-2.3,.55,.55,.55,Math.PI/2);
for(let i=0;i<6;i++)part(extra.spikes,octa,TM.cyan,0,.75,-.9+i*.45,.09,.45,.14,.4);
dragon.g.add(extra.wings,extra.spikes);
for(let i=0;i<12;i++){const h=new THREE.Group();h.position.set(0,1.02,-.1);const a=(geo,mat,x,y,z,sx,sy,sz,rx,ry,rz)=>part(h,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz);
if(i===1){a(CAP,TM.gold,0,-.04,0,.32,.32,.32);a(DISC,TM.gold,0,-.02,0,.38,.3,.38)}
if(i===2){a(DISC,TM.gold,0,.04,0,.24,1,.24);for(let k=0;k<5;k++)a(coneG,TM.gold,Math.cos(k*1.256)*.2,.22,Math.sin(k*1.256)*.2,.07,.24,.07)}
if(i===3){a(coneG,TM.red,0,.28,0,.22,.6,.22);a(sph,TM.gold,0,.62,0,.09,.09,.09)}
if(i===4){a(TOR,TM.dark,0,-.14,0,.3,.34,.6);for(const s of[-1,1])a(sph,TM.red,s*.3,-.24,0,.11,.16,.14)}
if(i===5)for(const s of[-1,1]){a(sph,TM.white,s*.14,.32,0,.08,.36,.07,0,0,-s*.2);a(sph,TM.red,s*.14,.32,.05,.035,.24,.04,0,0,-s*.2)}
if(i===6){a(DISC,TM.gold,0,0,0,.52,.3,.52);a(CAP,TM.gold,0,0,0,.26,.24,.26);a(TOR,TM.red,0,.05,0,.27,.27,.5,Math.PI/2)}
if(i===7){a(DISC,TM.dark,0,0,0,.46,.3,.46);a(coneG,TM.dark,0,.38,0,.26,.75,.26,0,0,-.15);a(octa,TM.gold,0,.3,.22,.08,.08,.04)}
if(i===8){a(coneG,TM.red,.04,.25,0,.27,.6,.27,0,0,-.4);a(TOR,TM.white,0,0,0,.26,.26,.8,Math.PI/2);a(sph,TM.white,.2,.52,0,.1,.1,.1)}
if(i===9)a(TOR,TM.gold,0,.35,0,.3,.3,.3,Math.PI/2);
if(i===10)for(const s of[-1,1])a(boxGeo,eyeB,s*.12,-.25,.2,.2,.1,.05);
if(i===11){a(trunkGeo,TM.green,0,.1,0,.4,.25,.4);for(const s of[-1,1])a(sph,TM.green,s*.13,.24,0,.14,.05,.09,0,0,s*.4)}
h.visible=false;dragon.rider.add(h);h.position.y-=.02;extra.hats.push(h)}
function applyLook(i,hat){const d=DRAGONS[i];
dragonColors.body.color.setHex(d.body);dragonColors.body.emissive.setHex(d.body).multiplyScalar(.22);dragonColors.belly.color.setHex(d.belly);dragonColors.belly.emissive.setHex(d.belly).multiplyScalar(.28);dragonColors.wing.color.setHex(d.wing);dragonColors.wing.emissive.setHex(d.wing).multiplyScalar(.45);
extra.wings.visible=i===6||i===8||i===11;extra.halo.visible=i===10||i===11;extra.spikes.visible=i===3||i===5||i===7||i===9||i===11;
for(let k=0;k<12;k++)extra.hats[k].visible=k===hat}
