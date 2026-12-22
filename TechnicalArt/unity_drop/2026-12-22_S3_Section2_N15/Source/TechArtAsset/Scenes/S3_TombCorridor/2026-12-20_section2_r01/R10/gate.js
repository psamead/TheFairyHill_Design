const ledges=[[28.45,31.95,2.1],[22.45,26.65,3.65],[16.45,20.65,5.2],[10.45,14.65,6.75],[0,8.65,8.30]];
const stones=[[34.5,-1,1],[24.5,1,3],[18.55,2,2]],answer=[2,1,3];
const gate={};
let on=-1,eye=0,book=false,leaf=0,hint='',flip=0;
function resetGate(){Object.assign(gate,{flower:false,checked:false,lit:false,inspectionTime:0,card:0,bag:[],placed:[],open:false,slide:0,duration:1.16,claimed:new Map(),surface:null,flash:0});book=false;leaf=0;hint='';flip=0}
// E: one non-solid overview. Q: use the same nearest surface for drawing and landing.
const surveying=()=>mode==='resonance';
const surveyZoom=()=>surveying()?ease((elapsed-2.26)/1.04)*(1-ease((elapsed-5.05)/.87)):0;
const flashPath=()=>surveying()?ease((elapsed-3.16)/.48)*(1-ease((elapsed-4.94)/.48)):0;
function nearest(){
 if(!gate.lit)return -2;
 if(grounded&&on>=0)return on;
 let best=-2,score=Infinity;
 for(let j=0;j<4;j++){
  const [l,r,h]=ledges[j],dx=Math.max(l-x,x-r,0),dy=h-y;
  if(dx>1.57||dy>1.79||dy< -2.55)continue;
  // A high jump from the floor cannot reveal a higher tier through its underside.
  if(j>0&&jumpFrom<0&&dy>0)continue;
  const d=dx+.28*Math.abs(dy);
  if(d<score){score=d;best=j}
 }
 return best
}
function active(i){return gate.lit&&(i===4||i===-1||nearest()===i)}
function tileHere(){return stones.find(([pos,i,k])=>i===on&&active(i)&&Math.abs(x-pos)<1.16&&!gate.bag.includes(k))}
function missingItems(){
 const need=[];
 if(!gate.flower)need.push('the fallen flower');
 if(!fragment)need.push('the memory in the wall');
 if(gate.bag.length<3)need.push('all three stones');
 return need
}
function missingText(){
 return [!gate.flower?'落花':'',!fragment?'先祖记忆碎片':'',gate.bag.length<3?'石字 '+(3-gate.bag.length)+' 块':''].filter(Boolean).join('、')
}
function gateEvent(){
 if(surveying()||!grounded||mode!=='walk')return '';
 if(!gate.flower&&on===-1&&Math.abs(x-cfg.mark)<1.38)return 'flower';
 if(tileHere())return 'tile';
 if(on===-1&&x>=30&&x<33.28&&!gate.lit)return gate.checked?'pulse':'cross';
 if(on===4&&x<5.8&&!gate.open)return 'slot';
 return ''
}
function tryGate(){
 const e=gateEvent();if(!e)return false;
 if(e==='flower'){gate.flower=true;startStory('flower');return true}
 if(e==='cross')beginResonance();
 if(e==='tile'){gate.card=tileHere()[2];gate.bag.push(gate.card);startStory('tile')}
 if(e==='slot'){book=true;keys.clear();buffer=0;hint='';leaf=Math.max(0,gate.bag.findIndex(k=>!gate.placed.includes(k)));cue(0)}
 return true
}
function changePage(d){
 if(!gate.bag.length)return;
 leaf=(leaf+gate.bag.length+d)%gate.bag.length;flip=.18;hint='';cue(0)
}
function insert(){
 if(!book||gate.open)return;
 const need=missingItems();if(need.length){hint="Still missing · "+need[0];return}
 const k=gate.bag[leaf];
 if(!k||gate.placed.includes(k)){hint='That page is empty.';return}
 if(k!==answer[gate.placed.length]){hint='The cuts do not match.';return}
 gate.placed.push(k);cue(2);hint='';
 if(gate.placed.length===3&&!missingItems().length){book=false;gate.open=true;gateSound('Creak');return}
 const next=gate.bag.findIndex(t=>!gate.placed.includes(t));if(next>=0)leaf=next;
}
function gateStatus(){
 if(mode==='resonance')return elapsed<1.2?'胸前的铁十字亮起':elapsed<1.95?'石刻回应了金光':elapsed<2.5?'十字星闪耀':'记住四块浮石的位置';
 if(mode==='charge')return '第一镜　胸前的铁十字把金光送入石刻';
 if(mode==='reveal')return '第二镜　石刻脉冲照出四块浮板';
 if(surveying())return "记住四块浮石的位置，等金光退去";
 if(book&&missingText())return "还缺"+missingText()+"。按 Esc 合上，向右返回";
 if(book)return '左右翻页，E 嵌入，Esc 合上。已嵌入的石牌会保留';
 const story={flower:'落花 · 妮芙想起了奥伊芯',field:'花环回忆 · 花海追跑与心形扣',tile:review?'石字介绍 · 任意键回到背包':'石字已收入背包 · 任意键继续，按 G 可回看',touch:'掌心相对，十字亮起',legend:'先祖传说 · 任意键继续，稍后自动返回',return:'石墙静下来了',end:'石廊终点 · E 折返'};
 if(mode!=='walk')return story[mode];
 if(gateEvent())return {cross:'按 E 检查石刻图腾',pulse:'按 Q 点亮胸前十字，靠近浮石让它显现',tile:'靠近自动收起欧甘石牌',flower:'按 E 拾起落花',slot:missingText()?'还缺'+missingText()+'，按 E 查看线索':'按 E 翻看背包里的石牌'}[gateEvent()];
 if(on===4)return gate.open?'向左穿过石门':'向左走到石门前';
 if(on>=0)return '走到左沿，按住 ← 和空格跳，下一块会在靠近时出现';
 if(touchable())return fragment?'按 E 重看石墙记忆':'按 E 触摸石刻，获得先祖记忆碎片';
 if(gate.lit)return x>31.95?'回图腾旁原地起跳，再向左上方跳':x>=28?(gate.bag.includes(1)?'原地跳上第一块浮石':'先拿右侧石牌，再回到图腾旁起跳'):'向右回到图腾旁，靠近后第一块浮石会再现';

 if(x>=27.5)return gate.checked?'回到发金光的图腾旁，按 Q':'靠近十字图腾，按 E 检查';
 if(x<8&&!gate.flower)return '沿斜坡向右，看看地上那一点红色';
 return x<20?'向右走，看看墙上的两个人':'继续向右寻找石刻图腾'
}

function bookArt(){
 rect(0,0,1600,900,'#010b11bc');
 c.save();c.translate(800,450);
 function box(x,y,w,h,bg,line){rect(x,y,w,h,bg);c.strokeStyle=line;c.lineWidth=2;c.strokeRect(x,y,w,h)}
 box(-494,-337,988,674,'#132829f7','#c1a875');
 box(-483,-326,966,652,'#192e2c','#5d6850');
 text('The missing letters',0,-249,51);
 const i=gate.placed.length;
 answer.forEach((k,j)=>{
  c.save();c.translate((j-1)*148,-147);c.scale(1.9,1.9);
  glyph(0,0,k,j<i,j>=i);c.restore();
  if(j===i)rect((j-1)*148-49,-73,98,3,'#f3cb75')
 });
 const need=missingItems();
 text(need.length?'Find '+need[0]+' first.':'Match the next cut in the stone.',0,-28,27);
 c.save();c.scale(1-flip*1.65,1);
 box(-144,-3,288,169,'#d6c49a','#f0dcaf');box(-137,4,274,155,'#cbbc98','#776a51');
 const k=gate.bag[leaf];
 if(k&&!gate.placed.includes(k)){c.save();c.translate(0,80);c.scale(2,2);glyph(0,0,k,true);c.restore()}
 else text(k?'Placed':'Empty',0,93,31,'#352c20');
 c.restore();
 text('‹',-237,109,86);text('›',237,109,86);
 text((k?leaf+1:0)+' / '+gate.bag.length,0,209,26);
 const missing=stones.find(([p,n,t])=>!gate.bag.includes(t));
 text(hint||(!gate.flower?'Look near the entrance.':!fragment?'Touch the carving of the two friends.':missing?['Look beyond the carving.','Search the second floating stone.','Search the third floating stone.'][stones.indexOf(missing)]:'All three stones found.'),0,255,28,'#edc884');
 text(need.length?'Esc   ·   Return to the corridor':'←  →   Turn page         E   Place         Esc   Leave',0,301,24);
 c.restore()
}
function glyph(px,py,k,active=false,slot=false){
 c.save();c.translate(px,py);
 const outline='M-22 -30 L14 -32 L25 -22 L24 27 L18 33 L-22 32 L-26 19 Z';
 if(!slot){stoneFace(k,active);c.restore();return}
 stroke(outline,"#bdac86",3,"#0b1519");
 const ink=active?'#fff0b4':slot?'#949480':'#e2cf99';
 stroke('M-26 0H25',ink,3);
 for(let j=0;j<k;j++){let a=(j-(k-1)/2)*9;stroke('M'+a+' 0v'+(k===2?-19:19),ink,3.4)}
 c.restore()
}

function gateArt(X){
 carving(X);if(!gate.lit&&!surveying())return
 const px=X(3.3),h=floor-8.3*unit;
 if(px>-220){
 c.save();c.translate(px,h);
 rect(-90,-350,199,356,'#050d12');
 if(gate.slide>0){c.save();c.globalAlpha=gate.slide;
 let beam=c.createLinearGradient(-89,0,90,0);beam.addColorStop(0,'#365546');beam.addColorStop(.48,'#ffecac');beam.addColorStop(.62,'#cac480');beam.addColorStop(1,'#376254');rect(-89,-312,180,310,beam);
 ivy(47,-304,137,1,220);ivy(-53,-315,88,1,126);halo(0,-64,202,'#fff0ac83');c.restore()}
 for(let k of [-1,1]){
 c.save();c.scale(k,1);
 stroke('M88 0L93 -203 L83 -326 L136 -345 L145 -179 L131 -57L141 0 Z','#0b1719',4,'#283a40');
 stroke('M92 -316L104 -186 L97 -69 L106 -5 M103 -187L135 -201 M100 -58 L130 -78','#506362',3);
 c.restore()}
 ivy(-108,-350,295,1,262);
 // Paint the moving stone and inlays over both jambs, beneath the lintel.
 c.save();c.translate(-281*ease(gate.slide),0);
 c.drawImage(images.door,-138,-379,276,385);
 stroke('M-92 -186H93',gate.open?'#fff2b1':'#d6bf86',3);
 answer.forEach((k,i)=>glyph((i-1)*58,-186,k,i<gate.placed.length,i>=gate.placed.length));
 c.restore();
 stroke('M-163 -302 L-175 -354 L-96 -376 L54 -365 L165 -379 L158 -312 L55 -300L-48 -307Z','#0b1719',6,'#344748');
 stroke('M-159 -349L-94 -369L55 -360L159 -374 M-89 -307L-59 -330L-59 -347','#627470',3);
 if(typeof kitHeader==="function")kitHeader();
 ivy(119,-357,232,-1,78);ivy(-63,-351,88,1,991);
 
 
 c.restore();

 }
 for(let j=0;j<5;j++){
 const [l,r,hgt]=ledges[j],t=surveying()?(j<4?flashPath():0):active(j)?1:0;
 if(!t)continue;
 const pad=j===4?1.9:0,u=X(l-pad),w=(r-l+pad)*unit,y0=floor-hgt*unit;
 if(u+w<0||u>1600)continue;
 c.save();c.globalAlpha=t;c.translate(u,y0);
 if(j<4){drawGoldBoard(j,w);c.restore();continue}
 c.drawImage(slate,450,567,1043,216,-6,-8,w+11,j===4?110:76);
 stroke('M5 10 Q'+w*.43+' -6 '+w*.88+' 12','#93ccbd99',1.8);
 if(j===4){c.drawImage(slate,1505,464,1004,267,-29,43,462+pad*unit,119);c.drawImage(slate,1505,464,1004,267,399+pad*unit,46,306,89)}
 
 ivy(w*.84,32,44+26*j,1,22+21*j);if(j>0)ivy(w*.16,27,30+18*j,1,45+j);
 c.restore()
 }
 for(let [pos,i,k] of stones){
 if(!active(i)||gate.bag.includes(k))continue;
 const tx=X(pos),ty=floor-(i<0?ground(pos):ledges[i][2])*unit;
 if(tx< -70||tx>1670)continue;
 const up=i===on?ease((1.5-Math.abs(pos-x))/1.3):0;let Y=ty-(i<0?44:95+10*Math.sin(now*2.2+k))-up*(i<0?178:134);halo(tx,Y,83,'#ecb5538a');c.save();c.translate(tx,Y);c.rotate(i<0?-.13:.035*Math.sin(now*2));glyph(0,0,k,true);c.restore()
 }
}
function gateCaption(){
 if(book){bookArt();return}
 if(surveying()){if(flashPath()>.65)kitHint('Watch the stones.');return}
 const msg={flower:'E   Pick up the flower',cross:'E   Examine the carving',pulse:'Q   Light the iron cross',slot:'E   Read the inscription'}[gateEvent()];
 if(msg)kitHint(msg);
 else if(touchable())kitHint(fragment?'E   Touch the stone again':'E   Touch the stone');
 else if(gate.flash>0)kitHint('Ogham Stone   ·   G   Satchel');
 else if(gate.lit&&x>=28&&grounded&&on<0&&!gate.bag.includes(1))kitHint(x>stones[0][0]?'A stone glimmers to the left.':'A stone glimmers to the right.');
 else if(gate.lit&&x>=28&&grounded&&on<0&&active(0))kitHint('Space   Jump onto the stones');
 else if((gate.lit||gate.flower||fragment)&&notice<=0&&(gate.flower||x<=3.6||x>=7.7))kitHint('Flower  '+Number(gate.flower)+'/1     Memory  '+Number(fragment)+'/1     G   ·   Stones  '+gate.bag.length+'/3     Available  '+(gate.bag.length-gate.placed.length),true)
}

let roof;
function ivy(px,py,height,k,seed){
 if(typeof drawKitIvy==="function")return drawKitIvy(px,py,height,k,seed);
 let rnd=()=>((seed=seed*16807%2147483647)/2147483647);
 c.save();c.translate(px,py);c.scale(k,1);
 for(let i=0;i<4;i++){
  let ox=rnd()*50-25,oy=0,H=height*(i===0?1:.25+.69*rnd()),d='M'+ox+' 0';
  while(oy<H){
   oy+=10+rnd()*14;ox+=rnd()*17-8;d+=' L'+ox+' '+oy;
   c.save();c.translate(ox,oy);c.rotate((.32+.83*rnd())*(rnd()>.5?1:-1));
   const s=(.35+rnd()*.74)*(1-.56*oy/H);c.scale(s,s);
   stroke('M0 0Q-11 -3 -10 7L-14 12L-7 11L0 26L6 12L13 13L10 7Q9 -4 0 0Z','#0c2322',1.6,['#21493d','#335f4c','#142e26','#507253'][Math.floor(rnd()*4)]);
   stroke('M0 0L0 17L-4 9','#91b77b87',1.8);c.restore()
  }
  stroke(d,'#122f27',i?1.4:3.5)
 }
 c.restore()
}
function upperWall(cam){
 if(!roof){
  roof=layer(3200,1040);const g=roof.getContext('2d');
  g.drawImage(back,0,0,3200,1040);
  const hue=g.createLinearGradient(0,0,3200,640);
  hue.addColorStop(0,'#03494496');hue.addColorStop(.53,'#10505070');hue.addColorStop(1,'#11222a48');g.fillStyle=hue;g.fillRect(0,0,3200,1040);
  const fade=g.createLinearGradient(0,530,0,994);
  fade.addColorStop(0,'black');fade.addColorStop(1,'transparent');g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(0,0,3200,1040)
 }
 c.drawImage(roof,-cam*unit,-810);
 if(typeof drawKitGallery==="function")drawKitGallery(cam);
 if(eye>1){
  for(let i=0;i<23;i++){
   const p=49+i*128+Math.cos(i*36)*52-cam*unit;
   if(p<-100||p>1700)continue;
   ivy(p,-720,106+(1-i/25)*245*Math.abs(Math.cos(i*2.3)),1,29+i*47)
  }
 }
}
