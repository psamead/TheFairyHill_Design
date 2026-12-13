// Local metres (Unity units). A ledge has two different heights at one boundary.
const course=[
 [0,5,0,0],[5,8,0,.28],[8,10.8,-.46,-.46],
 [10.8,15.4,.28,.28],[15.4,16.8,-1.32,-1.32],[16.8,20.6,.28,.28],
 [20.6,26,-.40,-.40],[26,29.5,-.40,.20],[29.5,31,.20,.20],
 [31,33.6,-1.60,-1.60],[33.6,38.4,.20,.20]
];
function ground(at){
 const [a,b,l,r]=course.find(s=>at<s[1])||course.at(-1);
 return l+(r-l)*clamp((at-a)/(b-a))
}
let grounded=true,grace=0,buffer=0,stride=0,speed=0;
function place(at){x=at;y=ground(x);v=grace=buffer=speed=0;grounded=true}
function step(dt,d,slow){
 if(grounded)grace=.10;
 if(buffer>0&&grace>0){
   grounded=false;v=keys.has('Space')?12:6;buffer=grace=0;
 }
 buffer=Math.max(0,buffer-dt);grace=Math.max(0,grace-dt);
 let nx=Math.min(37.6,Math.max(2,x+d*dt*(slow?2.4:5.6)));
 // Only snap to a gentle grade. A vertical face stops travel until the feet clear it.
 const level=ground(nx),onSlope=grounded&&Math.abs(level-y)<.03;
 if(level<=y+.00001||onSlope){
   if(onSlope)y=level;
   else if(grounded)grounded=false;
   speed=Math.abs(nx-x)/dt;
   if(grounded)stride+=speed*dt*(slow?3.27:2.24);
   x=nx
 }else speed=0;
 if(!grounded){
   const g=v>0?30:45;
   y+=v*dt-.5*g*dt*dt;v-=g*dt;
   if(y<=ground(x)&&v<=0){y=ground(x);v=0;grounded=true}
 }
}
function advance(dt,d,slow){
 if(d)dir=d;
 while(dt>0){const h=Math.min(dt,1/120);step(h,d,slow);dt-=h}
 if(x>=37.59&&picked&&grounded)change('end');
}
function routeHint(){
 if(grounded&&y<-1)return '按住空格跳起，向任一侧上岸';
 if(grounded&&x>=8&&x<10.8)return '从浅槽跳上石台';
 if(x<5.5)return '循着火光向右走';
 if(x<10.8)return '浅槽　可以跳过，也可以落下再跳';
 if(x<16.8)return '窄沟　贴近边沿，按住空格跳';
 if(!picked)return x>pin+1.4?'闪光在身后，回头看看':Math.abs(x-pin)<1.4?'找到发簪':'下方有一点闪光';
 return x<26?'沿着线索继续前进':x<33.6?'宽沟　松开 Shift，跑起来长按空格':'继续往石廊深处走'
}
const srcDir='../../../../MJ_ref/Scenes/S3_TombCorridor_v1/';
const walls={0:pic(srcDir+'S3_L2_wall_r01_U1_download_v1.png'),2:pic(srcDir+'S3_L2_wall_r01_U3_download_v1.png')};
const floorImage=pic(srcDir+'S3_L3_floor_r01_owner_grid.png');
const floorSelect=$('#slabs');
let deck;
function makeDeck(){
 // Trace only the chosen cell, removing the grid's blue backdrop at draw time.
 // Each sample is [x, upper stone edge, safe lower extent] in the original owner screenshot.
 const profiles=[
 [[6,535,628],[77,542,632],[153,543,632],[209,538,631],[339,540,625],[440,536,622],[548,538,624],[648,532,619],[787,526,618],[919,515,618]],
 [[934,527,660],[1050,526,660],[1215,525,660],[1390,521,660],[1520,518,660],[1700,516,660],[1845,511,660]],
 [[8,309,469],[144,320,469],[302,328,469],[456,332,469],[598,340,469],[731,344,469],[920,352,469]],
 [[933,350,469],[1100,346,469],[1240,340,469],[1390,335,469],[1610,327,469],[1845,312,469]]
 ];
 let raw=document.createElement('canvas');raw.width=900;raw.height=146;
 const ctx=raw.getContext('2d'),profile=profiles[+floorSelect.value];
 for(let i=0;i<900;i++){
   let u=profile[0][0]+(profile.at(-1)[0]-profile[0][0])*i/900;
   let j=profile.findIndex(p=>p[0]>u),[a,h,k]=profile[j-1],[b,H,K]=profile[j],f=(u-a)/(b-a);
   let start=h+(H-h)*f+4;
   ctx.drawImage(floorImage,u,start,1,k+(K-k)*f-start,i,0,1,146)
 }
 deck=document.createElement('canvas');deck.width=3200;deck.height=900;
 const g=deck.getContext('2d');
 for(const [a,b,l,r] of course){
   const w=(b-a)*unit,Y=floor-l*unit;
   g.save();g.translate(a*unit,Y);g.transform(1,(l-r)*unit/w,0,1,0,0);
   g.beginPath();g.rect(-.5,0,w+1,500);g.clip();
   g.fillStyle='#0a1014';g.fillRect(-1,0,w+2,500);
   const n=Math.ceil(w/760),sw=Math.min(900,w/n*1.32);
   for(let j=0;j<n;j++){
     g.drawImage(raw,((a+j)*157%1.97)/1.97*(900-sw),0,sw,146,j*w/n-.6,0,w/n+1.2,126)
   }
   let grad=g.createLinearGradient(0,0,0,126);
   grad.addColorStop(0,'#211c1100');grad.addColorStop(.33,'#101d2230');grad.addColorStop(1,'#0a1014');
   g.fillStyle=grad;g.fillRect(-1,0,w+2,126);
   g.fillStyle='#f2d19488';g.fillRect(0,0,w,2);
   for(const [xx,other] of [[0,ground(a-.01)],[w,ground(b+.01)]]){
     if(Math.abs((xx?r:l)-other)<.05)continue;
     let side=g.createLinearGradient(xx,0,xx+(xx?-1:1)*26,0);
     side.addColorStop(0,'#020608c0');side.addColorStop(1,'#040e1000');g.fillStyle=side;g.fillRect(xx?xx-26:0,0,26,150);
     if((xx?r:l)>other){g.fillStyle='#ffe1a9';g.fillRect(xx?w-26:0,0,26,4)}
   }
   g.restore()
 }
}
floorImage.onload=makeDeck;
floorSelect.onchange=()=>{if(floorImage.naturalWidth)makeDeck();cv.focus()};
function drawDeck(cam){
 if(!deck&&floorImage.naturalWidth)makeDeck();
 if(deck)c.drawImage(deck,-cam*unit,0);
}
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
 part('arm',219,323,grounded?-swing*.8:-.52+1.11*fall);
 c.restore()
}
