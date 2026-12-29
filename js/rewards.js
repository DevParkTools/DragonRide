'use strict';
function dayKey(off){const d=new Date();d.setDate(d.getDate()+(off||0));return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
const LOGIN=[100,150,200,'chest',300,400,'legend'];
const DAILY=[['crys','고기 굽기',120],['ring','양파링 통과',25],['coin','현금 매출',400],['boss','방해꾼 퇴치',2],['burn','사이드 굽기',15],['fever','피버 발동',5],['plays','영업',4],['item','반찬 획득',6]];
function dailyList(){const s=seedOfDay();if(prof.quest.day!==dayKey())prof.quest={day:dayKey(),base:DAILY.map(d=>prof.stat[d[0]]||0),got:[]};return[0,1,2].map(i=>{const k=(s+i*3)%DAILY.length,d=DAILY[k];return{i,n:d[1],v:d[2],p:Math.max(0,(prof.stat[d[0]]||0)-prof.quest.base[k])}})}
const lvNeed=l=>300+l*150;
function addExp(v){let ups=0;prof.exp+=v;while(prof.exp>=lvNeed(prof.level)){prof.exp-=lvNeed(prof.level);prof.level++;ups++;prof.coins+=50+prof.level*10;if(prof.level%3===0)prof.chests++}return ups}
function rollChest(kind){
const r=Math.random();let rar=r<.55?0:r<.85?1:r<.97?2:3;if(kind==='legend')rar=3;else if(kind==='welcome')rar=2;
if(rar<2&&prof.pity>=5)rar=2;prof.pity=rar<2?prof.pity+1:0;
const roll=Math.random();
if(kind||roll<.5){const list=PETS.map((p,i)=>i).filter(i=>PETS[i].rar===rar),i=list[Math.random()*list.length|0],lv=prof.pets[i]||0;
if(lv<5){prof.pets[i]=lv+1;if(prof.pet<0)prof.pet=i;return{rar,e:PETS[i].e,n:PETS[i].n,d:lv?'반찬 레벨 '+(lv+1):'새 반찬 '+PETK[PETS[i].k]+' 보너스'}}}
const coins=[80,180,450,1200][rar];prof.coins+=coins;return{rar,e:'🪙',n:'현금 '+coins,d:'강화와 의상에 써요'}}
function openChest(kind,back){
if(!kind&&prof.chests<1)return;if(!kind)prof.chests--;const r=rollChest(kind);persist();
G.chestBack=back;G.state='chest';show('chest');
const box=$('chestbox'),info=$('chestinfo'),ok=$('chestok');box.className='shake';box.textContent='🎁';box.style.setProperty('--c',RAR[r.rar][1]);info.textContent='';ok.classList.add('hidden');$('confetti').textContent='';
for(let k=0;k<5;k++)tone(200+k*90,320+k*120,.12,.12,k*.18);
clearTimeout(G.chestT);G.chestT=setTimeout(()=>{box.className='open';box.textContent=r.e;info.textContent='';info.appendChild(el('h2','',RAR[r.rar][0]+' · '+r.n));info.appendChild(el('div','',r.d));info.style.color=RAR[r.rar][1];ok.classList.remove('hidden');confetti(30+r.rar*30);boom(.6,.8,3000);for(let k=0;k<4+r.rar*2;k++)tone(523*Math.pow(1.26,k),1046*Math.pow(1.26,k),.3,.12,k*.07)},1100)}
function confetti(n){const c=$('confetti');c.textContent='';for(let i=0;i<n;i++){const e=el('i');e.style.left=rand(0,100)+'%';e.style.background='hsl('+rand(0,360)+' 95% 65%)';e.style.animationDelay=rand(0,.5)+'s';e.style.animationDuration=rand(1.2,2.4)+'s';c.appendChild(e)}}
