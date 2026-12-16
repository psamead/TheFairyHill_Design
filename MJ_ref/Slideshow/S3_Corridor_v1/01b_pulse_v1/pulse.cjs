// 30 fps. Reuse FP03 timing, masks and pivot. Run from the shot directory.
const {createCanvas,loadImage}=require('@napi-rs/canvas'),s=require('sharp'),fs=require('fs'),{spawn}=require('child_process'),{once}=require('events')
process.chdir(__dirname)
const W=1920,H=1080,X=W/2+(2864-2912)*H/3264,Y=1656*H/3264,S=1280*H/3264;
const ease=(t,a,b)=>{let v=Math.max(0,Math.min(1,(t-a)/(b-a)));return v*v*(3-2*v)}
function track(t,P){let v=P[0][1];for(let i=1;i<P.length;i++)v+=(P[i][1]-P[i-1][1])*ease(t,P[i-1][0],P[i][0]);return v}
async function main(){
const [base,star,arc,ring]=await Promise.all([s('S3_corridor_01b_U3_cold_v1.png').resize(W,H,{fit:'cover'}).png().toBuffer().then(b=>loadImage(b)),...['Star','Arc','Ring'].map(k=>loadImage('01b_'+k+'_cyan_v1.png'))])
const canvas=createCanvas(W,H),g=canvas.getContext('2d')
function sprite(im,q,a,r=0){if(a<=0||q<.001)return;g.save();g.translate(X,Y);g.rotate(r*Math.PI/180);g.globalAlpha=Math.min(1,a);let d=S*q;g.drawImage(im,-d/2,-d/2,d,d);g.restore()}
function frame(t){
 g.drawImage(base,0,0)
 const first=ease(t,.24,.50)-ease(t,.50,.72),second=ease(t,.72,.98),expand=ease(t,.98,1.96);
 const size=.08+.69*first+.1*ease(t,.50,.72)+.82*second+7.60*expand
 const rot=-14+11*ease(t,.24,.72)+19*ease(t,.72,1.96)
 const flash=first+.20*ease(t,.5,.72)+.80*second
 sprite(arc,track(t,[[.92,.38],[1.15,1.53],[1.40,3.1]]),ease(t,.92,1.11)*(1-ease(t,1.17,1.40)),rot+15)
 sprite(ring,track(t,[[1,.52],[1.23,1.30],[1.96,6.90],[2.16,7.55]]),ease(t,1,1.20)*.80)
 sprite(star,size,flash,rot)
 g.fillStyle='#fff';g.globalAlpha=ease(t,1.63,2.16);g.fillRect(0,0,W,H);g.globalAlpha=1
}
const enc=spawn('ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709','-c:v','libx264','-threads','4','-pix_fmt','yuv420p','-crf','14','-preset','fast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart','S3_01b_pulse_v1.mp4'],{stdio:['pipe','inherit','inherit']})
let done=once(enc,'exit')
for(let i=0;i<81;i++){
 frame(i/30)
 if(i===49)fs.writeFileSync('S3_01b_pulse_peak_v1.png',canvas.toBuffer('image/png'))
 if(!enc.stdin.write(canvas.data()))await once(enc.stdin,'drain')
}
enc.stdin.end();if((await done)[0])throw Error('ffmpeg')
}
main().catch(e=>{console.error(e);process.exitCode=1})
