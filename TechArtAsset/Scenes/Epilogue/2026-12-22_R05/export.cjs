const {chromium}=require('playwright')
const fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:2160,height:2120}})
await p.goto(require('url').pathToFileURL(process.cwd()+'/layers.html').href)
await p.waitForFunction(()=>document.title==='ready')
for(const id of ['shirt','mantle','portrait','jacket','forearm']){
 await p.locator('canvas').evaluateAll((els,id)=>els.forEach(e=>e.hidden=e.id!==id),id)
 await p.evaluate(()=>document.body.style.background='transparent')
 await p.screenshot({path:'layers/'+id+'.png',omitBackground:true})
}
await p.locator('canvas').evaluateAll(els=>els.forEach(e=>e.hidden=false))
await p.screenshot({path:'art/offer.png',omitBackground:true})
await p.evaluate(()=>{document.querySelector('#forearm').hidden=true})
await p.screenshot({path:'art/withdraw.png',omitBackground:true})
await p.evaluate(()=>document.body.style.background='#386270')
await p.screenshot({path:'checks/fold.png'})
await p.evaluate(()=>{document.querySelector('#forearm').hidden=false})
await p.screenshot({path:'checks/build.png'})
}finally{await b.close()}
})()





