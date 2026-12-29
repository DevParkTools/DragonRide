'use strict';
for(const b of document.querySelectorAll('[data-go]'))b.onclick=()=>{abandon();goTitle()};
for(const b of document.querySelectorAll('button'))b.addEventListener('pointerup',()=>b.blur());
$('bprev').onclick=()=>{pageI--;paginate()};$('bnextp').onclick=()=>{pageI++;paginate()};
$('bstart').onclick=()=>{audioInit();openSlots()};
$('mback').onclick=()=>{const f=menuBack;if(f===openSlots)applyLook(0,0);if(f)f()};
$('bhub').onclick=openHub;
$('bchest').onclick=()=>openChest(null,openHub);
$('chestok').onclick=()=>{$('confetti').textContent='';if(G.chestBack)G.chestBack()};
$('bnext').onclick=()=>play('story',G.stage+1);
$('bauto').onclick=()=>start(true);
$('bshots').onclick=makeShots;
$('btcap').onclick=()=>{start(true);setCapture(1)};
$('bcap').addEventListener('pointerup',e=>{e.preventDefault();capAt=performance.now();setCapture(1)});
$('btset').onclick=()=>openSettings('title');
$('bpset').onclick=()=>openSettings('pause');
$('bsetok').onclick=()=>show(settingsBack);
$('bpause').addEventListener('pointerup',e=>{e.preventDefault();pause()});
$('bresume').onclick=resume;
$('bretry').onclick=()=>start(false);
$('bretry2').onclick=()=>{abandon();start(false)};
$('bshare').onclick=share;
$('btag').onclick=copyTag;
$('bzip').onclick=()=>download(zip(shotFiles),'yongsajang-posts.zip');
$('exit').onclick=goTitle;

addEventListener('resize',resize);
addEventListener('resize',paginate);
addEventListener('orientationchange',()=>setTimeout(resize,250));
if(window.visualViewport)visualViewport.addEventListener('resize',resize);

let last=0,fpsT=0,fpsN=0,good=0,manual=false;
function frame(now){
requestAnimationFrame(frame);
if(manual){last=now;return}
const raw=last?(now-last)/1000:1/60;last=now;
const dt=Math.min(raw,1/20);
if(G.state==='gallery')return;
update(dt);render();
if(G.state==='play'&&!capMode&&raw<.25){fpsT+=raw;fpsN++;if(fpsT>2){const fps=fpsN/fpsT;fpsT=0;fpsN=0;if(fps<50&&tier<2){tier++;good=0;resize()}else if(fps>58&&tier>0){if(++good>=5){tier--;good=0;resize()}}else good=0}}}
applyLook(0,0);resize();goTitle();G.state='shot';palette();G.state='title';
if(rival){$('rival').textContent='옆 테이블 기록 '+rival+'점';$('rival').classList.remove('hidden')}requestAnimationFrame(frame);
if(location.search.includes('test'))window.__dr={sk,SKILLS,PETS,choices,takeSkill,choose,openChest,openPets,openQuests,openRecords,openLogin,pet:()=>petOn,boss,things,st,STAGES,BOSSES,DRAGONS,KINDS,MISSIONS,prof:()=>prof,useSlot,play,openHub,openStages,openHangar,openHats,openUps,openMissions,openCodex,startBoss,spawnThing,setTheme,applyLook,G,crystals,rings,rockObs,glow,shards,opt,slots,input,camera,renderer,dragon,
manual(v){manual=v},step(n,dt){for(let i=0;i<n;i++)update(dt||1/60)},draw:render,start,hurt,startFever,setCapture,makeShots,
info(){return{bx,by,W,H,portrait,tier,capMode}},files(){return shotFiles.map(f=>f.data.length)}};
