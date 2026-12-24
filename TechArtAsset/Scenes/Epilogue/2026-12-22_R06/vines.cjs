const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1920,height:1080}})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
 await p.waitForFunction(()=>page===0&&!locked)
 await p.screenshot({path:'checks/vines.jpg',quality:96})
 await p.evaluate(()=>{clearTimeout(next); document.body.style.background='transparent';main.style.background='transparent'})
 for(const layer of ['stone','vines','shade','all']){
 await p.evaluate(l=>main.replaceChildren(paint(0,'',0,0,null,l)),layer)
 await p.screenshot({path:'composite/A_ivy_'+layer+'.png',omitBackground:true})
 }
 }finally{await b.close()}
})()
