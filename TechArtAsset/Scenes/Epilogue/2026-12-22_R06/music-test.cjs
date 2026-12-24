const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const url=require('url').pathToFileURL(process.cwd()+'/').href
 await Promise.all(['','#iron'].map(async h=>{
 const p=await browser.newPage({viewport:{width:1280,height:720}})
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await p.goto(url+(h?'noble.html':'music.html'))
 await p.getByRole('button').click()
 const ready=i=>p.waitForFunction(k=>page===k&&!locked,i)
 for(let i=h?2:0;i<6;i++){
 await ready(i);await p.waitForTimeout(160)
 const state=await p.evaluate(()=>[page,track.duration,track.currentTime,track.paused,track.volume])
 console.log(h,state)
 assert(!state[3]&&state[4]>.98)
 assert(Math.abs(state[2]-[0,3.25,9.95,17.25,22.85,30.70][i]-.56)<.8)
 if(h){if(i===4){await p.keyboard.press('Escape');break}await p.keyboard.press('Space')}
 }
 await ready(6);await p.waitForTimeout(150);assert(await p.evaluate(()=>track.paused))
 await p.locator('button').click();await ready(0)
 assert(await p.evaluate(()=>!track.paused&&track.currentTime<1))
 assert.deepEqual(errors,[]);console.log('music OK',h)
 }))
 }finally{await browser.close()}
})()
