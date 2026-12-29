'use strict';
const G3={};
{const bin=atob(GEOB),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);
for(const k in GEOM){const[o,nv,ni,sc]=GEOM[k],P=new Int16Array(u.buffer,o,nv*3),N=new Int8Array(u.buffer,o+nv*6,nv*3),C=new Uint8Array(u.buffer,o+nv*9,nv),io=o+nv*10+(nv*10&1),I=new Uint16Array(u.buffer,io,ni),p=new Float32Array(nv*3),n=new Float32Array(nv*3),c=new Float32Array(nv*3);
for(let i=0;i<nv*3;i++){p[i]=P[i]/32767*sc;n[i]=N[i]/127;c[i]=C[i/3|0]/255}
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));g.setIndex(new THREE.BufferAttribute(I.slice(),1));g.computeBoundingSphere();G3[k]=g}}
const whiten=g=>{if(!g.attributes.color)g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return g};
const rimU={value:new THREE.Color(1,.62,.36)};
function rimmed(m,k){m.onBeforeCompile=sh=>{sh.uniforms.rimC=rimU;sh.fragmentShader='uniform vec3 rimC;\n'+sh.fragmentShader.replace('#include <dithering_fragment>','#include <dithering_fragment>\ngl_FragColor.rgb+=rimC*pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),3.)*'+k.toFixed(2)+';')};m.customProgramCacheKey=()=>'rim'+k;return m}
const lam=(c,e,i)=>rimmed(new THREE.MeshPhongMaterial({color:c,vertexColors:true,emissive:e||0,emissiveIntensity:i===undefined?.7:i,shininess:45,specular:0x333344}),.55);
const basicAdd=(c,o)=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false});

const ctmp=new THREE.Object3D(),ccol=new THREE.Color();
const clin=v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4;
function cook(parts,lit,raw){
 const P=[],N=[],C=[];
 for(const [geo,color,pos,rot,scl] of parts){
  const g=geo.index?geo.toNonIndexed():geo.clone();
  ctmp.position.set(...(pos||[0,0,0]));ctmp.rotation.set(...(rot||[0,0,0]));if(!rot||!rot[3])ctmp.rotation.order='XYZ';
  if(typeof scl==='number')ctmp.scale.setScalar(scl);else ctmp.scale.set(...(scl||[1,1,1]));
  ctmp.updateMatrix();g.applyMatrix4(ctmp.matrix);
  const p=g.attributes.position.array,n=g.attributes.normal.array;ccol.set(color);
  const r=raw?ccol.r:clin(ccol.r),gg=raw?ccol.g:clin(ccol.g),b=raw?ccol.b:clin(ccol.b);
  for(let i=0;i<p.length;i+=3){
   const f=lit?.62+.5*Math.max(0,n[i]*-.4+n[i+1]*.7+n[i+2]*.6):1;
   P.push(p[i],p[i+1],p[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(r*f,gg*f,b*f);
  }
 }
 const o=new THREE.BufferGeometry();
 o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
 return o;
}
const cBox=(x,y,z)=>new THREE.BoxGeometry(x,y,z),cBall=(r,a=14,b=10)=>new THREE.SphereGeometry(r,a,b),cCyl=(a,b,h,n=20,o=false)=>new THREE.CylinderGeometry(a,b,h,n,1,o),cRing=(r,t,n=28,arc=6.2832)=>new THREE.TorusGeometry(r,t,8,n,arc);
const dish=parts=>cook(parts,false,true),food=lam(0xffffff,0x241812);
const cCap=(r,l)=>new THREE.CapsuleGeometry(r,l,6,14),cDome=(r,k)=>new THREE.SphereGeometry(r,22,10,0,6.2832,0,k||1.5708);
const plaque=(text,w,h,bg,fg,size)=>{const c=document.createElement('canvas');c.width=256*w/h;c.height=256;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,c.width,256);x.strokeStyle=fg;x.lineWidth=10;x.strokeRect(12,12,c.width-24,232);x.fillStyle=fg;x.textAlign='center';x.textBaseline='middle';x.font='900 '+(size||120)+'px Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif';x.fillText(text,c.width/2,136);return new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),fog:false,side:THREE.DoubleSide}))};
const MEATS=[
k=>{const p=[],L=k?0xa04a1e:0xf0626c,W=k?0xf0bc78:0xfff0e4;for(let i=0;i<7;i++){const x=(i-3)*.36,y=Math.sin(i*1.15)*.13;[[.62,.12,k?0x7a3410:0xf6c8a8],[.46,.2,W],[.2,.32,L],[-.03,.16,W],[-.27,.34,L],[-.5,.14,W]].forEach(r=>p.push([cBox(.38,r[1],.42),r[2],[x,y+r[0],0]]))}if(k)for(let i=0;i<3;i++)p.push([cBox(.1,1.1,.46),0x3a1608,[(i-1)*.7,.05,0],[0,0,.35]]);return p},
k=>[[cBox(2.7,1.05,.34),k?0x8a3a16:0xc8323c,[0,-.12,0]],[cBox(2.72,.2,.36),k?0xe0a050:0xffe6d8,[0,-.56,0]],...[0,1,2].flatMap(i=>[[cCyl(.4,.4,.44,16),0xfff4de,[(i-1)*.86,.36,0],[1.5708,0,0]],[cCyl(.22,.22,.48,12),k?0x7a4a2a:0xd88a80,[(i-1)*.86,.36,0],[1.5708,0,0]]]),...[0,1,2,3].map(i=>[cBox(.08,k?.8:.6,.38),k?0x3a1608:0xffd4c8,[(i-1.5)*.62,-.2,0],[0,0,.5]])],
k=>[[cCap(.42,1.5),k?0xb4481a:0xf08a7a,[0,0,0],[0,0,1.2]],[cCyl(.06,.06,3.3,6),0xe0b878,[0,0,0],[0,0,1.2]],...[-1,0,1].map(i=>[cBox(.1,.62,.5),k?0x4a1a08:0xffb4a4,[i*.48,i*.19+.1,.2],[0,0,.7]])],
k=>[[cBall(1.05,20,12),k?0xf0c080:0xfff2e4,[0,0,0],0,[1.15,.98,.32]],[cBall(1,20,12),k?0x8a3818:0xd02c3a,[.05,-.02,.05],0,[1.06,.86,.34]],[cBox(.18,1.1,.72),0xfff4de,[-.15,.12,0]],[cBox(1,.18,.72),0xfff4de,[-.15,.62,0]],...(k?[0,1,2,3].map(i=>[cBox(.09,1.4,.76),0x3a1608,[-.62+i*.42,-.02,0],[0,0,.5]]):[])]];
const RAW=MEATS.map(m=>dish(m(0))),DONE=MEATS.map(m=>dish(m(1)));
const rockGeos=[G3.rock0,G3.rock1,G3.rock2];
const rockMat=lam(0x7a4f72,0x24102e);
const grassMat=lam(0x6fcf7a,0x123a2a);
const leafMat=lam(0xff86ad,0x5a1438);
const trunkMat=lam(0x6b3f3a);
const lampMat=new THREE.MeshBasicMaterial({color:0xffe9a0,fog:false});
const fallMat=basicAdd(0x8fe8ff,.45);
const topGeo=G3.top;
const leafGeo=G3.leaf;
const trunkGeo=G3.trunk;
const boxGeo=G3.box;

const leafy=(x,y,z,s,c,r)=>[[cBall(1,12,8),c,[x,y,z],r||[.5,x,.2],[s,s*.12,s*.8]],[cBox(.12,.06,1.3),0xe8f6c0,[x,y+s*.11,z],r||[.5,x,.2],[s,s,s]]];
const pot=(c,lid)=>[[cCyl(2.3,1.7,1.9,24),0x2a211e,[0,1.2,0]],[cRing(2.3,.2),0x453833,[0,2.15,0],[1.5708,0,0]],[cCyl(2.12,2.12,.12,24),c,[0,2.12,0]],[cBox(6,.3,.7),0x453833,[0,1.75,0]]];
const DECOR=[
()=>[...[0,1,2,3,4,5,6].flatMap(i=>leafy(Math.cos(i*.9)*1.9,.75+i*.16,Math.sin(i*.9)*1.7,1.5-(i%3)*.15,[0x5cb03a,0x7ccc4a,0x8a3a4a][i%3],[.55*Math.sin(i),i*.9,.5*Math.cos(i)])),[cCap(.2,1.5),0x3f9a2c,[1.8,1.7,.8],[0,.4,1.2]],[cCap(.2,1.4),0xd8281c,[-1.4,1.9,1.2],[.3,0,1.9]],...[0,1,2].map(i=>[cBall(.42),0xfff6e4,[.4-i*.7,1.95,1.5-i*.3],0,[1,1.15,1]])],
()=>[0,1,2,3,4].flatMap(i=>{const x=Math.cos(i*1.26)*1.8,z=Math.sin(i*1.26)*1.8,h=1.3+(i%3)*.5;return[[cCyl(.42,.55,h*1.6,12),0xfff2dc,[x,.3+h*.8,z]],[cDome(1.05),[0xa8683a,0xc48a54][i%2],[x,.2+h*1.55,z],0,[1,.75,1]],[cCyl(1.02,.95,.14,18),0xf4e0c0,[x,.2+h*1.53,z]]]}),
()=>[0,1,2,3,4,5].flatMap(i=>{const x=Math.cos(i*1.05)*1.8,z=Math.sin(i*1.05)*1.8,h=3+(i%3)*.7,t=[Math.sin(i)*.14,0,Math.cos(i)*.14];return[[cCyl(.34,.38,h*.5,12),0xfffae8,[x,h*.25+.2,z],t],[cCyl(.42,.34,h*.55,12),0x6cc24a,[x,h*.72+.2,z],t],[cCyl(.02,.32,h*.45,8),0x2f8a34,[x+.3,h*1.12,z],[0,0,-.45]],[cCyl(.02,.32,h*.45,8),0x2f8a34,[x-.3,h*1.12,z],[0,0,.45]]]}),
()=>[0,1,2,3].flatMap(i=>{const x=Math.cos(i*1.57+.4)*1.6,z=Math.sin(i*1.57+.4)*1.6,c=[0x2f9a56,0x3aa8c8][i%2];return[[cCyl(.62,.62,2.3,16),c,[x,1.4,z]],[cCyl(.22,.62,.8,16),c,[x,2.95,z]],[cCyl(.2,.22,.7,12),c,[x,3.65,z]],[cCyl(.27,.27,.22,12),0xffd23c,[x,4.05,z]],[cCyl(.64,.64,.95,16),0xfffbf0,[x,1.4,z]],[cBox(.7,.3,.1),0xd2281c,[x,1.4,z+.62]]]}),
()=>[...pot(0xb87430),...[0,1,2,3].map(i=>[cBox(.8,.5,.8),0xfff6e0,[Math.cos(i*1.6)*1.1,2.3,Math.sin(i*1.6)*1.1],[.2,i,.1]]),...[0,1,2,3,4].map(i=>[cBall(.22),i%2?0xd2281c:0x4fa83a,[Math.cos(i*1.3)*1.6,2.3,Math.sin(i*1.3)*1.6]])],
()=>[[cCyl(2.7,1.5,1.7,28),0xd6dcde,[0,1.1,0]],[cRing(2.7,.13),0xf6fafa,[0,1.95,0],[1.5708,0,0]],[cCyl(2.5,2.5,.1,24),0xc8e6ea,[0,1.85,0]],[cDome(1.5),0x7a5a48,[0,1.8,0],0,[1,.7,1]],...[0,1,2].map(i=>[cRing(.6+i*.38,.09),0x9a7a64,[0,2.75-i*.27,0],[1.5708,0,0]]),[cBall(.62),0xfffdf4,[0,2.95,0],0,[1,.6,1]],[cBall(.34),0xffb020,[0,3.2,0],0,[1,.6,1]],...[0,1,2,3].map(i=>[cBox(.62,.62,.62),0xd8f6ff,[Math.cos(i*1.6+.5)*2,2,Math.sin(i*1.6+.5)*2],[.4,i,.3]])],
()=>[...pot(0xffd24a),[cBall(2.05,20,12),0xffd24a,[0,2.3,0],0,[1,.75,1]],...[0,1,2,3,4,5].map(i=>[cBox(.4,.1,.22),0x4fa83a,[Math.cos(i*1.1)*.9,3.65-(i%2)*.1,Math.sin(i*1.1)*.9],[0,i,0]])],
()=>[0,1,2,3,4,5,6].flatMap(i=>{const x=i<5?Math.cos(i*1.26)*1.5:(i-5.5)*1.2,z=i<5?Math.sin(i*1.26)*1.5:0,y=i<5?.9:2;return[[cCyl(.62,.62,2.4,9),0x2a2422,[x,y,z],[1.5708,i*.8,0]],[cCyl(.5,.5,2.46,9),0xff6a1e,[x,y,z],[1.5708,i*.8,0]]]})
].map(d=>dish(d()));
const trayGeo=dish([[cCyl(3.9,3.5,.45,32),0xb8804a,[0,.05,0]],[cRing(3.9,.24,36),0x8a5628,[0,.25,0],[1.5708,0,0]],[cCyl(3.45,1.2,.7,28),0x6a3e1c,[0,-.5,0]]]);
const ductGeo=(()=>{const p=[new THREE.Vector2(2.3,0),new THREE.Vector2(2.35,.25),new THREE.Vector2(.95,1.5)];for(let i=0;i<46;i++)p.push(new THREE.Vector2(i%2?.78:.98,1.7+i*.5));return whiten(new THREE.LatheGeometry(p,20))})();
const ductMat=lam(0xc9cbca,0x3a3634);ductMat.side=THREE.DoubleSide;
