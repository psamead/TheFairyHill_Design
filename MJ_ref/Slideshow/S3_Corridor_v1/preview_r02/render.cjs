// Run from ShareWorkFolder. SKIA_PATH = skia-canvas package. No changes to source artwork.
const {Canvas,FontLibrary,loadImage}=require(process.env.SKIA_PATH||'skia-canvas'),fs=require('fs'),{spawn,execFileSync}=require('child_process'),path=require('path')
const D=__dirname, T=process.env.TEMP+'/s3_corridor_02_u4/', R='ForDesignScreenShot/2026-12-14_for-s3-corridor-section1-r01/References/S3_Corridor_Section1_R01/', A='MJ_ref/Scenes/S3_TombCorridor_v1/Playtest_R03/'
fs.mkdirSync(T,{recursive:true});FontLibrary.use('Fondamento','TechnicalArt/fonts/Fondamento-Regular.ttf')
const W=1920,H=1080,fps=24,secs=15,pi=Math.PI,sin=Math.sin,cos=Math.cos,cl=v=>Math.max(0,Math.min(v,1)),r=(t,a,b)=>{let x=cl((t-a)/(b-a));return x*x*(3-2*x)}
function layer(w=W,h=H){let c=new Canvas(w,h);c.gpu=false;return c}
let c=layer(),g=c.getContext('2d'),im={}
function fill(col,a=1){g.fillStyle=col;g.globalAlpha=cl(a);g.fillRect(0,0,W,H);g.globalAlpha=1}
function draw(pic,a=1){if(a<=0)return;g.globalAlpha=cl(a);g.drawImage(pic,0,0,W,H);g.globalAlpha=1}
function aura(x,y,rx,ry,col,p,op='screen',soft=.34){
 if(p<=0)return;g.save();g.translate(x,y);g.scale(rx,ry);let grad=g.createRadialGradient(0,0,0,0,0,1);
 grad.addColorStop(0,col);grad.addColorStop(.36,col+Math.round(soft*255).toString(16).padStart(2,'0'));grad.addColorStop(1,col+'00')
 g.fillStyle=grad;g.globalAlpha=cl(p);g.globalCompositeOperation=op;g.fillRect(-1,-1,2,2);g.restore()
}
function vignette(){let gr=g.createRadialGradient(964,552,310,964,552,1140);gr.addColorStop(0,'#02081100');gr.addColorStop(1,'#01050bc8');g.fillStyle=gr;g.fillRect(0,0,W,H)}
function renderLayer(fn,w=W,h=H){const old=g,b=layer(w,h);g=b.getContext('2d');fn();g=old;return b}
function sprite(src,w,h,kind){
 let b=renderLayer(()=>g.drawImage(src,0,0,w,h),w,h),q=b.getContext('2d'),d=q.getImageData(0,0,w,h),z=d.data
 for(let i=0;i<z.length;i+=4){
 const x=i/4%w/w,y=i/4/w/h
 if(kind==='hot'||kind==='cool'){
 let u=kind==='hot'?x:1-x,edge=(1-u)**3
 let factors=kind==='hot'?[.59+.39*edge,.51+.32*edge,.46+.18*edge]:[.43+.22*edge,.56+.4*edge,.72+.36*edge]
 for(let j=0;j<3;j++)z[i+j]=z[i+j]*factors[j]+[1,4,8][j]
 }else{
 let a=cl((z[i+2]-88)/135)*cl((z[i+1]-61)/100)
 if(kind==='a')a*=r(x,.06,.28)*r(1-x,.06,.28)*r(y,.06,.3)*r(1-y,.04,.26)
 const core=cl((z[i]-50)/175)
 z[i]=29+205*core;z[i+1]=173+79*core;z[i+2]=255;z[i+3]=255*a
 }
 }q.putImageData(d,0,0);return b
}
function girl(cold){
 let x=803,y=984,h=404,w=225
 aura(x+5,y-7,186,28,'#000000',.94,'source-over',.75)
 aura(x+10,y-3,76,12,'#000000',.98,'source-over',.7)
 g.save();g.translate(x,y);if(!cold)g.scale(-1,1);g.drawImage(cold?im.cold:im.warm,-w/2,-h,w,h);g.restore()
}
function plate(cold){
 if(cold){
  draw(im.u4)
  // The seven blue fires are painted into U4. Only add light, never a second silhouette.
  fill('#011126',.12)
  aura(1210,662,295,180,'#137da9',.16)
  aura(1184,759,278,66,'#208cbb',.12)
  aura(754,828,248,52,'#ffc069',.12)
 }else{
  draw(im.door);fill('#000614',.25)
  aura(335,214,406,200,'#f4af53',.27);aura(659,531,223,497,'#b96e23',.15)
  aura(592,934,678,97,'#f5ac51',.23)
 }
 girl(cold);vignette()
}
// Centres in 1920 x 1080 coordinates, from the opening to the bend.
const lights=[[933,694,98],[1470,699,116],[1064,637,63],[1296,606,45],[1175,585,33],[1240,556,27],[1278,551,25]]
function passageLights(t,opacity){
 lights.forEach(([x,y,h],i)=>{
  let f=t*(3.8+.28*i)+i*13.31
  let a=opacity*(.85+.1*sin(f)+.05*sin(f*2.3))*(.12+.88*r(t,8.14+i*.116,8.68+i*.116))
  aura(x,y,1.58*h,1.66*h,'#0287df',a*.58)
  aura(x,y,.79*h,.85*h,'#1ec6ff',a*.64)
  aura(x+(i%2?-1:1)*h*.35,y+h*.6,1.27*h,.26*h,'#3dc8ff',a*.30)
  for(let k=0;k<4;k++){
   const z=(t*(.48+.07*k)+k*.32+i*.23)%1
   g.save();g.globalAlpha=a*.76*sin(pi*z);g.fillStyle='#86eaff';g.beginPath()
   g.arc(x+h*.18*sin(z*6+f*.26+k),y-h*(.23+z*.9),h*(.008+.002*k),0,pi*2);g.fill();g.restore()
  }
 })
}
function flame(x,y,h,t,id,p){
 if(p<=0)return
 let q=t*(1+.11*id)+id*17.9, f=sin(q*4.2)+.45*sin(q*8.1+id),b=.88+.085*f
 let k=q*3.85+sin(q*2.4)*.39,j=Math.floor(k),mix=r(k-j,.28,.92)
 const seq=[0,1,0,2,1,2,0,1,2,1,0,2,1]
 y+=h*.017*f
 aura(x,y,h*1.65,h*1.92,'#0889ef',p*.43*b)
 aura(x,y,h*.75,h*.9,'#0acfff',p*.78*b)
 g.save();g.globalCompositeOperation='lighter'
 for(let n=0;n<2;n++){
 let a=seq[(j+n)%seq.length],sz=h*[1.96,1.13,1.24][a]*Math.sqrt(p)*(1+.03*f)
 g.globalAlpha=cl(p*(n?mix:1-mix)*[1,.79,.76][a]);g.drawImage(im.fire[a],x-sz/3,y-sz*[.5,.62,.56][a],sz*2/3,sz)
 }
 for(let i=0;i<6;i++){
 let z=(t*(.56+i*.034)+i*.37+id*.148)%1
 g.globalAlpha=cl(.72*p*sin(pi*z));g.fillStyle='#65dfff';g.beginPath();g.arc(x+.25*h*sin(i*3.2+z*5+q*.7),y-h*(.29+z*.84),h*(.006+i*.0018),0,pi*2);g.fill()
 }g.restore()
}
function glints(t,cold,p){
 g.save();g.globalCompositeOperation='screen'
 for(let i=0;i<94;i++){
 const v=(i*.6180339+t*.029)%1,x=cold?980+Math.cos(9*i)*653+v*62:195+Math.cos(13.21*i)*186+v*325,y=160+v*780
 g.globalAlpha=p*(.12+.18*(1+sin(t*1.62+i)))*sin(pi*v);g.fillStyle=cold?'#99eef8':'#ffd18b';g.beginPath();g.arc(x,y,.45+(i%6)*.27,0,pi*2);g.fill()
 }g.restore()
}
function caption(s,a){
 if(a<=.001)return;g.save();g.globalAlpha=cl(a);g.fillStyle='#efe3c2';g.shadowColor='#02070c';g.shadowOffsetY=2.8;g.shadowBlur=5;g.strokeStyle='#02070caf';g.lineWidth=3;g.lineJoin='round';g.textAlign='center';g.font='42px Fondamento';g.strokeText(s,1310,208);g.fillText(s,1310,208)
 g.font='20px Fondamento';g.textAlign='right';g.globalAlpha=a*.8745;g.fillText('ANY KEY — NEXT · ESC — SKIP',1866,1034);g.restore()
}
function pulse(t,late=false){
 const x=285,y=679,l=t-5.94,beat=r(l,0,.23)*(1-r(l,.24,.99)),wave=cl((l-.14)/1.22),rad=26+1420*(1-(1-wave)**2)
 let steady=late?1:r(l,0,.23)
 if(!late&&wave>0&&wave<1){
 let a=sin(pi*Math.pow(wave,.66))*(1-wave),fill=g.createRadialGradient(x,y,0,x,y,rad)
 for(let [v,col] of [[0,'#d0faffb0'],[.58,'#a5eaff92'],[.82,'#65ccff82'],[.91,'#a7eeff9c'],[1,'#56cfff00']])fill.addColorStop(v,col)
 g.save();g.globalCompositeOperation='screen';g.globalAlpha=a*.74;g.fillStyle=fill;g.fillRect(0,0,W,H);g.restore()
 }
 if(!steady)return
 aura(x,y,140+beat*305,150+beat*290,'#1eabf2',steady*(.17+.76*beat))
 g.globalAlpha=steady;g.drawImage(im.cross,x-19,y-24,38,38);g.globalAlpha=1
 aura(x,y,50+beat*160,50+beat*160,'#9cefff',.27*steady+beat*.8)
 aura(x,y,18+beat*62,25+beat*72,'#ffffff',.37*steady+beat*.62)
 if(beat>0){aura(x,y,245,6,'#b4faff',beat*.9);aura(x,y,6,205,'#dfffff',beat*.92)}
}
function frame(t,txt=true){
 g.reset();fill('#010309')
 if(t<1.42){draw(im.gate,r(t,0,.35));fill('#000206',.92*r(t,.83,1.025))}
 if(t>=1&&t<5.42){
 const a=r(t,1,1.4),op=1-r(t,5.03,5.42)
 draw(im.page1,a)
 aura(431,238,500,207,'#ffbf5e',.46*(1-r(t,1.1,2.5))+.035*sin(t*2)+.08)
 glints(t,false,a);if(txt)caption('The stone sealed the way back.',r(t,1.25,1.57)*(1-r(t,5.01,5.22)))
 fill('#000104',1-op)
 }
 if(t>=5.42&&t<8.52){
 draw(im.seam,(.86*r(t,6.62,7.43)+ .33*r(t,5.98,6.18)*(1-r(t,6.18,6.9))))
 pulse(t)
 flame(475,550,85,t,1,r(t,7.97,8.33))
 }
 if(t>=8.1&&t<12.93){
 let a=r(t,8.1,8.5);draw(im.page2,a)
 passageLights(t,a)
 glints(t,true,a)
 if(txt)caption('Then the stones lit up.',r(t,8.32,8.63)*(1-r(t,12.44,12.67)))
 }
 if(t>=12.51){
 let a=r(t,12.51,12.91)
 draw(im.play,a);if(a>.02){pulse(t,true);[469,1260,1891].forEach((x,i)=>flame(x,[553,528,521][i],86,t,i,a))}
 fill('#000206',r(t,14.53,15))
 }
}
async function start(){
 for(let [k,p] of Object.entries({u4:path.join(D,'../S3_corridor_02_blue_fire_r02_U4_download_v1.png'),door:path.join(D,'../S3_corridor_01_sealed_door_r01_U1_download_v1.png'),girl:'MJ_ref/Slideshow/S3_Threshold_v1/S3_01_Niamh_back_standing_U2_cutout_v1.png',gate:R+'escBgate.png',cross:'TechArtAsset/UI/Satchel/IronCross_BrokenCord.png',a:A+'S3_blue_fire_r01_REF.png',b:A+'S3_blue_fire_B_r01_U3_download_v1.png',c:A+'S3_blue_fire_C_r01_U3_download_v1.png'}))im[k]=await loadImage(p)
 execFileSync('ffmpeg',['-v','error','-y','-ss','26.8','-i',R+'Corridor.mp4','-frames:v','1',T+'seam.png'])
 im.seam=await loadImage(T+'seam.png')
 im.door=renderLayer(()=>draw(im.door));im.warm=sprite(im.girl,450,807,'hot');im.cold=sprite(im.girl,450,807,'cool')
 im.fire=['a','b','c'].map(k=>sprite(im[k],200,300,k))
 for(const [k,fn] of [['page1',()=>plate(false)],['page2',()=>plate(true)],['play',()=>{draw(im.seam);fill('#011121',.25);aura(162,310,612,620,'#000710',.69,'source-over');[469,1260,1891].forEach(x=>{aura(x,540,340,380,'#1188c8',.29);aura(x,790,261,52,'#24a2ec',.25)})}]]){
 const p=renderLayer(fn);im[k]=await loadImage(p.toBufferSync('png'))
 }
 for(const [i,txt] of ['The stone sealed the way back.','Then the stones lit up.'].entries()){
 g.reset();caption(txt,1);fs.writeFileSync(T+'cap'+i+'.png',c.toBufferSync('png'))
 }
 if(process.argv.includes('--proof')){
 for(let [t,n] of [[2.5,'door'],[6.35,'pulse'],[10.5,'lit'],[14,'exit']]){
 frame(t,!process.argv.includes('--clean-proof'));fs.writeFileSync(T+n+(process.argv.includes('--clean-proof')?'-clean':'')+'.png',c.toBufferSync('png'))
 }return}
 let enc=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','pipe:0','-an','-c:v','libx264','-threads','3','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-profile:v','baseline','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-movflags','+faststart',T+'clean.mp4'],{stdio:['pipe','inherit','inherit']})
 let done=new Promise((resolve,reject)=>enc.on('exit',code=>code?reject(code):resolve()))
 for(let i=0;i<fps*secs;i++){
 frame(i/fps,false);if(!enc.stdin.write(c.toBufferSync('raw')))await new Promise(res=>enc.stdin.once('drain',res))
 if(!(i%48))console.log(i)
 }
 enc.stdin.end();await done
}
start().catch(e=>{console.error(e);process.exit(1)})


