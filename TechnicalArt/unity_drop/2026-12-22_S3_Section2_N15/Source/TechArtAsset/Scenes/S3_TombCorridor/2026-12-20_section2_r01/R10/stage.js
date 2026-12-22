// Reuses the project's section 1 v8 rig, U4 walking profile and light-study flame.
const cv=document.querySelector('canvas'),c=cv.getContext('2d'),unit=1600/19.2,floor=686,sel={value:'0'};
let ready=false,deck,reach=0,back;
function layer(w,h){let e=document.createElement('canvas');e.width=w;e.height=h;return e}
function pic(src){const img=new Image();img.src=src;return img}
const root='../../../../MJ_ref/Scenes/S3_TombCorridor_v1/';
const wallTex=pic(root+'S3_L2_wall_r01_U1_download_v1.png'),stone=[null,pic(root+'S3_L3_floor_r01_U4_download_v1.png')],girl=pic('../../../Characters/Niamh/Niamh_side_static_v3.png');
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function halo(px,py,r,col){let g=c.createRadialGradient(px,py,0,px,py,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');rect(px-r,py-r,r*2,r*2,g)}
function stroke(d,color,w=2,fill=''){let p=new Path2D(d);c.lineCap='round';c.lineJoin='round';if(fill){c.fillStyle=fill;c.fill(p)}c.lineWidth=w;c.strokeStyle=color;c.stroke(p)}
function text(s,x,y,size=34,col='#efe3c2',align='center'){c.save();c.shadowColor='#020d12';c.shadowBlur=7;c.shadowOffsetY=2;c.font=size+'px Fondamento, Georgia, serif';c.textAlign=align;c.fillStyle=col;c.fillText(s,x,y);c.restore()}
const parts=Object.fromEntries(['body','head','leg','boot','hair_back','arm'].map(key=>[key,pic('../../../Characters/Niamh/Motion_v8/parts/'+key+'.png')]));
function pose(px,py,facing){
 const s=2.1*unit/699;
 c.save();c.translate(px,py);c.scale(s*facing,s);
 if(Object.values(parts).some(i=>!i.naturalWidth)){
   if(girl.naturalWidth)c.drawImage(girl,-163,-699,327,699);c.restore();return;
 }
 const moving=grounded&&speed>.01&&mode==='walk',run=speed>3;
 const swing=moving?Math.sin(stride)*(run?.65:.38):0;
 const fall=clamp((3-v)/9),angle=grounded?swing:.33-.85*fall;
 const dip=moving?Math.abs(Math.sin(stride))*(run?15:6):0;
 c.translate(-187,-699+dip);
 function part(key,ax,ay,r){
   c.save();c.translate(ax,ay);c.rotate(r);c.drawImage(parts[key],-ax,-ay);c.restore()
 }
 function leg(r,far){
   c.save();if(far){c.translate(-8,0);c.globalAlpha=.84}
   c.translate(187,532);c.rotate(r);c.translate(-187,-532);
   c.drawImage(parts.leg,0,0);part('boot',185,579,r>0?r*.38:-.12*r);c.restore()
 }
 leg(grounded?-angle:.52-.89*fall,true);leg(angle,false);
 part('hair_back',180,214,moving?.04*Math.cos(stride):0);
 c.drawImage(parts.body,0,0);part('head',180,214,grounded?0:-.1+.2*fall);
 part('arm',219,323,reach>0 ? -1.35*reach : (grounded?-swing*.8:-.52+1.11*fall));
 c.restore()
}
function firelight(px,py,i,k){
 if(k<=0||px< -420||px>2020)return;
 let s=now*4.6+i*2.55;
 c.save();c.translate(px+Math.sin(s*.6)*4,py+Math.sin(s*.86)*6);
 c.globalCompositeOperation='lighter';c.globalAlpha=k;
 halo(0,-18,76,'#14c4e460');
 c.scale(.65+.35*k,(.63+.37*k)*(1+.12*Math.sin(s*1.4)));
 // Independent curling tongues, lifted off the wall, no supporting dish.
 for(let j=0;j<5;j++){
   const wave=s+j*1.7,tip=13*Math.sin(wave)+6*Math.cos(2.2*wave);
   const h=[77,53,63,42,26][j]*(1+.16*Math.cos(wave*1.2)),r=[17,12,10,9,6][j];
   const u=[0,-10,10,1,-2][j];
   c.beginPath();c.moveTo(u,3);
   c.bezierCurveTo(u-r*1.72,-9,u-r+tip,-h*.38,u+tip*.3,-h*.58);
   c.quadraticCurveTo(u+tip*1.5,-h*.82,u+tip,-h);
   c.bezierCurveTo(u+tip*.35,-h*.68,u+r*.2,-h*.57,u+r,-h*.33);
   c.quadraticCurveTo(u+r*1.66,-6,u,3);
   c.fillStyle=['#0364ed94','#0db8eb92','#17d7f992','#a4f9f7','#fffad5'][j];c.fill();
 }
 for(let j=0;j<11;j++){
   const a=(now*(.43+.05*(j%4))+i*.99+j*.618)%1;
   c.globalAlpha=k*Math.sin(a*Math.PI)*.82;
   const sx=Math.sin(j*34+a*4)*(18+14*a);
   halo(sx,-13-a*103,j%3+2.4,'#7ffbff');
 }
 c.restore()
}
// Distance from the standing mark, independent of the camera's dead zone.
const cuts=[
 [[2,63],[54,66],[133,66],[165,71],[242,65],[320,70],[405,68],[542,66],[568,67],[689,61],[840,56],[884,54],[969,46],[998,45]],
 [[2,53],[67,52],[115,56],[210,55],[310,52],[412,53],[525,51],[650,50],[750,46],[843,42],[878,42],[897,45],[998,40]]
];
function strip(i){
 let surface=layer(2400,280),g=surface.getContext('2d'),profile=cuts[i],src=stone[i];
 for(let j=0;j<surface.width;j++){
   const u=3+j*994/surface.width;
   const k=profile.findIndex(p=>p[0]>u);
   const [a,h]=profile[k-1],[b,end]=profile[k];
   const sy=(h+(end-h)*(u-a)/(b-a)+3)*src.width/1000;
   g.drawImage(src,u*src.width/1000,sy,src.width/2400,Math.min(src.height-sy,(i?135:89)*src.width/1000),j,0,1,280)
 }
 return surface
}
function bakeDeck(){
 if(!stone.every(s=>s.naturalWidth))return;
 const surfaces=stone.map((s,i)=>strip(i));
 deck={};
 for(const style of ['0']){
   const el=layer(3200,900),g=el.getContext('2d');
   for(const [a,b,l,r] of course){
     if(l<-1)continue;
     const deep=style==='0'||(style==='auto'&&a>=20.6);
     const w=(b-a)*unit,Y=floor-l*unit;
     g.save();g.translate(a*unit,Y);g.transform(1,(l-r)*unit/w,0,1,0,0);
     g.beginPath();g.rect(-.45,0,w+.9,500);g.clip();
     g.fillStyle='#091117';g.fillRect(-1,0,w+2,500);
     const sw=w*(deep?1.98:3.6);
     const start=deep?((a*unit*1.98+35)%(2400-sw)):((a*unit*3.6+59)%(2400-sw));
     g.drawImage(surfaces[+deep],start,0,sw,280,-.5,0,w+1,deep?171:119);
     const grad=g.createLinearGradient(0,0,0,deep?170:118);
     grad.addColorStop(0,deep?'#10344c76':'#a057120c');
     grad.addColorStop(.32,deep?'#0b253aa1':'#101a203a');grad.addColorStop(1,'#091117');
     g.fillStyle=grad;g.fillRect(-1,0,w+2,190);
     g.fillStyle=deep?'#afcabc99':'#ffd39599';g.fillRect(0,0,w,1.6);
     for(const [xx,other] of [[0,ground(a-.01)],[w,ground(b+.01)]]){
       if(Math.abs((xx?r:l)-other)<.05)continue;
       let side=g.createLinearGradient(xx,0,xx+(xx?-1:1)*25,0);
       side.addColorStop(0,'#020608d0');side.addColorStop(1,'#040e1000');
       g.fillStyle=side;g.fillRect(xx?xx-25:0,0,25,176);
       if((xx?r:l)>other){g.fillStyle=deep?'#d0eddb':'#ffe1a9';g.fillRect(xx?w-24:0,0,24,3)}
     }
     g.restore()
   }
   deck[style]=el
 }
}
function drawDeck(cam){
 if(!deck)bakeDeck();
 if(deck)c.drawImage(deck[sel.value],-cam*unit,0)
}

function prep(){
 back=layer(2400,775);back.getContext('2d').drawImage(wallTex,0,60,7616,2415,0,0,2400,775);
 stone[0]=stone[1];bakeDeck();ready=true
}

function draw(){
 if(!ready)return;if(goldPlaying()){drawGold();return}if(study.view!=='walk'){studyCloseup();return}
 if(mode==='flower'||mode==='tile'){drawCard();return}
 if(mode==='field'){field();return}
 if(mode==='touch'&&wallPlate&&elapsed>=touchPush){
  pulseFX(800,492-109*1.56,elapsed-touchPush);slideHint();return
 }
 if(mode==='legend'){legend();return}
 const story=mode!=='walk'&&mode!=='end'&&mode!=='resonance',near=touchable();
 let z=story?(mode==='touch'?ease(elapsed/1.1):mode==='return'?0:1):0;
 // Frame the parking space before the player opens the gate.
 const gateRoom=1.9*ease((eye-6)/2)*ease((9-x)/3);
 const pan=surveyZoom(),normal=Math.min(19.2,Math.max(0,x-9.6))-gateRoom,cam=normal+(12.2-normal)*pan,X=u=>(u-cam)*unit,Y=u=>floor-ground(u)*unit;
 const a=X(cfg.wall),b=Y(cfg.wall)-231;
 rect(0,0,1600,900,"#081118");c.save();c.translate(800,655);c.scale(1-.28*pan,1-.28*pan);c.translate(-800,-655);c.translate(0,eye*unit*(1-z));c.translate((800-a)*z+a,(492-b)*z+b);c.scale(1+.56*z,1+.56*z);c.translate(-a,-b);
 rect(0,-900,1600,1800,'#060e15');c.drawImage(back,-Math.max(0,cam)*unit*.5,0);rect(0,0,1600,900,'#03132262');
 
 studyWall(a,b);upperWall(Math.max(0,cam));
 let fade=c.createLinearGradient(0,558,0,749);fade.addColorStop(0,'#04101800');fade.addColorStop(1,'#040c13');rect(0,540,1600,361,fade);
 drawDeck(cam);if(!gate.flower)fallenFlower(X(cfg.mark),Y(cfg.mark));gateArt(X);
 const glow=story?1:near?.77:clamp(1-Math.abs(x-cfg.wall)/4.9)*.52;
 drawFires(X,Y,glow);
 let px=X(x),py=floor-y*unit;
 c.save();c.translate(px,on<0?Y(x):py);c.scale(1,.14);halo(0,0,63,'#000b');c.restore();
 reach=story?z:0;
 if(z<.999){c.save();c.globalAlpha=1-z;if(mode==='resonance')inspectionPose(X,px,py);else{pose(px,py,dir);if(gate.lit)chest(px,py)}c.restore()}
 c.restore();
 if(gate.lit&&study.foreground&&z<.05&&eye>1.1){
  c.save();c.globalAlpha=.81*ease((eye-1.1)/2);
  const off=cam*unit*1.12;
  for(let i=0;i<9;i++){
   let t=i*538-off;
   if(t<-800||t>2010)continue;
   if(typeof drawKitForeground==="function"){drawKitForeground(t,i);continue}
   if(i%3!==1)c.drawImage(slate,1506,464,1004,269,t-151,832+30*Math.sin(i*4),518+110*Math.cos(i*3),147);
   else c.drawImage(slate,450,567,1043,216,t-80,869,465,96);
   if(i%2===0)c.drawImage(slate,15,159,482,454,t-66,810+39*Math.cos(i*3),159,206);
   if(i%3)ivy(t+88,-44,110+49*Math.sin(i),1.54,53+i*37)
  }
  c.restore()
 }
 let edge=c.createRadialGradient(800,442,308,800,440,917);edge.addColorStop(0,'#01060900');edge.addColorStop(1,'#0107119c');rect(0,0,1600,900,edge);
 if(story){
  if(mode==='touch')pulseFX(800,492+(-64-45)*1.56,elapsed-touchPush);
  if(mode==='return'){
   if(!exitPlate){
    exitPlate=layer(1600,900);const under=layer(1600,900);under.getContext('2d').drawImage(cv,0,0);
    rect(0,0,1600,900,'white');drawPalmArtwork(images.wash12);palmCaption(800);
    exitPlate.getContext('2d').drawImage(cv,0,0);c.drawImage(under,0,0)
   }
   c.save();c.globalAlpha=1-ease(elapsed/returnTime);c.drawImage(exitPlate,0,0);c.restore()
  }else slideHint();
 }else if(mode==='end'){rect(0,0,1600,900,'#030e17ae');text('Beyond the stone door',800,413,51);text('E   ·   Go back',800,487,27)}
 else{
 gateCaption();if(!book)fireCount();
 if(!gate.flower&&x>3.6&&x<7.7&&!book)text('A flower… down here?',800,108,36);
 if(!book&&notice>0)text('Ancient Memory Fragment   +1',800,113,31,'#bdfcf2');
 }
}
