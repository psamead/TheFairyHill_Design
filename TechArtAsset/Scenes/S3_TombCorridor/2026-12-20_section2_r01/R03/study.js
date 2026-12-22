/* U2 hand-carved study. Each engraved path has a pale lower lip and a recessed dark centre. */
const slate=pic("U2_v1/slate.png");
const study={foreground:true,fixed:pic('U2_v1/fixed.webp'),raw:pic('U2_v1/raw.webp'),source:'fixed',view:'walk'};
function studyWall(a,b){
 c.save();c.translate(a,b);c.drawImage(study[study.source],-1850,-754,3236.8,1088);
 rect(-1850,-754,3237,1088,'#0c2a333c');c.translate(0,-64);
 if(study.view!=='blank')drawCarvedFriends();
 c.restore()
}
function studyCloseup(){
 if(study.view==='chalk'){field(false);return}
 rect(0,0,1600,900,'#08141b');c.save();c.translate(800,555);c.scale(2.18,2.18);studyWall(0,0);c.restore()
}

function setupStudy(){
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
  for(const name of key==='view'?['walk','blank','chalk','stone']:['fixed','raw']){
    $(name).setAttribute('aria-pressed',String(id===name))
  }
  $('game').hidden=study.view!=='walk';$('tools').hidden=study.view!=='walk';
  $('cap').textContent=({stone:'先祖牵手　·　三旋纹阴刻试稿',chalk:'花环旧图试排 · 待换花海奔跑画面',blank:'中央浅色石面　·　对照斜裂缝',walk:'向右探索　·　向左折返'})[study.view];
  keys.clear();cv.focus()
 }
 for(let id of ['fixed','raw','walk','stone','blank','chalk'])$(id).onclick=()=>show(['fixed','raw'].includes(id)?'source':'view',id);
 show('source','fixed');show('view',location.hash==='#stone'?'stone':'walk');
 $('reset').addEventListener('click',()=>show('view','walk'));
 addEventListener('keydown',e=>{if(study.view!=='walk'&&e.code==='Escape'){e.stopImmediatePropagation();show('view','walk')}},true)
}
