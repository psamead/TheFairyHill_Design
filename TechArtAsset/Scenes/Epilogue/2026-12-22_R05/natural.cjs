const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1280,height:720}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(require('url').pathToFileURL(process.cwd()+'/question.html').href)
 await p.waitForSelector('span')
 await p.waitForFunction(()=>document.querySelector('span')?.style.opacity==='1')
 await p.waitForSelector('#question')
 await p.waitForTimeout(1200)
 assert.equal(await p.locator('section,small,button').count(),1)
 await p.reload();await p.waitForSelector('section');await p.waitForTimeout(650)
 await p.keyboard.press('Space');await p.waitForSelector('span')
 await p.keyboard.press('Space')
 assert.equal(await p.locator('span').evaluate(e=>e.style.opacity),'1')
 await p.keyboard.press('Escape');await p.waitForTimeout(700)
 assert.equal(await p.locator('#question').count(),1)
 assert.deepEqual(errors,[]);console.log('natural playback, finish push, skip OK')
 }finally{await b.close()}
})()

