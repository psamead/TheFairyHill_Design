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
function place(at){impact=-20;x=at;y=ground(x);v=grace=buffer=speed=0;grounded=true}
function step(dt,d,slow){
 if(grounded)grace=.10;
 if(buffer>0&&grace>0){
   grounded=false;v=keys.has('Space')?12:6;buffer=grace=0;
 }
 buffer=Math.max(0,buffer-dt);grace=Math.max(0,grace-dt);
 let nx=Math.min(37.6,Math.max(2,x+d*dt*(slow?2.4:5.6)));
 // Only snap to a gentle grade. A vertical face stops travel until the feet clear it.
 // Keep the boots inside the channel, including when running against a side.
 for(const [a,b] of pits){
   if(nx>=a&&nx<b&&y<ground(a-.01)-.25){
     nx=Math.max(a+.34,Math.min(b-.34,nx))
   }
 }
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
   if(y<=ground(x)&&v<=0){if(ground(x)<-1)touchStone();y=ground(x);v=0;grounded=true}
 }
}
function advance(dt,d,slow){
 if(d)dir=d;
 while(dt>0){const h=Math.min(dt,1/120);step(h,d,slow);dt-=h}
 if(x>=37.59&&picked&&grounded)change('end');
}
function routeHint(){
 if(grounded&&y<-1)return '脚下有回响　按住空格，向两侧跳出';
 if(grounded&&x>=8&&x<10.8)return '从浅槽跳上石台';
 if(x<5.5)return '循着火光向右走';
 if(x<10.8)return '浅槽　可以跳过，也可以落下再跳';
 if(x<16.8)return '窄沟　贴近边沿，按住空格跳';
 if(!picked)return x>pin+1.4?'闪光在身后，回头看看':Math.abs(x-pin)<1.4?'找到发簪':'下方有一点闪光';
 return x<26?'沿着石板继续前进':x<33.6?'宽沟　松开 Shift，跑起来长按空格':'继续往石廊深处走'
}
const srcDir='../../../../MJ_ref/Scenes/S3_TombCorridor_v1/';
const walls={0:pic(srcDir+'S3_L2_wall_r01_U1_download_v1.png'),2:pic(srcDir+'S3_L2_wall_r01_U3_download_v1.png')};
const stone=[3,4].map(i=>pic(srcDir+'S3_L3_floor_r01_U'+i+'_download_v1.png'));
const pits=course.filter(s=>s[2]<-1);
let showSlab=false,impact=-20,impactX=-1,ring;
function unlock(){
 if(!window.AudioContext)return;
 ring??=new AudioContext();
 if(ring.state==='suspended')ring.resume().catch(()=>{});
}
addEventListener('pointerdown',unlock,{once:true});
addEventListener('keydown',unlock,{once:true});
function touchStone(){
 impact=now;impactX=x;
 if(ring?.state!=='running')return;
 const start=ring.currentTime;
 for(const [hz,vol,decay] of [[126,.1,.26],[348,.038,.62],[523,.016,.78]]){
   let osc=ring.createOscillator(),gain=ring.createGain();
   osc.frequency.value=hz;gain.gain.setValueAtTime(0,start);
   gain.gain.linearRampToValueAtTime(vol,start+.009);
   gain.gain.exponentialRampToValueAtTime(.0001,start+decay);
   osc.connect(gain).connect(ring.destination);osc.start(start);osc.stop(start+decay+.02)
 }
}
function layer(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
let deck,back;
function bakeWall(){
 if(!walls[0].naturalWidth||!walls[2].naturalWidth)return;
 const warm=layer(2400,713),g=warm.getContext('2d');
 const cold=layer(2400,713),h=cold.getContext('2d');
 // Keep the small ochre wedge in U1 outside the transition.
 g.drawImage(walls[2],0,140,7616,2100,0,0,2400,713);
 h.drawImage(walls[0],0,140,7616,2100,0,0,2400,713);
 const combined=layer(2400,713),ctx=combined.getContext('2d');
 ctx.drawImage(warm,0,0);
 const mask=ctx.createLinearGradient(930,0,1360,0);
 mask.addColorStop(0,'#000');mask.addColorStop(1,'#0000');
 ctx.globalCompositeOperation='destination-in';ctx.fillStyle=mask;ctx.fillRect(0,0,2400,713);
 ctx.globalCompositeOperation='destination-over';ctx.drawImage(cold,0,0);
 back={0:cold,2:warm,auto:combined}
}
function drawCorridor(cam,seal,light){
 if(!back)bakeWall();
 if(back)c.drawImage(back[sel.value],-cam*unit*.5,0);
 let fade=c.createLinearGradient(0,605,0,713);
 fade.addColorStop(0,'#08101700');fade.addColorStop(1,'#081017');
 rect(0,605,1600,110,fade);
 rect(0,0,1600,900,'rgba(5,12,22,'+(.36+.55*seal-.27*light)+')');
 const x0=-cam*unit;
 const warm=sel.value==='0'?0:sel.value==='2'?1:clamp(1-cam/14);
 if(warm){
   c.save();c.globalAlpha=warm*(.27+.32*light);
   halo(sel.value==='2'?330:x0+390,420,1050,'#ffbd615c');
   c.restore()
 }
 if(x0<-800)return;
 c.save();c.translate(x0,0);
 rect(0,238,159,437,'#f6c479');
 c.save();c.beginPath();c.rect(0,238,160,437);c.clip();
 c.translate(0,437*(seal-1));
 if(back)c.drawImage(back[2],680,210,215,401,-12,238,173,437);
 rect(0,238,165,437,'#120f1099');
 c.restore();
 if(back){
   c.drawImage(back[0],830,180,84,432,148,211,47,464);
   c.drawImage(back[0],1040,7,251,92,0,163,215,79)
 }
 rect(148,211,47,464,'#171c1c99');rect(0,163,215,79,'#14141899');
 if(seal<1)halo(100,625,710*(1-seal)+1,'#ffd487ba');
 // The door no longer opens. Two thin unmoving roof joints still admit daylight.
 if(warm){
   c.save();c.globalAlpha=.77;
   for(const [a,b,len] of [[5,239,103],[116,241,32],[236,88,64]]){
     rect(a,b,len,2,'#ffdf9d');halo(a+len*.45,b,len*1.45,'#ffbe605c');
     let beam=c.createLinearGradient(a,b,a+222,665);
     beam.addColorStop(0,'#ffc56845');beam.addColorStop(1,'#eac99d00');
     c.fillStyle=beam;c.beginPath();c.moveTo(a,b);c.lineTo(a+len,b);c.lineTo(a+len+380,678);c.lineTo(a+206,678);c.fill()
   }
   c.restore()
 }
 c.restore()
}
// Upper contours sampled in the 1000px inspection view. Use only the slab and rock below.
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
 for(const style of ['0','2','auto']){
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
function drawSupport(X,light){
 for(const [a,b,l] of pits){
   const left=X(a),width=(b-a)*unit,top=floor-ground(a-.01)*unit,base=floor-l*unit;
   if(left+width<0||left>1600)continue;
   const abyss=c.createLinearGradient(0,top,0,885);
   abyss.addColorStop(0,'#080e1400');abyss.addColorStop(.45,'#020609');abyss.addColorStop(1,'#010304');
   rect(left,top,width,900-top,abyss);
   if(!light)continue;
   c.save();c.beginPath();c.rect(left,top,width,900-top);c.clip();
   if(showSlab){
     c.globalAlpha=.82;
     c.drawImage(stone[1],3360,499,1900,622,left,base,width,56);
     rect(left,base,width,56,'#1a716ca1');rect(left,base,width,3,'#b2ffdf')
   }
   const age=now-impact;
   const here=impactX>=a&&impactX<b&&age<1.03;
   const held=grounded&&x>=a&&x<b;
   for(let j=0;j<10;j++){
      const px=left+width*(.05+.9*((j*.618)%1));
      const py=base-7+Math.sin(now*1.7+j*9)*4;
      c.globalAlpha=(.26+.22*Math.cos(now*2+j*5))*light;
      halo(px,py,6,'#96f7e1aa');rect(px,py,2.3,2.3,'#ceffe6')
   }
   c.globalAlpha=1;
   if(held||here){
     const px=held?X(x):X(impactX),k=here?1-age/1.03:0;
     c.save();c.translate(px,base);c.scale(1,.23);
     halo(0,0,70+k*100,'rgba(118,255,220,'+(.28+k*.6)+')');c.restore();
     if(here)for(let j=0;j<19;j++){
       c.globalAlpha=k;
       const px2=px+Math.sin(j*21)*age*99,py=base-(39+j*6)*age+112*age*age;
       rect(px2,py,2,3,'#a3f3db')
     }
   }
   c.restore()
 }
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
