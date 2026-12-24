const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([1280,1920].map(async width=>{
 const p=await b.newPage({viewport:{width,height:width*9/16}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const wait=n=>p.waitForTimeout(n),key=k=>p.keyboard.press(k)
 const capture=async name=>{await wait(625);await p.screenshot({path:'checks/'+width+'-'+name+'.jpg',quality:92})}
 await p.goto(require('url').pathToFileURL(process.cwd()+'/question.html').href)
 await p.waitForSelector('section')
 await capture('01')
 await key('Space'); await capture('02start')
 await wait(550);await capture('02push')
 assert.equal(await p.locator('span').evaluate(e=>getComputedStyle(e).opacity),'0')
 await wait(1600);await capture('02')
 assert.equal(await p.locator('span').evaluate(e=>getComputedStyle(e).opacity),'1')
 await p.mouse.click(751,342);await capture('03a')
 await wait(2000);await capture('03b')
 await key('Enter');await capture('04')
 for(const k of ['Enter','Escape','Space','PageDown','ArrowRight'])await key(k)
 await p.mouse.click(451,332)
 await wait(800)
 assert.equal(await p.locator('section,button,small,a').count(),1)
 assert.match(await p.innerText('#question'),/will you give me your name\?/)
 await p.reload();await p.waitForSelector('section');await wait(510);await key('Escape');await wait(540)
 assert.equal(await p.locator('#question').count(),1);assert.deepEqual(errors,[])
 console.log(width,'manual + skip passed')
 }))
 }finally{await b.close()}
})()


