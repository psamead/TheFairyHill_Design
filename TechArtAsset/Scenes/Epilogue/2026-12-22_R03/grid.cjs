const {chromium}=require('playwright')
const fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage({viewport:{width:1080,height:1060}})
await p.goto(require('url').pathToFileURL(process.cwd()+'/grid.html').href)
await p.waitForFunction(()=>document.title==='ready')
for(const id of ['base']){
 await p.locator('canvas').evaluateAll((els,id)=>els.forEach(e=>e.hidden=e.id!==id),id)
 await p.evaluate(()=>document.body.style.background='transparent')
 await p.screenshot({path:'checks/'+id+'.png',omitBackground:true})
}
await p.locator('canvas').evaluateAll(els=>els.forEach(e=>e.hidden=false))
await p.evaluate(()=>document.body.style.background='#386270')
await p.screenshot({path:'checks/grid.png'})
}finally{await b.close()}
})()


