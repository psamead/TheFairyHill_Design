const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([1280,1920].map(async width=>{
 const p=await b.newPage({viewport:{width,height:width*9/16}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const wait=n=>p.waitForTimeout(n),url=require('url').pathToFileURL(process.cwd()+'/outcomes.html').href
 const capture=async name=>p.screenshot({path:'plates/'+width+'-'+name+'.jpg',quality:97})
 await p.goto(url);await p.waitForSelector('section');await wait(3000);await capture('give')
 assert.match(await p.innerText('main'),/remember/)
 await p.keyboard.press('Space');await wait(3070);await capture('refuse')
 assert.match(await p.innerText('main'),/still mine/)
  if(width===1920){
  await p.locator('section').evaluate(e=>e.style.visibility='hidden')
  await p.screenshot({path:'mj/Fork_layout.png'})
  await p.locator('section').evaluate(e=>e.style.visibility='visible')
 }
 await p.mouse.click(75,120);await p.waitForFunction(()=>!busy);await capture('flower')
 assert.equal((await p.innerText('main')).trim(),'')
 for(const mode of ['give','refuse']){
  await p.goto('about:blank');await p.goto(url+'#'+mode);await p.waitForSelector('section');await p.waitForFunction(()=>!busy)
  assert.match(await p.innerText('main'),mode==='give'?/remember/:/still mine/)
  await p.keyboard.press('Enter');await p.waitForFunction(()=>!busy);assert.equal((await p.innerText('main')).trim(),'')
 }
 assert.deepEqual(errors,[]);console.log(width,'outcomes passed')
 }))
 }finally{await b.close()}
})()


