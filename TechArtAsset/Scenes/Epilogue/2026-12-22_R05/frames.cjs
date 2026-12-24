const {chromium}=require('playwright'),fs=require('fs')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1920,height:1080}})
 for(const u of [4,3]){
  const dir='composite/U'+u+'/'
  fs.mkdirSync(dir,{recursive:true})
  await p.goto(require('url').pathToFileURL(process.cwd()+'/frame.html').href+'?u='+u)
  await p.waitForFunction(()=>document.title==='ready')
  for(const [i,list] of [[0,['stone','vines','shade','all']],[1,['stone','light','niamh','shade','all']]]){
   for(const part of list){
    await p.evaluate(({i,part})=>document.body.replaceChildren(paint(i,'',i,i,null,part)),{i,part})
    await p.screenshot({path:dir+i+'-'+part+'.png',omitBackground:true})
   }
  }
  console.log(u,'frames done')
 }
 }finally{await b.close()}
})()
