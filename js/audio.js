'use strict';
let actx=null,au=null;
function audioInit(){
if(actx){if(actx.state==='suspended')actx.resume();return}
const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
actx=new AC();
const master=actx.createGain();master.gain.value=opt.sound?.8:0;
const comp=actx.createDynamicsCompressor();master.connect(comp);comp.connect(actx.destination);
const voice=(type,dest)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=type;g.gain.value=0;o.connect(g);g.connect(dest||master);o.start();return{o,g}};
const buf=actx.createBuffer(1,actx.sampleRate*2,actx.sampleRate),ch=buf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;
const noise=(type,f,q)=>{const s=actx.createBufferSource(),fl=actx.createBiquadFilter(),g=actx.createGain();s.buffer=buf;s.loop=true;fl.type=type;fl.frequency.value=f;fl.Q.value=q;g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(master);s.start();return{f:fl,g}};
const music=actx.createGain();music.gain.value=.55*CTRL.bgm;music.connect(master);
au={master,mg:music,sfx:[],si:0,fire:noise('bandpass',520,.7),boom:noise('lowpass',900,.5),wind:noise('highpass',2600,.4),
pad:[voice('sawtooth',music),voice('sawtooth',music),voice('triangle',music)],bass:voice('triangle',music),arp:voice('square',music),kick:voice('sine',music),next:0,step:0};
for(let i=0;i<10;i++)au.sfx.push(voice(i%2?'triangle':'sine'));
}
function tone(f0,f1,dur,vol,delay){if(!au||!opt.sound)return;const v=au.sfx[au.si=(au.si+1)%au.sfx.length],t=actx.currentTime+(delay||0);v.o.frequency.cancelScheduledValues(t);v.g.gain.cancelScheduledValues(t);v.o.frequency.setValueAtTime(f0,t);v.o.frequency.exponentialRampToValueAtTime(f1,t+dur);v.g.gain.setValueAtTime(.0001,t);v.g.gain.exponentialRampToValueAtTime(vol,t+.012);v.g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function boom(vol,dur,f){if(!au||!opt.sound)return;const t=actx.currentTime;au.boom.g.gain.cancelScheduledValues(t);au.boom.f.frequency.cancelScheduledValues(t);au.boom.g.gain.setValueAtTime(vol,t);au.boom.g.gain.exponentialRampToValueAtTime(.0001,t+dur);au.boom.f.frequency.setValueAtTime(f,t);au.boom.f.frequency.exponentialRampToValueAtTime(90,t+dur)}
const CHORDS=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
const hz=n=>440*Math.pow(2,(n-69)/12);
function note(v,f,t,dur,vol){v.o.frequency.setValueAtTime(f,t);v.g.gain.setValueAtTime(.0001,t);v.g.gain.linearRampToValueAtTime(vol,t+.015);v.g.gain.exponentialRampToValueAtTime(.0001,t+dur)}
function music(){
if(!au)return;const live=opt.sound&&G.state==='play';const now=actx.currentTime;
au.fire.g.gain.setTargetAtTime(live&&G.firing?(G.fever>0?.34:.2)*CTRL.sfx:0,now,.05);
au.wind.g.gain.setTargetAtTime(live?(G.boost>0?.09:.025)*CTRL.sfx:0,now,.2);
if(!opt.sound||actx.state!=='running')return;
const spb=G.fever>0?.107:.134;
if(au.next<now)au.next=now+.02;
while(au.next<now+.14){const s=au.step,t=au.next,c=CHORDS[(s>>4)%4];
if(s%16===0)for(let i=0;i<3;i++)note(au.pad[i],hz(c[i])*(1+i*.003),t,spb*16,.035);
if(G.state==='play'){
if(s%4===0){au.kick.o.frequency.setValueAtTime(140,t);au.kick.o.frequency.exponentialRampToValueAtTime(42,t+.12);au.kick.g.gain.setValueAtTime(.34,t);au.kick.g.gain.exponentialRampToValueAtTime(.0001,t+.16)}
if(s%2===0)note(au.bass,hz(c[0]-24+(s%8===6?12:0)),t,spb*1.7,.16);
note(au.arp,hz(c[s%3]+12+(s%8>3?12:0)),t,spb*.9,G.fever>0?.05:.022)}
else if(s%2===0)note(au.arp,hz(c[(s>>1)%3]+12),t,spb*1.8,.018);
au.step++;au.next+=spb}}
