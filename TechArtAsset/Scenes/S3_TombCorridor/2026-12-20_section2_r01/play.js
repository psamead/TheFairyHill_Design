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
 }else if(ac.state==='running')ac.suspend();else ac.resume();
 cv.focus()
};
function walkTo(u){keys.clear();warp(u);cv.focus()}
$('reset').onclick=()=>{resetRun();keys.clear();cv.focus()};
$('mark').onclick=()=>walkTo(5.65);$('wall').onclick=()=>walkTo(cfg.wall-1.19);$('exit').onclick=()=>walkTo(34.65);
ctrl.onclick=()=>{if(mode==='walk'||mode==='end')activate();else nextPage();keys.clear();cv.focus()};
$('skip').onclick=()=>{finishMemory();keys.clear();cv.focus()};
scrub.oninput=()=>{warp(+scrub.value);keys.clear();nearLast=false};scrub.onchange=()=>cv.focus();
addEventListener('blur',()=>{keys.clear();if(ac?.state==='running')ac.suspend()});
addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')jumpCut=true});
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.code==='Tab'||e.target===scrub)return;
 if(e.target.tagName==='BUTTON'&&['Space','Enter'].includes(e.code))return;
 if(['Space','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
 if(e.repeat)return;
 if(mode!=='walk'&&mode!=='end'){
  if(e.code==='Escape')finishMemory();else if(elapsed>.22&&!e.code.startsWith('Shift'))nextPage();
  keys.clear();return
 }
 if(e.code==='KeyE'){activate();keys.clear();return}
 keys.add(e.code);if(e.code==='Space')buffer=.11
});
let stamp=0;
function frame(t){
 let dt=Math.min(.065,(t-stamp)/1000);stamp=t;
 if(ready){
 const plus=keys.has('ArrowRight')||keys.has('KeyD'),minus=keys.has('ArrowLeft')||keys.has('KeyA');
 tick(dt,Number(plus)-Number(minus),keys.has('ShiftLeft')||keys.has('ShiftRight'));draw();
 const story=mode!=='walk'&&mode!=='end';
 let status=({touch:'触墙　光沿石纹散开',echo:'墙上的两个人影握住了手',turn:'红发女孩回头，记忆中断',return:'回到原画',end:'试排结束　可折返查看'})[mode]||
 (touchable()?'可按 E，也可以直接走过去':x<5?'向右走，看看前面的浅色石头':x<10?'花上有一瓣短了一点':x<18?'沿石板走下缓坡':x<26?'靠近两个牵手的女孩':fragment?'记忆已经留下，可以继续前进':'可折返触墙，也可继续往前走');
 if($('status').textContent!==status)$('status').textContent=status;
 $('pos').textContent=x.toFixed(1)+' / 38.4u';scrub.value=x;scrub.disabled=story;
 for(let id of ['mark','wall','exit'])$(id).disabled=story;
 $('skip').disabled=!story;ctrl.disabled=mode==='walk'&&!touchable();
 ctrl.textContent=mode==='end'?'折返 E':story?'下一镜':fragment?'再触墙 E':'触墙 E';
 $('count').textContent='远古记忆碎片　'+Number(fragment);
 $('audio').textContent=ac?.state==='running'?'关闭声音':'开启声音'
 }
 requestAnimationFrame(frame)
}
Promise.all([wallTex,stone[1],...Object.values(parts)].map(i=>i.decode())).then(()=>{prep();cv.focus();requestAnimationFrame(frame)}).catch(()=>{$('status').textContent='原件未读到，请在 ShareWorkFolder 原目录打开。'})


