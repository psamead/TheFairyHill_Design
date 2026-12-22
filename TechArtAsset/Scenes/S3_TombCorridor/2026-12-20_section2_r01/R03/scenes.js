// R03. Art studies only. Replace the plates when individual Midjourney renders arrive.
let frozen=null;
const lightDir='../../../../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/';
const images={flower:pic('R03/bloom_study.png'),mediator:pic('R03/left_study.png'),friend:pic('R03/right_study.png'),
 meadow:pic('../../../../MJ_ref/Slideshow/Iron_Pulse_Memory_v1/01_meadow_duo.png'),
 arc:pic(lightDir+'01b_Arc_cyan_v1.png'),ring:pic(lightDir+'01b_Ring_cyan_v1.png'),star:pic(lightDir+'01b_Star_cyan_v1.png')};
const icons=[];
function initIcons(){
 for(let k=1;k<=3;k++){
  const tile=layer(308,390),g=tile.getContext('2d');
  g.translate(154,195);g.scale(4.3,4.3);g.lineJoin='round';
  const outline=new Path2D('M-30 -34 L-23 -40 L19 -39 L30 -29 L29 32 L24 39 L-20 40 L-30 30Z');
  g.save();g.clip(outline);
  g.drawImage(study.fixed,2030+115*(k-2),389+k*57,254,329,-30,-40,60,80);
  const shade=g.createLinearGradient(-25,-35,20,36);shade.addColorStop(0,'#0c292975');shade.addColorStop(1,'#031519e1');g.fillStyle=shade;g.fillRect(-34,-41,68,82);
  g.restore();g.strokeStyle='#0d1619';g.lineWidth=4;g.stroke(outline);
  g.strokeStyle='#ddbb78';g.lineWidth=2;g.stroke(outline);
  g.save();g.scale(.88,.91);g.lineWidth=.62;g.strokeStyle='#efda9e';g.stroke(outline);g.restore();
  let d='M-25 0H25';for(let n=0;n<k;n++)d+='M'+(n-(k-1)/2)*10+' 0v'+(k===2?-20:20);
  const cuts=new Path2D(d);g.strokeStyle='#101b1b';g.lineWidth=6;g.stroke(cuts);
  g.strokeStyle='#ffe3a2';g.lineWidth=3.4;g.shadowColor='#ffbd63';g.shadowBlur=9;g.stroke(cuts);
  icons[k]=tile;
 }
}
function stoneFace(k,active){
 if(active){c.shadowColor='#ffcb69';c.shadowBlur=13}
 c.drawImage(icons[k],-36,-45,72,90)
}
function fallenFlower(px,py){
 c.save();c.translate(px,py-21);halo(0,0,74,'#f2c66466');c.rotate(-.38);
 c.drawImage(images.flower,-25,-24,50,48);c.restore()
}
function cross(x,y,scale,ink){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const d='M-3 -22L0 -26L3 -22L2 -3L15 -3L18 0L15 3L2 2L3 35L0 39L-3 35L-2 2L-15 3L-18 0L-15 -3L-2 -3Z';
 stroke(d,'#121d1d',3,ink);stroke('M-15 0H15 M0 -22V34',ink,1.2);c.restore()
}
function carving(X){
 const px=X(31.65),py=floor-ground(31.65)*unit;
 if(px< -160||px>1760)return;
 const wave=.5+.5*Math.sin(5.3*(now-gate.inspectionTime));
 c.save();c.translate(px,py-1);
 const shape='M-86 1L-79 -40L-69 -139L-48 -168L33 -176L67 -144L81 -24L89 1Z';
 c.save();c.shadowColor='#000d';c.shadowBlur=25;stroke(shape,'#090f10',6,'#213433');c.restore();
 c.save();c.clip(new Path2D(shape));c.drawImage(study.fixed,1970,445,536,551,-97,-180,195,190);
 const shade=c.createLinearGradient(0,-167,0,0);shade.addColorStop(0,'#14282962');shade.addColorStop(1,'#051114d8');
 rect(-95,-185,190,190,shade);c.restore();
 stroke('M-76 -42L-66 -136L-47 -165L30 -172 M-47 -165L-33 -152L-38 -141M82 -18L61 -26L53 -46','#92a199',2);
 c.translate(0,-94);
 const hue=!gate.checked?'#aaa988':gate.lit?'#8abbbb':'#ffdf86';
 c.save();c.beginPath();c.arc(0,0,48,0,Math.PI*2);c.strokeStyle='#091818';c.lineWidth=7;c.stroke();c.strokeStyle=hue;c.lineWidth=1.7;c.stroke();
 for(let i=0;i<3;i++){c.rotate(Math.PI*2/3);stroke('M0 -52 Q-11 -63 1 -71 C15 -73 12 -55 3 -60 Q-1 -64 4 -66',hue,2)}
 c.restore();
 if(gate.checked&&!gate.lit){c.shadowColor='#ffe07a';c.shadowBlur=19;halo(0,0,85+22*wave,'#ffc05899')}
 cross(0,0,1.05,hue);
 if(gate.checked&&!gate.lit){
  c.globalAlpha=.34+wave*.66;
  stroke('M0 -34L4 -4L31 0L4 4L0 36L-4 4L-31 0L-4 -4Z','#ffe8a7',1,'#fff3bb');
  halo(0,0,31,'#fffbd9')
 }
 c.restore()
}
function chest(px,py){
 const a=px+dir*17,b=py-102,s=.5+.5*Math.sin(now*3.6);
 c.save();c.globalCompositeOperation='lighter';
 c.save();c.translate(a,b);c.rotate(-dir*.16);c.scale(1.8,.85);
 halo(dir*98,0,174,'#4faee02b');halo(dir*156,-14,149,'#70cbff1a');c.restore();
 halo(a,b,55+21*s,'#24b8ff66');c.globalAlpha=.36+.4*s;c.drawImage(images.star,a-31,b-31,62,62);c.restore();
 cross(a,b,.27,'#a9ecff');halo(a,b,15,'#bffbff');
}
function drawCarvedFriends(){
 const t=mode==='touch'?ease((elapsed-.32)/.98):mode==='walk'&&study.view==='walk'?0:1;
 const art=kitImages[5],dx=-233,dy=-168,w=398,h=321;
 // Only the carved forearms move. Keep the original linework at contact.
 if(t<1){
   c.save();c.translate(dx,dy);c.scale(w/1280,h/1032);c.translate(408,285);
   const mask=new Path2D();mask.rect(-410,-288,1300,1040);
   mask.moveTo(207,180);mask.lineTo(378,191);mask.lineTo(408,266);mask.lineTo(450,325);mask.lineTo(442,397);mask.lineTo(201,396);mask.closePath();
   c.save();c.clip(mask,'evenodd');c.drawImage(art,-408,-285);c.restore();
   const q=1-t;
   // The fingertips meet above the spiral. Separate pale lips sit under the dark cuts.
   const L=352-57*q,R=325+58*q;
   const paths=[
    'M207 207 Q253 264 '+(L-47)+' 288 L'+(L-22)+' 280 L'+(L-8)+' 282 Q'+(L+7)+' 283 '+(L-12)+' 294 L'+(L+9)+' 312 Q'+(L+22)+' 326 '+(L+2)+' 336 L'+(L-17)+' 339 L'+(L-38)+' 324 Q245 313 203 285',
    'M419 266 Q395 286 '+(R+36)+' 285 L'+(R+16)+' 275 Q'+(R-8)+' 275 '+(R+9)+' 289 L'+(R-6)+' 309 Q'+(R-15)+' 325 '+(R+4)+' 328 L'+(R+29)+' 320 Q413 312 439 303'
   ];
   c.globalAlpha=1-ease((t-.85)/.15);
   for(const d of paths){c.save();c.translate(3,4);stroke(d,'#dbdabc99',7);c.restore();stroke(d,'#0b1916',8)}
   c.restore();
   if(t>.85){c.save();c.globalAlpha=ease((t-.85)/.15);c.drawImage(art,dx,dy,w,h);c.restore()}
 }else c.drawImage(art,dx,dy,w,h);
 if(mode==='touch'){
   for(let sign of [-1,1])halo(sign*18*(1-t),12,28,'#bcffffad');
   halo(0,12-57*ease((elapsed-1.16)/.34),21,'#bcffffc9')
 }
 cross(0,-45,1,mode==='touch'&&elapsed>1.38?'#e6ffff':'#c1c3a3')
}
function pulseFX(x,y,t){
 if(t<0)return;
 c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
 const progress=(a,b)=>ease((t-a)/(b-a));
 function fx(tex,s,opacity,r=0){if(opacity<=0)return;c.save();c.globalAlpha=clamp(opacity);c.rotate(r);const side=346*s;c.drawImage(tex,-side/2,-side/2,side,side);c.restore()}
 halo(0,0,102,'#73ebff60');
 fx(images.arc,.6+progress(.92,1.4),progress(.92,1.05)*(1-progress(1.14,1.4)));
 fx(images.ring,.45+.85*progress(1,1.23)+5.6*progress(1.23,1.96),progress(1,1.17)*(1-progress(1.61,1.98))*.73);
 fx(images.star,.42+.58*progress(.24,.5)-.39*progress(.5,.72)+.39*progress(.72,.98)+7.6*progress(.98,1.96),progress(.24,.49)*(1-.56*progress(.49,.72)+.56*progress(.72,.98)),Math.PI/6*progress(.98,1.96));c.restore();
 c.save();c.globalAlpha=progress(1.63,2.16);rect(0,0,1600,900,'white');c.restore()
}
function slideHint(){text('ANY KEY - NEXT · ESC - SKIP',1553,854,19,'#efe3c2','right')}
function drawCard(){
 c.save();c.filter='blur(10px)';c.drawImage(frozen,-20,-12,1640,924);c.restore();
 rect(0,0,1600,900,'#020907bd');
 c.save();c.strokeStyle='#d3b474';c.lineWidth=2;c.strokeRect(397,232,806,434);c.lineWidth=1;c.strokeRect(402,237,796,424);
 for(let x of [397,1203])for(let y of [232,666]){c.save();c.translate(x,y);c.rotate(.785);rect(-4,-4,8,8,'#0d1616');c.strokeRect(-4,-4,8,8);c.restore()}
 if(mode==='flower'){
  halo(800,453,235,'#fdac5947');c.drawImage(images.flower,612,275,365,350);
  text('Could this be yours, Oisín?',800,761,41)
 }else{
  halo(800,452,245,'#7acfda35');c.drawImage(icons[gate.card],666,277,268,340);
  text('Ogham Stone',800,737,44);text(['','One cut below the line.','Two cuts above the line.','Three cuts below the line.'][gate.card],800,791,29,'#e2c584')
 }
 c.restore();slideHint()
}
function field(showHint=true){
 c.drawImage(images.meadow,0,0,1600,900);
 const dark=c.createLinearGradient(0,638,0,900);dark.addColorStop(0,'#22151100');dark.addColorStop(1,'#140e0be6');rect(0,638,1600,262,dark);
 text('You wore a whole crown of them.',800,798,43);if(showHint)slideHint()
}
function legend(){
 c.save();c.drawImage(kitImages[6],0,0,1660,682,0,0,1600,900);
 rect(0,0,1600,900,'#0b2225a8');
 halo(657,492,625,'#ffe6ae80');
 c.fillStyle='#111f20';c.fillRect(0,763,1600,137);c.drawImage(kitImages[0],-85,686,1840,583);
 c.shadowColor='#001516';c.shadowBlur=18;
 c.drawImage(images.mediator,338,137,360,630);c.drawImage(images.friend,653,135,370,632);c.shadowBlur=0;
 halo(675,392,66,'#ffe0a682');
 text('Two friends stood here',1060,386,35,'#fff0c7','left');text('long before us.',1060,433,35,'#fff0c7','left');
 c.globalAlpha=1-ease(elapsed/.6);rect(0,0,1600,900,'white');c.restore();slideHint()
}
