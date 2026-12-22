// Section 2 local coordinates in u. R01 is a layout study, not a Unity scene.
const cfg={span:38.4,start:1.55,exit:37.6,mark:7.25,wall:22.5,reach:1.4,
 profile:[[0,.2],[5,.2],[9,0],[12,0],[14,-.42],[16.6,-.42],[18.6,0],[26.6,0],[30,.48],[33,.48],[36,.14],[38.4,.14]]};
const clamp=t=>Math.max(0,Math.min(1,t)),ease=t=>clamp(t)**2*(3-2*clamp(t));
const course=cfg.profile.slice(1).map(([b,r],i)=>[cfg.profile[i][0],b,cfg.profile[i][1],r]);
function ground(u){let [a,b,l,r]=course.find(k=>u<k[1])||course.at(-1);return l+(r-l)*clamp((u-a)/(b-a))}
let x,y,dir,v,speed,stride,grounded,mode,elapsed,now=0,seen=false,fragment=false,notice=0,entered=false,nearLast=false,buffer=0,jumpCut=false;
let ambient=()=>{},cue=()=>{};
function warp(u){
 x=Math.max(.65,Math.min(cfg.exit,u));y=ground(x);dir=1;v=speed=elapsed=stride=notice=buffer=0;grounded=true;mode='walk';nearLast=false;ambient(1)
}
function resetRun(){seen=fragment=entered=false;warp(cfg.start)}
const touchable=()=>grounded&&Math.abs(x-cfg.wall)<=cfg.reach;
function activate(){
 if(mode==='end'){warp(34.6);dir=-1;return}
 if(mode==='walk'&&touchable()){dir=x<=cfg.wall?1:-1;mode='touch';elapsed=speed=buffer=notice=0;ambient(.18);cue(1)}
}
function nextPage(){
 if(mode==='touch'){mode='echo';cue(2)}
 else if(mode==='echo'){mode='turn';cue(3)}
 else if(mode==='turn'){mode='return'}
 else if(mode==='return'){finishMemory();return}
 elapsed=0
}
function finishMemory(){
 if(mode==='walk'||mode==='end')return;
 if(!fragment){notice=2.4;fragment=true;cue(4)}else notice=0;
 mode='walk';elapsed=0;buffer=0;ambient(.45)
}
function tick(dt,d=0,walk=false){
 now+=dt;elapsed+=dt;notice=Math.max(0,notice-dt)
 if(mode==='end')return;
 if(mode!=='walk'){
  if(elapsed>=({touch:1.25,echo:3.2,turn:1.95,return:2.1})[mode])nextPage();
  return
 }
 if(d)dir=d;
 while(dt>0){
  let h=Math.min(dt,1/120);dt-=h;
  if(grounded&&buffer>0){grounded=false;v=12;buffer=0;jumpCut=false}
  buffer=Math.max(0,buffer-h);
  let nx=Math.max(.65,Math.min(cfg.exit,x+d*h*(walk?2.4:5.6)));
  speed=Math.abs(nx-x)/h;x=nx;
  if(grounded){y=ground(x);stride+=speed*h*(walk?3.27:2.24)}
  else{if(jumpCut&&v>6)v=6;let g=v>0?30:45;y+=v*h-.5*g*h*h;v-=g*h;
   if(y<=ground(x)&&v<0){y=ground(x);grounded=true;v=0}}
 }
 if(Math.abs(x-cfg.wall)<3.9&&!seen){seen=true;cue(0)}
 const near=touchable();
 if(near!==nearLast){ambient(near?.45:1);if(near){entered=true;cue(0)}nearLast=near}
 if(x>=cfg.exit&&grounded){mode='end';speed=0;elapsed=0;ambient(.3)}
}
resetRun();

