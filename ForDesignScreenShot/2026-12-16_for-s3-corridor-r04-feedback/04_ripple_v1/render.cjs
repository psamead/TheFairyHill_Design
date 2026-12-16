// Run with Node, @napi-rs/canvas, sharp and ffmpeg on PATH. All coordinates in R04 capture pixels.
const {createCanvas,loadImage,Path2D}=require('@napi-rs/canvas')
const {spawn}=require('node:child_process'),{once}=require('node:events')
const fs=require('node:fs'), sharp=require('sharp')
process.chdir(__dirname)
const r='../../2026-12-15_for-s3-corridor-playtest-r04/References/S3_Corridor_Playtest_R04/keys4'
const root='../../../', art={}, bg=[], W=1920,H=1080
const out=createCanvas(W,H), g=out.getContext('2d')
const {sin,cos,PI,abs,exp,min,max}=Math, sat=x=>min(1,max(0,x))
function ease(a,b,t){let v=sat((t-a)/(b-a));return v*v*(3-2*v)}
const edge=new Path2D('M32 105 Q36 93 82 87 L248 87 437 89 647 87 790 92 818 109 810 149 802 168 735 207 688 215 493 212 283 211 118 201 68 191 48 146 39 141 Z')
async function setup(){
 for(const i of [0,1]){
  let c=createCanvas(1920,1080), b=c.getContext('2d')
  const base=await loadImage(r+(i?'wide':'slab1')+'.png')
  const empty=await loadImage(r+(i?'rest2':'pinFar')+'.png')
  b.drawImage(base,0,0)
  if(i){
   b.drawImage(empty,0,0,1166,1080,0,0,1166,1080)
   for(let x=1166;x<1222;x++){
    b.globalAlpha=1-ease(1166,1222,x)
    b.drawImage(empty,x,0,1,1080,x,0,1,1080)
   }
   b.globalAlpha=1
  }else{
   b.drawImage(empty,378,0)
   b.drawImage(base,1280,0,640,1080,1280,0,640,1080)
   for(let x=1248;x<1280;x++){
    b.globalAlpha=ease(1248,1280,x)
    b.drawImage(base,x,0,1,1080,x,0,1,1080)
   }
   b.globalAlpha=1
  }
  const y=i?966:938
  for(const x of (i?[1232,1284,1336,1388]:[925,953,981,1009]))b.drawImage(empty,x-(i?0:378)-6,y-19,12,12,x-6,y-6,12,12)
  bg.push(c)
 }
 const stone=await sharp(fs.readFileSync(root+'MJ_ref/Scenes/S3_TombCorridor_v1/Playtest_R03/S3_hidden_slab_r01_U3_download_v1.png')).resize(850,286).png().toBuffer()
 art.slab=await loadImage(stone)
 for(let n of ['hair_back','body','arm','head','leg','boot']){
  let a=await loadImage(root+'TechArtAsset/Characters/Niamh/Motion_v8/parts/'+n+'.png')
  let c=createCanvas(a.width,a.height), b=c.getContext('2d')
  b.drawImage(a,0,0); b.globalCompositeOperation='source-atop'; b.fillStyle='rgba(8,37,53,.26)';b.fillRect(0,0,a.width,a.height)
  art[n]=c
  if(n==='leg'||n==='boot'){
   let f=createCanvas(a.width,a.height),h=f.getContext('2d');h.drawImage(c,0,0);h.globalCompositeOperation='source-atop';h.fillStyle='#05162760';h.fillRect(0,0,a.width,a.height);art[n+'2']=f
  }
 }
}
function glow(x,y,w,h,color,a){
 if(a<=0)return
 g.save();g.translate(x,y);g.scale(w,h);g.globalAlpha*=sat(a);g.globalCompositeOperation='screen'
 let grad=g.createRadialGradient(0,0,0,0,0,1)
 grad.addColorStop(0,color);grad.addColorStop(.32,color+'a0');grad.addColorStop(.63,color+'3d');grad.addColorStop(1,color+'00')
 g.fillStyle=grad;g.fillRect(-1,-1,2,2);g.restore()
}
function part(n,x,y,a){g.save();g.translate(x,y);g.rotate(a);g.drawImage(art[n],-x,-y);g.restore()}
function girl(x,y,feet,t,land,air){
 const breath=sin(3.3*t),swing=(feet[1].x-feet[0].x)/30
 const bob=land*7+abs(swing)*1.9+.75*breath
 g.save();g.translate(x,y);g.scale(.3,.3)
 for(let i=0;i<2;i++){
  let f=feet[i],delta=(f.x-x)/.3,dx=delta-(i?4:-4), lift=f.h/.3
  let length=167-bob/.3-lift+abs(dx)*.065
  g.save();g.translate(i?4:-4,-167+bob/.3);g.rotate(-Math.atan2(dx,length))
  g.scale(1,Math.hypot(dx,length)/167)
  g.drawImage(art[i?'leg':'leg2'],-187,-532)
  g.translate(-2,47)
  g.rotate(Math.atan2(dx,length)*.55+f.h*.015)
  g.drawImage(art[i?'boot':'boot2'],-185,-579)
  g.restore()
 }
 g.translate(-187,-699+bob/.3)
 part('hair_back',173,212,.021*breath+.04*swing+.085*air)
 part('body',187,532,0)
 part('arm',219,323,.17*swing+.025*breath+.23*air)
 part('head',180,214,.018*breath+.055*land+.026*swing+.055*air)
 g.restore()
 let u=x+22,v=y-128+bob
 g.fillStyle='#604c38';g.fillRect(u-1,v-3,2,11);g.fillRect(u-3.7,v-1,7.4,2)
 g.fillStyle='#f3e5cc';g.fillRect(u-.45,v-3,.9,9);g.fillRect(u-3,v-.45,6,.9)
 glow(u,v,31,31,'#22bcff',.58+.05*breath);glow(u,v,9,10,'#c6ffff',.82)
 glow(u,v,1,7,'#efffff',1);glow(u,v-1,5,1,'#efffff',1)
}
function plate(w,h,amount,impact,t){
 if(amount<=0)return
 g.save();g.globalAlpha=amount;g.translate(0,-3);g.scale(w/788,h/130);g.translate(-426,-86)
 g.save();g.clip(edge)
 g.globalAlpha*=.50+.16*impact;g.drawImage(art.slab,0,0,850,286)
 g.globalAlpha=amount
 let wash=g.createLinearGradient(0,86,0,216)
 wash.addColorStop(0,'#469fd875');wash.addColorStop(.29,'#3296b361');wash.addColorStop(.31,'#16436584');wash.addColorStop(1,'#02132861')
 g.fillStyle=wash;g.fillRect(0,80,850,150)
 g.globalCompositeOperation='screen'
 for(let i=0;i<5;i++){
  let x=109+i*146+30*sin(t*1.9+i)
  glow(x,96,143,53,'#00caff',.09+.07*sin(i+t*2))
 }
 g.restore()
 g.strokeStyle='rgba(78,216,255,'+(.66+.29*impact)+')';g.lineWidth=3.1;g.stroke(edge)
 g.restore()
}
function water(x,age,power,w,life=1.18){
 if(age<0||age>life)return
 const f=age/life,r=3+(w>160?78:62)*(1-(1-f)**1.6),depth=r*.163
 const amp=power*ease(0,.085,f)*(1-ease(.16,1,f))
 g.save();g.globalCompositeOperation='screen'
 g.beginPath()
 for(let i=0;i<=112;i++){
  let a=2*PI*i/112,q=1+.027*sin(a*5+age*5)+.018*cos(a*3-age*4)
  g.lineTo(x+r*cos(a)*q,depth*sin(a)*q+.42*sin(a*4+f*5)*f)
 }
 g.closePath()
 function stream(c,l,a){
  let gradient=g.createLinearGradient(-w*.56,0,w*.56,0)
  for(let k=0;k<=40;k++){
   let q=k/40
   let strength=(1-ease(.4,.5,abs(q-.5)))*(.74+.18*sin(q*29+age*6)+.08*sin(q*54-age*7))
   gradient.addColorStop(q,c+Math.round(255*strength).toString(16).padStart(2,'0'))
  }
  g.globalAlpha=amp*a;g.strokeStyle=gradient;g.lineWidth=l;g.stroke()
 }
 stream('#13beff',3.3,.43);stream('#99fff8',.96,1)
 for(const side of [-1,1]){
  let theta=1.57+side*(.66+.23*sin(age*6))
  let u=x+r*cos(theta), v=depth*sin(theta)
  if(abs(u)<w*.45)glow(u,v,8,1.55,'#ceffff',amp*.64)
 }
 g.restore()
}
function frame(i,t){
 const cx=i?1310:967,cy=i?970:942,w=i?257:139,h=i?41:22
 const hit=.8,walk=i?1.75:2.24,step=.44,start=i?-78:-23,stride=i?30:23,count=i?5:2,exit=i?5.72:20
 const zoom=ease(.55,2.55,t)*(1-ease(4.89,5.95,t)*i)
 const width=(i?954:915)-zoom*(i?280:317),dist=(i?174:170)-zoom*(i?57:53)
 const scale=W/width
 g.save();g.translate(W/2,H/2);g.scale(scale,scale);g.translate(0,dist)
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='medium';g.lineCap='round'
 g.drawImage(bg[i],-cx,-cy)
 for(let k=0;k<2;k++)glow((i?[941,1630]:[617,1259])[k]-cx,610-cy,127,139,'#17beff',.14+.055*sin(t*5+k)+.026*sin(t*12))
 let feet=[{x:start-2,h:0},{x:start+2,h:0}],events=[[hit,start,1]]
 for(let j=0;j<=count;j++){
  let a=walk+step*j,f=feet[j%2],target=start+min(j+1,count)*stride+(j===count?3:0)
  let u=sat((t-a)/step)
  f.x+=(target-f.x)*ease(0,1,u)
  if(t>=a)f.h=sin(u*PI)*(j===count?6:10)
  events.push([a+step,target,j===count?.6:.91])
 }
 const drop=1-sat((t-.12)/(hit-.12))**2,up=sat((t-exit)/.93)
 let x=(feet[0].x+feet[1].x)/2, y=-(i?180:160)*drop-180*up-109*4*up*(1-up)
 let air=sin(drop*PI)+sin(up*PI)
 let land=sin(PI*sat((t-hit)/.29))+sin(PI*sat((t-exit+.2)/.20))
 const contact=ease(hit-.035,hit+.15,t)*(1-ease(exit+.06,exit+.78,t))
 let impact=0
 for(let [a,l,p] of events)if(t>a)impact+=p*exp(-(t-a)*5.8)
 const pool=contact*(.68+.05*sin(4*t)+.22*impact)
 glow(0,5,w*.76,43,'#087ede',contact*.14)
 plate(w,h,contact,impact,t)
 glow(x,1,79,27,'#15c9fa',pool*.5)
 glow(x,0,60,8,'#58ffe2',pool*.8)
 glow(x,0,34,3,'#90f9ff',pool*.8)
 if(contact<1)water(0,((t+.48)%1.75),.28*(1-contact),w,1.75)
 if(t>hit&&t<exit+.9){
  for(let [a,l,p] of events){
   water(l,t-a,p,w)
   water(l,t-a-.21,p*.6,w,.91)
  }
  for(let a=hit+1;a<walk+.06;a+=1.23)water(start,t-a,.36,w,1.47)
  for(let a=walk+(count+1)*step+.72;a<exit&&a<t;a+=1.28)water(start+count*stride,t-a,.33,w,1.49)
 }
 if(up>0){let dx=up*126;x+=dx;for(let f of feet)f.x+=dx;water(start+count*stride,t-exit,.62,w,.84)}
 girl(x,y,feet,t,land,air)
 glow(x,-6,39,29,'#26c6ff',pool*.37);glow(x,0,31,5,'#94fff7',pool*.53)
 g.restore()
 g.fillStyle='#02060a';g.globalAlpha=max(1-ease(0,.25,t),ease(i?6.67:4.68,i?7:5,t));g.fillRect(0,0,W,H);g.globalAlpha=1
}
async function render(){
 await setup()
 for(let [i,t,key] of [[0,1.24,'landing'],[1,3.17,'walk']]){
  frame(i,t);fs.writeFileSync('S3_04_'+key+'_v1.png',out.toBuffer('image/png'))
 }
 if(process.argv.includes('--still'))return
 const enc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709','-c:v','libx264','-threads','6','-pix_fmt','yuv420p','-crf','14','-preset','fast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','S3_04_ripple_v1.mp4'],{stdio:['pipe','inherit','inherit']})
 const done=once(enc,'exit')
 for(let j=0;j<360;j++){
  frame(+(j>=150),j/30-(j>=150?5:0))
  if(!enc.stdin.write(out.data()))await once(enc.stdin,'drain')
 }
 enc.stdin.end();if((await done)[0])throw Error('ffmpeg')
}
render().catch(e=>{console.error(e);process.exitCode=1})

