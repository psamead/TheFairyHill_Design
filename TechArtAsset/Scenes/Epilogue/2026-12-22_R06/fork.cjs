const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1920,height:1080}})
 p.on('pageerror',e=>console.log(e.message));p.on('requestfailed',r=>console.log(r.url()))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'#thoughts')
 await p.waitForSelector('#thoughts',{timeout:6000})
 await p.evaluate(()=>{clearTimeout(next);for(const el of document.getAnimations())el.finish()})
 await p.waitForTimeout(540)
 await p.evaluate(()=>clearTimeout(next))
 await p.screenshot({path:'checks/fork.jpg',quality:95})
 await p.addStyleTag({content:'body,main{background:transparent!important}canvas,small{display:none}'})
 for(let i=0;i<2;i++){
  await p.evaluate(i=>document.querySelectorAll('p').forEach((el,k)=>el.style.visibility=i===k?'visible':'hidden'),i)
  await p.screenshot({path:'composite/'+(i?'04-right':'03-left')+'.png',omitBackground:true})
 }
 for(const [part,name] of [['base','01-forest'],['shade','02-shade'],['all','Epilogue_D_U3_clean_v1']]){
  await p.evaluate(part=>{const a=render(1,part);a.style.display='block';document.querySelector('main').replaceChildren(a)},part)
  await p.screenshot({path:'composite/'+name+'.png',omitBackground:true})
 }
 }finally{await b.close()}
})()
