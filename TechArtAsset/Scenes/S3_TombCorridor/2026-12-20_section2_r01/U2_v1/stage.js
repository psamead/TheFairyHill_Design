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
function floret(px,py,sz,col){
 c.save();c.translate(px,py);c.scale(sz,sz);
 for(let j=0;j<5;j++){c.rotate(Math.PI*2/5);c.save();if(j===2)c.scale(1,.55);
 stroke('M0 -2 Q-12 -12 -6 -17 Q0 -21 3 -17 Q11 -21 10 -12 Q9 -6 0 -2',col,2.8);
 c.restore()}
 stroke('M-3 -1Q-2 -6 3 -3 Q9 1 4 5 Q-3 8 -3 -1',col,3);c.restore()
}
function charcoal(){
 const ink='#242826';
 const pen=(s,w=4)=>{stroke(s,ink,w);c.save();c.translate(1.2,-1.2);stroke(s,'#20221c8c',1);c.restore()};
 // An uneven double contour. Only the drawing on the right sprouts a petal.
 pen('M-131 -29 Q-152 -72 -122 -90 Q-80 -120 -55 -85 Q-29 -50 -63 -24 Q-96 -6 -131 -29 M-131 -33 Q-150 0 -171 7 M-114 -90 Q-111 -68 -144 -63 Q-125 -52 -111 -82 Q-92 -58 -53 -62 M-50 -64 Q-56 -24 -45 -8 M-143 -65 Q-157 -58 -150 -30 L-165 -5',4.4);
 pen('M-108 -52l2 5 m24 -5 l-1 5 M-105 -37q13 11 22 -1 M-97 -17L-147 70L-48 66L-91 -17 M-116 71L-120 105l-16 3 M-76 68L-72 104l12 3 M-110 7L-155 28 M-78 6 Q-43 27 0 14');
 pen('M48 -50 Q40 -88 76 -98 Q111 -108 133 -80 Q155 -49 133 -27 Q108 -5 75 -12 Q48 -21 48 -50 M46 -41 Q16 -44 30 -65 Q11 -82 41 -92 Q38 -120 70 -111 Q85 -130 106 -112 Q138 -124 139 -99 Q175 -99 156 -74 Q183 -60 158 -43 Q171 -13 129 -26 M46 -55 Q74 -54 85 -87 Q91 -59 136 -56');
 pen('M68 -49l1 5 M103 -48l-1 4 M73 -33Q82 -21 97 -33 M90 -10L42 72L113 68 M91 -9Q141 22 146 57Q128 46 113 68 Q108 42 146 57 M66 71L62 106L49 108 M115 68L120 107L135 106 M78 9 Q45 24 0 14 M114 9L158 28 M-6 9Q0 19 6 10',4);
 floret(137,-95,1.32,ink);
 pen('M150 -39Q176 -31 183 -57Q152 -60 150 -39 M116 63Q130 52 140 57',3);
}
function panel(a,b,small){
 c.save();c.translate(a,b);if(small)c.scale(.37,.46);
 const shape='M-316 242 L-301 65 L-272 -145 L-244 -177 L-228 -225 L-150 -230 L-73 -248 L65 -240 L166 -254 L216 -224 L252 -137 L293 162 L313 241Z';
 c.save();c.shadowColor='#010a0e';c.shadowBlur=44;stroke(shape,'#090f11',9,'#19252a');c.restore();
 c.save();c.clip(new Path2D(shape));
 c.drawImage(wallTex,2750,745,1630,1450,-330,-260,675,520);
 let g=c.createRadialGradient(0,-16,85,0,-16,349);g.addColorStop(0,'#b7c1b1d7');g.addColorStop(.54,'#849792cf');g.addColorStop(1,'#283b44c4');rect(-340,-270,700,550,g);
 stroke('M-308 158L-269 45L-242 -137L-197 -203L-183 -240 L-103 -225L3 -240L-74 -247L-251 -238Z M150 -248L223 -189L250 12L243 43L266 109L242 -118L216 -220Z','#223741',3,'#1930397c');
 stroke('M-253 156l27 -125 l-6 -41 l29 -114 l43 -42 l-26 4 M-232 -13l-13 8 M94 -244l38 32 l51 5 l-14 32 M269 174l-53 -61 l-8 -52 l-18 -35 M217 112l-17 5 M-155 247l34 -55 l13 -37','#26383cbb',2.6);
 stroke('M-232 29l20 -111 M-196 -131l24 -24 M223 -116l5 22 M238 132l17 18 M86 -199l27 -3 M-22 191l82 -7','#acbcb370',2);
 let seed=75;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 if(small){c.scale(1.45,1.28);floret(0,0,3.1,'#242927');stroke('M-105 88l37 -6 M-83 103l46 -6 M-40 89l43 -4','#22272799',4)}
 else{c.save();c.translate(0,-64);charcoal();c.restore()}
 for(let i=0;i<1650;i++){let tx=rand()*620-310,ty=rand()*500-250;rect(tx,ty,rand()*4+.4,rand()*1.3+.4,i%4?'#dae1c739':'#151f2435')}
 c.restore();c.restore()
}
function ancestor(sign,turn){
 c.save();c.scale(sign,1);
 // Two anonymous silhouettes share a hand point. The red-haired one turns first.
 let silver='#b4f9ed',shade='#1b4f53',gold=sign===1?'#dfa484':'#e9d497';
 c.shadowColor='rgba(122,230,223,'+c.globalAlpha*.66+')';c.shadowBlur=7;
 stroke('M61 -63Q94 -83 119 -51L166 106L198 165Q153 150 125 165L49 154L62 85L41 136L52 7L24 28L0 14L12 1L31 5Z',silver,2.1,shade);
 stroke('M83 -52Q59 42 4 12 M94 -33Q99 20 170 92 M117 34L155 146 M96 61L90 131 M74 158l-4 30l-17 4 M120 162l4 25l-12 5 M117 -18Q155 27 154 70',silver,2);
 c.translate(88,-101);c.translate(6*turn,-4*turn);c.rotate(-turn*.1);c.scale(turn<.48?1:-1,1);
 stroke('M-23 37Q-53 12 -37 -22Q-23 -61 15 -44Q46 -29 39 3L34 33L28 61L-3 47L-18 38Z',silver,2,'#497c79');
 stroke(sign===1?'M-41 8Q-58 0 -47 -23Q-59 -48 -31 -47Q-7 -83 17 -59Q58 -66 51 -25Q71 -7 54 14Q74 41 47 45L63 85Q29 67 22 35Q11 -6 -16 -19Z':'M-41 9 Q-42 -69 14 -53Q55 -42 45 17Q54 58 82 77L51 71L65 93Q27 72 18 36L-1 -10L-25 -24Z',gold,3,sign===1?'#965c50':'#a69362');
 stroke('M-32 5l10 1 M-22 25l11 2 M4 -19Q34 5 28 29',silver,1.8);c.restore()
}
function draw(){
 if(!ready)return;if(study.view!=="walk"){studyCloseup();return}
 const story=mode!=='walk'&&mode!=='end',near=touchable();
 let z=story?(mode==='touch'?ease(elapsed/1.1):mode==='return'?1-ease(elapsed/1.3):1):0;
 const cam=Math.min(19.2,Math.max(0,x-9.6)),X=u=>(u-cam)*unit,Y=u=>floor-ground(u)*unit;
 const a=X(cfg.wall),b=Y(cfg.wall)-231;
 rect(0,0,1600,900,"#081118");c.save();c.translate(0,eye*unit*(1-z));c.translate((800-a)*z+a,(492-b)*z+b);c.scale(1+.56*z,1+.56*z);c.translate(-a,-b);
 rect(0,-900,1600,1800,'#060e15');c.drawImage(back,-cam*unit*.5,0);rect(0,0,1600,900,'#03132262');
 
 studyWall(a,b);upperWall(cam);if(X(cfg.mark)>-155)panel(X(cfg.mark),Y(cfg.mark)-103,true);
 let fade=c.createLinearGradient(0,558,0,749);fade.addColorStop(0,'#04101800');fade.addColorStop(1,'#040c13');rect(0,540,1600,361,fade);
 drawDeck(cam);gateArt(X);
 const glow=story?1:near?.77:clamp(1-Math.abs(x-cfg.wall)/4.9)*.52;
 for(let [i,u] of [3.55,12.4,15.25,26.8].entries()){
 let fx=X(u),fy=Y(u)-94-28*Math.sin(i*4);
 if(fx<-280||fx>1880)continue;
 c.save();c.globalCompositeOperation='lighter';halo(fx,fy,220,'#207a902f');c.restore();firelight(fx,fy,i,(.70+.06*Math.sin(now*3+i))*(1-.6*glow))
 }
 let px=X(x),py=floor-y*unit;
 c.save();c.translate(px,on<0?Y(x):py);c.scale(1,.14);halo(0,0,63,'#000b');c.restore();
 reach=story?z:0;
 if(z<.999){c.save();c.globalAlpha=1-z;pose(px,py,dir);halo(px+dir*20,py-92,60,'#6cd7ff55');c.restore()}
 c.restore();
 if(study.foreground&&z<.05&&eye>1.1){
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
 if(mode==='touch'&&elapsed<.8)text('Oisín… You drew us.',800,109,37);
 if(mode==='return')text('Who were they?',800,778,40);
 text('ANY KEY — NEXT · ESC — SKIP',1553,854,18,'#efe3c2','right')
 }else if(mode==='end'){rect(0,0,1600,900,'#030e17ae');text('The Vine Hall',800,413,51);text('E   ·   Go back',800,487,27)}
 else{
 gateCaption();if(near&&!book){text(fragment?'E   ·   Touch the stone again':'E   ·   Touch the stone',a,774,30)}
 if(!book&&grounded&&on<0&&seen&&Math.abs(x-cfg.wall)<3.9&&!fragment)text('Oisín… You drew us.',800,109,37);
 if(!book&&notice>0)text('Ancient Memory Fragment   +1',800,113,31,'#bdfcf2');
 }
}



