const {chromium}=require('playwright'), assert=require('node:assert/strict')
const url=require('url').pathToFileURL(process.cwd()+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 await Promise.all([1280,1920].map(async width=>{
 const p=await browser.newPage({viewport:{width,height:width*9/16}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const ready=i=>p.waitForFunction(k=>page===k&&!locked,i)
 const shot=async name=>{
  const data=await p.evaluate(()=>{
   const hint=document.querySelector('small'),s=getComputedStyle(hint),a=hint.getBoundingClientRect()
   const lines=Array.from(document.querySelectorAll('p')).map(t=>[getComputedStyle(t).fontSize,getComputedStyle(t).opacity,t.getBoundingClientRect().bottom])
   return [hint.textContent,s.fontSize,s.opacity,s.color,a.right,a.top,a.bottom,lines]
  })
  const [msg,size,alpha,color,right,top,bottom,lines]=data
  assert.equal(msg,'ANY KEY — NEXT · ESC — SKIP')
  const close=(x,y)=>assert(Math.abs(parseFloat(x)-y)<0.1,[x,y].join(' / '))
  close(size,20*width/1920);close(alpha,223/255)
  assert.equal(color,'rgb(239, 227, 194)')
  close(right,width*.972);close(top,width*9/16*.927);close(bottom,width*9/16*.974)
  for (const [size,opacity,b] of lines){close(size,45*width/1920);assert.equal(opacity,'1');assert(b<top)}
  await p.screenshot({path:'checks/'+name+(width===1280?'-720':'')+'.jpg',quality:95})
 }
 await p.goto(url)
 await ready(0);await shot('vines')
 await p.keyboard.press('Space');await ready(1);await p.waitForFunction(()=>!land);await shot('steps')
 await p.keyboard.press('Space');await ready(2);await shot('welcome')
 await p.waitForTimeout(2750);await shot('iron')
 await p.keyboard.press('Space');await ready(3);await shot('question')
 await p.keyboard.press('Space');await ready(4);await p.waitForTimeout(3060);await shot('fork')
 await p.keyboard.press('Space');await ready(5);await p.waitForTimeout(1330);await shot('flower-2')
 await p.keyboard.press('Space');await ready(6)
 assert.equal(await p.locator('small').count(),0)
 for(const [params,name] of [['?flower=1','flower-1'],['?bloom=wild','flower-wild']]){
  await p.goto(url+params+'#flower');await ready(5);await p.waitForTimeout(1380);await shot(name)
  await p.keyboard.press('Escape');await ready(6)
 }
 assert.deepEqual(errors,[]);console.log('captions, hint position, next and skip OK',width)
 }))
 }finally{await browser.close()}
})()
