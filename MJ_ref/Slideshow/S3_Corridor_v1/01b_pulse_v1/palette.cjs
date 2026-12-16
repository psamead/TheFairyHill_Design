// Prepare spatial colour separations for PhotoCraft, retaining the 4x MJ ink.
const s=require('sharp'),{createCanvas,Path2D}=require('@napi-rs/canvas'),fs=require('fs'),p=require('path');
process.chdir(__dirname);
const tmp=p.join(process.env.TEMP,'s3p16'),W=5824,H=3264,raw={width:W,height:H,channels:4};
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,sm=(a,b,x)=>{let u=clamp((x-a)/(b-a));return u*u*(3-2*u)};
const save=async(buf,name)=>s(buf,{raw}).png({compressionLevel:4}).toFile(p.join(tmp,name+'.png'));
function mask(path){
 const c=createCanvas(W,H),ctx=c.getContext('2d');ctx.scale(4,4);ctx.fillStyle='#fff';ctx.fill(new Path2D(path));let a=ctx.getImageData(0,0,W,H).data,alpha=Buffer.alloc(W*H); for(let i=0;i<alpha.length;i++)alpha[i]=a[i*4+3];return alpha;
}
async function main(){
 const out=Buffer.alloc(W*H*4),data=await s('../S3_corridor_01b_cross_pulse_r03_U3_download_v1.png').removeAlpha().raw().toBuffer()
 const bg=mask('M0 0 L174 0 Q168 93 271 101 L289 104 Q320 161 264 197 Q163 227 191 133 Q164 115 141 136 C112 167 129 236 216 235 Q269 237 302 222 L292 249 Q247 242 214 328 C159 289 79 338 92 464 L15 551 L0 560Z M960 0 L1080 0 Q1083 91 1000 87 Q961 86 960 0Z M1216 0 Q1180 49 1105 79 Q1090 160 1158 156 Q1181 154 1195 117 C1250 169 1157 185 1187 194 Q1223 204 1243 266 L1295 272 Q1342 301 1375 358 Q1419 430 1456 463 L1456 0Z')
 const inner=mask('M292 309 Q328 293 372 252 Q444 199 479 187 L554 115 L589 189 Q692 161 822 70 L876 124 Q997 183 1136 251 C1126 378 999 550 840 719 Q799 759 729 759 L611 746 Q454 705 350 502 Q293 372 292 309Z')
 const colors=[[0,14,29,41],[56,39,51,65],[124,74,98,112],[171,110,164,197],[193,151,204,237],[219,187,231,253],[242,200,237,254],[255,219,246,255]]
 const ramp=Array.from({length:256},(_,v)=>{let j=1;while(colors[j][0]<v)j++;const a=colors[j-1],b=colors[j];return a.slice(1).map((u,k)=>mix(u,b[k+1],(v-a[0])/(b[0]-a[0])))})
 for(let phase=0;phase<3;phase++){
 for(let n=0,i=0;n<W*H;n++,i+=4){
  let j=n*3,r=data[j],g=data[j+1],b=data[j+2],x=n%W*.25,y=Math.floor(n/W)*.25;
  let v=Math.round(.22*r+.65*g+.13*b),col=ramp[v],a=255;
  if(phase===0){
    if(x>546&&x<913&&y>272&&y<713&&v<170&&r-g<26&&g-b>1){
     const k=sm(15,93,v)*(1-sm(144,170,v));col=[mix(col[0],v*.77,k),mix(col[1],v*.83,k),mix(col[2],v*.84,k)];
    }
  }else if(phase===1){
    a=bg[n]*sm(175,228,v);col=[128,213,248];
    if(x>239&&x<317&&y>204&&y<266)a*=1-sm(241,311,x)*sm(201,237,y);
  }else{
    a=inner[n]*sm(139,226,v);const z=sm(180,237,v);col=[mix(165,250,z),mix(213,253,z),mix(243,255,z)];
    if(x>532&&x<889&&y>262&&y<775&&r-g>17&&r>165){
      let t=sm(17,43,r-g)*sm(165,212,r);a=Math.max(a,240*t);col=[mix(col[0],195,t),mix(col[1],229,t),mix(col[2],251,t)]
    }
    if(y<239&&r-g>22)a*=1-sm(22,50,r-g)
    if(y>675&&y<786&&x>651&&x<710&&r-g>20&&r>140){
      let t=sm(675,740,y)*sm(140,187,r)*sm(20,42,r-g);
      a=Math.max(a,255*t);col=[mix(col[0],y<739?249:201,t),mix(col[1],y<739?253:237,t),mix(col[2],254,t)]
    }
  }
  out[i]=col[0];out[i+1]=col[1];out[i+2]=col[2];out[i+3]=a
 }
 await save(out,['Ice','Air','Light'][phase])
 }
 const c=createCanvas(768,768),g=c.getContext('2d'),grad=g.createRadialGradient(384,384,0,384,384,380);
 for(let [a,b] of [[0,'#ffffff'],[.097,'#f5ffff'],[.146,'#cbfbff'],[.22,'#3bd7ffdb'],[.34,'#29c9ff70'],[.62,'#49cfff18'],[1,'#5bdfff00']])grad.addColorStop(a,b);
 g.fillStyle=grad;g.fillRect(0,0,768,768);fs.writeFileSync(p.join(tmp,'Core.png'),c.toBuffer('image/png'));
 const src='../../Iron_Pulse_Memory_v1/FP03_';
 for(const [key,file] of [['Arc','handdrawn_pulse_v1/FP03_U1_broken_halo_v1'],['Ring','fullscreen_pulse_v2/FP03_U1_lens_ring_v2'],['Star','handdrawn_pulse_v1/FP03_U1_cross_star_v1']]){
  const {data:b,info}=await s(src+file+'.png').ensureAlpha().raw().toBuffer({resolveWithObject:true});
  for(let i=0;i<b.length;i+=4){
    const f=key==='Star'?sm(144,217,b[i+2]):key==='Arc'?.05+.32*sm(161,187,b[i+2]):.08;
    b[i]=Math.round(51+197*f);b[i+1]=Math.round(202+53*f);b[i+2]=255
  }
  await s(b,{raw:info}).png().toFile('01b_'+key+'_cyan_v1.png')
 }
}
main().catch(e=>{console.error(e);process.exitCode=1})
