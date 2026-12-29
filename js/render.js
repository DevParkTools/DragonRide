'use strict';
const post={scene:new THREE.Scene(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1)};
const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));quad.frustumCulled=false;post.scene.add(quad);
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const brightM=new THREE.ShaderMaterial({uniforms:{t:{value:null},px:{value:new THREE.Vector2()}},vertexShader:VS,fragmentShader:`uniform sampler2D t;uniform vec2 px;varying vec2 u;
void main(){vec3 c=(texture2D(t,u+px).rgb+texture2D(t,u-px).rgb+texture2D(t,u+vec2(px.x,-px.y)).rgb+texture2D(t,u+vec2(-px.x,px.y)).rgb)*.25;
float m=max(c.r,max(c.g,c.b));float l=dot(c,vec3(.3,.55,.15));gl_FragColor=vec4(c*smoothstep(.95,1.45,m*.45+l*.55+(m-l)*.45),1.);}`});
const blurM=new THREE.ShaderMaterial({uniforms:{t:{value:null},d:{value:new THREE.Vector2()}},vertexShader:VS,fragmentShader:`uniform sampler2D t;uniform vec2 d;varying vec2 u;
void main(){vec3 c=texture2D(t,u).rgb*.227;c+=(texture2D(t,u+d*1.385).rgb+texture2D(t,u-d*1.385).rgb)*.316;c+=(texture2D(t,u+d*3.23).rgb+texture2D(t,u-d*3.23).rgb)*.07;gl_FragColor=vec4(c,1.);}`});
const compM=new THREE.ShaderMaterial({uniforms:{t:{value:null},a:{value:null},b:{value:null},bloom:{value:1},flash:{value:0},blur:{value:0},fcol:{value:new THREE.Color(1,.9,.75)}},vertexShader:VS,fragmentShader:`uniform sampler2D t,a,b;uniform float bloom,flash,blur;uniform vec3 fcol;varying vec2 u;
void main(){vec3 c=texture2D(t,u).rgb;
if(blur>.001){vec2 d=(u-.5)*blur*.075;float e=smoothstep(.12,.6,length(u-.5));vec3 s=c;for(int i=1;i<6;i++)s+=texture2D(t,u-d*float(i)*.2).rgb;c=mix(c,s/6.,e);c.r=mix(c.r,texture2D(t,u-d*.45).r,e);}
c+=(texture2D(a,u).rgb*.55+texture2D(b,u).rgb*.7)*bloom;
c=mix(c,fcol,flash);c*=1.-.28*pow(length(u-.5)*1.32,3.);
c=mix(c,1.-exp(-c*1.7),smoothstep(.75,1.4,max(c.r,max(c.g,c.b))));
gl_FragColor=vec4(c,1.);}`});
const rtOpt={type:THREE.HalfFloatType,depthBuffer:false};
const rtMain=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType,samples:4});
const rtA=new THREE.WebGLRenderTarget(4,4,rtOpt),rtB=new THREE.WebGLRenderTarget(4,4,rtOpt),rtC=new THREE.WebGLRenderTarget(4,4,rtOpt),rtD=new THREE.WebGLRenderTarget(4,4,rtOpt);
function pass(m,target){quad.material=m;renderer.setRenderTarget(target);renderer.render(post.scene,post.cam)}
const gfx=GX.attach({renderer,camera,comp:compM,src:'t',uv:'u',ao:.7,aoRadius:.7,aoFar:60,aoColor:0x1a0806});
function render(){
gfx.flare=.5*gfx.sun(ventDir.x,ventDir.y,ventDir.z,true);smoke.update(G.wt*1.6);gfx.before(rtMain);
renderer.setRenderTarget(rtMain);renderer.render(scene,camera);gfx.after(rtMain);
if(opt.bloom){
brightM.uniforms.t.value=rtMain.texture;brightM.uniforms.px.value.set(1/rtMain.width,1/rtMain.height);pass(brightM,rtA);
blurM.uniforms.t.value=rtA.texture;blurM.uniforms.d.value.set(1/rtA.width,0);pass(blurM,rtB);
blurM.uniforms.t.value=rtB.texture;blurM.uniforms.d.value.set(0,1/rtA.height);pass(blurM,rtA);
if(tier<2){blurM.uniforms.t.value=rtA.texture;blurM.uniforms.d.value.set(2/rtA.width,0);pass(blurM,rtC);
blurM.uniforms.t.value=rtC.texture;blurM.uniforms.d.value.set(0,2/rtC.height);pass(blurM,rtD)}}
const u=compM.uniforms;u.t.value=rtMain.texture;u.a.value=rtA.texture;u.b.value=tier<2?rtD.texture:rtA.texture;u.bloom.value=opt.bloom?(G.fever>0||G.intro>0||G.deathFx>0||G.clearT>0?.22:.34):0;u.flash.value=opt.flash?G.flash*.22:0;u.blur.value=G.boost>0||G.fever>0?Math.min(1,G.blur)*.35:0;
pass(compM,null)}

let tier=0,W=1,H=1,portrait=false,capMode=0,camBase=11,fovBase=60,bx=9,by=4.6,noResize=false;
function resize(){
if(noResize)return;
const app=$('app'),vw=app.clientWidth||innerWidth,vh=app.clientHeight||innerHeight;
let cw=vw,ch=vh,ratio=GFX.ratio(vw,vh);
let pw,ph;
if(capMode){const asp=capMode===1?1:9/16;if(vw/vh>asp){ch=vh;cw=vh*asp}else{cw=vw;ch=vw/asp}pw=1080;ph=capMode===1?1080:1920;ratio=1;renderer.setPixelRatio(1);renderer.setSize(pw,ph,false)}
else{renderer.setPixelRatio(ratio);renderer.setSize(cw,ch,false);pw=Math.floor(cw*ratio);ph=Math.floor(ch*ratio)}
canvas.style.width=cw+'px';canvas.style.height=ch+'px';canvas.style.left=(vw-cw)/2+'px';canvas.style.top=(vh-ch)/2+'px';
W=pw;H=ph;sizeTargets(pw,ph);setView(cw/ch)}
function sizeTargets(pw,ph){
const s=[4,4,2][tier];if(rtMain.samples!==s){rtMain.dispose();rtMain.samples=s}
rtMain.setSize(pw,ph);const qw=Math.max(2,pw>>2),qh=Math.max(2,ph>>2);rtA.setSize(qw,qh);rtB.setSize(qw,qh);rtC.setSize(Math.max(2,pw>>3),Math.max(2,ph>>3));rtD.setSize(Math.max(2,pw>>3),Math.max(2,ph>>3))}
function setView(asp){
camera.aspect=asp;portrait=asp<.85;
if(asp<.85){fovBase=clamp(74+(0.56-asp)*40,66,82);camBase=13;bx=clamp(asp*9,3.6,6);by=6}
else if(asp<1.3){fovBase=66;camBase=12.5;bx=6.5;by=5}
else{fovBase=58;camBase=11;bx=clamp(asp*4.6,6.5,10);by=4.4}
camera.fov=fovBase;camera.updateProjectionMatrix()}
