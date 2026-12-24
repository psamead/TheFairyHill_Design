const {chromium}=require('playwright'),{pathToFileURL}=require('url')
;(async()=>{const b=await chromium.launch({channel:'msedge'});try{
const p=await b.newPage({viewport:{width:2912,height:1632},deviceScaleFactor:1})
await p.goto(pathToFileURL(process.cwd()+'/review.html').href)
await p.setContent('<style>body{margin:0}img{display:block}</style><img src="../../../../TechArtAsset/Scenes/S3_TombCorridor/2026-12-20_section2_r01/R05/Eyes/OP01_meadow_eye_v2.png">')
await p.locator('img').evaluate(async i=>{await i.decode();if(i.naturalWidth!==2912)throw Error('source size')})
for(const [name,x,y,width,height] of [['OP01_ink_face',738,104,632,648],['OP01_ink_cape',410,496,674,684]])await p.screenshot({path:'mj/niamh_r03/'+name+'.png',clip:{x,y,width,height}})
}finally{await b.close()}})()
