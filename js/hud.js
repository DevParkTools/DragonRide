'use strict';
function commuteType(){return G.t<20?'🩸 아직 핏기 도는 레어':G.hurts===0&&G.t>=40?'👑 한 점도 안 태운 장인':G.maxCombo>=30?'🔥 불 조절을 모르는 웰던':G.crys>=40?'🥩 혼자 다 구운 사장님':G.coins>=30?'🪙 현금 손님만 받는 사장님':'🍚 볶음밥까지 노리는 미디엄'}
const hudCache={score:-1,hearts:-1,combo:-1,gauge:-1,t:0};
function hud(){
if(hudCache.score!==G.score&&G.wt-hudCache.t>.08){hudCache.t=G.wt;hudCache.score=G.score;$('score').textContent=G.score}
const hk=G.hearts*100+st.hp*10+G.shield;if(hudCache.hearts!==hk){hudCache.hearts=hk;$('hearts').textContent=(st.hp>5?'❤️×'+Math.max(0,G.hearts):'❤️'.repeat(Math.max(0,G.hearts))+'🖤'.repeat(Math.max(0,st.hp-G.hearts)))+'🛡️'.repeat(G.shield)}
const cn=Math.floor(G.coins);if(hudCache.coins!==cn){hudCache.coins=cn;$('coins').textContent='🪙 '+cn}
const sm=G.mode==='story'||G.mode==='daily',pr=boss.on?Math.round(clamp(boss.hp/boss.max,0,1)*100):sm?Math.round(clamp(G.t/STAGES[G.stage].dur,0,1)*100):G.mode==='party'?Math.round(clamp(1-G.t/60,0,1)*100):-2;
const pk=boss.on?1000+pr:pr;if(hudCache.prog!==pk){hudCache.prog=pk;$('prog').classList.toggle('hidden',G.auto||pr<0);$('prog').classList.toggle('boss',boss.on);$('pfill').style.transform='scaleX('+Math.max(0,pr)/100+')';$('plabel').textContent=boss.on?BOSSES[boss.id].e+' '+BOSSES[boss.id].n:sm?STAGES[G.stage].e+' '+STAGES[G.stage].n:G.mode==='party'?'🧄 남은 시간':''}
const bf=(G.magnet>0?1:0)+(G.triple>0?2:0)+(G.giant>0?4:0)+(G.double>0?8:0);if(hudCache.buff!==bf){hudCache.buff=bf;$('buffs').textContent=(bf&1?'🧲':'')+(bf&2?'🔥':'')+(bf&4?'🍚':'')+(bf&8?'⭐':'')}
const c=G.combo>1?G.combo:0;if(hudCache.combo!==c){hudCache.combo=c;$('combo').textContent=c?c+'점 연속':''}
const g=Math.round(clamp(G.gauge,0,1)*100);if(hudCache.gauge!==g){hudCache.gauge=g;$('fill').style.transform='scaleX('+g/100+')'}
const cool=G.dash>0;if(hudCache.cool!==cool){hudCache.cool=cool;$('bdash').classList.toggle('cool',cool)}
const hint=!G.auto&&G.t<4.5;if(hudCache.hint!==hint){hudCache.hint=hint;$('hint').classList.toggle('hidden',!hint)}}

const SCREENS=['title','slots','menu','pick','chest','pause','settings','result','gallery'];
let settingsBack='title';
function show(name){for(const s of SCREENS)$(s).classList.toggle('hidden',s!==name);
const play=G.state==='play';$('hud').classList.toggle('hidden',!play);$('pad').classList.toggle('hidden',!play||G.auto);$('acts').classList.toggle('hidden',!play||G.auto);
if(!play){document.body.classList.remove('cine','fever');hudCache.fv=false;$('cap').classList.remove('show');$('hint').classList.add('hidden');hudCache.cap=hudCache.hint=false}
document.body.classList.toggle('reel',G.auto&&play)}
function goTitle(){setPet(-1);G.state='title';G.auto=false;G.mode='story';G.stage=0;G.mod='';camOv=null;applyLook(0,0);reset();G.rise=0;show('title')}
function start(auto){
audioInit();G.auto=!!auto;$('confetti').textContent='';if(auto){G.mode='story';G.stage=0;G.mod='';applyLook(0,0)}else applyLook(prof.dragon,prof.hat);reset();G.state='play';hudCache.cap=hudCache.hint=null;show(null);
if(auto){G.gauge=.5;cluster(0,0,-24,6);cluster(.45,.25,-44,5);cluster(-.45,-.1,-60,5);spawnRing(0,0,-80);G.next=50;burst(0,.5,-17,1,50,20);burst(-3,2,-24,0,30,16);burst(3,-1,-26,3,30,16);G.flash=.3}
else{spawnRing(0,0,-45);cluster(0,0,-62,5);spawnRing(.4,.2,-95);G.next=45;cluster(0,0,-24,5);burst(-3.5,2.5,-22,0,28,16);burst(3.5,.5,-24,3,28,16);G.flash=.3}
tone(440,880,.3,.2)}
function pause(){if(MP.on)return;if(G.state!=='play')return;G.state='pause';releaseInput();show('pause');$('hud').classList.remove('hidden');music()}
function resume(){if(G.state!=='pause')return;G.state='play';show(null)}
function releaseInput(){input.jx=input.jy=0;input.fireBtn=input.touchFire=input.mouseFire=false;for(const k in keys)keys[k]=false;$('knob').style.transform='';$('bfire').classList.remove('on');padId=dragId=null}
function dash(){if(G.state!=='play'||G.dash>0||G.auto)return;G.dash=st.dash;G.roll=.55;wave(G.x,G.y,1,0x80d0ff,5,.4);G.boost=1.1;G.inv=Math.max(G.inv,.7);G.sqv+=4;G.zoom=.3;tone(200,900,.35,.2);boom(.3,.35,2400)}
