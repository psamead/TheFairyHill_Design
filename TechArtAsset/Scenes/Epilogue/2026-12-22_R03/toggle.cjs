const {chromium}=require('playwright')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1280,height:960}})
 await p.goto(require('url').pathToFileURL(process.cwd()+'/review.html').href)
 await p.locator('#poses').screenshot({path:'checks/pair.jpg',quality:95})
 for(const i of [1,2,3,0]){
 await p.locator('button').nth(i).click()
 if(await p.locator('figure:visible').count()!==(i?1:2))throw Error()
 }
 console.log('toggle OK')
 }finally{await b.close()}
})()
