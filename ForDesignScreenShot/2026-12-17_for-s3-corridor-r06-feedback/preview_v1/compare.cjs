const {spawn,execFileSync}=require('child_process'),{createCanvas}=require('@napi-rs/canvas'),{once}=require('events'),path=require('path')
process.chdir(__dirname)
const W=1920,H=1080,canvas=createCanvas(W,H),g=canvas.getContext('2d')
function frames(file,ss,x){return execFileSync('ffmpeg',['-v','error','-ss',ss,'-i',path.resolve(file),'-vf','crop=960:780:'+x+':290','-frames:v','72','-pix_fmt','rgba','-f','rawvideo','pipe:1'],{maxBuffer:226000000})}
async function run(){
const src=[frames('../../2026-12-17_for-s3-corridor-playtest-r06/References/S3_Corridor_Playtest_R06/Forest_R06.mp4','29.033333',516),frames('R07_corridor_light_v2.mp4','7.633333',0)]
const enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','pipe:0','-an','-c:v','libx264','-pix_fmt','yuv420p','-crf','15','-preset','veryfast','-threads','5','-movflags','+faststart','R07_flare_comparison.mp4'],{stdio:['pipe','inherit','inherit']})
const done=once(enc,'exit'),im=g.createImageData(960,780)
g.textAlign='center';g.textBaseline='middle'
for(let frame=0;frame<306;frame++){
 let i=frame<72?frame:frame<216?Math.floor((frame-72)/2):25
 g.fillStyle='#080d12';g.fillRect(0,0,W,H)
 for(let j=0;j<2;j++){
  let cx=480+960*j
  im.data.set(src[j].subarray(i*im.data.length,(i+1)*im.data.length))
  g.save();g.beginPath();g.rect(960*j,150,960,780);g.clip()
  if(j){g.fillStyle='#000';g.fillRect(960,150,960,780)}
  // The source edge remains visible. Keep a restrained dark margin on both sides.
  g.putImageData(im,j?960+192:0,150,0,0,j?768:960,780);g.restore()
  if(j){let edge=g.createLinearGradient(1152,0,1325,0);edge.addColorStop(0,"#000");edge.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=edge;g.fillRect(1152,150,173,780)} let col=j?'#ace6fa':'#ecd2a0'
  g.fillStyle=col;g.font='20px Georgia';g.fillText(j?'R07    /    DESIGN PREVIEW':'R06    /    PLAY MODE',cx,48)
  g.font='42px Georgia';g.fillText(j?'Tomb Corridor':'Forest Path',cx,100)
 }
 g.fillStyle='#73664d';g.fillRect(959,150,2,780)
 g.fillStyle='#e6ddc9';g.font='italic 30px Georgia';g.fillText(frame<72?'Real time':frame<216?'Half speed':'Second pulse',960,997)
 g.fillStyle='#2a343c';g.fillRect(560,1040,800,3);g.fillStyle='#c0ab7e';g.fillRect(560,1040,800*(i+1)/72,3)
 if(!enc.stdin.write(canvas.data()))await once(enc.stdin,'drain')
}
enc.stdin.end();if((await done)[0])throw Error('encoder')
}
run().catch(e=>{console.error(e);process.exitCode=1})

