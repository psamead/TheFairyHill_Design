// The second section carries five lights into this standalone trial.
const wispAt=[3.55,12.4,15.25,26.8];
function collectFires(){
 for(const [i,u] of wispAt.entries()){
  if(gate.claimed.has(i)||Math.abs(x-u)>.525||Math.abs(y+1-ground(u)-1.13) > 2)continue;
  gate.claimed.set(i,now);cue(4)
 }
}
function drawFires(X,Y,glow){
 for(const [i,u] of wispAt.entries()){
  const age=gate.claimed.has(i)?now-gate.claimed.get(i):-1;
  if(age>.52)continue;
  const t=ease(age/.25),dest=X(x)+dir*17,body=floor-y*unit-102;
  const fx=X(u)*(1-t)+dest*t,fy=(Y(u)-94-28*Math.sin(i*4))*(1-t)+body*t;
  if(fx< -220||fx>1820)continue;
  if(age>=.25){
   let p=(age-.25)/.27;c.save();c.globalAlpha=1-p;
   for(let j=0;j<10;j++)halo(dest+42*p*Math.cos(2.4*j),body+36*p*Math.sin(2.4*j),6,'#bcffff');
   c.restore();continue
  }
  firelight(fx,fy,i,(.72+.06*Math.sin(now*3+i))*(1-.55*glow)*(1-.82*t))
 }
}
function fireCount(){
 firelight(59,128,0,.87);text(String(5+gate.claimed.size),103,124,34,'#fff0c8','left')
}
// TombCorridorSequence.LateUpdate glint envelope, adapted to local origin.
function goldGlint(px,py){
 const cycle=now/1.2,phase=cycle%1,breath=ease(1-Math.abs(phase*2-1));
 const flare=Math.floor(cycle)%3===2&&phase>=.5&&phase<.625?Math.sin(Math.PI*(phase-.5)/.125):0;
 const scale=(.27+.73*ease(Math.abs(x-cfg.mark)/2))*(.35+.19*breath+.20*flare);
 c.save();c.translate(px,py);c.rotate(-(28+45*(Math.floor(cycle)+ease(phase*2)))*Math.PI/180);
 c.scale(scale,scale);c.globalCompositeOperation='lighter';halo(0,0,99,'#ffb437ac');
 c.shadowBlur=8;c.shadowColor='#ffc452';
 stroke('M0 -92 Q3 -6 8 -5 L89 0 L8 5 Q3 6 0 92 Q-3 6 -8 5 L-89 0 L-8 -5 Q-3 -6 0 -92Z','#ffca56',1,'#ffefbe');c.restore()
}
// Precompute one gold rim per sprite, preserving alpha without a file-origin pixel read.
const goldBoards=[];
function bakeGold(){
 for(let j=0;j<4;j++){
  const el=layer(820,340),g=el.getContext('2d'),img=kitImages[j];
  for(let a=0;a<Math.PI*2;a+=Math.PI/12)g.drawImage(img,10+6*Math.cos(a),10+6*Math.sin(a),800,320);
  g.globalCompositeOperation='source-in';g.fillStyle='#ffdc77';g.fillRect(0,0,820,340);
  g.globalCompositeOperation='destination-out';g.drawImage(img,10,10,800,320);goldBoards.push(el)
 }
}
function updateSurface(){
 const i=gate.lit?nearest():-1;
 if(i<0||i>=4){gate.surface=null;return}
 if(gate.surface?.i!==i)gate.surface={i,begin:now,moved:now,steps:[],last:x,dist:0,landed:false};
 const a=gate.surface;
 if(on!==i||!grounded){a.landed=false;return}
 if(!a.landed){a.landed=true;a.hit=a.moved=now;a.steps.push([x,now,1]);a.dist=0;a.last=x;cue(1)}
 const d=Math.abs(x-a.last);a.last=x;if(d>.002)a.moved=now;
 a.dist+=d;
 if(a.dist>=.42){a.dist%=.42;a.steps.push([x,now,.78])}
 while(a.steps.length&&now-a.steps[0][1]>1.16)a.steps.shift()
}
function drawGoldBoard(j,w){
 const a=gate.surface?.i===j?gate.surface:null;
 const visible=a?clamp((now-a.begin)/.12)*(1-.76*ease((now-a.moved-.45)/2.2)):1;
 const hit=a&&a.landed?clamp(1-(now-a.hit)/.6):0;
 const W=w*[1.09,1.035,1.04,1.055][j],dy=-W*.4*[.082,.066,.106,.092][j];
 c.save();c.globalAlpha*=visible;
 halo(w/2,4,156,'#ffbd4844');c.shadowColor='#ffba36';c.shadowBlur=15;
 c.save();c.globalAlpha*=.64+.32*hit;
 c.drawImage(goldBoards[j],(w-W)/2-W/80,dy-W/80,W*1.025,W*.425);c.restore();
 c.shadowBlur=0;c.save();c.globalAlpha*=.61+.15*hit;drawKitBoard(j,w);c.restore();
 if(a?.landed){
  const px=(x-ledges[j][0])*unit;
  halo(px,0,55,'#ffe588cf');
  c.beginPath();c.rect(0,-30,w,60);c.clip();
  for(const [u,t,s] of a.steps)for(const [delay,dur,reach,strength] of [[0,.96,.93,1],[.21,.95,.74,.66]]){
   const f=(now-t-delay)/dur;if(f<=0||f>=1)continue;
   const rad=unit*(.075+reach*f*(1.65-.65*f));
   c.save();c.globalAlpha*=strength*s*ease(f/.09)*(1-ease((f-.28)/.72));
   c.strokeStyle='#ffe3a1';c.lineWidth=1.9;c.beginPath();c.ellipse((u-ledges[j][0])*unit,0,rad,rad*.16,0,0,2*Math.PI);c.stroke();c.restore()
  }
 }
 c.restore()
}
let lastCreak=-1, sounding=null;
function stopGateAudio(){if(sounding){sounding.pause();sounding=null}}
function gateSound(key){
 if(!ac||ac.state!=='running')return;
 if(key==='Creak'){
  lastCreak=lastCreak<0?Math.floor(Math.random()*3):(lastCreak+1+Math.floor(Math.random()*2))%3;
  key+='_0'+(lastCreak+1)
 }
 stopGateAudio();
 const audio=sounding=new Audio('../../../../TechArtAsset/Audio/SFX/SFX_Gate_'+key+'_v3.ogg');
 audio.volume=.7;audio.play().catch(()=>{$('cap').textContent='门声载入失败'})
}
// A focused inspection path. Keep this separate from actual progression.
function doorTrial(){
 stopGateAudio();resetRun();walkTo(5.5);on=4;eye=y=8.30;dir=-1;
 gate.checked=gate.lit=gate.flower=fragment=true;gate.bag=[1,3,2];gate.placed=[2,1];leaf=1
}
document.getElementById('demoDoor').onclick=()=>{doorTrial();book=true;cv.focus()};
