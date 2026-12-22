// Only the Ogham Stones page is part of this level study.
const satchel=$('satchel');
function drawPocket(k){
 const used=k&&gate.placed.includes(k),state=!k?'lost':used?'used':'held';
 const label=!k?'Not found':used?'Set in the door':'In satchel';
 const face=k?'<canvas data-stone="'+k+'" width="308" height="390"></canvas>':'<svg viewBox="-39 -43 78 86"><path d="M-22 -30 L14 -32 L25 -22 L24 27 L18 33 L-22 32 L-26 19 Z" fill="#08191677" stroke="#778579" stroke-width="2" stroke-dasharray="3 4"/></svg>';
 const inspect=k?' tabindex="0" role="button" aria-label="Inspect stone. '+cutsText[k]+'"':'';
 return '<div class="'+state+'"'+inspect+'>'+face+label+'</div>'
}
function fitBag(){
 const r=cv.getBoundingClientRect(),w=Math.min(r.width*.79,innerHeight*1.73);
 Object.assign(satchel.style,{width:w+'px',left:(r.left+(r.width-w)/2)+'px'});
 satchel.style.top=Math.max(4,Math.min(innerHeight-satchel.offsetHeight-4,r.top+(r.height-satchel.offsetHeight)/2))+'px'
}
function toggleBag(){
 if(satchel.open){satchel.close();cv.focus();return}
 if(surveying()||!ready||study.view!=='walk'||!['walk','end'].includes(mode))return;
 keys.clear();buffer=0;
 $('pockets').innerHTML=[0,1,2].map(i=>drawPocket(gate.bag[i])).join('');
 const n=gate.bag.length,p=gate.placed.length;
 $('summary').innerHTML='<span>Found　'+n+' / 3</span><span>In satchel　'+(n-p)+'</span><span>Set in the door　'+p+' / 3</span>';
 if(!gate.lit)$('pockets').innerHTML='<p style="grid-column:1/4;text-align:center;padding:3cqw">No stones found.</p>';document.querySelectorAll('[data-stone]').forEach(el=>el.getContext('2d').drawImage(icons[el.dataset.stone],0,0));satchel.showModal();fitBag()
}
function inspectPocket(el){
 const icon=el.closest('#pockets [role=button]')?.querySelector('canvas');
 if(!icon||!satchel.open)return;
 toggleBag();
 review={mode,book,elapsed,card:gate.card};
 book=false;gate.card=Number(icon.dataset.stone);startStory('tile')
}
$('pockets').onclick=e=>inspectPocket(e.target);
$('bagButton').onclick=$('bagClose').onclick=toggleBag;
addEventListener('resize',()=>{if(satchel.open)fitBag()});
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(satchel.open){e.stopImmediatePropagation();
 if(['Enter','Space'].includes(e.code)&&e.target.closest('#pockets [role=button]')){
  e.preventDefault();if(!e.repeat)inspectPocket(e.target);return
 }if(e.code!=='Tab'&&e.code!=='Enter')e.preventDefault();if(['KeyG','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)toggleBag()}return}
 if(e.code==='KeyG'&&study.view==='walk'&&['walk','end'].includes(mode)){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)toggleBag()}
},true);
$('findStone').onclick=()=>{
 if(mode!=='walk'||book)return;
 const missing=stones.find(([,i,k])=>!gate.bag.includes(k));
 if(!gate.lit||!missing){walkTo(30.08);return}
 const [u,i]=missing;walkTo(u);
 if(i>=0){on=i;eye=y=ledges[i][2]}draw()
};
