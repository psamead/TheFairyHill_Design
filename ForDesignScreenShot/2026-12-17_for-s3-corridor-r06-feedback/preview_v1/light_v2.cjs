// R06 design motion study. Run with node render.cjs <Unity project path>. Source images stay untouched.
const {createCanvas,loadImage}=require('@napi-rs/canvas'), {spawn,execFileSync}=require('child_process'),{once}=require('events'),fs=require('fs'),path=require('path');
process.chdir(__dirname);
const unity=process.argv[2]+'/Assets/_Project/',art=unity+'Art/Backgrounds/S3_TombCorridor/',root='../../../',M='../../2026-12-17_for-s3-corridor-playtest-r06/References/S3_Corridor_Playtest_R06/',F=root+'MJ_ref/Slideshow/Iron_Pulse_Memory_v1/';
const W=1920,H=1080,c=createCanvas(W,H),g=c.getContext('2d'),{sin,cos,PI,max,min,exp}=Math;
const clamp=t=>max(0,min(1,t)),E=(t,a,b)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)};
function layer(a,draw,op='source-over'){if(a<=0)return;g.save();g.globalAlpha=clamp(a);g.globalCompositeOperation=op;draw();g.restore()}
function plate(im,a=1){layer(a,()=>g.drawImage(im,0,0,W,H))}
function wash(color,a=1){layer(a,()=>{g.fillStyle=color;g.fillRect(0,0,W,H)})}
function glow(x,y,r,a,hue='56,192,255'){
 if(r<=0||a<=0)return;layer(a,()=>{let q=g.createRadialGradient(x,y,0,x,y,r);for(const [k,v] of [[0,1],[.14,.72],[.41,.27],[.72,.07],[1,0]])q.addColorStop(k,'rgba('+hue+','+v+')');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)},'lighter')
}
function sprite(im,x,y,w,h,a,r=0){layer(a,()=>{g.translate(x,y);g.rotate(r);g.drawImage(im,-w/2,-h/2,w,h)},'lighter')}
async function tint(p,color){let im=await loadImage(p),v=createCanvas(im.width,im.height),q=v.getContext('2d');q.drawImage(im,0,0);q.globalCompositeOperation='source-in';q.fillStyle=color;q.fillRect(0,0,v.width,v.height);return v}
let soft,star,ring,flames,room,base,portrait,seal,firepage,warm;
function lens(x,y,r,a,angle,h){glow(x,y,142*a,.72*a);glow(x,y,40*a,a,'200,248,255');glow(x,y,19*a,a,'255,255,255');
 if(h>0)sprite(ring,x,y,r*2.5,r*2.5,h);if(a>0){sprite(star,x,y,a*690,a*690,a,angle);sprite(star,x,y,a*680,a*680,.45*a,angle)}}
function fire(t,x,y,i){
 let z=t-14.9-i*.32,A=E(z,0,.35);if(!A)return;
 let p=z*5+i*2.2,osc=.9+.07*sin(p)+.03*cos(1.6*p),rise=1+.26*Math.exp(-((z-.31)**2)/.027);
 glow(x,y,390,A*osc*.29,'31,137,185');glow(x,y,132,.57*A*osc);glow(x,y,59,A*.66);
 const scale=rise*(.25+.75*A),phase=z*3+i,idx=Math.floor(phase)%3,k=E(phase%1,0,1);
 for(let n=0;n<2;n++){let weight=n?k:1-k,m=flames[(idx+n)%3];sprite(m,x+2*sin(p),y-9,54*scale,91*scale*osc,A*weight,-.11*sin(p));sprite(m,x,y+5,30*scale,52*scale,A*weight,.12)}
 for(let j=0;j<4;j++){let u=(z*.61+j*.27)%1;glow(x+11*sin(j*5+u*4),y-24-91*u,5,A*sin(u*PI)*.96)}
}
// Screen-relative chest shader. Unity Y is up. Here, the canvas origin is top left.
const linear=Array.from({length:256},(_,i)=>Math.pow(i/255,2.2)),encoded=Array.from({length:4097},(_,i)=>255*Math.pow(i/4096,1/2.2));
const abs=Math.abs,sqrt=Math.sqrt;
function chest(t){
 const B=clamp(t/.96)*2,first=Math.pow(max(0,sin(PI*min(B,1))),1.4),second=E(B,1,2),size=.22*first+.32*second;
 const sn=sin(t*2.3),cs=cos(t*2.3),travel=clamp((t-.68)/1.38);
 const width=(.011+.119*travel)*H,rad=(Math.hypot(1632,681)+.14*H)*Math.pow(travel,1.36);
 const gain=E(travel,0,.07)*.40,fade=1-E(t,2.06+.96*.15,2.06+.96*.72),S=size*H;
 const pixels=g.getImageData(0,0,W,H),d=pixels.data,edge=rad+width,r0=max(0,rad-width),rr=r0*r0,rr2=edge*edge;
 for(let y=0;y<H;y++){
  const dy=681-y-.5;
  for(let x=0;x<W;x++){
   const dx=x-288+.5,r2=dx*dx+dy*dy;
   if(r2>1.18*S*S && (r2>rr2||r2<rr))continue;
   let dist=sqrt(r2),ringA=gain*(1-E(abs(dist-rad),0,width)),hot=0;
   if(S>.01&&r2<1.18*S*S){
    const a=abs(cs*dx-sn*dy),b=abs(sn*dx+cs*dy),along=max(a,b)/S;
    const rem=clamp(1-along),across=min(a,b)/max(.0004*H,S*.032*rem);
    hot=clamp((exp(-across*across)*rem+exp(-dist/(S*.095)))*clamp(size*180))*fade
   }
   if(ringA+hot<.0003)continue;
   const j=(y*W+x)*4,q=(1-ringA)*(1-hot),k=ringA*(1-hot);
   d[j]=encoded[min(4096,(4096*(linear[d[j]]*q+.16*k+.67*hot))|0)];
   d[j+1]=encoded[min(4096,(4096*(linear[d[j+1]]*q+.69*k+.94*hot))|0)];
   d[j+2]=encoded[min(4096,(4096*(linear[d[j+2]]*q+k+hot))|0)]
  }
 }
 g.putImageData(pixels,0,0);
}
function mainFrame(t){
 wash('#000');
 if(t<3)plate(seal,1-E(t,1.78,2.93));
 if(t>=3&&t<7.6){
  plate(portrait,E(t,4.04,5.37));
  let p=E(t,3.26,3.91),a=E(t,5.51,6.12),k=E(t,5.94,7.43);
  glow(944,548,68*p,.93*p);glow(944,548,20*p,p,'222,252,255');
  lens(944,548,20+124*E(t,5.97,6.35)+1310*k*k,a*(1+1.5*k),-.14+1.90*E(t,5.51,7.43),E(t,5.97,6.28));
  wash('#ecfbff',E(t,6.84,7.42))
 }
 if(t>=7.6){
  const age=t-7.48,progress=clamp((age-.68)/1.38);
  const R=(Math.hypot(1632,681)+.14*H)*Math.pow(progress,1.36);
  if(t<10.25){
   if(R>0){
    g.save();g.beginPath();g.arc(288,681,R,0,PI*2);g.clip();
    const blur=clamp((age-.16)/2.86)*(1-E(age,1.35,2.20));
    plate(room,.93);plate(soft,clamp(blur*2.1)*.91);g.restore();
   }
   chest(age);
   wash('#ecfbff',1-E(t,7.6,7.84));
  }else plate(room,.93);
  glow(288,681,97,.34+.065*sin(t*2));
  if(t>=10.25&&t<14.82){
   const f=E(t,10.25,11.02)*(1-E(t,13.89,14.82));
   wash('#03090e',1-Math.abs(f*2-1));plate(firepage,E(f,.38,1))
  }
  if(t>14.8){
   const sunlight=E(t,16.78,19.06)*(.165+.033*sin((t-18.5)*2*PI/3.75));
   plate(warm,sunlight);
   for(let i=0;i<3;i++)fire(t,[470,1260,1900][i],[627,599,599][i],i);
  }
 }
 wash('#000',E(t,22.62,23.4))
}
function tagPlate(src,bg,Y){
 let v=createCanvas(W,H),q=v.getContext('2d');q.drawImage(bg,0,0);
 q.drawImage(src,0,0,W,Y-31,0,0,W,Y-31);
 q.drawImage(src,0,Y+31,W,H-Y-31,0,Y+31,W,H-Y-31);
 // Keep the whole captured lower frame outside the old hint rectangle.
 for(let x of [0,1290])q.drawImage(src,x,Y-31,630,62,x,Y-31,630,62);
 let lab=createCanvas(660,62),j=lab.getContext('2d');j.drawImage(src,630,Y-31,660,62,0,0,660,62);
 let im=j.getImageData(0,0,660,62),d=im.data;
 for(let k=0;k<d.length;k+=4){let a=clamp((d[k]-62)/135)*clamp((d[k]-d[k+2]+10)/40);d[k+3]=255*a;d[k]=255;d[k+1]=226;d[k+2]=170}
 j.putImageData(im,0,0);
 q.fillStyle='rgba(4,8,11,.6)';q.fillRect(641,518,638,44);q.drawImage(lab,630,509);return v
}
async function run(){
 const frame=k=>loadImage(M+k+'.jpg');
 [seal,portrait,base,firepage,warm]=await Promise.all(['sealed','cold0','edge','firepage','dark'].map(s=>frame('Corridor_'+s)));
 star=await tint(F+'FP03_handdrawn_pulse_v1/FP03_U1_cross_star_v1.png','#dbfaff');
 ring=await tint(F+'FP03_fullscreen_pulse_v2/FP03_U1_lens_ring_v2.png','#89dcff');
 flames=await Promise.all(['Wisp','WispB','WispC'].map(s=>tint(art+s+'.png','#43d5ff')));
 room=base;soft=await loadImage(await require('sharp')(fs.readFileSync(M+'Corridor_edge.jpg')).blur(6.3).png().toBuffer()); // Last unlit frame before the ambient ray begins.
 const extract=(k,t)=>loadImage(execFileSync('ffmpeg',['-v','error','-ss',String(t),'-i',path.resolve(M+k+'_R06.mp4'),'-frames:v','1','-f','image2pipe','-vcodec','png','pipe:1'],{maxBuffer:1e7}));
 const forest=tagPlate(await frame('Forest_land0'),await extract('Forest',1.40),718);
 const corridor=tagPlate(await frame('Corridor_land0'),await extract('Corridor',50.04),678);
 let cross=await frame('Forest_card'),pin=await frame('Corridor_memory1');
 function pickup(t){
  let i=Math.floor((t+.0001)/3.6),f=t-3.6*i;wash('#000');plate([cross,pin,forest,corridor][i]);
  if(i===0){g.save();g.translate(900,360);g.scale(.25,.25);g.fillStyle='#000';g.fill(new (require('@napi-rs/canvas').Path2D)('M191 202 L200 186 Q213 207 229 198 L239 192 Q252 204 262 199 L280 186 Q310 226 273 268 Q240 255 209 268 Q182 246 191 202 Z'));g.restore()}
  wash('#000',1-E(f,0,.36)+E(f,3.25,3.6));
 }
 async function encode(name,duration,draw){
 const enc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-an','-c:v','libx264','-threads','6','-pix_fmt','yuv420p','-crf','15','-preset','veryfast','-movflags','+faststart',name],{stdio:['pipe','inherit','inherit']});
 let done=once(enc,'exit');for(let i=0;i<duration*30;i++){draw(i/30);if(!enc.stdin.write(c.data()))await once(enc.stdin,'drain')}
 enc.stdin.end();if((await done)[0])throw Error('ffmpeg');console.log(name)
 }
 await encode('light_silent_v2.mp4',23.4,mainFrame)
}
run().catch(e=>{console.error(e);process.exitCode=1})



