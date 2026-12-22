const ledges=[[28.45,32.65,2.1],[22.45,26.65,3.65],[16.45,20.65,5.2],[10.45,14.65,6.75],[0,8.65,8.30]];
const stones=[[10.9,-1,1],[34.5,-1,3],[18.55,2,2]],answer=[2,1,3];
const gate={};
let on=-1,eye=0,book=false,leaf=0,hint='',flip=0;
function resetGate(){Object.assign(gate,{lit:false,rise:0,bag:[],placed:[],open:false,lift:0,flash:0});book=false;leaf=0;hint='';flip=0}
function active(i){return i===4||gate.rise>.85}
function tileHere(){return stones.find(([pos,i,k])=>i===on&&Math.abs(x-pos)<1.16&&!gate.bag.includes(k))}
function gateEvent(){
 if(!grounded||mode!=='walk')return '';
 if(tileHere())return 'tile';
 if(on===-1&&x>=29&&x<33.28&&!gate.lit)return 'cross';
 if(on===4&&x<5.8&&!gate.open)return 'slot';
 return ''
}
function tryGate(){
 const e=gateEvent();if(!e)return false;
 if(e==='cross'){gate.lit=true;cue(1)}
 if(e==='tile'){gate.bag.push(tileHere()[2]);gate.flash=1.3;cue(2)}
 if(e==='slot'){book=true;keys.clear();buffer=0;hint='';leaf=Math.max(0,gate.bag.findIndex(k=>!gate.placed.includes(k)));cue(0)}
 return true
}
function changePage(d){
 if(!gate.bag.length)return;
 leaf=(leaf+gate.bag.length+d)%gate.bag.length;flip=.18;hint='';cue(0)
}
function insert(){
 const k=gate.bag[leaf];
 if(!k||gate.placed.includes(k)){hint='That page is empty.';return}
 if(k!==answer[gate.placed.length]){hint='The cuts do not match.';return}
 gate.placed.push(k);cue(2);hint='';
 if(gate.placed.length===3){book=false;gate.open=true;cue(3);return}
 const next=gate.bag.findIndex(t=>!gate.placed.includes(t));if(next>=0)leaf=next;
}
function gateStatus(){
 if(book)return '左右翻页，E 嵌入下一格，Esc 暂离。已放好的石牌会保留';
 if(mode!=='walk')return '';
 if(gateEvent()==='tile')return '按 E 拾起地上的欧甘石牌';
 if(on===4)return gate.open?'向左穿过石门':'向左走到门前，按 E 翻看石牌';
 if(on>=0)return '走到浮石左边，按住 ← 和空格跳向上一块';
 if(x>32.65&&gate.lit)return '回到十字刻痕处，向上跳到第一块浮石';
 if(x>=29)return gate.lit?'从地面起跳，再向左逐级跳回石门':'走近十字刻痕，按 E 显出浮石';
 if(x>24.5)return '向右走，寻找石壁上的十字刻痕';
 return ''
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
 text('Match the next cut in the stone.',0,-28,27);
 c.save();c.scale(1-flip*1.65,1);
 box(-144,-3,288,169,'#d6c49a','#f0dcaf');box(-137,4,274,155,'#cbbc98','#776a51');
 const k=gate.bag[leaf];
 if(k&&!gate.placed.includes(k)){c.save();c.translate(0,80);c.scale(2,2);glyph(0,0,k,true);c.restore()}
 else text(k?'Placed':'Empty',0,93,31,'#352c20');
 c.restore();
 text('‹',-237,109,86);text('›',237,109,86);
 text((k?leaf+1:0)+' / '+gate.bag.length,0,209,26);
 const missing=stones.find(([p,n,t])=>!gate.bag.includes(t));
 text(hint||(missing?['Look by the slope.','Look beyond the cross.','Search the floating stones.'][stones.indexOf(missing)]:'All three stones found.'),0,255,28,'#edc884');
 text('←  →   Turn page         E   Place         Esc   Leave',0,301,24);
 c.restore()
}
function glyph(px,py,k,active=false,slot=false){
 c.save();c.translate(px,py);
 const outline='M-22 -30 L14 -32 L25 -22 L24 27 L18 33 L-22 32 L-26 19 Z';
 if(active){c.shadowColor='#f3cd81';c.shadowBlur=16}
 stroke(outline,slot?'#bdac86':'#1a2021',3,slot?'#0b1519':active?'#978363':'#626459');c.shadowBlur=0;
 stroke('M-22 -27L13 -29L21 -21',slot?'#5e5a47':'#c0baa0',2);
 const ink=active?'#fff0b4':slot?'#949480':'#e2cf99';
 stroke('M-26 0H25',ink,3);
 for(let j=0;j<k;j++){let a=(j-(k-1)/2)*9;stroke('M'+a+' 0v'+(k===2?-19:19),ink,3.4)}
 c.restore()
}

function gateArt(X){
 const px=X(3.3),h=floor-8.3*unit;
 if(px>-220){
 c.save();c.translate(px,h);
 rect(-90,-350,199,356,'#050d12');
 if(gate.lift>0){c.save();c.globalAlpha=gate.lift;
 let beam=c.createLinearGradient(-89,0,90,0);beam.addColorStop(0,'#365546');beam.addColorStop(.48,'#ffecac');beam.addColorStop(.62,'#cac480');beam.addColorStop(1,'#376254');rect(-89,-312,180,310,beam);
 ivy(47,-304,137,1,220);ivy(-53,-315,88,1,126);halo(0,-64,202,'#fff0ac83');c.restore()}
 c.save();c.beginPath();c.rect(-130,-345,256,350);c.clip();c.translate(0,-gate.lift*364);
 c.drawImage(back,1070,112,370,556,-105,-348,220,350);
 rect(-104,-347,215,349,'#10232aa6');
 stroke('M-93 -257 L-29 -277 L-6 -244 L49 -265 L98 -263 M-97 -93L-54 -82 L-9 -97L36 -57L89 -67 M-9 -97 L-31 -45 L-27 2','#111a1e',4);
 stroke('M-92 -186H93',gate.open?'#fff2b1':'#d6bf86',3);
 answer.forEach((k,i)=>glyph((i-1)*58,-186,k,i<gate.placed.length,i>=gate.placed.length));
 c.restore();
 for(let k of [-1,1]){
 c.save();c.scale(k,1);
 stroke('M88 0L93 -203 L83 -326 L136 -345 L145 -179 L131 -57L141 0 Z','#0b1719',4,'#283a40');
 stroke('M92 -316L104 -186 L97 -69 L106 -5 M103 -187L135 -201 M100 -58 L130 -78','#506362',3);
 c.restore()}
 stroke('M-163 -302 L-175 -354 L-96 -376 L54 -365 L165 -379 L158 -312 L55 -300L-48 -307Z','#0b1719',6,'#344748');
 stroke('M-159 -349L-94 -369L55 -360L159 -374 M-89 -307L-59 -330L-59 -347','#627470',3);
 if(typeof kitHeader==="function")kitHeader();
 ivy(-108,-350,295,1,262);ivy(119,-357,232,-1,78);ivy(-63,-351,88,1,991);
 if(!gate.open){c.save();c.shadowColor='#edc879';c.shadowBlur=17;rect(-87,-291,3,282,'#d5ad65');c.restore()}
 
 c.restore();

 }
 for(let j=0;j<5;j++){
 const [l,r,hgt]=ledges[j],t=j===4?1:clamp(gate.rise*2-j*.31);
 if(!t)continue;
 const u=X(l),w=(r-l)*unit,y0=floor-hgt*unit+(1-ease(t))*60;
 if(u+w<0||u>1600)continue;
 c.save();c.globalAlpha=t*(j===1||j===2?ease((eye-.1)/1.7):1);c.translate(u,y0);
 if(j<4)halo(w*.5,5,160,'#66beba50');

 if(j<4 && typeof drawKitBoard==="function"){drawKitBoard(j,w);c.restore();continue}
 c.drawImage(slate,450,567,1043,216,-6,-8,w+11,j===4?110:76);
 stroke('M5 10 Q'+w*.43+' -6 '+w*.88+' 12','#93ccbd99',1.8);
 if(j===4){c.drawImage(slate,1505,464,1004,267,-29,43,462,119);c.drawImage(slate,1505,464,1004,267,399,46,306,89)}
 
 ivy(w*.84,32,44+26*j,1,22+21*j);if(j>0)ivy(w*.16,27,30+18*j,1,45+j);
 c.restore()
 }
 for(let [pos,i,k] of stones){
 if(gate.bag.includes(k)||(i>=0&&(!active(i)||eye<1)))continue;
 const tx=X(pos),ty=floor-(i<0?ground(pos):ledges[i][2])*unit;
 if(tx< -70||tx>1670)continue;
 halo(tx,ty-40,83,'#ecb5538a');c.save();c.translate(tx,ty-39);c.rotate(-.22);glyph(0,0,k,true);c.restore()
 }
 if(!gate.lit||gate.rise<1){
 c.save();c.translate(X(31.1),floor-ground(31.1)*unit-65);halo(0,0,96,'#77dcd482');
 stroke('M0 -32 V32 M-20 -12H20','#edd69d',6);c.restore()
 }
}
function gateCaption(){
 const msg={cross:'E   ·   Raise the iron cross',tile:'E   ·   Pick up the stone',slot:'E   ·   Read the inscription'}[gateEvent()];
 if(msg && typeof kitHint==="function")kitHint(msg);
 else if(msg)text(msg,800,780,33);
 else if(gate.flash>0){if(typeof kitHint==='function')kitHint('Ogham stone   ·   G   Satchel');else text('A letter of the Compact.',800,771,32)}
 else if(gate.lit&&x>28&&grounded&&on<0)text('Space   ·   Jump',800,780,30);
 if(gate.bag.length){text('Ogham stones    '+gate.bag.length+' / 3',50,68,25,'#efe3c2','left')}
 if(book)bookArt()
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
