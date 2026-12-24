const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({channel:'msedge'})
try{
const p=await b.newPage()
await p.goto(require('url').pathToFileURL(process.cwd()+'/review.html').href)
for (const f of await p.locator('a,img').evaluateAll(els=>els.map(el=>el.getAttribute('href')||el.getAttribute('src'))))if(!f.startsWith('#'))assert(fs.existsSync(f.split(/[?#]/)[0]),f)
assert(await p.evaluate(()=>Array.from(document.images).every(i=>i.naturalWidth>0)))
for(const width of [390,1280,1920]){
 await p.setViewportSize({width,height:900})
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}
console.log('links, images and review widths OK')
}finally{await b.close()}
})()
