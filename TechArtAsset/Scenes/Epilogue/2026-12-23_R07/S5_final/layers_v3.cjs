const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
(async () => {
 const browser = await chromium.launch({channel:'msedge'});
 try {
 const p = await browser.newPage({viewport:{width:1920,height:1080}});
 await p.goto(pathToFileURL(path.resolve(__dirname,'../S5_U2_review.html')).href);
 await p.addStyleTag({content:`*{margin:0!important}body,figure,.frame{width:1920px;height:1080px;max-width:none;background:transparent!important}.niamh{clip-path:none;width:auto;height:10%;left:50%;transform:translateX(-50%);bottom:17.4%;filter:brightness(.84) saturate(.73)}figcaption{display:none}.frame::before{display:none}body{display:block}`});
 await p.locator('.niamh').evaluate(async img=>{img.src='../2026-12-22_R06/art/back.png';await img.decode()});
 await p.screenshot({path:path.join(__dirname,'04_back_v3.png'),omitBackground:true});
 const source=fs.readFileSync(path.join(__dirname,'01_U2.png')).toString('base64');
 const layers=await p.evaluate(async data=>{
 const img=new Image();img.src='data:image/png;base64,'+data;await img.decode();
 function canvas(){const c=document.createElement('canvas');c.width=1920;c.height=1080;return c}
 const patch=canvas(), ctx=patch.getContext('2d');
 function clone(poly,dx,dy,blur){
 const m=canvas(),g=m.getContext('2d');g.filter='blur('+blur+'px)';g.fillStyle='white';
 g.beginPath();poly.forEach(([x,y],i)=> i ? g.lineTo(x,y+640):g.moveTo(x,y+640));g.closePath();g.fill();
 g.filter='none';g.globalCompositeOperation='source-in';g.drawImage(img,dx,dy);
 ctx.drawImage(m,0,0)}
 clone([[90,95],[138,96],[151,196],[137,260],[90,266],[77,196],[76,137]],77,-7,3);
 clone([[50,226],[160,229],[185,271],[248,292],[254,315],[195,321],[132,297],[76,281],[50,256]],-38,-99,6);
 const shadow=canvas(),g=shadow.getContext('2d');g.filter='blur(3px)';g.fillStyle='rgba(34,49,46,.35)';g.beginPath();g.ellipse(961,890,17,2.2,-.06,0,Math.PI*2);g.fill();
 return [patch,shadow].map(c=>c.toDataURL().split(',')[1]);
 },source);
 ['02_ground.png','03_shadow_v3.png'].forEach((n,i)=>fs.writeFileSync(path.join(__dirname,n),Buffer.from(layers[i],'base64')));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
