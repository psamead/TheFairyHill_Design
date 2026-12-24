const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage()
await p.goto(require('url').pathToFileURL(process.cwd()+'/review.html').href)
await p.locator('details').evaluate(el=>el.open=true)
assert.equal(await p.locator('textarea').count(),3)
assert(await p.evaluate(()=>Array.from(document.images).every(i=>i.complete&&i.naturalWidth>0)))
for(const id of ['A','B','C']){
 let a=p.locator('#'+id),btn=a.locator('button').first()
 await btn.click()
 assert.match(await a.locator('output').innerText(),/HTTPS/)
 const url='https://example.org/'+id+'.png'
 await a.locator('input').fill(url)
 const value=await a.locator('textarea').inputValue()
 assert(value.startsWith(url+' '));assert.match(value,/--sref https:.*OP01_friends_dusk_placeholder_v1.png/)
}
console.log('review checks passed')
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
await p.waitForSelector('#question',{timeout:26000});await p.waitForTimeout(2500)
assert.equal(await p.locator('#question').count(),1)
console.log('automatic playback passed')
}finally{await b.close()}
})()
