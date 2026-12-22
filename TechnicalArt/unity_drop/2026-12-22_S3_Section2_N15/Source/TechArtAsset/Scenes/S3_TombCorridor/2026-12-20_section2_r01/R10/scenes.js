// R05 · the two memory sequences have separate timelines.
let frozen=null,exitPlate=null;
const lightDir='../../../../MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/';
const options09=new URLSearchParams(location.search),mjField=options09.get('meadow')==='mj';
const images={wash12:pic('R04/N12/S3_2_N12_cross_wash_v1.png'),cross10:pic('R04/N10/S3_2_N10_cross_v1.png'),pair4:pic('R04/N08/A_U4_B_U2_v2.png'),pair1:pic('R04/N08/A_U1_B_U2_v2.png'),igen:pic('R04/N08/S3_2_N08_AU4_BU2_ink_v1.png'),totem:pic('R04/J_study.png'),tile:pic('R04/K_study.png'),flower:pic('R05/Flower_v2.png'),mediator:pic('R04/left_wash.png'),friend:pic('R04/right_wash.png'),lineL:pic('R04/left_lines.png'),lineR:pic('R04/right_lines.png'),
 charge:pic('R08/J1_charge_v1.png'),reveal:pic('R08/J2_pulse_v1.png'),
 meadow:pic(mjField?root+'Section2_R01/S3_section2_M_meadow_r05_U3_download_v1.png':'R05/Meadow_v2.png'),door:pic(root+'Section2_R01/S3_section2_D_slab_r05_U2_download_v1.png'),iron:pic('../../../UI/Satchel/IronCross_BrokenCord.png'),
 arc:pic(lightDir+'01b_Arc_cyan_v1.png'),ring:pic(lightDir+'01b_Ring_cyan_v1.png'),star:pic(lightDir+'01b_Star_cyan_v1.png')};
const icons=[];
function initIcons(){
 for(let k=1;k<=3;k++){
  const tile=layer(308,390),g=tile.getContext('2d');
  g.translate(154,195);g.scale(4.3,4.3);g.lineJoin='round';
  const outline=new Path2D('M-30 -34 L-23 -40 L19 -39 L30 -29 L29 32 L24 39 L-20 40 L-30 30Z');
  g.save();g.clip(outline);
  g.drawImage(images.tile,150,135,890,1300,-31,-41,62,82);
  const shade=g.createLinearGradient(-25,-35,20,36);shade.addColorStop(0,'#0c292975');shade.addColorStop(1,'#031519ac');g.fillStyle=shade;g.fillRect(-34,-41,68,82);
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
 c.drawImage(images.flower,-28,-27,56,54);c.restore();goldGlint(px,py-22)
}
function cross(x,y,scale,ink){
 c.save();c.translate(x,y);c.scale(scale,scale);
 const d='M-3 -22L0 -26L3 -22L2 -3L15 -3L18 0L15 3L2 2L3 35L0 39L-3 35L-2 2L-15 3L-18 0L-15 -3L-2 -3Z';
 stroke(d,'#121d1d',3,ink);stroke('M-15 0H15 M0 -22V34',ink,1.2);c.restore()
}
function carving(X){
 const px=X(32.91),py=floor-ground(32.91)*unit;
 if(px< -160||px>1760)return;
 const wave=.5+.5*Math.sin(5.3*(now-gate.inspectionTime));
 c.save();c.translate(px,py-1);
 c.save();c.shadowColor='#010a0ec0';c.shadowBlur=16;
 c.drawImage(images.totem,-96,-212,192,221);c.restore();
 c.save();c.translate(-6,-99);c.rotate(.035);
 const hue=gate.checked?'#ffdf86':'#7d9180';
 c.save();c.globalAlpha=gate.checked?.93:.62;
 c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.strokeStyle=hue;c.lineWidth=1.45;c.stroke();
 c.restore();
 if(gate.lit){halo(0,0,69+8*wave,'#ffb94272');c.shadowColor='#ffbf49';c.shadowBlur=9}
 if(gate.checked&&!gate.lit){c.shadowColor='#ffe07a';c.shadowBlur=19;halo(0,0,85+22*wave,'#ffc05899')}
 cross(0,0,1.14,hue);
 if(gate.checked&&!gate.lit){
  c.globalAlpha=.34+wave*.66;
  stroke('M0 -34L4 -4L31 0L4 4L0 36L-4 4L-31 0L-4 -4Z','#ffe8a7',1,'#fff3bb');
  halo(0,0,31,'#fffbd9')
 }
 c.restore();c.restore()
}
function chest(px,py){
 const a=px+dir*17,b=py-102,s=.5+.5*Math.sin(now*3.6);
 c.save();c.globalCompositeOperation='lighter';
 c.save();c.translate(a,b);c.rotate(-dir*.16);c.scale(1.8,.85);
 halo(dir*98,0,174,'#ffc55d18');halo(dir*156,-14,149,'#ffdc810c');c.restore();
 halo(a,b,49+18*s,'#ffbd4d60');halo(a,b,20,'#ffefa257');c.restore();
 const w=17.5*images.iron.width/images.iron.height;
 c.drawImage(images.iron,a-w*.5,b-8.75,w,17.5);halo(a,b+1,5,'#fff9c0');
}
function drawCarvedFriends(){
 // Leave negative space between open palms, including in all close-ups.
 c.save();c.translate(-233,-168);c.scale(398/1280,321/1032);
 const mask=new Path2D();mask.rect(0,0,1280,1032);
 mask.moveTo(584,444);mask.lineTo(817,447);mask.lineTo(887,543);mask.lineTo(858,602);mask.lineTo(842,671);mask.lineTo(610,667);mask.lineTo(564,590);mask.closePath();
 c.save();c.clip(mask,'evenodd');c.drawImage(kitImages[5],0,0);c.restore();
 const paths=[
 'M585 457 Q616 493 653 501 L643 566 Q600 560 564 544',
 'M653 502 Q660 512 659 529 L650 566 L641 566',
 'M655 504 L678 495 Q686 476 687 454 Q687 442 695 448 L703 475 L711 466 Q718 466 713 478 L701 509 L660 536',
 'M879 600 Q851 580 810 531 L831 490 L859 496',
 'M831 491 Q813 494 800 488 L793 448 Q789 439 785 450 L782 472 L774 464 Q767 463 772 480 L781 508 L812 528',
 'M821 511 Q845 542 882 580'
 ];
 for(const d of paths){c.save();c.translate(3,4);stroke(d,'#dbdabc91',6);c.restore();stroke(d,'#0b1916',8)}
 c.restore();
 cross(0,-45,1,mode==='touch'&&elapsed>1.38?'#e6ffff':'#c1c3a3');
 if(mode==='touch')halo(0,-45,55,'#bcffffaa')
}
function slideHint(pale=false){
 const hint='ANY KEY - NEXT · ESC - SKIP';
 if(!pale){text(hint,1553,866,20*5/6,'#efe3c2','right');return}
 c.save();c.font=(20*5/6)+'px Fondamento,Georgia,serif';c.textAlign='right';c.textBaseline='alphabetic';
 c.strokeStyle='#795846';c.lineWidth=1.3;c.lineJoin='round';c.strokeText(hint,1553,866);
 c.fillStyle='#f1c1a2';c.fillText(hint,1553,866);c.restore()
}
const cutsText=['','One cut below the line.','Two cuts above the line.','Three cuts below the line.'];
function drawCard(){
 c.save();c.filter='blur(10px)';c.drawImage(frozen,-20,-12,1640,924);c.restore();
 rect(0,0,1600,900,'#020907bd');
 c.save();c.strokeStyle='#d3b474';c.lineWidth=2;c.strokeRect(397,232,806,434);c.lineWidth=1;c.strokeRect(402,237,796,424);
 for(let x of [397,1203])for(let y of [232,666]){c.save();c.translate(x,y);c.rotate(.785);rect(-4,-4,8,8,'#0d1616');c.strokeRect(-4,-4,8,8);c.restore()}
 // ForestPath acquisition TMP: reference height 1080, y = -378 / -498.
 const fs=44*5/6, sub=40*5/6, baseline=763;
 if(mode==='flower'){
  halo(800,453,235,'#fdac5947');c.drawImage(images.flower,590,249,420,403);
  text('Could this be yours, Oisín?',800,baseline,fs)
 }else{
  halo(800,452,245,'#7acfda35');c.drawImage(icons[gate.card],666,277,268,340);
  const title='Ogham Stone - ', desc=cutsText[gate.card];
  function width(msg,size){c.font=size+'px Fondamento, Georgia, serif';return c.measureText(msg).width}
  const a=width(title,fs),b=width(desc,sub),left=800-(a+b)/2;
  text(title,left,baseline,fs,'#efe3c2','left');
  text(desc,left+a,baseline,sub,'#debd79','left')
 }
 text('ANY KEY - NEXT · ESC - SKIP',800,866,23*5/6);
 c.restore()
}
function field(showHint=true){
 const w=900*images.meadow.naturalWidth/images.meadow.naturalHeight; c.drawImage(images.meadow,(1600-w)/2,0,w,900);
 const dark=c.createLinearGradient(0,638,0,900);dark.addColorStop(0,'#22151100');dark.addColorStop(1,'#140e0be6');rect(0,638,1600,262,dark);
 text('You wore a whole crown of them.',800,798,43);if(showHint)slideHint()
}
function blueStar(cx,cy,s){
 c.save();c.translate(cx,cy);c.scale(s,s);
 const glint=new Path2D('M0 -77 C2 -27 1 -14 7 -7 Q12 -3 36 0 Q12 2 7 7 C2 13 2 26 0 78 C-2 29 -2 14 -7 7 Q-12 3 -36 0 Q-12 -3 -7 -7 C-2 -12 -2 -26 0 -77Z');
 c.shadowColor='#19fbff';c.shadowBlur=13;c.fillStyle='#01e8fa';c.strokeStyle='#28f7ff';c.lineWidth=1.35;c.fill(glint);c.stroke(glint);
 c.shadowBlur=4;c.scale(.52,.63);c.fillStyle='#a3ffff';c.fill(glint);
 c.restore()
}
// Reuse the animation curves of MJ_ref/Slideshow/S3_Corridor_v1/01b_pulse_v1/pulse.cjs.
// The permanent N11 image contains only the flat brush wash. The core lives on this timeline.
function palmPulse(x,y,t){
 if(t<0 || t>=2.7)return;
 const u=(a,b)=>ease((t-a)/(b-a));
 const first=u(.24,.50)-u(.50,.72),second=u(.72,.98),expand=u(.98,1.96);
 const size=.08+.69*first+.10*u(.50,.72)+.82*second+7.60*expand;
 const rot=-14+11*u(.24,.72)+19*u(.72,1.96);
 const flash=first+.20*u(.50,.72)+.80*second;
 c.save();c.translate(x,y);c.globalCompositeOperation='source-over';
 function sprite(tex,scale,alpha,angle){
   if(alpha<=0)return;
   const d=1280*900/3264*scale;
   c.save();c.rotate(angle*Math.PI/180);c.globalAlpha=clamp(alpha)*(1-u(1.96,2.70));
   c.drawImage(tex,-d/2,-d/2,d,d);c.restore()
 }
 // The chest illustration used a fixed white core. Here it disappears with the pulse.
 const glow=u(0,.23);
 if(glow>0){
   c.save();c.globalAlpha=glow*(1-u(1.93,2.7));
   const r=55+12*flash, g=c.createRadialGradient(0,0,0,0,0,r);
   g.addColorStop(0,'#ffffff');g.addColorStop(.12,'#f6ffff');g.addColorStop(.23,'#47d5fff2');
   g.addColorStop(.45,'#16baff83');g.addColorStop(1,'#3ad1ff00');
   c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore();
 }
 sprite(images.arc,.38+1.15*u(.92,1.15)+1.57*u(1.15,1.40),u(.92,1.11)*(1-u(1.17,1.40)),rot+15);
 sprite(images.ring,.52+.78*u(1,1.23)+5.60*u(1.23,1.96)+.65*u(1.96,2.16),u(1,1.20)*.80,0);
 sprite(images.star,size,flash,rot);
 c.restore()
}
function palmCaption(cx){
 // 01b / FP03, 1920 x 1080 original. Canvas stroke is the gold-ink preview equivalent of TMP 0.12.
 c.save();c.scale(5/6,5/6);
 c.font='36px Fondamento,Georgia,serif';c.textAlign='center';c.textBaseline='alphabetic';c.lineJoin='round';
 c.fillStyle='#655642';c.strokeStyle='#F5CF80';c.lineWidth=1.4;
 for(const [s,y] of [['Two friends stood here',294],['long before us.',578]]){
   c.strokeText(s,cx*1.2,y);c.fillText(s,cx*1.2,y)
 }
 c.restore()
}
// N13: register the cross, captions and pulse on one axis, keeping both figures intact.
function drawPalmArtwork(a){
 const scale=828/1152, cx=cv.width/2, top=(cv.height-1152*scale)/2;
 c.drawImage(a,cx-884*scale,top,1792*scale,1152*scale);
 return {cx,cy:top+444*scale};
}
// 0.4 s white lead, blue point, star with reveal, final still, exit.
const palmEnd=.4+2.70, palmLeave=palmEnd+1, returnTime=.72;
function palmSlide(a,t){
 const u=t-.4;
 if(u<0)return;
 const visibility=ease((u-.24)/1.16);
 if(visibility>0){
   c.save();c.globalAlpha=visibility;
   drawPalmArtwork(a);c.restore()
 }
 palmPulse(800,36+444*828/1152,u); if(visibility>0){c.save();c.globalAlpha=visibility;palmCaption(800);slideHint(true);c.restore()}
}
function legend(preview=false){
 c.save();rect(0,0,1600,900,preview&&study.dark?'#101e29':'#fff');
 if(!preview || (study.pair==='wash12'&&!study.plain)){
   palmSlide(images.wash12,preview?(performance.now()-study.pulseStart)/1000:elapsed);
   c.restore();return
 }
 const t=preview?1:elapsed,breath=.5+.5*Math.sin(t*2.8);
 if(study.pair!=='oldInk'){
   rect(0,0,1600,900,'#fff');
   let a=images[study.pair],w=890*a.naturalWidth/a.naturalHeight;
   if(['wash12','cross10'].includes(study.pair)){
     drawPalmArtwork(a);
   }else c.drawImage(a,(cv.width-w)/2,5,w,890);
 }else{
 // A single light source between the open hands. The white field has no horizon.
 c.translate(cv.width/2-648,0);
 const cx=648,cy=396;
 function soft(r,tone){const grad=c.createRadialGradient(cx,cy,0,cx,cy,r);grad.addColorStop(0,tone);grad.addColorStop(1,tone.slice(0,7)+'00');rect(cx-r,cy-r,r*2,r*2,grad)}
 const inkOnly=preview&&study.ink; if(!inkOnly)soft(118,'#65ebff62');
 c.drawImage(inkOnly?images.lineL:images.mediator,221,112,398,696);
 c.drawImage(inkOnly?images.lineR:images.friend,676,112,404,690);
 if(inkOnly){c.restore();return}soft(64+8*breath,'#34dcff90');soft(29,'#00dfffea');blueStar(cx,cy,.94+.13*breath);
 c.beginPath();c.arc(cx,cy,3.5+breath,0,Math.PI*2);c.fillStyle='white';c.fill();
 }
 c.restore()
}
