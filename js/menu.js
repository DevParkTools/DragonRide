'use strict';
function renderSlots(){
const l=$('slotlist');l.textContent='';
for(let i=0;i<3;i++){const s=slots[i],row=document.createElement('div');row.className='slot';
const b=document.createElement('button');b.className='btn';b.textContent=(i+1)+'번 테이블';const sm=document.createElement('small');sm.textContent=s?'🏆 '+s.best+'  ⭐ '+(s.stars||[]).reduce((a,b)=>a+b,0)+'  🪙 '+Math.floor(s.coins||0):'빈 테이블';b.appendChild(sm);b.onclick=()=>{useSlot(i);if(!prof.welcome){prof.welcome=true;openChest('welcome',openHub)}else openHub()};row.appendChild(b);
if(s){const d=document.createElement('button');d.className='btn del';d.textContent='🗑';d.onclick=()=>{if(d.dataset.ok){slots[i]=null;save('dr_slots',slots);renderSlots()}else{d.dataset.ok=1;d.textContent='❓'}};row.appendChild(d)}
l.appendChild(row)}}
let menuBack=null;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
function fitBox(box){const c=box.parentElement;if(c.classList.contains('hidden'))return;const cs=getComputedStyle(c),w=c.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight),h=c.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom),k=Math.min(1,w/box.offsetWidth,h/box.offsetHeight);box.style.transform=k<1?'scale('+k+')':''}
const boxes=document.querySelectorAll('.screen>.box');
const fitter=new ResizeObserver(()=>{for(const b of boxes)fitBox(b)});
for(const b of boxes){fitter.observe(b);fitter.observe(b.parentElement)}
let pageI=0;
function paginate(){const menu=$('menu');if(menu.classList.contains('hidden'))return;const box=menu.firstElementChild,body=$('mbody'),pager=$('pager'),units=[],grids=body.querySelectorAll('.grid');
for(const c of body.children)if(c.classList.contains('grid'))units.push(...c.children);else units.push(c);
for(const u of units)u.classList.remove('hidden');for(const g of grids)g.classList.remove('hidden');pager.classList.add('hidden');
const cs=getComputedStyle(menu),max=(menu.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom))/.75;
if(box.offsetHeight<=max){fitBox(box);return}
pager.classList.remove('hidden');for(const u of units)u.classList.add('hidden');for(const g of grids)g.classList.add('hidden');
const show1=(u,v)=>{u.classList.toggle('hidden',!v);const g=u.parentElement;if(g!==body)g.classList.toggle('hidden',!g.querySelector(':scope>:not(.hidden)'))};
const starts=[0];let from=0;
for(let i=0;i<units.length;i++){show1(units[i],true);if(i>from&&box.offsetHeight>max){for(let j=from;j<=i;j++)show1(units[j],false);from=i;starts.push(i);show1(units[i],true)}}
for(let j=from;j<units.length;j++)show1(units[j],false);
pageI=clamp(pageI,0,starts.length-1);const end=pageI+1<starts.length?starts[pageI+1]:units.length;
for(let j=starts[pageI];j<end;j++)show1(units[j],true);
$('pnum').textContent=(pageI+1)+' / '+starts.length;$('bprev').disabled=pageI===0;$('bnextp').disabled=pageI===starts.length-1;fitBox(box)}
function openMenu(title,back,build){G.state='menu';menuBack=back;$('mtitle').textContent=title;const b=$('mbody'),key=title.split(' ')[0];if(b.dataset.t!==key)pageI=0;b.textContent='';b.dataset.t=key;build(b);show('menu');paginate()}
function tile(grid,icon,text,cls,fn){const t=el('button','tile '+(cls||''));t.appendChild(el('b','',icon));t.appendChild(document.createTextNode(text));t.onclick=fn;grid.appendChild(t)}
function line(box,icon,text,right,cls,fn){const t=el('button','line '+(cls||''));t.appendChild(el('b','',icon));t.appendChild(el('span','',text));t.appendChild(document.createTextNode(right));if(fn)t.onclick=fn;box.appendChild(t)}
function openSlots(){G.state='slots';renderSlots();show('slots')}
function play(mode,stage,mod){G.mode=mode;G.stage=stage||0;G.mod=mod||'';start(false)}
function openHub(){abandon();G.auto=false;G.mode='story';G.stage=0;G.mod='';applyLook(prof.dragon,prof.hat);reset();setPet(prof.pet);
openMenu('🪙 '+Math.floor(prof.coins)+'  ⭐ '+statValue('stars')+'/36',openSlots,box=>{
box.appendChild(el('div','','Lv.'+prof.level+'  ·  '+prof.exp+' / '+lvNeed(prof.level)));
if(prof.chests>0){const c=el('button','btn chest','🎁 반찬 상자 '+prof.chests+'개 열기');c.onclick=()=>openChest(null,openHub);box.appendChild(c)}
if(prof.login!==dayKey()){const b=el('button','btn main','📆 출석 보상 받기');b.onclick=openLogin;box.appendChild(b)}
const quest=dailyList().filter(d=>d.p>=d.v&&prof.quest.got.indexOf(d.i)<0).length;
const g=el('div','grid'),day=seedOfDay(),ds=day%12,md=MODS[day%MODS.length],ready=MISSIONS.filter(m=>prof.claimed.indexOf(m.id)<0&&statValue(m.k)>=m.v).length;
tile(g,'🥩','영업하기','sel',openStages);tile(g,'♾️','24시 영업','',()=>play('endless'));tile(g,'🧯','방해꾼 러시',prof.stars[2]?'':'lock',()=>{if(prof.stars[2])play('rush');else toast('🔒 3번째 동네부터')});
tile(g,'🧄','마늘 파티','',()=>play('party'));tile(g,'📅','오늘의 특선 '+md[0],'',openDaily);tile(g,'🐉','사장 의상','',openHangar);
tile(g,'🎩','알바 모자','',openHats);tile(g,'⬆️','강화','',openUps);tile(g,'🏆','업적'+(ready?' ●'+ready:''),ready?'sel':'',openMissions);
tile(g,'📖','도감','',openCodex);tile(g,'🥣','반찬','',openPets);tile(g,'📋','오늘의 미션'+(quest?' ●'+quest:''),quest?'sel':'',openQuests);tile(g,'📊','기록','',openRecords);box.appendChild(g)})}
function openLogin(){openMenu('📆 출석 보상',openHub,box=>{const cont=prof.login===dayKey(-1),day=prof.login===dayKey()?(prof.streak-1)%7:cont?prof.streak%7:0,g=el('div','grid');LOGIN.forEach((v,i)=>tile(g,v==='chest'?'🎁':v==='legend'?'👑':'🪙',(i+1)+'일 '+(v==='chest'?'상자':v==='legend'?'전설 반찬':v),i===day?'sel':i<day?'':'lock',()=>{}));box.appendChild(g);
if(prof.login!==dayKey()){const b=el('button','btn main','받기');b.onclick=()=>{const v=LOGIN[day];prof.streak=cont?prof.streak+1:1;prof.login=dayKey();if(v==='chest'){prof.chests++;persist();openHub()}else if(v==='legend'){openChest('legend',openHub)}else{prof.coins+=v;persist();tone(600,1600,.4,.18);confetti(40);openHub()}};box.appendChild(b)}else box.appendChild(el('div','','내일도 영업합니다'))})}
function openPets(){openMenu('🥣 반찬 '+Object.keys(prof.pets).length+'/12',openHub,box=>{const g=el('div','grid');PETS.forEach((p,i)=>{const lv=prof.pets[i]||0;tile(g,lv?p.e:'❔',lv?p.n+' Lv.'+lv+' · '+PETK[p.k]:RAR[p.rar][0],prof.pet===i?'sel':lv?'':'lock',()=>{if(!lv)return;prof.pet=i;setPet(i);persist();openPets()})});box.appendChild(g);box.appendChild(el('div','','영업이 끝나면 반찬 상자를 받아요'))})}
function openQuests(){openMenu('📋 오늘의 미션',openHub,box=>{const list=dailyList();for(const d of list){const got=prof.quest.got.indexOf(d.i)>=0,done=d.p>=d.v;line(box,got?'✅':'📋',d.n+'  '+Math.min(d.p,d.v)+'/'+d.v,got?'완료':done?'받기 🪙 200':'🪙 200',done&&!got?'got':'',done&&!got?()=>{prof.quest.got.push(d.i);prof.coins+=200;if(prof.quest.got.length===3)prof.chests+=2;persist();tone(600,1800,.4,.18);confetti(30);openQuests()}:null)}box.appendChild(el('div','','3개 모두 받으면 🎁 상자 2개'))})}
function openRecords(){openMenu('📊 기록',openHub,box=>{box.appendChild(el('div','','🏆 내 최고 점수 TOP 5'));prof.rank.forEach((v,i)=>line(box,['🥇','🥈','🥉','4️⃣','5️⃣'][i],String(v),''));for(const c of MCATS)line(box,c[1],c[2],String(statValue(c[0])));box.appendChild(el('div','','찾은 비법 '+prof.skills.length+'/'+SKILLS.length));for(let i=0;i<SKILLS.length;i++){const k=prof.skills.indexOf(i)>=0;line(box,k?SKILLS[i].e:'❔',k?SKILLS[i].n+' · '+SKILLS[i].d:i>=12?'완성: '+SKILLS[i].d:'???','')}})}
function openStages(){openMenu('🥩 영업 지역',openHub,box=>{const g=el('div','grid');STAGES.forEach((s,i)=>{const open=i===0||prof.stars[i-1]>0;tile(g,open?s.e:'🔒',(i+1)+'. '+s.n+' '+'⭐'.repeat(prof.stars[i]),open?'':'lock',()=>{if(open)openBrief(i)})});box.appendChild(g)})}
function openBrief(i){const s=STAGES[i],b=BOSSES[i];openMenu(s.e+' '+s.n,openStages,box=>{box.appendChild(el('div','',s.line));line(box,b.e,'방해꾼 · '+b.n,'');line(box,'⭐','완판 / 피격 1번 이하 / 고기 '+(25+i*2)+'점','');const go=el('button','btn main','불 붙이기');go.onclick=()=>play('story',i);box.appendChild(go)})}
function openDaily(){const day=seedOfDay(),ds=day%12,md=MODS[day%MODS.length];openMenu('📅 오늘의 특선',openHub,box=>{line(box,STAGES[ds].e,STAGES[ds].n,'');line(box,md[0],md[1],'');line(box,'🎁','하루 첫 성공 보상',prof.day===day?'✅':'🪙 200');const go=el('button','btn main','주문 받기');go.onclick=()=>play('daily',ds,md[2]);box.appendChild(go)})}
function buy(cost){if(prof.coins<cost){toast('🪙 매출이 부족해요');return false}prof.coins-=cost;tone(700,1600,.3,.15);return true}
function openHangar(){openMenu('🐉 사장 의상 · 🪙 '+Math.floor(prof.coins),openHub,box=>{const g=el('div','grid');DRAGONS.forEach((d,i)=>{const own=prof.own.indexOf(i)>=0;tile(g,d.e,d.n+' · '+d.desc+(own?'':' 🪙'+d.cost),prof.dragon===i?'sel':own?'':'lock',()=>{if(!own){if(!buy(d.cost))return;prof.own.push(i)}prof.dragon=i;applyLook(i,prof.hat);persist();openHangar()})});box.appendChild(g)})}
function openHats(){openMenu('🎩 알바 모자 · 🪙 '+Math.floor(prof.coins),openHub,box=>{const g=el('div','grid');HATS.forEach((h,i)=>{const own=prof.hats.indexOf(i)>=0;tile(g,h.e,h.n+(own?'':' 🪙'+h.cost),prof.hat===i?'sel':own?'':'lock',()=>{if(!own){if(!buy(h.cost))return;prof.hats.push(i)}prof.hat=i;applyLook(prof.dragon,i);persist();openHats()})});box.appendChild(g)})}
function openUps(){openMenu('⬆️ 강화 · 🪙 '+Math.floor(prof.coins),openHub,box=>{UPS.forEach((u,i)=>{const l=prof.up[i],max=l>=5;line(box,u[1],u[2]+'  '+'●'.repeat(l)+'○'.repeat(5-l),max?'MAX':'🪙 '+UPCOST[l],!max&&prof.coins>=UPCOST[l]?'got':'',max?null:()=>{if(!buy(UPCOST[l]))return;prof.up[i]++;persist();openUps()})})})}
function openMissions(){openMenu('🏆 업적 '+prof.claimed.length+'/'+MISSIONS.length,openHub,box=>{const list=MISSIONS.filter(m=>prof.claimed.indexOf(m.id)<0).map(m=>({m,p:Math.min(1,statValue(m.k)/m.v)})).sort((a,b)=>b.p-a.p);
for(const{m,p}of list)line(box,m.e,m.n+'  '+Math.floor(p*100)+'%',(p>=1?'받기 ':'')+'🪙 '+m.r,p>=1?'got':'',p>=1?()=>{prof.claimed.push(m.id);prof.coins+=m.r;tone(600,1800,.4,.18);persist();openMissions()}:null)})}
function openCodex(){openMenu('📖 도감',openHub,box=>{box.appendChild(el('div','','🧯 방해꾼 '+prof.seen.length+'/12'));const g=el('div','grid');BOSSES.forEach((b,i)=>{const s=prof.seen.indexOf(i)>=0;tile(g,s?b.e:'❔',s?b.n:'???',s?'':'lock',()=>{})});box.appendChild(g);box.appendChild(el('div','','🍽️ 하늘의 메뉴 '+KINDS.length+'종'));for(const k of KINDS)line(box,k.e,k.n+' · '+k.d,'')})}
const LABEL={sound:'🔊 소리',bloom:'✨ 블룸',shake:'📳 흔들림',flash:'⚡ 번쩍임'};
function renderOpts(){for(const b of document.querySelectorAll('[data-opt]'))b.textContent=LABEL[b.dataset.opt]+'  '+(opt[b.dataset.opt]?'켜짐 ●':'꺼짐 ○')}
for(const b of document.querySelectorAll('[data-opt]'))b.onclick=()=>{const k=b.dataset.opt;opt[k]=!opt[k];save('dr_opt',opt);renderOpts();audioInit();if(au)au.master.gain.value=opt.sound?.8:0};
function openSettings(back){settingsBack=back;renderOpts();show('settings')}
