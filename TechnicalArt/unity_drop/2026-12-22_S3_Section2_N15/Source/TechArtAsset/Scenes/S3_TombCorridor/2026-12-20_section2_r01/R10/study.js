/* U2 hand-carved study. Each engraved path has a pale lower lip and a recessed dark centre. */
const slate=pic("U2_v1/slate.png");
const study={pair:'wash12',foreground:true,fixed:pic('U2_v1/fixed.webp'),raw:pic('U2_v1/raw.webp'),source:'fixed',view:'walk'};
function studyWall(a,b){
 c.save();c.translate(a,b);c.drawImage(study[study.source],-1850,-754,3236.8,1088);
 rect(-1850,-754,3237,1088,'#0c2a333c');c.translate(0,-64);
 if(study.view!=='blank')drawCarvedFriends();
 c.restore()
}
function studyCloseup(){
 if(study.view==='legend'){legend(true);return}
 if(study.view==='chalk'){field(false);return}
 rect(0,0,1600,900,'#08141b');c.save();c.translate(800,555);c.scale(2.18,2.18);studyWall(0,0);c.restore()
}

function setupStudy(){
 $('chalk').textContent=mjField?'花海 U3':'花海回忆';
 $('front').onclick=()=>{study.foreground=!study.foreground;$('front').setAttribute('aria-pressed',String(study.foreground));cv.focus()};
 // Blend the ends of the U2 plate into the earlier parallax plate.
 for(const id of ['fixed','raw']){
  const img=study[id],el=layer(3808,1280),g=el.getContext('2d');
  g.drawImage(img,0,0);const grad=g.createLinearGradient(0,0,3808,0);
  for(const [x,col] of [[0,'transparent'],[.14,'black'],[.86,'black'],[1,'transparent']])grad.addColorStop(x,col);
  g.globalCompositeOperation='destination-in';g.fillStyle=grad;g.fillRect(0,0,3808,1280);study[id]=el
 }
 resetRun();
 function show(key,id){
  study[key]=id;if(key==='view')book=false;
  for(const name of key==='view'?['walk','blank','chalk','stone','legend']:['fixed','raw']){
    $(name).setAttribute('aria-pressed',String(id===name))
  }
  for(const k of ['wash12','cross10','pair4','pair1','igen','oldInk']){
    $(k).hidden=study.view!=='legend';$(k).setAttribute('aria-pressed',study.pair===k);
  }
  const current=study.view==='legend'&&study.pair==='wash12';
  $('pulseAgain').hidden=$('plain11').hidden=!current;
  study.plain=false;$('plain11').textContent='看净图';
  if(current)study.pulseStart=performance.now();
  $('inkOnly').hidden=$('matte').hidden=study.view!=='legend'||study.pair!=='oldInk';
  $('game').hidden=study.view!=='walk';$('tools').hidden=study.view!=='walk';
  $('cap').textContent=({legend:study.pair==='wash12'?'R10 · 白场与蓝点':study.pair==='cross10'?'先祖 · 蓝线十字':study.pair==='oldInk'?'早期蓝光试色':'先祖 · 黑白线稿',stone:'先祖掌心相对　·　三旋纹阴刻试稿',chalk:'花环回忆 · 奥伊芯戴花冠 · 心形腰扣',blank:'中央浅色石面　·　对照斜裂缝',walk:'向右探索　·　向左折返'})[study.view];
  keys.clear();cv.focus()
 }
 for(let id of ['fixed','raw','walk','stone','blank','chalk','legend'])$(id).onclick=()=>show(['fixed','raw'].includes(id)?'source':'view',id);
 for(const k of ['wash12','cross10','pair4','pair1','igen','oldInk'])$(k).onclick=()=>{study.pair=k;show('view','legend');cv.focus()};
 $('pulseAgain').onclick=()=>{study.plain=false;$('plain11').textContent='看净图';study.pulseStart=performance.now();cv.focus()};
 $('plain11').onclick=()=>{study.plain=!study.plain;study.pulseStart=-1e6;$('plain11').textContent=study.plain?'看字幕':'看净图';cv.focus()};
 $('inkOnly').onclick=()=>{study.ink=!study.ink;$('inkOnly').textContent=study.ink?'加蓝光':'只看线稿';cv.focus()};$('matte').onclick=()=>{study.dark=!study.dark;$('matte').textContent=study.dark?'看白底':'查深底';cv.focus()};
 function playTouch(){
  show('view','walk');walkTo(cfg.wall-1.19);activate()
 }
 $('replayWall').onclick=playTouch;
 function openStudy(){
  resetRun();keys.clear();
  const anchor=location.hash.slice(1)||document.documentElement.dataset.initialView;
  if(['center','right','left'].includes(anchor)){show('view','walk');walkTo({center:32.838,right:33.24,left:31.94}[anchor]);draw();beginResonance();return}
  if(anchor==='charge'||anchor==='totem'||anchor==='live'){
   show('view','walk');resetRun();walkTo(30.68);draw();if(anchor==='charge')beginGold(true);if(anchor==='live')beginResonance();return
  }
  if(anchor==='touch'){playTouch();return}
  if(anchor==='opened'){show('view','walk');doorTrial();gate.placed.push(3);gate.open=true;gate.slide=1;return}
  if(anchor==='open'){show('view','walk');doorTrial();book=true;cv.focus();return}
  if(anchor==='door'){show('view','walk');doorTrial();return}
  if(anchor==='flower'){show('view','walk');walkTo(5.25);draw();activate();return}
  if(anchor==='meadow'){show('view','chalk');return}
  if(anchor==='pickup'){
   show('view','walk');gate.checked=gate.lit=true;walkTo(stones[0][0]);draw();return
  }
  if(anchor==='legend')study.pair='wash12';
  show('view',['legend','stone'].includes(anchor)?anchor:'walk')
 }
 show('source','fixed');openStudy();addEventListener('hashchange',openStudy);
 $('reset').addEventListener('click',()=>show('view','walk'));
 addEventListener('keydown',e=>{if(study.view!=='walk'&&(e.code==='Escape'||(study.view==='legend'&&study.pair==='wash12'&&!study.plain&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&e.code!=='Tab'&&e.target===cv))){e.stopImmediatePropagation();show('view','walk')}},true)
}
