'use strict';
function flyDragon(dt){
G.flap+=dt*(G.boost>0||G.fever>0?13:8)*(G.vy>1?1.35:1);
G.sqv+=(-G.sq*120-G.sqv*11)*dt;G.sq+=G.sqv*dt;
const s=G.giant>0?1.5:G.fever>0?1.04:.9,q=clamp(G.sq,-.35,.35);
G.rise=Math.max(0,G.rise-dt);G.roll=Math.max(0,G.roll-dt);
const lift=G.rise*G.rise*-6,spin=G.roll>0?(1-Math.cos(Math.min(1,G.roll/.55)*Math.PI))*Math.PI:0;
dragon.g.position.set(G.x,G.y+Math.sin(G.flap)*-.16+lift,0);
dragon.g.rotation.set(clamp(G.vy*.035,-.4,.4),clamp(-G.vx*.025,-.4,.4),clamp(-G.vx*.055,-.7,.7)+spin);
dragon.g.scale.set(s*(1-q*.5),s*(1-q*.5),s*(1+q));
dragon.g.visible=!(G.inv>0&&G.fever<=0&&!G.auto&&G.state==='play'&&((G.wt*16)|0)%2);
poseDragon(dragon,G.flap,G.wt,G.firing);
if(dt<=0)return;
hi=(hi+1)%HN;const o=hi*5;hist[o]=dragon.g.position.x;hist[o+1]=dragon.g.position.y;hist[o+2]=dragon.g.rotation.z;hist[o+3]=G.flap;hist[o+4]=G.speed;
const trail=(G.fever>0||G.boost>0)&&tier<2;
for(let i=0;i<ghosts.length;i++){const d=ghosts[i];d.g.visible=trail;if(!trail)continue;const j=((hi-(i+1)*3+HN)%HN)*5;d.g.position.set(hist[j],hist[j+1],(i+1)*.55);d.g.rotation.set(0,0,hist[j+2]);d.g.scale.copy(dragon.g.scale);poseDragon(d,hist[j+3],G.wt,false)}
ribbonUpdate(G.speed*dt*.55)}

let camX=0,camY=0,fovNow=60;
function updateCamera(rdt){
if(camOv){camera.position.set(camOv[0],camOv[1],camOv[2]);camera.lookAt(camOv[3],camOv[4],camOv[5]);if(camera.fov!==camOv[6]){camera.fov=camOv[6];camera.updateProjectionMatrix()}sky.position.copy(camera.position);return}
if(G.state==='title'){if(portrait){camera.position.set(-4.4,1.6,-10.4);camera.lookAt(-.25,.75,-2.6);fovNow=52}else{camera.position.set(-5.2,1.5,-10);camera.lookAt(1.9,.3,-1.6);fovNow=48}if(camera.fov!==fovNow){camera.fov=fovNow;camera.updateProjectionMatrix()}sky.position.copy(camera.position);return}
const k=1-Math.exp(-rdt*7),title=G.state==='title'||G.state==='slots'||G.state==='menu';
camX=lerp(camX,G.x*(portrait?.72:.55),k);camY=lerp(camY,G.y*.6,k);
let z=camBase,fov=fovBase+(G.boost>0?7:0)+(G.fever>0?9:0)-G.zoom*12,ox=0,oy=portrait?5.2:4.3;
if(G.auto&&G.state==='play'){const p=(G.t%14);if(p>9.5&&p<12.5){ox=Math.sin((p-9.5)/3*Math.PI)*7;oy=2}else if(p<1.4){z-=(1.4-p)*2.5}}
let lx=camX*.9,ly=camY+(title?(portrait?7.2:7):.6),lz=title?-6:-13;
if(G.intro>0&&G.state==='play'){const e=Math.min(1,Math.min(G.intro,1.7-G.intro)*3);lx=lerp(lx,boss.x,e);ly=lerp(ly,boss.y,e);lz=lerp(lz,boss.z,e);fov-=e*16}
if(title){ox=Math.sin(G.wt*.25)*4;oy=3.4;z=camBase*.95}
const s=opt.shake?G.shake*G.shake*.22:0;
camera.position.set(camX+ox+rand(-s,s),camY+oy+rand(-s,s),z);
camera.lookAt(lx,ly,lz);
fovNow=lerp(fovNow,fov,1-Math.exp(-rdt*6));
if(Math.abs(camera.fov-fovNow)>.05){camera.fov=fovNow;camera.updateProjectionMatrix()}
sky.position.copy(camera.position)}
