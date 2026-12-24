const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
 const p=await b.newPage({viewport:{width:1920,height:1080}})
 for(const version of ['1','2']){
  await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'?flower='+version+'#thoughts')
  await p.waitForFunction(()=>page===4&&!locked)
  assert.equal(await p.evaluate(()=>imgs.flower.naturalWidth),5824)
  await p.waitForTimeout(2900)
  await p.keyboard.press('Space')
  await p.waitForFunction(()=>page===5&&!locked)
  await p.waitForTimeout(1350)
  assert.match(await p.innerText('main'),/Are you still there\?/)
  await p.screenshot({path:'checks/flower-'+version+'.jpg',quality:94})
  await p.evaluate(()=>{clearTimeout(next); document.body.style.background='transparent';main.style.background='transparent'})
  for(const part of ['base','shade','all']){
   await p.evaluate(part=>main.replaceChildren(render(2,part)),part)
   await p.screenshot({path:'composite/Epilogue_E_U'+version+'_'+part+'_v1.png',omitBackground:true})
  }
 }
}finally{await b.close()}
})()
