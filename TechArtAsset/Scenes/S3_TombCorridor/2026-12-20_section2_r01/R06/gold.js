// R06. The carved cross receives the first light, then becomes the sole origin.
images.held=pic('../../../Characters/Niamh/Cross_Actions/previews/raised_via_chest_v2/_qa/chest_user_pose.png');
const chargeTime=3.6,revealTime=4.4;
const goldPlaying=()=>mode==='charge'||mode==='reveal';
let previewOnly=false;
function beginGold(replay=false){
 previewOnly=replay;keys.clear();buffer=speed=elapsed=0;
 mode='charge';ambient(.22);cue(1)
}
function advanceGold(){
 if(mode==='reveal'){exitGold();return}
 mode='reveal';elapsed=0;cue(3)
}
function exitGold(){
 if(!previewOnly){
  gate.checked=true;
  // Both modes have already previewed all four ledges.
  gate.inspectionTime=now;
  dir=1
 }
 keys.clear();buffer=elapsed=0;mode='walk';ambient(1);previewOnly=false
}
document.getElementById('replayGold').onclick=()=>{beginGold(true);cv.focus()};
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
function seal(px,py,s,k){
 c.save();c.translate(px,py);c.scale(s,s);
 c.shadowBlur=19;c.shadowColor='#020e12';c.drawImage(images.totem,-90,-113,192,221);c.shadowBlur=0;
 c.lineWidth=2.1;c.strokeStyle='#0c201e';c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.stroke();
 cross(0,0,1.14,'#6b8676');
 if(k>0){
  c.save();c.globalAlpha*=k;halo(0,0,82,'#f5ab3487');c.shadowBlur=16;c.shadowColor='#ffbd45';
  c.lineWidth=1;c.strokeStyle='#ffe79b';c.stroke();cross(0,0,1.14,'#ffe090');c.restore()
 }
 c.restore()
}
function chargeFrame(t){
 // Niamh's pose has its iron crossbar at (280,230).
 const sx=452,sy=437,tx=1140,ty=446,u=ease((t-.46)/1.32),power=ease((t-1.53)/.57);
 c.drawImage(study.fixed,2540,287,1180,664,0,0,1600,900);
 rect(0,0,1600,900,'#021316a1');
 halo(343,340,620,'#5f999863');halo(tx,ty,600,'#10626359');
 const scale=1.76;
 c.save();c.shadowColor='#030a0d99';c.shadowBlur=32;
 c.drawImage(images.held,sx-280*scale,sy-230*scale,350*scale,699*scale);
 c.restore();rect(0,0,1600,900,'#0417193b');
 seal(tx,ty,3.98,power);
 const bright=ease(t/.48)*(1-.65*ease((t-2.65)/.65));
 goldSpark(sx,sy,98+12*Math.sin(t*4),-.17+t*.17,bright);
 c.save();c.globalCompositeOperation='lighter';
 for(let j=0;j<5;j++){
  c.globalAlpha=bright*(j===0?.96:.45);c.shadowColor='#ffac28';c.shadowBlur=j===0?24:8;
  c.lineWidth=j===0?4.6:1.6;c.strokeStyle=j===0?'#ffe396':'#ffbe54';c.beginPath();
  for(let i=0;i<=80;i++){
   const p=u*i/80,dy=Math.sin(Math.PI*p)*(-38+Math.sin(p*8-t*4+j*1.4)*(j===0?4:24));
   c.lineTo(sx+p*(tx-sx),sy+p*(ty-sy)+dy)
  }
  c.stroke()
 }
 c.shadowBlur=0;
 for(let i=0;i<72;i++){
  const p=((i*.618+t*.65)%1)*u,a=Math.sin(p*Math.PI);
  c.globalAlpha=a*bright;const x=sx+p*(tx-sx),y=sy+p*9+a*(-38+Math.sin(i*33+t*3)*(7+i%49));
  halo(x,y,3+i%6,'#ffe285')
 }
 c.restore();
 if(u>.01)goldSpark(sx+u*(tx-sx),sy+u*9-38*Math.sin(Math.PI*u),42*(1-ease((t-1.67)/.13))+ease((t-2.34)/.58)*179,.1-t*.15,bright);
}
function revealFrame(t){
 const cam=12.2,X=u=>(u-cam)*unit,base=floor-.58*unit;
 const cx=X(32.91)-6,cy=base-100;
 const burst=ease((t-.12)/.32),seen=ease((t-.61)/.73),fall=1-ease((t-3.68)/.65);
 c.save();c.translate(800,655);c.scale(.72,.72);c.translate(-800,-655+.58*unit);
 rect(-450,-450,2600,1800,'#071419');c.drawImage(back,-cam*unit*.5,0);
 studyWall(X(19.5),floor-231);upperWall(cam);drawDeck(cam);
 rect(-450,-450,2600,1700,'#00172063');
 seal(cx,cy,1,1);
 const scale=2.1*unit/699;c.drawImage(images.held,X(30.68)-187*scale,base-699*scale,350*scale,699*scale);
 c.save();c.translate(cx,cy);c.globalCompositeOperation='lighter';
 for(let n=0;n<2;n++){
  const p=clamp((t-.18-.41*n)/2.95),radius=24+2370*(1-(1-p)**1.43);
  c.globalAlpha=(1-p**3)*ease(p/.09);c.shadowBlur=30;c.shadowColor='#ffc249';
  c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.strokeStyle=n?'#fba93674':'#ffdc83cc';c.lineWidth=n?3:7;c.stroke();
  c.strokeStyle='#ffb23624';c.lineWidth=32;c.stroke()
 }
 c.restore();
 for(let i=0;i<4;i++){
  const [l,r,h]=ledges[i],w=(r-l)*unit;
  c.save();c.translate(X(l),floor-h*unit);c.globalAlpha=seen*fall;
  drawGoldBoard(i,w);
  c.globalCompositeOperation='lighter';c.shadowBlur=16;c.shadowColor='#ffce51';
  c.globalAlpha=seen*fall*.88;
  c.drawImage(goldBoards[i],-w*.035,-w*.044,w*1.07,w*.44);
  c.shadowBlur=0;
  for(let j=0;j<24;j++){
   let p=(j*.324+t*.43)%1;
   c.globalAlpha=seen*fall*(1-p);halo(w*(.5+.47*Math.sin(i*12+j*52)),4-p*88,3+j%6,'#ffda74')
  }
  c.restore()
 }
 goldSpark(cx,cy,72+burst*(412*(1-ease((t-.46)/1.6))+32),.19-t*.21,fall);
 c.restore()
}
function drawGold(clean=false){
 const t=elapsed,first=mode==='charge';
 rect(0,0,1600,900,'#081417');
 if(first)chargeFrame(t);else revealFrame(t);
 const vignette=c.createRadialGradient(800,440,370,800,440,940);
 vignette.addColorStop(0,'#00000000');vignette.addColorStop(1,'#01080cb0');rect(0,0,1600,900,vignette);
 if(clean)return;
 const white=first?ease((t-3.27)/.33):1-ease(t/.32);
 if(white)rect(0,0,1600,900,'rgba(255,239,184,'+white+')');
 if(!first&&t>4)rect(0,0,1600,900,'rgba(3,14,18,'+ease((t-4)/.4)+')');
 if(white<.2&&(first||t<4))slideHint()
}
// Play within the room. This path and the two inserts share the same exit state.
let useSlides=false;
document.getElementById('goldMode').onclick=function(){
 useSlides=!useSlides;this.setAttribute('aria-pressed',String(useSlides));
 this.textContent=useSlides?'E 演出 · 双镜':'E 演出 · 场内';cv.focus()
};
let startX=0;
function beginResonance(){
 startX=x;dir=1;keys.clear();buffer=speed=elapsed=0;mode='resonance';ambient(.38);cue(1)
}
function finishResonance(){
 x=Math.min(startX,30.98);y=eye=ground(x);
 previewOnly=false;exitGold()
}
function drawResonance(X,px,py){
 const t=elapsed,ax=px+17,ay=py-102,bx=X(32.91)-6,by=floor-ground(32.91)*unit-100;
 const light=ease((t-.13)/.46),send=ease((t-.58)/.62),confirm=ease((t-1.2)/.38);
 const star=ease((t-1.95)/.44)*(1-ease((t-2.65)/1.65));
 c.save();
 c.globalAlpha=light*(1-ease((t-3.4)/1.4));
 chest(px,py);halo(ax,ay,81,'#ffbe477a');
 goldSpark(ax,ay,44+27*Math.sin(light*Math.PI),-.22+t*.18);
 c.restore();
 if(send>0&&t<2.28){
  c.save();c.globalCompositeOperation='lighter';
  for(let j=0;j<3;j++){
   c.globalAlpha=(1-ease((t-1.54)/.74))*(j?.62:1);c.beginPath();
   for(let i=0;i<=42;i++){
    const f=send*i/42;
    c.lineTo(ax+f*(bx-ax),ay+f*(by-ay)+Math.sin(f*Math.PI)*(-12+Math.sin(6*f-5*t+2*j)*8))
   }
   c.strokeStyle=j?'#ffbf58':'#ffe9a7';c.lineWidth=j?1:2.7;c.stroke()
  }
  c.restore()
 }
 if(!confirm)return;
 c.save();c.translate(bx,by);c.rotate(.035);c.globalAlpha=confirm;
 halo(0,0,100,'#ffb32e98');c.shadowBlur=13;c.shadowColor='#ffc64a';
 c.beginPath();c.arc(0,0,33,0,Math.PI*2);c.strokeStyle='#ffdf86';c.lineWidth=1.45;c.stroke();
 cross(0,0,1.14,'#ffdf86');c.restore();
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
