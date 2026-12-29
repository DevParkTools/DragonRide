'use strict';
let cardBlob=null,cardURL='',tagText='';
function finish(){
if(MP.on){versusFall();return}
const record=settle();
dragon.g.visible=true;dragon.g.position.set(0,0,0);dragon.g.rotation.set(0,0,0);dragon.g.scale.setScalar(.9);poseDragon(dragon,1,G.wt,false);glow.clear();shards.clear();for(const o of served)o.m.visible=false;for(const o of things)offThing(o);for(const c of crystals){c.on=false;c.g.visible=false}for(const r of rings){r.on=false;r.g.visible=false}for(const r of rockObs){r.on=false;r.g.visible=false}offBoss();
const ov=camOv;camOv=[-4.6,1.9,-10.6,-.1,-.75,-2.2,60];updateCamera(0);camera.updateMatrixWorld();const fl=G.flash;G.flash=0;render();
const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d');
const sw=canvas.width,sh=canvas.height,sc=Math.max(1080/sw,1350/sh);x.drawImage(canvas,(1080-sw*sc)/2,(1350-sh*sc)/2,sw*sc,sh*sc);
camOv=ov;G.flash=fl;
const F='px Pretendard,"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR","Noto Sans CJK KR",sans-serif',type=commuteType();
x.fillStyle='#d2281c';x.fillRect(0,0,1080,150);x.fillStyle='#fff6e2';x.textAlign='center';x.font='900 92'+F;x.fillText('용사장 직화구이',540,108);
x.fillStyle='#fffdf6';x.beginPath();x.moveTo(110,700);x.lineTo(970,700);x.lineTo(970,1300);for(let i=0;i<20;i++)x.lineTo(970-(i+.5)*43,i%2?1300:1326);x.lineTo(110,1300);x.closePath();x.fill();
x.fillStyle='#1c1512';x.font='900 50'+F;x.fillText(record?'영수증 (최고 매출 갱신)':'영수증',540,775);
x.setLineDash([14,10]);x.strokeStyle='#1c1512';x.lineWidth=4;for(const y of[805,1045]){x.beginPath();x.moveTo(150,y);x.lineTo(930,y);x.stroke()}x.setLineDash([]);
const li=(a,b,y)=>{x.textAlign='left';x.fillText(a,160,y);x.textAlign='right';x.fillText(b,920,y)};x.font='700 44'+F;li('구운 고기',G.crys+'점',870);li('영업 시간',Math.floor(G.t)+'초',935);li('현금 매출',Math.floor(G.coins)+'개',1000);
x.font='900 96'+F;li('합계',String(G.score),1155);x.textAlign='center';x.fillStyle='#d2281c';x.font='900 50'+F;x.fillText(type,540,1250);
cardURL=c.toDataURL('image/png');$('card').src=cardURL;cardBlob=dataBlob(cardURL);
$('rtype').textContent=type;
tagText='용사장 직화구이에서 고기 '+G.crys+'점을 구웠습니다. 굽기 유형은 '+type+', 합계 '+G.score+'점입니다.\n'+location.origin+location.pathname+'?c='+G.score;
$('btag').textContent='📋 영수증 문구';
G.state='result';
$('rsum').textContent=(G.mode==='story'?(G.win?'⭐'.repeat(G.lastStars)+'☆'.repeat(3-G.lastStars):'고기가 남았어요'):G.win?'완판':'')+'  🪙 +'+Math.floor(G.coins);
$('rlv').textContent='Lv.'+prof.level+(G.ups?'  ⬆️ LEVEL UP!':'')+(rival?(G.score>rival?'  🏆 옆 테이블 기록 돌파':'  🎯 옆 테이블까지 '+(rival-G.score)):'');$('rxp').style.width=Math.round(prof.exp/lvNeed(prof.level)*100)+'%';
$('bchest').textContent='🎁 반찬 상자 열기 ('+prof.chests+')';$('bchest').classList.toggle('hidden',prof.chests<1);if(G.win||record)confetti(60);else $('confetti').textContent='';
$('bnext').classList.toggle('hidden',!(G.mode==='story'&&G.win&&G.stage<11));show('result')}
function abandon(){if(G.state==='pause'&&!G.auto&&!G.settled&&G.t>3){G.win=false;settle()}}
function settle(){
if(G.kills&&!G.win&&G.mode==='story')G.kills=0;
const p=prof,record=G.score>p.best;G.settled=true;
if(G.t>=20)p.chests++;G.ups=addExp(Math.round(G.t*6+G.kills*120+G.crys));
p.rank.push(G.score);p.rank.sort((a,b)=>b-a);p.rank.length=Math.min(5,p.rank.length);p.best=Math.max(p.best,G.score);p.modeBest[G.mode]=Math.max(p.modeBest[G.mode]||0,G.score);p.plays++;p.crys+=G.crys;p.coins+=Math.floor(G.coins);
for(const k in G.run)p.stat[k]=Math.round((p.stat[k]||0)+G.run[k]);p.stat.plays=p.plays;p.stat.combo=Math.max(p.stat.combo||0,G.maxCombo);G.run={};
G.lastStars=0;if(G.win&&G.mode==='story'){G.lastStars=1+(G.hurts<=1?1:0)+(G.crys>=25+G.stage*2?1:0);p.stars[G.stage]=Math.max(p.stars[G.stage],G.lastStars)}
if(G.win&&G.mode==='daily'&&p.day!==seedOfDay()){p.day=seedOfDay();p.coins+=200}
slots[G.slot]=p;persist();return record}
function dataBytes(u){const b=atob(u.slice(u.indexOf(',')+1)),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a}
function dataBlob(u){return new Blob([dataBytes(u)],{type:'image/png'})}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
async function share(){
if(!cardBlob)return;const file=new File([cardBlob],'yongsajang.png',{type:'image/png'});
if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],text:tagText})}catch(e){if(e.name!=='AbortError')download(cardBlob,'yongsajang.png')}}
else download(cardBlob,'yongsajang.png')}
async function copyTag(){try{await navigator.clipboard.writeText(tagText);$('btag').textContent='✅ 복사 완료'}catch(e){$('btag').textContent=tagText}}

function crc32(a){let c,crc=-1;for(let i=0;i<a.length;i++){c=(crc^a[i])&255;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crc=(crc>>>8)^c}return(crc^-1)>>>0}
function zip(files){
const parts=[],central=[];let off=0,csize=0;const enc=new TextEncoder();
for(const f of files){const name=enc.encode(f.name),crc=crc32(f.data),n=f.data.length;
const h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint32(14,crc,true);h.setUint32(18,n,true);h.setUint32(22,n,true);h.setUint16(26,name.length,true);parts.push(h,name,f.data);
const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint32(16,crc,true);c.setUint32(20,n,true);c.setUint32(24,n,true);c.setUint16(28,name.length,true);c.setUint32(42,off,true);central.push(c,name);off+=30+name.length+n;csize+=46+name.length}
const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,csize,true);e.setUint32(16,off,true);
return new Blob([...parts,...central,e],{type:'application/zip'})}
