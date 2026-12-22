// Only the Ogham Stones page is part of this level study.
const satchel=$('satchel');
function drawPocket(k){
 const used=k&&gate.placed.includes(k),state=!k?'lost':used?'used':'held';
 const signs=k?Array.from({length:k},(_,i)=>'M'+(i-(k-1)/2)*9+' 0v'+(k===2?-19:19)).join(' '):'';
 const label=!k?'Not found':used?'Set in the door':'In satchel';
 return '<div class="'+state+'"><svg aria-hidden="true" viewBox="-39 -43 78 86">'+
 '<path d="M-22 -30 L14 -32 L25 -22 L24 27 L18 33 L-22 32 L-26 19 Z" fill="'+(!k?'#08191677':used?'#25453e':'#857354')+'" stroke="'+(!k?'#778579':used?'#77a996':'#332a1f')+'" stroke-width="1.8" '+(!k?'stroke-dasharray="3 4"':'')+'/>'+
 (k?'<path d="M-22 -29L13 -31L23 -21L14 -24L-19 -22L-24 13Z" fill="#f4e8c43d"/><path d="M-25 12L-20 27L13 28L24 18L19 32L-21 31Z" fill="#050c1080"/><path d="M-25 0H24 '+signs+'" stroke="'+(used?'#add4ca':'#ffedbb')+'" fill="none" stroke-width="3.2"/>':'')+
 '</svg>'+label+'</div>'
}
function fitBag(){
 const r=cv.getBoundingClientRect(),w=Math.min(r.width*.79,innerHeight*1.73);
 Object.assign(satchel.style,{width:w+'px',left:(r.left+(r.width-w)/2)+'px'});
 satchel.style.top=Math.max(4,Math.min(innerHeight-satchel.offsetHeight-4,r.top+(r.height-satchel.offsetHeight)/2))+'px'
}
function toggleBag(){
 if(satchel.open){satchel.close();cv.focus();return}
 if(!ready||study.view!=='walk'||!['walk','end'].includes(mode))return;
 keys.clear();buffer=0;
 $('pockets').innerHTML=[0,1,2].map(i=>drawPocket(gate.bag[i])).join('');
 const n=gate.bag.length,p=gate.placed.length;
 $('summary').innerHTML='<span>Found　'+n+' / 3</span><span>In satchel　'+(n-p)+'</span><span>Set in the door　'+p+' / 3</span>';
 satchel.showModal();fitBag()
}
$('bagButton').onclick=$('bagClose').onclick=toggleBag;
addEventListener('resize',()=>{if(satchel.open)fitBag()});
addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 if(satchel.open){e.stopImmediatePropagation();if(e.code!=='Tab'&&e.code!=='Enter')e.preventDefault();if(['KeyG','Escape'].includes(e.code)){e.preventDefault();if(!e.repeat)toggleBag()}return}
 if(e.code==='KeyG'&&study.view==='walk'&&['walk','end'].includes(mode)){e.stopImmediatePropagation();e.preventDefault();if(!e.repeat)toggleBag()}
},true);
$('findStone').onclick=()=>{
 if(mode!=='walk'||book)return;
 const missing=stones.find(([,i,k])=>!gate.bag.includes(k)&&(i<0||active(i)));
 if(!missing){walkTo(31.08);return}
 const [u,i]=missing;walkTo(u);
 if(i>=0){on=i;eye=y=ledges[i][2]}
};

