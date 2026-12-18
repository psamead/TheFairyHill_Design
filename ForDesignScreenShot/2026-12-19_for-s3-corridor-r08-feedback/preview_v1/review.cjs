// The Fairy Hills / R09 review sequence. Run with Node and @napi-rs/canvas, ag-psd, FFmpeg.
const fs=require('fs'),path=require('path'),{createCanvas,loadImage,GlobalFonts}=require('@napi-rs/canvas'),psd=require('ag-psd'), {spawn}=require('child_process');
const root=path.resolve(__dirname,'../../..'),out=__dirname,ref=out+'/ref/',fp=root+'/MJ_ref/Slideshow/Iron_Pulse_Memory_v1/';
GlobalFonts.registerFromPath(root+'/TechnicalArt/fonts/Fondamento-Regular.ttf','Book');
GlobalFonts.registerFromPath('C:/Windows/Fonts/msyh.ttc','Yahei');
const white='#fff2cd',gold='#d9b980',pale='#bed7d7',dark='#0c171b';
const C=(w,h)=>createCanvas(w,h),G=c=>c.getContext('2d');
const save=(c,n)=>fs.writeFileSync(out+'/'+n+'.png',c.toBuffer('image/png'));
function type(g,t,x,y,sz,color=white,align='left',face='Yahei',edge=0){
 g.save();g.textAlign=align;g.textBaseline='middle';g.font=sz+'px '+face;
 if(edge){g.lineJoin='round';g.lineWidth=edge;g.strokeStyle='#20180dee';g.strokeText(t,x,y)}
 g.fillStyle=color;g.fillText(t,x,y);g.restore()
}
function paint(g,x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
function fill(g,source,x,y,w,h,a=1){g.save();g.globalAlpha*=a;g.drawImage(source,x-w/2,y-h/2,w,h);g.restore()}
function frame(g,x,y,w,h){g.save();g.strokeStyle='#b7975e';g.lineWidth=2;g.strokeRect(x,y,w,h);g.restore()}
async function forest(){
 psd.initializeCanvas(C);
 const base=psd.readPsd(fs.readFileSync(fp+'FP02_U3_fallen_cross_composite_v2.psd'),{skipCompositeImageData:true,skipThumbnail:true}).children[0].canvas;
 const original=await loadImage(fp+'FP02_U3_fallen_cross_composite_v2.png');
 const cross=await loadImage(root+'/TechArtAsset/Scenes/S1b_ForestPath/props/F_prop_cross_src.png');
 // Mesh clip in the 731 x 1230 source coordinates from BrokenCordImage.cs
 const cord=[[0,50],[260,50],[277,65],[281,44],[300,61],[306,51],[327,69],[389,55],[425,24],[431,33],[448,14],[455,24],[479,5],[731,5]];
 const hole=[[331,275],[332,268],[336,256],[340,250],[345,257],[351,261],[358,259],[364,254],[370,258],[379,262],[389,256],[393,251],[398,262],[401,273],[402,277],[401,285],[398,294],[393,301],[389,305],[379,303],[370,302],[364,301],[358,302],[351,303],[345,304],[340,300],[336,293],[332,283]];
 const sprite=C(731,1230),s=G(sprite);
 function poly(g,pts){g.moveTo(...pts[0]);for(let p of pts.slice(1))g.lineTo(...p);g.closePath()}
 s.beginPath();poly(s,[...cord,[731,1230],[0,1230]]);poly(s,hole);s.clip('evenodd');s.drawImage(cross,0,0);
 const play=C(2912,1632),g=G(play);g.drawImage(base,0,0);
 g.save();g.beginPath();g.rect(0,0,2912,1632);g.moveTo(729,1275);g.bezierCurveTo(700,1223,811,1120,833,1173);g.bezierCurveTo(850,1206,773,1235,778,1264);g.bezierCurveTo(782,1296,744,1311,729,1275);g.closePath();g.clip("evenodd");g.translate(863,1263);g.rotate(-68*Math.PI/180);g.scale(.423,.423);
 g.shadowColor='rgba(0,0,0,.82)';g.shadowBlur=13;g.shadowOffsetX=3;g.shadowOffsetY=8;
 g.drawImage(sprite,-366,-278);g.restore();
 save(play,'FP02_candidate');
 const full=C(1920,1080),a=G(full);
 a.drawImage(play,0,0,1920,1080);
 type(a,'The cord Oisín had woven was torn.',1052,357,36,white,'left','Book',2);
 type(a,'She had come this way.',1052,404,36,white,'left','Book',2);
 type(a,'ANY KEY – NEXT  ·  ESC – SKIP',1864,1038,21,white,'right','Book',1);
 save(full,'FP02_view');
 const compare=C(1840,820),b=G(compare);paint(b,0,0,1840,820,dark);
 type(b,'02    /    FOREST     +     FP02',60,57,24,gold,'left','Book');
 type(b,'落叶旁的铁十字',59,117,43);
 for(let i=0;i<2;i++){
  let x=60+874*i;
  b.drawImage(i?play:original,573,1021,876,538,x,185,846,520);
  frame(b,x,185,846,520);
  type(b,i?'等比试排    /    挂环透出林地，圆饰恢复原形':'R08 原画    /    横向拉长，挂环内残留浅色底',x,756,26,i?white:pale)
 }
 type(b,'R09     /     设计预览',1777,112,26,pale,'right');save(compare,'FP02_compare');
}

const PI=Math.PI,S=Math.sin,clamp=x=>Math.max(0,Math.min(1,x)),smooth=x=>clamp(x)**2*(3-2*clamp(x));
async function preview(quick){
 const [plate,leaf,halo,dot,...wisps]=await Promise.all([ref+'Stage.png',root+'/TechArtAsset/FX/Shamrock/FX_shamrock_128.png',root+'/TechArtAsset/FX/Shamrock/FX_shamrock_glow.png',ref+'Glow.png',...['Wisp','WispB','WispC'].map(n=>ref+n+'.png')].map(n=>loadImage(n)));
 function tint(im,color){const c=C(im.width,im.height),g=G(c);g.drawImage(im,0,0);g.globalCompositeOperation='source-in';paint(g,0,0,c.width,c.height,color);return c}
 const blue=wisps.map(v=>tint(v,'#40d4ff')),cyan=tint(dot,'#36c8ff'),light=tint(dot,'#a0f8ff'),cloverSpot=tint(dot,'#c7ff99');
 let seed=14;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const tracks=Array.from({length:6},()=>{let a=[],last=Math.floor(rand()*3);for(let t=-1;t<26;){let next=(last+1+Math.floor(rand()*2))%3;a.push([t,last,next]);last=next;t+=.095+.09+.225*rand()}return a});
 const pts=Array.from({length:12},(_,i)=>[i*PI/6+rand()*.22,1+rand(),.06+.06*rand()]);
 function sparks(g,t,f=1){let phase=t*5+1.34*f;for(let j=1;j<=4;j++){
  let u=((t*.81+j*.23)%1+1)%1, sz=S(PI*u);
  let x=19*S(phase+5*j),y=-105*u+15;
  fill(g,cyan,x,y,24*sz,36*sz,.55);fill(g,light,x,y,9.2*sz,13.5*sz,1)
 }}
 function fire(g,x,y,t,sc,front=true,world=false,id=0,opacity=1){
  g.save();g.translate(x,y);g.scale(sc,sc);g.globalAlpha=opacity;
  if(front){
   let intensity=.92+.05*S(t*5.3+id*2)+.03*Math.cos(t*8+id);
   g.save();g.globalCompositeOperation='lighter';
   fill(g,cyan,0,0,world?164:133,world?180:133,.88*intensity);
   fill(g,cyan,0,0,world?263:133,world?270:133,.32*intensity);
   sparks(g,t,id);g.restore();
   g.rotate(-PI/20*S((t*5+id*1.34)*1.27));
  }
  const [start,i,k]=tracks[id].filter(r=>r[0]<=t).at(-1),b=clamp((t-start)/.095);
  if(front){fill(g,blue[i],0,0,49,86,1-b);fill(g,blue[k],0,0,49,86,b)}
  else fill(g,blue[1],0,0,49,86);
  fill(g,wisps[0],0,12,22,50);
  g.restore()
 }
 function clover(g,x,y,t,sc,front=true,opacity=1){
  g.save();g.globalAlpha=opacity;
  if(front)fill(g,halo,x,y,150*sc,150*sc,.725+.125*S(t*PI));
  fill(g,leaf,x,y,64*sc,64*sc);g.restore()
 }
 const c=C(1920,1080),g=G(c),ui=C(750,570),u=G(ui);
 const beats=[[0,0,5,0,'幸运草在前','里火在后排，静止、无光晕'],[1.65,1,5,1,'拾取里火','蓝火翻到前排，显示里火数量'],[4.5,1,5,2,'再次拾取里火','同类连续拾取，数字原位更新'],[7.2,0,6,2,'拾取幸运草','幸运草翻回前排，里火退后静止'],[10.1,1,6,3,'再次换位','里火重新跃动，显示累计数量']];
 function burst(x,y,t,ice){
  if(t<0||t>.4)return;
  const f=t/.4;
  g.save();g.globalCompositeOperation='lighter';
  for(let [a,v,sz] of pts){
   let r=4+t*v*100,px=x+Math.cos(a)*r,py=y+S(a)*r;
   fill(g,ice?cyan:cloverSpot,px,py,sz*220,sz*220,1-f*f);
   fill(g,ice?light:cloverSpot,px,py,sz*117,sz*117,1-f*f)
  }g.restore()
 }
 function animate(t){
  const n=beats.findLastIndex(e=>t>=e[0]),[at,which,l,r,title,note]=beats[n],prev=beats[Math.max(n-1,0)],dt=t-at;
  const raw=prev[1]+(which-prev[1])*clamp(dt/.35),d=smooth(raw),arc=S(PI*raw),active=d>=.5;
  g.drawImage(plate,0,0);g.imageSmoothingQuality='high';
  for(let [i,x,y] of [[1,464,592],[2,1044,571],[4,1620,556]]){
   let a=t-beats[i][0],f=i===1?clamp(a/.32):0,z=1+.5*S(PI*Math.min(1,2*f))-smooth(f);
   g.save();g.globalCompositeOperation='lighter';
   fill(g,cyan,x,y,540,540,.16*(.32+.68*z));g.restore();
   if(z>.01)fire(g,x,y,t,z,true,true,i);
   if(i===1&&a>=0&&a<.25){
    let q=smooth(a/.25);
    let px=x+(289-x)*q,py=y+(675-y)*q-42*S(PI*q);
    fill(g,cyan,px,py,59,59,1-q*q);fill(g,light,px,py,17,22,1-q*q)
   }
   burst(289,675,a-.25,true)
  }
  if(t>5.35&&t<7.45){let a=clamp((t-7.2)/.25),x=401-112*smooth(a),y=719-44*smooth(a)-31*S(PI*a);clover(g,x,y,t,.75*(1-a),true,smooth((t-5.35)/.5))}
  burst(289,675,t-7.45,false)
  u.setTransform(1,0,0,1,0,0);u.clearRect(0,0,750,570);u.setTransform(3,0,0,3,0,0);
  const icon=fl=>{const dep=fl?d:1-d,sign=fl?-1:1;
   let x=99-30*(1-dep)+sign*37*arc,y=102+27*(1-dep)+sign*30*arc,sc=.65+.35*dep,alpha=.45+.55*dep;
   if(fl)fire(u,x,y,t,sc*1.13,active,false,0,alpha);else clover(u,x,y,t,sc,!active,alpha)
  };
  icon(!active);icon(active);
  const pulse=1+.14*S(PI*clamp((dt-(prev[1]==which?0:.175))/.23));
  type(u,String(active?r:l),166,102,46*pulse,white,'left','Book',2.5);
  g.drawImage(ui,0,233,250,190);
  // Magnified repeat at the same moment. Layout is outside of the proposed in-game interface.
  paint(g,1282,47,571,404,'#0a171ef2');frame(g,1282,47,571,404);
  type(g,'计数器局部',1316,85,23,gold);
  type(g,'2.5 ×',1818,85,24,pale,'right','Book');
  g.save();g.beginPath();g.rect(1285,106,564,342);g.clip();g.drawImage(ui,1270,17,625,475);g.restore();
  paint(g,0,920,1920,160,'#060f15ed');
  type(g,'0'+(n+1),71,991,49,gold,'left','Book');paint(g,156,964,2,50,gold);
  type(g,title,199,989,36,white);type(g,note,565,989,29,pale);
  type(g,'R09    /    设计预览',1848,989,24,gold,'right');
  paint(g,70,1048,1778,3,'#395459');paint(g,70,1048,1778*t/13,3,gold)
 }
 if(quick){for(let [n,t] of [[0,.5],[1,1.9],[2,3.2],[3,7.9],[4,1.73]]){animate(t);fs.writeFileSync(path.join(process.env.TEMP,'FH_R09_qa'+n+'.png'),c.toBuffer('image/png'))}return}
 let enc=spawn('ffmpeg',['-y','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-threads','5','-preset','veryfast','-crf','15','-pix_fmt','yuv420p','-movflags','+faststart',out+'/Fire_HUD_R09.mp4'],{stdio:['pipe','inherit','inherit']});
 for(let i=0;i<390;i++){animate(i/30);if(i===96)save(c,'Fire_HUD_frame');if(!enc.stdin.write(c.data()))await new Promise(r=>enc.stdin.once('drain',r))}
 enc.stdin.end();enc.on('exit',code=>{if(code)process.exitCode=code})
}
(async()=>{await forest();if(process.argv.includes("--forest"))return;await preview(process.argv.includes('--check'))})().catch(err=>{console.error(err);process.exitCode=1})

