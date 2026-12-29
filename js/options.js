'use strict';
const saveOpt=()=>save('dr_opt',opt);
CTRL.wrap('tone',3);CTRL.wrap('boom',0);
CTRL.seedAudio(false,false);
CTRL.ping=()=>{audioInit();tone(660,880,.2,.25)};
CTRL.attach('pad','acts');
DPSettings.setup({
theme:{bg:'#fffdf6',text:'#17110f',accent:'#ff6a1f',accentText:'#17110f',line:'#17110f',off:'#cfc9c0'},
onOpen:releaseInput,
onChange(){if(au)au.mg.gain.value=.55*CTRL.bgm},
rows:[
...CTRL.sound(()=>opt.sound,v=>{opt.sound=v;saveOpt();audioInit();if(au)au.master.gain.value=v?.8:0}),
optFlag('screen','화면 흔들림',opt,'shake',saveOpt),
optFlag('screen','번쩍임',opt,'flash',saveOpt),
optFlag('screen','빛 번짐',opt,'bloom',saveOpt),
optFlag('screen','특수 효과',GX,'on',GX.save,'그림자, 구름, 속도감 효과입니다. 화면이 끊기면 꺼 주세요'),
...CTRL.rows({sens:'드래그 감도'}),
optFlag('control','진동',opt,'vib',saveOpt),
{tab:'control',type:'note',label:'조작 방법',hint:'화면을 끌면 날면서 불을 뿜습니다. 조이스틱과 불, 대시 버튼으로도 됩니다. PC는 마우스 또는 방향키, 대시는 Shift입니다.'}
]
});
