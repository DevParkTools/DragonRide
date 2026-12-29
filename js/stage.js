'use strict';
const PINE=G3.pine,CAP=G3.cap,TOR=whiten(new THREE.TorusGeometry(1,.12,12,40));
const decorMat=lam(0xff86ad,0x300a20),winMat=new THREE.MeshBasicMaterial({color:0x50f0ff,fog:false});
for(let n=0;n<isles.length;n++){const o=isles[n];o.decor=DECOR.map(geo=>{const m=new THREE.Mesh(geo,food);m.scale.setScalar([1,1.2,.8][n%3]);m.rotation.y=n;m.visible=false;o.g.add(m);return m})}
let themeNow=-1;
function setTheme(i){if(themeNow===i)return;themeNow=i;const s=STAGES[i];
for(const o of isles)for(let d=0;d<8;d++)o.decor[d].visible=d===s.decor;
const w=WEATHER[s.wx];wxMat.color.setHex(w[0]);wxMat.size=w[1];G.palCur=i}

const WN=420,wxPos=new Float32Array(WN*3),wxGeo=new THREE.BufferGeometry();
for(let i=0;i<WN;i++){wxPos[i*3]=rand(-24,24);wxPos[i*3+1]=rand(-12,16);wxPos[i*3+2]=rand(-70,8)}
wxGeo.setAttribute('position',new THREE.BufferAttribute(wxPos,3).setUsage(THREE.DynamicDrawUsage));
const wxMat=new THREE.PointsMaterial({map:glowTex,size:.3,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
const wx=new THREE.Points(wxGeo,wxMat);wx.frustumCulled=false;scene.add(wx);
function weather(dt){const w=WEATHER[STAGES[themeNow].wx];wxGeo.setDrawRange(0,tier?WN>>tier:WN);
for(let i=0;i<WN;i++){const o=i*3;wxPos[o+2]+=G.speed*dt*.8;wxPos[o+1]+=w[2]*dt;wxPos[o]+=Math.sin(G.wt+i)*w[3]*dt;
if(wxPos[o+2]>9)wxPos[o+2]-=78;if(wxPos[o+1]<-12)wxPos[o+1]+=28;else if(wxPos[o+1]>16)wxPos[o+1]-=28}
wxGeo.attributes.position.needsUpdate=true}
