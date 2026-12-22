// R09 — share the two selected paintings between the E sequence and the standalone replay.
const chargeTime=3.6,revealTime=4.4;
const goldPlaying=()=>mode==='charge'||mode==='reveal';
let previewOnly=false,entryPlate=null,withShots=true,returningFromShots=false;
function beginGold(replay=false){
 previewOnly=replay;
 entryPlate=layer(1600,900);entryPlate.getContext('2d').drawImage(cv,0,0);
 keys.clear();buffer=speed=elapsed=0;
 mode='charge';ambient(.22);cue(1)
}
function advanceGold(){
 if(mode==='charge'){mode='reveal';elapsed=0;cue(3);return}
 if(previewOnly){exitGold();return}
 // Continue the same world-space pulse at the moment it expands.
 entryPlate=null;mode='resonance';elapsed=2.5;returningFromShots=true;
 keys.clear();ambient(.38);cue(3)
}
function exitGold(){
 if(!previewOnly){
  x=startX;y=eye=ground(x);
  gate.checked=true;gate.inspectionTime=now;dir=stoneFacing
 }
 keys.clear();buffer=elapsed=0;mode='walk';ambient(1);
 previewOnly=returningFromShots=false;entryPlate=null
}
document.getElementById('replayGold').onclick=()=>{beginGold(true);cv.focus()};
function drawGold(){
 const first=mode==='charge',t=elapsed;
 c.save();
 c.drawImage(first?images.charge:images.reveal,0,0,1600,900);
 const k=first?ease((t-3.22)/.38):1-ease(t/.38);
 if(first){
  // Register the highlights to the two crossbars in J1.
  const p=ease((t-.48)/1.32),ax=617,ay=553,bx=1286,by=352;
  goldSpark(ax,ay,36,.12,ease(t/.5)*(1-ease((t-1.42)/.7))*.8);
  if(p>0&&p<1)goldSpark(ax+(bx-ax)*p,ay+(by-ay)*p,16,0,Math.sin(p*Math.PI));
  goldSpark(bx,by,38+67*ease((t-2.65)/.64),-.04,ease((t-1.71)/.48)*.87);
 }else{
  // J2 already has four lit rims. Leave the spaces between them dark.
  const sx=1371,sy=635,p=clamp((t-.27)/2.36);
  goldSpark(sx,sy,186,0,.56*Math.sin(Math.PI*ease(t/1.65)));
  if(p>0&&p<1){
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.64*Math.sin(Math.PI*p);
   c.beginPath();c.arc(sx,sy,24+1500*(1-(1-p)**1.33),0,Math.PI*2);
   c.lineWidth=2;c.strokeStyle='#ffce6d';c.shadowColor='#ffb232';c.shadowBlur=15;c.stroke();c.restore()
  }
 }
 if(k)rect(0,0,1600,900,'rgba(255,237,186,'+k+')');
 if(t>.4&&k<.15&&(first||t<4)){
  c.save();c.globalAlpha=ease((t-.4)/.24)*(1-ease((t-(first?3:3.72))/.26));
  const shade=c.createLinearGradient(0,640,0,900);
  shade.addColorStop(0,'#020b1000');shade.addColorStop(1,'#020b1099');rect(0,640,1600,260,shade);
  if(first)text('My cross lit the carving.',805,787,45*5/6);
  else text('Four stones lit a path through the air.',503,787,45*5/6);
  slideHint();c.restore()
 }
 if(entryPlate){
  const opacity=first?1-ease(t/.4):previewOnly?ease((t-4)/.4):0;
  if(opacity){c.globalAlpha=opacity;c.drawImage(entryPlate,0,0)}
 }
 c.restore()
}
function blendToRoom(){
 if(!returningFromShots||mode!=='resonance'||elapsed>=3.02)return;
 c.save();c.globalAlpha=1-ease((elapsed-2.5)/.52);c.drawImage(images.reveal,0,0,1600,900);c.restore()
}
let startX=0,stoneFacing=1;
const carvedX=32.91-6/unit;
images.straight=pic('../../../../TechnicalArt/S2_Stone_R10/StoneInspectionCenter.png');
images.angled=pic('../../../../MJ_ref/Slideshow/S3_Threshold_v1/S3_01_Niamh_back_standing_U2_cutout_v1.png');
function inspectionPose(X,px,py){
 const dist=Math.abs(startX-carvedX),center=dist<=.250001;
 const turn=ease(elapsed/.18)*(1-ease((elapsed-5.57)/.4));
 const art=center?images.straight:images.angled,H=center?179:175,W=art.naturalWidth*H/art.naturalHeight;
 const overlap=1-ease((dist-.24)/.52);
 const offset=Math.max(0,.24-dist)*unit*turn;
 const boot=px-stoneFacing*offset;
 if(turn<1){c.save();c.globalAlpha=1-turn;pose(px,py,stoneFacing);c.restore()}
 c.save();c.translate(boot,py);c.scale(center?1:stoneFacing,1);
 c.globalAlpha=turn*(1-.54*overlap);
 c.drawImage(art,-W*(center?.48:.56),-H+(center?1.4:0),W,H);c.restore();
 const chestX=boot+stoneFacing*(center?0:Math.min(14,dist*unit*.18));
 drawResonance(X,chestX,py)
}
document.getElementById('goldMode').onclick=function(){
 withShots=!withShots;this.setAttribute('aria-pressed',String(withShots));
 this.textContent=withShots?'E · 场内＋双镜':'E · 仅场内';cv.focus()
};
function beginResonance(){
 previewOnly=returningFromShots=false;
 startX=x;stoneFacing=x<=carvedX+1e-6?1:-1;dir=stoneFacing;keys.clear();buffer=speed=elapsed=0;mode='resonance';ambient(.38);cue(1)
}
function finishResonance(){exitGold()}

// U2 outline measured in 400 x 600 reference space. Bake once, keeping the MJ file intact.
function prepareSlab(){
 const plate=layer(800,1200),ctx=plate.getContext('2d');
 ctx.scale(2,2);
 const edge=new Path2D('M41 50L108 2L138 7L188 3Q208 8 242 52L367 117L371 148L366 238L367 280L362 307L364 369L359 511L364 513L370 598L26 600L31 541L27 503L39 427L37 382L43 192L37 113Z');
 ctx.clip(edge);ctx.imageSmoothingQuality='high';ctx.drawImage(images.door,0,0,400,600);
 ctx.lineWidth=4;ctx.strokeStyle='#091612';ctx.stroke(edge);images.door=plate
}
function goldSpark(x,y,r,angle,alpha=1){
 c.save();c.globalAlpha*=alpha;c.translate(x,y);c.rotate(angle);
 c.globalCompositeOperation='lighter';
 halo(0,0,r*1.44,'#ff982544');halo(0,0,r*.54,'#ffc13586');
 c.fillStyle='#fff5be';c.beginPath();
 for(let i=0;i<4;i++){
  c.moveTo(0,0);c.lineTo(-r*.074,0);c.quadraticCurveTo(0,-r*.11,0,-r);
  c.quadraticCurveTo(r*.012,-r*.11,r*.074,0);c.closePath();c.rotate(Math.PI/2)
 }
 c.fill();halo(0,0,r*.17,'#ffffea');c.restore()
}
function drawResonance(X,px,py){
 const t=elapsed,ax=px,ay=py-108,bx=X(32.91)-6,by=floor-ground(32.91)*unit-100;
 const close=1-ease((Math.abs(ax-bx)-20)/45);
 const light=ease((t-.13)/.46),send=ease((t-.58)/.62),confirm=ease((t-1.2)/.38);
 const star=ease((t-1.95)/.44)*(1-ease((t-2.65)/1.65));
 c.save();
 c.globalAlpha=light*(1-ease((t-3.4)/1.4));
 if(close<.85)chest(ax-dir*17,ay+102);halo(ax,ay,81-56*close,'#ffbe477a');
 goldSpark(ax,ay,Math.min(44+27*Math.sin(light*Math.PI),Math.abs(ax-bx)*.57),-.22+t*.18);
 c.restore();
 if(send>0&&t<2.28){
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<3;j++){
   c.globalAlpha=(1-ease((t-1.54)/.74))*(j?.62:1);c.beginPath();
   for(let i=0;i<=42;i++){
    const f=send*i/42;
    c.lineTo(ax+f*(bx-ax),ay+f*(by-ay)+Math.sin(f*Math.PI)*(1-.68*close)*(-12+Math.sin(6*f-5*t+2*j)*8))
   }
   c.strokeStyle=j?'#ffbf58':'#ffe9a7';c.lineWidth=j?1:2.7;c.stroke()
  }
  c.restore()
 }
 if(!confirm)return;
 c.save();c.translate(bx,by);c.rotate(.035);c.globalAlpha=confirm;
 halo(0,0,100-61*close,'#ffb32e98');c.shadowBlur=13;c.shadowColor='#ffc64a';
 c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.strokeStyle='#ffdf86';c.lineWidth=1.45;c.stroke();
 cross(0,0,1.14,'#ffdf86');c.restore();
 if(close>.1&&t<2.28)goldSpark(ax,ay,15,0,close*(1-ease((t-1.75)/.53)));
 if(star>0)goldSpark(bx,by,star*303,.06-(t-1.95)*.38,star);
 for(const delay of [0,.34]){
  const p=(t-2.5-delay)/2.03;
  if(p<=0||p>=1)continue;
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=ease(p/.065)*(1-ease((p-.72)/.28))*(delay?.58:1);
  c.beginPath();c.arc(bx,by,28+2240*(1-(1-p)**1.35),0,2*Math.PI);
  c.lineWidth=33;c.strokeStyle='#ffbf3130';c.stroke();
  c.lineWidth=delay?2:6;c.strokeStyle='#ffde83';c.stroke();c.restore()
 }
}
