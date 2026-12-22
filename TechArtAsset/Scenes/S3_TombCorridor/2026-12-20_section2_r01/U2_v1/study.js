/* U2 hand-carved study. Each engraved path has a pale lower lip and a recessed dark centre. */
const slate=pic("U2_v1/slate.png");
const study={foreground:true,fixed:pic('U2_v1/fixed.webp'),raw:pic('U2_v1/raw.webp'),source:'fixed',view:'walk'};
function engrave(turn=0) {
 if(typeof drawKitInk==="function")return drawKitInk(turn);
 const lines=[];
 function line(d,width=4){lines.push([d,width])}
 // Counterparts share one knot of hands. The left cape has short curled locks above it.
 line('M-72 -68 Q-52 -68 -49 -88 L-43 -91 L-50 -101 Q-48 -124 -72 -133 C-95 -145 -129 -133 -129 -109 Q-132 -89 -146 -83 Q-133 -78 -124 -82 Q-125 -67 -143 -61 Q-124 -52 -104 -68 L-107 -55');
 line('M-49 -99 Q-72 -103 -79 -122 Q-82 -105 -101 -98 C-130 -88 -91 -59 -111 -42 C-130 -28 -137 -55 -123 -56 Q-114 -55 -118 -48 M-86 -90 C-86 -63 -61 -56 -76 -39 Q-89 -28 -94 -42 Q-94 -52 -84 -49',3.8);
 line('M-68 -95 Q-61 -99 -56 -95 M-61 -82 l6 1 M-116 -101 Q-113 -124 -93 -124',2.7);
 line('M-113 -59 Q-151 -46 -156 16 Q-157 71 -192 103 Q-146 141 -109 110 L-73 108 L-54 98 Q-77 51 -67 18 L-64 4 Q-42 25 -13 21 L-8 9 Q-44 4 -53 -23 Q-66 -53 -78 -57',5.4);
 line('M-106 -38 Q-69 -12 -134 44 Q-150 57 -158 79 C-164 98 -142 109 -131 94 C-120 77 -145 70 -145 87 Q-145 92 -139 89 M-113 111 Q-123 79 -104 61 Q-79 39 -88 2 M-167 103 C-138 126 -103 95 -120 72 Q-129 59 -147 66',3.6);
 line('M-100 109 L-103 143 L-82 144 Q-78 137 -91 133 L-84 109 M-74 109 L-65 140 L-45 139 Q-44 132 -55 131 L-57 99 M-69 34 Q-81 42 -95 34 M-68 44 Q-80 51 -95 44 M-41 1 L-51 14 M-33 6 L-40 18',3.6);
 // Friend's long hair and kerchief; her profile turns as the memory ends.
 line('M71 -61 Q54 -50 47 -23 Q41 4 8 9 L12 21 Q49 23 61 4 L66 31 Q65 54 38 131 Q93 151 166 124 Q130 85 119 43 L121 -31 Q110 -59 96 -65',5.2);
 line('M98 -51 C112 -7 68 11 103 49 C124 76 99 104 81 86 C69 69 90 55 96 71 Q99 82 88 78 M117 23 Q109 50 135 92 Q98 127 62 107 M57 122 Q92 140 148 119 M62 36 Q86 43 99 36 M64 26 Q80 33 96 28 M35 0 L46 15 M29 5 L37 19 M72 141 L57 154 L84 154 L88 140 M116 138 L106 152 L132 151 L134 134',3.8);
 line('M119 -89 C138 -56 169 -49 154 -5 C145 13 164 43 186 39 C171 73 135 59 139 34 M139 -56 Q161 -20 137 -5 C107 13 156 59 161 36 M134 -81 Q186 -48 166 -13 Q158 8 179 17',4);
 line('M-11 12 Q-4 4 3 10 L10 12 M-12 19 L-4 22 Q1 26 12 18 M-6 13 L3 19',3.4);
 function cut(paths){
  for(const [d,b] of paths){
   c.save();c.translate(.7,1.6);c.setLineDash([23,34,8,21,5,46]);stroke(d,'#e5e8c5ae',b+1.4);c.restore();
   c.save();c.translate(-1,.45);c.setLineDash([13,7,35,16,9,4]);stroke(d,'#16201cbc',b*.42);c.restore();
   stroke(d,'#14231f',b*.72);
   c.save();c.translate(.45,-.75);c.setLineDash([29,56,8,26,33,11]);stroke(d,'#13211fdf',b*1.11);c.restore();
   c.save();c.translate(-2.9,-1.65);c.setLineDash([16,53,4,29,27,71]);stroke(d,'#101e1da9',.84);c.restore()
  }
 }
 cut(lines);
 c.save();c.translate(88,-94);c.scale(turn>.52?-1:1,1);c.rotate(turn*.12);
 cut([['M-12 36 Q-32 32 -32 14 L-39 11 L-32 1 C-40 -46 9 -67 35 -36 L56 0 L24 21 L14 41 M-32 2 Q-19 0 -11 -22 Q2 2 19 2 M-21 -30 C10 -38 37 -8 23 30 Q19 44 34 53',4.3],['M-27 4 Q-23 1 -17 4 M-28 18 L-22 18 M-6 -37 Q20 -31 36 -13',2.7]]);
 c.translate(22,-14);
 for(let i=0;i<5;i++){c.rotate(Math.PI*2/5);cut([['M0 -4 C-14 -10 -3 -22 3 -13 Q9 -8 4 -3',2.7]])}
 c.restore();
 // Three continuous curls, spaced 120 degrees, echo the satchel triskele.
 c.save();c.translate(0,81);
 for(let i=0;i<3;i++){
   cut([['M0 0 C-25 -11 -20 -45 2 -46 C28 -47 28 -13 9 -12 C-8 -11 -10 -33 3 -33 C12 -33 14 -22 6 -22',4.6]]);
   c.rotate(2*Math.PI/3)
 }
 c.restore();
}
function stoneBlend(){
 return mode==='touch'?ease((elapsed-.42)/.83):mode==='return'?1-ease(elapsed/.5):mode==='turn'||mode==='echo'?1:0
}
function studyWall(a,b){
 const tex=study[study.source];
 c.save();c.translate(a,b);
 c.drawImage(tex,-1850,-754,3236.8,1088);
 rect(-1850,-754,3237,1088,'#0c2a333c');
 c.save();c.translate(0,-64);
 const k=stoneBlend();
 if(study.view==='walk'||study.view==='chalk'){
  c.globalAlpha=study.view==='walk'?1-k:1;charcoal();
 }
 if(study.view==='stone'||(study.view==='walk'&&k>0)){
  c.globalAlpha=study.view==='stone'?1:k;
  engrave(mode==='turn'?ease(elapsed/.67):mode==='return'?1:0);
  if(study.view==='walk'){c.globalAlpha*=.75;halo(0,14,43,'#dbfff3dc')}
 }
 c.restore();c.restore()
}
function studyCloseup(){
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
  $('cap').textContent=({stone:'先祖牵手　·　三旋纹阴刻试稿',chalk:'妮芙与奥伊芯　·　炭画试稿',blank:'中央浅色石面　·　对照斜裂缝',walk:'下层向右寻石牌　·　上层向左开门'})[study.view];
  keys.clear();cv.focus()
 }
 for(let id of ['fixed','raw','walk','stone','blank','chalk'])$(id).onclick=()=>show(['fixed','raw'].includes(id)?'source':'view',id);
 show('source','fixed');show('view',location.hash==='#stone'?'stone':'walk');
 $('reset').addEventListener('click',()=>show('view','walk'));
 addEventListener('keydown',e=>{if(study.view!=='walk'&&e.code==='Escape'){e.stopImmediatePropagation();show('view','walk')}},true)
}
