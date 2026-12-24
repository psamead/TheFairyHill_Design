const fs=require('fs'),{chromium}=require('playwright'),{pathToFileURL}=require('url'),assert=require('node:assert/strict')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 try{
 const p=await b.newPage({viewport:{width:1200,height:1500}})
 const url=pathToFileURL(process.cwd()+'/review.html').href
 const jobs=['niamh_r03/N1.txt','niamh_r03/N2.txt','D_fork.txt'].map(f=>[f,fs.readFileSync('mj/'+f,'utf8').trim()])
 const prev=fs.readFileSync('../2026-12-22_R02/mj/review.template','utf8')
 const script=fs.readFileSync('mj/niamh_r03/cards.js','utf8')
 const variants=[4,3].map(u=>'<article><figure><a href="index.html?u='+u+'"><img loading="lazy" src="composite/U'+u+'/1-all.png"></a></figure><div><h2>U'+u+(u===4?'　窄缝 · 主预览':'　圆石 · 对照')+'</h2><p>'+(u===4?'藤蔓先挡住入口，镜头沿亮阶推近，妮芙在尽头出现。窄缝只够她穿过。':'左侧的圆形刻石更醒目，入口较宽。镜头与背影按这张图的位置另排。')+'</p><nav><a href="index.html?u='+u+'">播放这版</a><a href="composite/U'+u+'/Epilogue_U'+u+'_01_v1.psd">藤蔓 PSD</a><a href="composite/U'+u+'/Epilogue_U'+u+'_02_v1.psd">显路 PSD</a></nav></div></article>').join('')
 const cards=[
 ['妮芙 · 向右看','mj/niamh_r03/OP01_ink_face.png','角色仍用 OP01 妮芙单人图。看上睫毛能否压到黑，发梢能否从粗线分出细线。下颌线要比睫毛轻。'],
 ['妮芙 · 石阶尽头的背影','mj/niamh_r03/OP01_ink_cape.png','这次用背面设定约束朝向。看金发和披风交叠处的实黑、发梢双线以及断续的金色刺绣。两只靴跟都要看见。'],
 ['无人岔路 · 妮芙的心声','mj/Fork_layout.png','两条路都消失在林间，光线一样暗。左右各留一片树影放内心话。文字由 HTML 叠加，MJ 只画树林与岔路。']]
 const html=prev.slice(0,prev.indexOf('<main>')).replace('钢笔线稿试拍','门后的岔路 · R05')+
 `<style>html{scroll-behavior:smooth}article{scroll-margin-top:1em}#N1 img,#N2 img{background:#fff6e5}#actors img{background:radial-gradient(#607975,#1c3136)}small,header{letter-spacing:.11em}nav a:first-child{font-weight:700}figure img{object-position:center}h2{font-size:clamp(21px,2.2vw,31px)}</style>
 <main><header>THE FAIRY HILLS　 /　 EPILOGUE　 ·　 R05</header><h1>妮芙与林间岔路</h1>
 <nav><a href="#N1">侧脸</a><a href="#N2">背影</a><a href="#forest">岔路四格试排</a><a href="#actors">贵族合成</a><a href="index.html">播放尾声</a><a href="index.html#fork">从问句看起</a></nav>
 <p><strong>R03　·　每条只上传左边这一张笔触截图。</strong> 将图片链接填到右侧，再复制完整词。角色参考已填好，先跑 N1。</p>
 <details><summary>上一轮两张四格与这次的笔触依据</summary><div class="pair"><img src="mj/niamh_r03/N1_r02_grid.png"><img src="mj/niamh_r03/N2_r02_grid.png"></div>
 <p>侧身的比例近了，线条偏软。背影四张都露了脸。新稿沿用 Niji 6 和原权重，分别用 OP01 的眼与发、发与衣的局部截图。<a href="mj/niamh_r03/README.md">查看来源与试验记录</a></p></details>
 <details><summary>查看画风基准、OP03 旧例与本次退回的三组</summary>
 <div class="pair"><figure><a href="mj/OP01_clean.png"><img src="mj/OP01_clean.png"></a><figcaption>OP01　·　看左侧妮芙的脸、发尾、短披风和露出的靴子。眼色按当前设定用灰白。</figcaption></figure><figure><a href="mj/niamh_r02/OP03_U1.png"><img src="mj/niamh_r02/OP03_U1.png"></a><figcaption>OP03　·　第二轮 U1，跑动中抬手叫停。参考当时的单人出图方法。</figcaption></figure></div>
 <nav><a href="mj/niamh_r02/OP03_historical.txt">OP03 历史原词</a><a href="mj/niamh_r02/README.md">两轮记录</a></nav>
 <div class="strip"><img src="mj/niamh_r02/r01_grid_1.png"><img src="mj/niamh_r02/r01_grid_2.png"><img src="mj/niamh_r02/r01_grid_3.png"></div><p>三组均退回。眼睛挤满侧脸，发梢绕成圆环，身体被长披风压短。</p></details>
 <div id="cards"></div>
 ${fs.readFileSync("mj/niamh_r03/forest.html","utf8")}
 <div id="actors"><h2>假贵族 · 同一张脸，两种姿态</h2>
 <div class="pair"><figure><a href="art/offer.png"><img src="art/offer.png"></a><figcaption>伸手　·　掌心朝上，像在等她交出什么。</figcaption></figure><figure><a href="art/withdraw.png"><img src="art/withdraw.png"></a><figcaption>见铁收手　·　披风垂下，遮住袖子，露出深色 V 领。</figcaption></figure></div>
 <nav><a href="Noble_B_U2.psd">分层 PSD</a><a href="Noble_B_U2.pcraft">PhotoCraft 源文件</a><a href="checks/1920-03a.jpg">迎接</a><a href="checks/1920-03b.jpg">退缩</a><a href="checks/1920-04.jpg">问名</a></nav></div>
 ${variants}
 <h2>问句之后</h2><p>妮芙还没开口。两句心声依次浮现，只有观众看见最后的红花。人物与岔路仍用试排素材。</p>
 <div class="pair"><a href="index.html#fork"><img src="checks/U4-fork.jpg"></a><a href="plates/1920-flower.jpg"><img src="plates/1280-flower.jpg"></a></div>
 <nav><a href="index.html#fork">播放悬念版</a><a href="question.html">停在问句</a><a href="outcomes.html">旧方案 · 两种后果对照</a><a href="handoff.md">交接</a></nav>
 </main><script>const jobs=${JSON.stringify(jobs)},data=${JSON.stringify(cards)}
 ${script}
document.querySelector('#D').before(document.querySelector('#forest'))</script>`
 fs.writeFileSync('review.html',html)
 await p.goto(url)
 for(const path of await p.locator('a,img').evaluateAll(els=>els.map(e=>e.getAttribute('href')||e.getAttribute('src')))){
  if(!path.startsWith('#'))assert(fs.existsSync(path.split(/[?#]/)[0]),path)
 }
 for(const [i,[f,t]] of jobs.entries()){
  const card=p.locator('#cards article').nth(i)
  const sample='https://cdn.discordapp.com/ref'+i+'.png?x=1&y=2'
  await card.locator('button').click()
  assert.match(await card.locator('output').innerText(),/HTTPS/)
  await card.locator('input').fill(sample)
  const expected=i<2?t.replace('[INK_URL]',sample):sample+' '+t
  assert.equal(await card.locator('textarea').inputValue(),expected)
  if(i<2)assert(expected.includes('--sref '+sample+' --sw 100')&&expected.includes('--cref https://media.'))
  await p.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async s=>window.copied=s}})})
  await card.locator('button').click()
  assert.equal(await p.evaluate(()=>window.copied),expected)
  await card.locator('input').fill('')
 }
 await p.evaluate(()=>document.fonts.ready)
 await p.locator('.choices').screenshot({path:'checks/fork-r01.jpg',quality:94})
 const third=p.locator('.choices button').nth(2)
 await third.click();assert.equal(await p.locator('.choices button:visible').count(),1)
 await third.click();assert.equal(await p.locator('.choices button:visible').count(),4)
  for(const width of [1280,390]){
  await p.setViewportSize({width,height:880})
  assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 }
 console.log('references, links, three prompts and widths verified')
 }finally{await b.close()}
})()
