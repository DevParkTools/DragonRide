'use strict';
const smokeEl=document.createElement('div');let smokeT=0,keepProf=null;
smokeEl.id='smoke';document.body.appendChild(smokeEl);
function versusFall(){
G.score=Math.floor(G.score*.85);G.hearts=st.hp;G.state='play';G.inv=2.6;G.combo=0;G.slow=0;G.tx=G.x=0;G.ty=G.y=0;dragon.g.rotation.set(0,0,0);dragon.g.position.set(0,0,0);dragon.g.visible=true;toast('불판에 떨어짐, 매출 15% 감소')}
const versus=DPMulti.setup({
game:'DragonRide',title:'옆 가게와 매출 대결',desc:'60초 동안 고기를 더 많이 구워 매출을 겨룹니다. 4만 점마다 옆 가게로 연기를 보냅니다.',
rule:'score',time:60,aiScore:[45000,110000,230000],aiStep:10,unit:'',attackEvery:40000,attackText:'옆 가게 연기가 넘어옵니다',
theme:{accent:'#ff5a1e',accentInk:'#1c1512',bg:'#fff6e2',ink:'#1c1512',line:'#1c1512'},
onPrepare(m){versusOn(m);if(!keepProf)keepProf=prof;prof=blank();if(capMode)setCapture(0);play('vs')},
onStart(){MP.hold=false},
getScore:()=>G.score,
onAttack(n){clearTimeout(smokeT);smokeEl.classList.add('on');smokeT=setTimeout(()=>smokeEl.classList.remove('on'),2200+n*500);for(let i=0;i<Math.min(3,n);i++)spawnRock(rand(-.7,.7),rand(-.5,.5),-120-i*25)},
onEnd(r,m){aiTune.end(r,m);MP.hold=true;releaseInput();smokeEl.classList.remove('on')},
onExit(){versusOff();clearTimeout(smokeT);smokeEl.classList.remove('on');prof=keepProf;keepProf=null;goTitle()}
});
$('bVersus').onclick=()=>versus.open();
