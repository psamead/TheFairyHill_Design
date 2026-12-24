const {chromium}=require('playwright'),assert=require('assert');
(async()=>{
let b=await chromium.launch({channel:'msedge'});try{
for(let w of [1280,1920]){
let p=await b.newPage({viewport:{width:w,height:w*9/16}}),k=p.keyboard
p.on('pageerror',console.error)
await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href)
let wait=t=>p.waitForTimeout(t),shot=async n=>{await wait(650);await p.screenshot({path:'frames/'+w+'-'+n+'.jpg'})}
for(let i=0;i<3;i++){await shot(i);if(i===2){await wait(1800);await shot('withdraw')}if(i<2)await k.press('Space')}
await k.down('Space');await shot(3);assert(await p.locator('button').first().isDisabled());await k.up('Space')
for(let key of ['Escape','Space','Enter','PageDown'])await k.press(key)
for(let j=0;j<2;j++){
if(j){await p.locator('button').click();await wait(500);await k.press('Escape');await wait(550);await k.press('Tab');await k.press('Tab');await k.press('Enter')}
else await p.locator('button').first().click()
await wait(2600);await shot('result'+j);assert((await p.innerText('footer')).includes(j?'kept':'faded'))
await k.press('Space');await shot(5);await k.press('Space');await shot(6);assert(await p.getByText('Replay epilogue').isVisible())
}console.log(w,'passed')
}
}finally{await b.close()}
})()
