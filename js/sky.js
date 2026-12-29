'use strict';
const PAL=[[0x2a1420,0xa83a2c,0xffb464,0xff6a1e,0x3a2a2a,0],[0x2f7a5a,0x9fd07a,0xfff0b0,0xff8a30,0x3a4030,0],[0x0a1230,0x274a78,0xf0a070,0xff5a28,0x20242e,1],[0x4a90b8,0xf6d8b0,0xfff4e0,0xff8a3a,0x8a7a6a,0],[0x2c1c14,0x8a5a34,0xf0c890,0xff7a2a,0x38281c,.2],[0x2a5a90,0x90c8e8,0xf0faff,0x80d8ff,0x5a7488,0],[0x0c0614,0x5a1430,0xff6a30,0xff4a20,0x241620,.8],[0x2a2a2c,0x5e5a58,0xb0a498,0xff5a20,0x2a2625,0],[0x140404,0x7a1408,0xff5a10,0xffa030,0x240c08,.1],[0x14283a,0x4a7a98,0xc8e8f4,0xa0e8ff,0x3a5060,.3],[0x7a1a24,0xe0785a,0xffe0b0,0xffb040,0x5a2a24,0],[0x030306,0x1c1018,0x9a3a20,0xff3a10,0x0e0a0a,1]].map(p=>({top:new THREE.Color(p[0]),mid:new THREE.Color(p[1]),hor:new THREE.Color(p[2]),cl:new THREE.Color(p[3]),cs:new THREE.Color(p[4]),night:p[5]}));

const ventDir=new THREE.Vector3(-.13,.1,-1).normalize();
const smoke=GX.clouds({renderer,sun:ventDir,cover:.56,scale:1.25});
const skyU={gxCl:smoke.tex,cl:{value:new THREE.Color()},top:{value:new THREE.Color()},mid:{value:new THREE.Color()},hor:{value:new THREE.Color()},night:{value:0}};
const sky=new THREE.Mesh(new THREE.SphereGeometry(500,32,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:skyU,
vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`uniform vec3 top,mid,hor,cl;uniform float night;varying vec3 d;${GX.CLOUD}${GX.SCATTER}
float h(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
void main(){vec3 n=normalize(d);float y=n.y;vec3 c=mix(hor,mid,smoothstep(-.02,.2,y));c=mix(c,top,smoothstep(.16,.62,y));
vec3 sd=normalize(vec3(-.13,.1,-1.));float s=dot(n,sd);vec2 gv=(n.xy-sd.xy)/.12;float gr=length(gv);float disc=n.z<0.?smoothstep(1.,.97,gr):0.;
c=gxScatter(c,n,sd,hor,cl,.7);
float slot=smoothstep(.2,.26,abs(fract(gv.x*3.5)-.5))*step(gr,.86)*step(.1,abs(gv.y));
vec3 pan=mix(vec3(.2,.17,.16),vec3(1.3,.55,.14),slot);pan=mix(pan,vec3(.62,.6,.58),smoothstep(.86,.89,gr));
c=mix(c,pan,disc)+pow(max(s,0.),60.)*vec3(.3,.13,.04)*(1.-disc)+pow(max(s,0.),10.)*hor*.07;
vec3 g=floor(n*220.);c+=night*step(.9965,h(g))*smoothstep(.08,.3,y)*vec3(.9);
vec2 cd=gxCloud(n);c=mix(c,mix(mix(mid,top,.5)*.62,hor*.8+cl*.16,smoothstep(.05,.85,cd.x)),cd.y*.82);
gl_FragColor=vec4(c,1.);}`}));
sky.renderOrder=-10;
scene.add(sky);

const cloudU={sd:{value:ventDir},off:{value:0},cl:{value:new THREE.Color()},cs:{value:new THREE.Color()},hor:{value:new THREE.Color()}};
const sea=new THREE.Mesh(new THREE.PlaneGeometry(900,700,1,1),new THREE.ShaderMaterial({uniforms:cloudU,fog:false,
vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
fragmentShader:`uniform float off;uniform vec3 cl,cs,hor,sd;varying vec3 w;${GX.SCATTER}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1)*.28+n(p*4.3)*.17;}
void main(){vec2 p=vec2(w.x,w.z-off);vec2 q=p*.17,i=floor(q),e=fract(q);float a=9.,b=9.,id=0.;
for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y)),k=i+o;vec2 r=o+vec2(h(k),h(k+19.7))*.8-e;float d=max(abs(r.x*.9+r.y*.3),abs(r.y*.9-r.x*.3));if(d<a){b=a;a=d;id=h(k+3.1);}else b=min(b,d);}
float g=b-a,m=fb(p*.05),far=smoothstep(50.,300.,-w.z);
vec3 c=cs*(.35+.75*id)*(.55+.6*smoothstep(0.,.3,g));c+=cl*(1.-smoothstep(0.,.2,g))*(.35+1.1*m);c+=cl*smoothstep(.62,1.,id)*smoothstep(.35,.7,m)*.75;
float bx=abs(fract(p.x/6.5)-.5)*6.5,bz=abs(fract(p.y/40.)-.5)*40.;float bar=max(1.-smoothstep(.42,.55,bx),1.-smoothstep(.5,.65,bz));
c*=1.-.45*(1.-smoothstep(.5,1.3,bx));c=mix(c,vec3(.62,.6,.58)*(.6+.5*smoothstep(.5,0.,min(bx,bz)))+hor*.12,bar*(1.-far*.6));
c=mix(c,gxScatter(hor,normalize(w-cameraPosition),sd,hor,cl,.7),far);gl_FragColor=vec4(c,1.);}`}));
sea.rotation.x=-Math.PI/2;
sea.position.set(0,-19,-200);
scene.add(sea);

const softCanvas=document.createElement('canvas');
softCanvas.width=softCanvas.height=128;
{const g=softCanvas.getContext('2d');for(let i=0;i<26;i++){const x=rand(34,94),y=rand(52,80),r=rand(14,32);const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128)}}
const softTex=new THREE.CanvasTexture(softCanvas);
const puffN=34,puffs=new THREE.InstancedMesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:softTex,transparent:true,depthWrite:false,opacity:.4,color:0xcdbfb4}),puffN),puffPos=[],puffM=new THREE.Matrix4(),puffS=new THREE.Vector3();
puffs.instanceMatrix.setUsage(THREE.DynamicDrawUsage);puffs.frustumCulled=false;scene.add(puffs);
for(let i=0;i<puffN;i++){const side=i%2?1:-1;puffPos.push({p:new THREE.Vector3(side*rand(13,60),rand(-18,-11),-rand(0,220)),k:rand(12,30)})}
puffPos.sort((a,b)=>a.p.z-b.p.z);
function movePuffs(dz){for(let i=0;i<puffN;i++){const o=puffPos[i];o.p.z+=dz;if(o.p.z>60)o.p.z-=240;puffS.set(o.k,o.k*.6,1);puffs.setMatrixAt(i,puffM.compose(o.p,camera.quaternion,puffS))}puffs.instanceMatrix.needsUpdate=true}
