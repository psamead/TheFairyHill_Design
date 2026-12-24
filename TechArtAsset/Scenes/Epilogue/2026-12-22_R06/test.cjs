const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
await Promise.all([3,4].map(async u=>{
 const p=await b.newPage({viewport:u===4?{width:1920,height:1080}:{width:1280,height:720}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const wait=n=>p.waitForTimeout(n),ready=i=>p.waitForFunction(k=>page===k&&!locked,i),step=async i=>{await p.keyboard.press('Space');await ready(i)}
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'?u='+u)
 await ready(0)
 if(u===3){await step(1);await p.waitForFunction(()=>!land);await step(2);await wait(3000);await step(3)}
 else await ready(3)
 await p.screenshot({path:'checks/U'+u+'-question.jpg'})
 await ready(4)
 assert.equal(await p.locator('button').count(),0)
 await wait(300)
 assert.equal(await p.locator('#thoughts p').last().evaluate(el=>getComputedStyle(el).opacity),'0')
 await wait(2860)
 await p.screenshot({path:'checks/U'+u+'-fork.jpg',quality:94})
 assert.equal(await p.locator('#thoughts p').last().evaluate(el=>getComputedStyle(el).opacity),'1')
 await ready(5);await wait(1300);assert.match(await p.innerText('main'),/Are you still there\?/)
 await ready(6)
 await p.locator('button').click();await ready(0)
 await p.keyboard.press('Escape');await ready(6)
 assert.deepEqual(errors,[]);console.log('U'+u,'cliffhanger, flower, menu, replay, skip OK')
}))
}finally{await b.close()}
})()

