'use strict';
const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),P=new THREE.Vector3(),S=new THREE.Vector3(),AX=new THREE.Vector3(0,0,1),AX2=new THREE.Vector3(.6,.8,0);
function makePool(n,geo,mat,billboard){
const mesh=new THREE.InstancedMesh(geo,mat,n);mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);mesh.setColorAt(0,new THREE.Color(1,1,1));mesh.instanceColor.setUsage(THREE.DynamicDrawUsage);mesh.count=0;mesh.frustumCulled=false;scene.add(mesh);
const F=14,d=new Float32Array(n*F);let count=0,ring=0;
return{mesh,clear(){count=0;mesh.count=0},get count(){return count},
emit(x,y,z,vx,vy,vz,life,size,r,g,b,grav,drag){let i;if(count<n)i=count++;else{i=ring;ring=(ring+1)%n}const o=i*F;d[o]=x;d[o+1]=y;d[o+2]=z;d[o+3]=vx;d[o+4]=vy;d[o+5]=vz;d[o+6]=life;d[o+7]=life;d[o+8]=size;d[o+9]=r;d[o+10]=g;d[o+11]=b;d[o+12]=grav;d[o+13]=drag},
update(dt){const col=mesh.instanceColor.array;for(let i=0;i<count;i++){let o=i*F;d[o+6]-=dt;if(d[o+6]<=0){count--;if(i<count){d.copyWithin(o,count*F,count*F+F);i--}continue}
const k=Math.max(0,1-d[o+13]*dt);d[o+3]*=k;d[o+4]=d[o+4]*k-d[o+12]*dt;d[o+5]*=k;d[o]+=d[o+3]*dt;d[o+1]+=d[o+4]*dt;d[o+2]+=d[o+5]*dt;
const t=d[o+6]/d[o+7];P.set(d[o],d[o+1],d[o+2]);
let sz=d[o+8];if(billboard){sz*=1.6-t*.9;Q.copy(camera.quaternion);const f=Math.min(1,t*1.8);col[i*3]=d[o+9]*f;col[i*3+1]=d[o+10]*f*(.35+.65*t);col[i*3+2]=d[o+11]*f}else{sz*=Math.min(1,t*3);Q.setFromAxisAngle(AX2,d[o+6]*9+i);col[i*3]=d[o+9];col[i*3+1]=d[o+10];col[i*3+2]=d[o+11]}
S.setScalar(sz);M4.compose(P,Q,S);M4.toArray(mesh.instanceMatrix.array,i*16)}
mesh.count=count;mesh.instanceMatrix.needsUpdate=true;mesh.instanceColor.needsUpdate=true}}}
const glowMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
vertexShader:'varying vec2 u;varying vec3 c;void main(){u=uv;c=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
fragmentShader:'varying vec2 u;varying vec3 c;void main(){float d=length(u-.5)*2.;float a=max(0.,1.-d);gl_FragColor=vec4(c*(a*a*.3+pow(a,6.)*.25),1.);}'});
const glow=makePool(1500,new THREE.PlaneGeometry(1,1),glowMat,true);
const shards=makePool(360,new THREE.BoxGeometry(.7,.45,.25),new THREE.MeshBasicMaterial({fog:false}),false);

const glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128;
{const g=glowCanvas.getContext('2d'),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}
const glowTex=new THREE.CanvasTexture(glowCanvas);
const HUES=[[1,.5,.16],[1,.34,.2],[1,.68,.3],[1,.82,.36]];
const haloMats=HUES.map(h=>new THREE.SpriteMaterial({map:glowTex,color:new THREE.Color(h[0],h[1],h[2]),transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));
const octa=G3.gem;
const crystals=[];
for(let i=0;i<40;i++){const g=new THREE.Group(),m=new THREE.Mesh(RAW[0],food);g.add(m);const halo=new THREE.Sprite(haloMats[0]);halo.scale.setScalar(4);g.add(halo);g.visible=false;scene.add(g);crystals.push({on:false,g,m,halo,nx:0,ny:0,z:0,hp:1,max:1,hue:0,boss:false,size:1,hit:0})}
const served=[];
for(let i=0;i<18;i++){const m=new THREE.Mesh(DONE[0],food);m.visible=false;scene.add(m);served.push({m,t:1,x:0,y:0,z:0,s:1})}
let serveI=0;
function serve(x,y,z,hue,s){const o=served[serveI=(serveI+1)%served.length];o.t=0;o.x=x;o.y=y;o.z=z;o.s=s;o.m.geometry=DONE[hue];o.m.visible=true}
function serveUpdate(dt){for(let i=0;i<served.length;i++){const o=served[i];if(!o.m.visible)continue;o.t+=dt/.7;if(o.t>=1){o.m.visible=false;continue}const k=o.t*o.t;o.m.position.set(lerp(o.x,G.x,k),lerp(o.y,G.y+1.2,k)+Math.sin(o.t*Math.PI)*3.4,lerp(o.z,-.4,k));o.m.rotation.set(o.t*7,o.t*4,0);o.m.scale.setScalar(o.s*(1.25-k*.95))}}
const ringGeo=new THREE.TorusGeometry(2.1,.17,16,72),ringHalo=new THREE.TorusGeometry(2.1,.55,10,72);
const onionGeo=dish([[cRing(2.1,.24,60),0xfff8ee],[cRing(2.36,.09,60),0xb04a8a],[cRing(1.72,.12,54),0xf0e2ee,[0,0,.05]]]);
const rings=[];
for(let i=0;i<10;i++){const g=new THREE.Group();g.add(new THREE.Mesh(onionGeo,food),new THREE.Mesh(ringHalo,basicAdd(0xff9a3d,.2)));g.visible=false;scene.add(g);rings.push({on:false,g,nx:0,ny:0,z:0,pass:0})}
const rockObs=[];
const burntGeo=dish([[cBall(1.5,9,6),0x1c1614,[0,0,0],0,[1.15,.85,1]],[cBall(1.1,8,6),0x2c2320,[.9,.4,.2]],[cBall(.9,8,6),0x15100e,[-.9,-.3,.4]],...[0,1,2,3,4,5].map(i=>[cBall(.24,8,6),0xff5a1f,[Math.cos(i)*1.35,Math.sin(i*1.7)*.8,1],0,[1.3,.5,.6]])]);
for(let i=0;i<10;i++){const w=new THREE.Group();w.add(new THREE.Mesh(burntGeo,food));const warn=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff2244,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));warn.scale.setScalar(5.5);warn.position.y=-.5;w.add(warn);w.visible=false;scene.add(w);rockObs.push({on:false,g:w,nx:0,ny:0,z:0})}
