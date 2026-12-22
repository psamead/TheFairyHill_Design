// Section 2 local coordinates in u. R01 is a layout study, not a Unity scene.
const cfg={span:38.4,start:1.55,exit:37.6,mark:6.25,wall:19.5,reach:1.4,
 profile:[[0,-.65],[4,-.65],[8,0],[14,0],[21,0],[24,0],[27,.58],[33,.58],[38.4,.58]]};
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
const course=cfg.profile.slice(1).map(([b,r],i)=>[cfg.profile[i][0],b,cfg.profile[i][1],r]);
function ground(u){let [a,b,l,r]=course.find(k=>u<k[1])||course.at(-1);return l+(r-l)*clamp((u-a)/(b-a))}
let review=null,jumpFrom=-1,x,y,dir,v,speed,stride,grounded,mode,elapsed,now=0,seen=false,fragment=false,notice=0,entered=false,nearLast=false,buffer=0,jumpCut=false;
let ambient=()=>{},cue=()=>{};
function warp(u){
 if(typeof ready!=='undefined'&&ready){previewOnly=returningFromShots=false;entryPlate=null}
 gate.surface=null;review=null;jumpFrom=-1;x=Math.max(.65,Math.min(cfg.exit,u));y=ground(x);on=-1;eye=y;book=false;dir=1;v=speed=elapsed=stride=notice=buffer=0;grounded=true;mode='walk';nearLast=false;ambient(1)
}
function resetRun(){resetGate();seen=fragment=entered=false;warp(cfg.start)}
const touchable=()=>on<0&&grounded&&Math.abs(x-cfg.wall)<=cfg.reach;
function pulse(){
 if(book||study.view!=='walk'||gateEvent()!=='pulse')return;
 gate.lit=true;keys.clear();buffer=0;dir=1;cue(3)
}

function startStory(kind){
 if(kind==='touch')wallPlate=null;
 keys.clear();
 if(kind==='tile'||kind==='flower'){
  frozen=layer(1600,900);frozen.getContext('2d').drawImage(cv,0,0)
 }
 mode=kind;elapsed=buffer=speed=notice=0;ambient(.18);cue(kind==='touch'?1:2)
}
function activate(){
 if(gateEvent()==='tile'||tryGate())return;
 if(mode==='end'){warp(5.5);on=4;eye=y=8.3;dir=1;return}
 if(mode==='walk'&&touchable()){dir=x<=cfg.wall?1:-1;startStory('touch')}
}
function nextPage(){
 if(mode==='resonance')return;
 if(goldPlaying()){advanceGold();return}
 if(mode==='touch'){mode='legend';cue(2)}
 else if(mode==='legend'){mode='return'}
 else if(mode==='return'){return}
 else if(mode==='flower')mode='field';
 else{finishMemory();return}
 elapsed=0
}
function finishMemory(){
 if(mode==='resonance'){finishResonance();return}
 if(goldPlaying()){exitGold();return}
 if(mode==='walk'||mode==='end')return;
 if(['touch','legend','return'].includes(mode)&&!fragment){notice=2.4;fragment=true;cue(4)}
 if(review){
  const back=review;review=null;frozen=null;
  mode=back.mode;elapsed=back.elapsed;book=back.book;gate.card=back.card;
  ambient(1);toggleBag();return
 }
 if(mode==='tile')gate.flash=1.65;
 frozen=null;mode='walk';elapsed=0;buffer=0;ambient(.65);
}

function tick(dt,d=0,walk=false){

 flip=Math.max(0,flip-dt);if(book)return;
 if(mode==='resonance'){
  const last=elapsed;elapsed+=dt;now+=dt;
  x=startX; // The boot pivot offset is visual only.
  y=eye=ground(x);
  if(last<1.2&&elapsed>=1.2)cue(2);
  if(withShots&&last<1.95&&elapsed>=1.95){beginGold();return}
  if(last<2.5&&elapsed>=2.5)cue(3);
  if(elapsed>=6)finishResonance();
  return
 }
 if(goldPlaying()){
  elapsed+=dt;
  if(elapsed>=(mode==='charge'?chargeTime:revealTime))advanceGold();
  return
 }
 if(mode==='tile'){elapsed+=dt;return}
 eye+=(Math.min(y,8.3)-eye)*(1-Math.exp(-dt*(grounded?8:2.7)));
 now+=dt;gate.flash=Math.max(0,gate.flash-dt);if(gate.open&&gate.slide<1){gate.slide=clamp(gate.slide+dt/gate.duration);if(gate.slide===1)gateSound('Latch')}elapsed+=dt;notice=Math.max(0,notice-dt);
 if(mode==='end'||surveying()){buffer=0;return}
 if(mode!=='walk'){
  if(mode==='touch'&&elapsed>=touchPush+sweepDuration)nextPage();
  else if(mode==='legend'&&elapsed>=palmLeave){mode='return';elapsed-=palmLeave}
  else if(mode==='return'&&elapsed>=returnTime)finishMemory();
  return
 }
 if(d)dir=d;
 while(dt>0){
  let h=Math.min(dt,1/120);dt-=h;
  if(grounded&&buffer>0){jumpFrom=on;grounded=false;v=12;buffer=0;on=-1}
  buffer=Math.max(0,buffer-h);
  let nx=Math.max(.65,Math.min(cfg.exit,x+d*h*(walk?2.3:5.6)));
  if(gate.slide<.95&&nx<4.6&&y>6)nx=4.6;
  speed=Math.abs(nx-x)/h;x=nx;
  if(on>=0&&(x<ledges[on][0]||x>ledges[on][1])){jumpFrom=on;on=-1;grounded=false;v=0}
  if(grounded){y=on<0?ground(x):ledges[on][2];stride+=speed*h*(walk?2.4:3.27)}
  else{
   if(jumpCut&&v>6&&!gate.lit)v=6;let g=v>0?30:45,prev=y;y+=v*h-.5*g*h*h;v-=g*h;
   if(v<=0){
    for(let i=4;i>=0;i--){const [l,r,H]=ledges[i];if(active(i)&&prev>=H&&y<=H&&x>=l&&x<=r){y=H;on=i;v=0;grounded=true;break}}
    if(y<=ground(x)){y=ground(x);on=-1;grounded=true;v=0}
   }
  }
 }
 collectFires();updateSurface();
 const found=grounded&&tileHere();
 if(found){tryGate();return}
 if(on<0&&grounded&&Math.abs(x-cfg.wall)<3.9&&!seen){seen=true;cue(0)}
 const near=touchable();
 if(near!==nearLast){ambient(near?.45:1);if(near){entered=true;cue(0)}nearLast=near}
 if(on===4&&x<=2.25&&gate.open&&!missingItems().length&&gate.placed.length===3){mode='end';speed=0;elapsed=0;ambient(.3)}
}
resetRun();
