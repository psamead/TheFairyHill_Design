const {chromium}=require('playwright'),fs=require('fs'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const dir='composite/N18/'
 fs.mkdirSync(dir,{recursive:true})
 const p=await b.newPage({viewport:{width:1920,height:1080}})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'#flower')
 await p.waitForFunction(()=>page===5&&!locked)
 await p.evaluate(()=>{clearTimeout(next);document.querySelector('#flower').style.visibility='hidden'})
 await p.screenshot({path:dir+'E_Flower.png'})
 for(const [name,i,pose] of [['A_Vines',0],['A_Steps',1],['A_Overlay',1],['A_Spark',1],['A_End',1],['A_EndBack',1],['B_Offer',2,'welcome'],['B_Glint',2,'iron'],['B_Withdraw',2,'withdraw'],['C_Name',3],['D_Fork',4]]){
  const large=name==='A_Steps'
  await p.setViewportSize(large?{width:3840,height:2160}:{width:1920,height:1080})
  await p.evaluate(([name,i,pose])=>{
   document.body.style.background='transparent'
   const draw=plate=>main.replaceChildren(plate)
   if(i===4)return draw(render(1))
   if(name==='A_Steps'){
    const plate=document.createElement('canvas');plate.width=3840;plate.height=2160
    plate.getContext('2d').scale(2,2)
    return draw(paint(1,'',0,0,plate,'stone'))
   }
   if(name==='A_Overlay')return draw(paint(1,'',0,0,undefined,'shade'))
   if(name==='A_Spark')return draw(paint(1,'',0,0,undefined,'light'))
   return draw(paint(i,pose,name.startsWith('A_End')?1:0,name==='A_EndBack'?1:0))
  },[name,i,pose])
  const buf=await p.screenshot({omitBackground:true})
  assert(buf.readUInt32BE(16)===(name==='A_Steps'?3840:1920))
  fs.writeFileSync(dir+name+'.png',buf)
  console.log(name,buf.length)
 }
 }finally{await b.close()}
})()

