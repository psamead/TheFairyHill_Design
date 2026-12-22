const $=s=>document.getElementById(s),keys=new Set(),scrub=$('scrub'),ctrl=$('e');
let ac,bus,out;
$('audio').onclick=()=>{
 if(!ac){
 ac=new AudioContext();out=ac.createGain();out.gain.value=.33;out.connect(ac.destination);
 bus=ac.createGain();bus.gain.value=.045;bus.connect(out);
 for(let f of [77.8,116.6,156.3]){let o=ac.createOscillator();o.frequency.value=f;o.connect(bus);o.start()}
 ambient=k=>bus.gain.setTargetAtTime(.045*k,ac.currentTime,.18);
 cue=j=>{let hz=[218,392,523,314,660][j];for(let i=0;i<2;i++){
 let t=ac.currentTime+i*.06,o=ac.createOscillator(),g=ac.createGain();
 o.frequency.value=hz*(1+i*.51);g.gain.setValueAtTime(.0001,t);
 g.gain.exponentialRampToValueAtTime(.075/(i+1),t+.046);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);
 o.connect(g).connect(out);o.start(t);o.stop(t+1.85)}};
 ac.resume();cue(0)
 }else if(ac.state==='running'){stopGateAudio();ac.suspend()}else ac.resume();
 if(ac?.state!=='running')stopGateAudio();cv.focus()
};
function walkTo(u){keys.clear();warp(u);cv.focus()}
$('reset').onclick=()=>{stopGateAudio();resetRun();keys.clear();cv.focus()};
$('mark').onclick=()=>walkTo(5.23);$('wall').onclick=()=>walkTo(cfg.wall-1.19);$('exit').onclick=()=>walkTo(30.68);
ctrl.onclick=()=>{if(goldPlaying()&&elapsed<.22)return;if(mode==='tile'){if(elapsed>=.3)finishMemory();cv.focus();return}if(book){insert();cv.focus();return}if(mode==='walk'||mode==='end')activate();else nextPage();keys.clear();cv.focus()};
$('skip').onclick=()=>{if(book){book=false;cv.focus();return}finishMemory();keys.clear();cv.focus()};
scrub.oninput=()=>{warp(+scrub.value);keys.clear();nearLast=false};scrub.onchange=()=>cv.focus();
addEventListener('blur',()=>{keys.clear();if(ac?.state==='running')ac.suspend();stopGateAudio()});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')jumpCut=true});
addEventListener('keydown',e=>{
 if(study.view!=='walk')return;
 if(e.ctrlKey||e.altKey||e.metaKey||e.code==='Tab'||(e.target===scrub&&mode==='walk'))return;
 if(e.target.tagName==='BUTTON'&&['Space','Enter'].includes(e.code))return;
 if(['Space','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;
 if(mode==='resonance'){if(e.code==='Escape')finishResonance();return}
 if(book){
  if(['KeyA','ArrowLeft'].includes(e.code))changePage(-1);
  if(['KeyD','ArrowRight'].includes(e.code))changePage(1);
  if(['KeyE','Enter'].includes(e.code))insert();
  if(e.code==='Escape')book=false;
  keys.clear();return
 }
 if(mode==='tile'){
  if(e.code==='Escape')e.preventDefault();
  if(e.code==='Escape'||elapsed>=.3)finishMemory();
  keys.clear();return
 }
 if(mode!=='walk'&&mode!=='end'){
  if(e.code==='Escape')finishMemory();else if(elapsed>.22&&mode!=='return')nextPage();
  keys.clear();return
 }
 if(surveying())return;
 if(e.code==='Space')jumpCut=false;
 if(e.code==='KeyE'){activate();keys.clear();return}
 if(e.code==='KeyQ'){pulse();return}
 keys.add(e.code);if(e.code==='Space')buffer=.11
});
$('q').onclick=()=>{pulse();cv.focus()};
let stamp=0;
function frame(t){
 let dt=Math.min(['resonance','charge','reveal','touch','legend','return'].includes(mode)?.25:.065,(t-stamp)/1000);stamp=t;
 if(ready && !(typeof satchel!=="undefined" && satchel.open)){
 const plus=keys.has('ArrowRight')||keys.has('KeyD'),minus=keys.has('ArrowLeft')||keys.has('KeyA');
 if(study.view==="walk")tick(dt,Number(plus)-Number(minus),keys.has('ShiftLeft')||keys.has('ShiftRight'));draw();blendToRoom();
 const story=mode!=='walk'&&mode!=='end';
 let status=gateStatus();
 if($('status').textContent!==status)$('status').textContent=status;
 const position=x.toFixed(1)+' / 38.4u';if($('pos').textContent!==position)$('pos').textContent=position;if(+scrub.value!==+x.toFixed(2))scrub.value=x.toFixed(2);scrub.disabled=story||book||on>=0||surveying();
 for(let id of ['mark','wall','exit'])$(id).disabled=story||book||surveying();
 const ev=gateEvent(),still=study.view!=='walk';
 for(let id of ['raw','fixed','walk','blank','chalk','stone','front','legend'])$(id).disabled=story||book||surveying();
 $('bagButton').disabled=story||still||surveying();
 $('findStone').disabled=story||book||still||!gate.lit||gate.bag.length===3;
 $('goldMode').disabled=$('replayGold').disabled=book||story||still||surveying();
 $('replayWall').disabled=goldPlaying()||book||surveying()||still||mode==='tile'||mode==='flower'||mode==='field';
 $('upper').disabled=story||book||still||!gate.lit;
 $('q').hidden=book||story||ev!=='pulse';
 $('skip').disabled=!story&&!book;
 $('demoDoor').disabled=story||book||still||surveying();ctrl.hidden=ev==="tile"||mode==='return'||surveying()||!book&&!story&&ev==='pulse';
 ctrl.disabled=(book&&!!missingText())||!book&&mode==='walk'&&!touchable()&&!ev;
 $('prev').hidden=$('next').hidden=!book;
 $('skip').textContent=mode==='tile'?'关闭 Esc':book?'合上 Esc':'跳过 Esc';
 ctrl.textContent=mode==='tile'?(review?'任意键回背包':'任意键继续'):book?(missingText()?'尚未集齐':'嵌入 E'):({cross:'检查图腾 E',flower:'拾落花 E',slot:'翻开石牌 E'})[ev]|| (mode==='end'?'折返 E':mode==='legend'?'返回石廊':mode==='reveal'?(previewOnly?'结束回放':'看浮石显形'):story?'下一镜':fragment?'再触墙 E':'触墙 E');
 

 $('audio').textContent=ac?.state==='running'?'关闭声音':'开启声音'
 }
 requestAnimationFrame(frame)
}
Promise.all([...(typeof kitImages==="undefined"?[]:kitImages),wallTex,stone[1],slate,study.raw,study.fixed,...Object.values(localPlates),...Object.values(parts),...Object.values(images)].map(i=>i.decode())).then(()=>{prepareSlab();prep();initIcons();bakeGold();setupStudy();cv.focus();requestAnimationFrame(frame)}).catch(()=>{$('status').textContent='原件未读到，请在 ShareWorkFolder 原目录打开。'})



$('prev').onclick=()=>{changePage(-1);cv.focus()};
$('next').onclick=()=>{changePage(1);cv.focus()};
cv.addEventListener('click',e=>{
 if(!book)return;let b=cv.getBoundingClientRect(),u=(e.clientX-b.left)/b.width*1600-800,t=(e.clientY-b.top)/b.height*900-450;
 if(t>=-6&&t<177){if(Math.abs(u)<145)insert();else if(Math.abs(u)<315)changePage(Math.sign(u))}
 cv.focus()
});
