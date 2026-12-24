const box=document.querySelector('main'),imgs={}
for(const [key,name] of Object.entries({wood:'Forest_Entrance_MJ_r03_U1_upscale_candidate_v1',dusk:'Forest_Entrance_MJ_r02_U2_upscale_candidate_v1',stone:'Slab_v1',flower:'Flower_v2'})){
 let img=imgs[key]=new Image();img.src='art/'+name+'.png'
}
const order=({give:[0,2],refuse:[1,2]})[location.hash.slice(1)]||[0,1,2]
const captions=[
 ['I know the way<br>to Oisín now.','Why can’t I remember<br>my own name?'],
 ['My name is still mine.','Oisín…<br>which way did you go?']
]
let step=-1,busy=true,timer
function play(){
 if(step===order.length-1)return
 clearTimeout(timer);busy=true
 const n=order[++step],last=[...box.children],art=render(n,0),s=document.createElement('section')
 const fade=(el,duration,delay)=>el.animate([{opacity:0},{opacity:1}],{duration,delay,fill:'both'})
 if(n<2)s.innerHTML=captions[n].map(line=>'<p>'+line+'</p>').join('')
 last.filter(el=>el.tagName==='SECTION').forEach(el=>el.animate([{opacity:1},{opacity:0}],{duration:200,fill:'both'}))
 box.insertBefore(art,box.querySelector('section'));box.append(s)
 fade(art,400,0)
 if(!n){const lit=render(0);box.insertBefore(lit,s);fade(lit,1550,450)}
 if(n<2){
  fade(s.children[0],460,370)
  fade(s.children[1],580,2150)
 }
 setTimeout(()=>{last.forEach(k=>k.remove());busy=false
  if(n<2)timer=setTimeout(play,7100)
 },400)
}
box.onclick=()=>{if(!busy)play()}
onkeydown=e=>{if(!e.repeat&&!busy&&['Enter','ArrowRight',' '].includes(e.key))play()}
Promise.all([...Object.values(imgs).map(i=>i.decode()),document.fonts.load('45px F')]).then(play)

