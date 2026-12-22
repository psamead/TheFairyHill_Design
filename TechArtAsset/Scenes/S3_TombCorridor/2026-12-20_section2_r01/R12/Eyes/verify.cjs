const {execFileSync}=require('node:child_process'), fs=require('node:fs');
process.chdir(__dirname);
function raw(f){return execFileSync('ffmpeg',['-loglevel','error','-i',f,'-f','rawvideo','-pix_fmt','rgba','-'],{maxBuffer:120e6})}
const rows=JSON.parse(fs.readFileSync('check.json','utf8'));
for(const r of rows){
 let [W,H]=r.size,[x,y,w,h]=r.eyeBounds;
 let file=fs.readdirSync('.').find(f=>f.startsWith(r.key+'_')&&f.endsWith('_v3.png'));
 let a=raw('../../R05/Eyes/'+file.replace('v3','v2')),b=raw(file);
 if(a.length!==b.length||a.length!==W*H*4)throw Error('size');
 let n=0, outside=0,tot=0,now=0,m=0;
 for(let i=0;i<a.length;i+=4){
 if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2]&&a[i+3]===b[i+3])continue;
 const X=i/4%W,Y=Math.floor(i/4/W);
 if(X<x||X>=x+w||Y<y||Y>=y+h||a[i+3]!==b[i+3])outside++;
 n++;
 if(a[i+1]>80&&a[i+1]<225){tot+=a[i+1];now+=b[i+1];m++}
 }
 if(!n||outside)throw Error(r.key+': '+n+' changed '+outside+' outside');
 Object.assign(r,{file,changedPixels:n,outside,midtoneDropPercent:+(100-100*now/tot).toFixed(1)});
 console.log(file,n,outside,r.midtoneDropPercent)
}
fs.writeFileSync('verified.json',JSON.stringify(rows,null,2));
