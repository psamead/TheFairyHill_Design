const box=document.querySelector('main'),imgs={}
for(const [key,name] of Object.entries({wood:'Forest_Entrance_MJ_r03_U1_upscale_candidate_v1',dusk:'Forest_Entrance_MJ_r02_U2_upscale_candidate_v1',child:'back',stone:'Slab_v1',flower:'Flower_v2'})){
 let img=imgs[key]=new Image();img.src='art/'+name+'.png'
}
const order=({give:[0,2],refuse:[1,2]})[location.hash.slice(1)]||[0,1,2]
const captions=['I gave him my name. The way to Oisín lit up.<br>When I tried to say my name, it was gone.',
'I refused. My name was still mine.<br>I’d have to find Oisín on my own.','']
function render(n,phase=1){
 const a=document.createElement('canvas');a.width=1920;a.height=1080
 const c=a.getContext('2d');c.imageSmoothingQuality='high'
 let seed=2212
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function tint(style){c.fillStyle=style;c.fillRect(0,0,1920,1080)}
 function light(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');tint(g)}
 function line(d,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
 if(n<2){
  const {wood,child}=imgs
  // Keep a common foreground and lead the two tracks toward different trees.
  c.drawImage(wood,0,-166,1920,1080)
  c.drawImage(wood,0,wood.height*.94,wood.width,wood.height*.06,0,905,1920,175)
  c.drawImage(wood,0,wood.height*.683,wood.width*.32,wood.height*.25,0,570,1920,510)
  for(let sign of [-1,1]){
   c.save();c.translate(960,0);c.scale(sign,1)
   c.fillStyle='#896745'
   c.fill(new Path2D('M-75 1040 L-71 791 Q96 751 385 673 Q703 592 595 565 Q796 592 468 692 Q222 772 184 825 L245 1040Z'))
   for(let j=0;j<230;j++){
    const t=rnd(),x=(1-t)*690+20+(rnd()-.5)*(75+150*t),y=585+230*t
    line('M'+x+' '+y+'l'+(rnd()*42-23)+' '+(rnd()*4-2),rnd()>.4?'#41282a7f':'#bf976793',1+2*rnd())
   }
   c.restore()
  }
  tint('#05192786')
  if(!n){
   c.save();c.globalAlpha=phase;c.globalCompositeOperation='screen'
   c.shadowColor='#ffc868';c.shadowBlur=48
   for(let i=0;i<75;i++){
    const t=i/74,x=960+630*(1-Math.pow(t,1.45)),y=565+241*t
    const size=5+rnd()*37*(t+.2)
    line('M'+(x-size)+' '+y+'l'+(size*2)+' '+(-3*rnd()),'#ffda76a0',1+3*rnd())
    if(i%2===0)light(x,y,78,'#ffba4521')
    c.fillStyle='#fff6a3';c.fillRect(x+rnd()*135-60,y-95*rnd(),1+rnd()*5,3)
   }
   light(1556,567,149,'#ffcf7588');c.restore()
  }
  let shade=c.createLinearGradient(0,780,0,1080)
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010b14f2');tint(shade)
  light(959,536,352,'#79a59d40')
  c.save();c.shadowColor='#06111e';c.shadowBlur=26;c.drawImage(child,847,397,218,392);c.restore()
  c.textAlign='center';c.font='92px F';c.shadowColor='#090f18';c.shadowBlur=16
  c.fillStyle='#fff0c3';c.globalAlpha=n?1:1-phase
  c.fillText('Niamh',960,274)
  if(!n){
   c.globalAlpha=phase
   for(let i=0;i<110;i++){
    const t=rnd();c.fillStyle='rgba(255,222,143,'+(rnd()*.88)+')'
    c.fillRect(840+290*rnd()+t*162,262-t*t*147-rnd()*50,rnd()*4,1+rnd()*3)
   }
  }
  c.globalAlpha=1;c.shadowBlur=0
 }else{
  const {dusk,stone,flower}=imgs
  c.drawImage(dusk,0,0,1920,1080)
  function rock(x,y,w,h,tilt){
   c.save();c.translate(x,y);c.rotate(tilt)
   c.drawImage(stone,-w/2,-h,w,h);c.restore()
  }
  rock(622,822,467,765,.04);rock(1437,817,336,641,-.15)
  rock(120,942,436,1150,.09);rock(1846,911,442,1100,-.12)
  tint('#081d35a1')
  light(1093,784,276,'#ffd48050')
  for(let j=0;j<660;j++){
   let x=1920*rnd(),y=790+155*rnd(),h=rnd()*58+8
   line('M'+x+' '+y+'q-2 -18 '+(rnd()*40-20)+' '+(-h),rnd()>.66?'#233338':'#101e25',rnd()*3+1)
  }
  line('M1094 833Q1067 760 1093 713','#79905b',7)
  line('M1087 798Q1106 768 1134 771','#94a262',7)
  c.drawImage(flower,1045,660,101,98)
  const shade=c.createLinearGradient(0,859,0,1080)
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010b14');tint(shade)
 }
 const edge=c.createRadialGradient(956,531,514,956,531,1135)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'#020912bb');tint(edge)
 return a
}
let step=-1,busy=true,timer
function play(){
 if(step===order.length-1)return
 clearTimeout(timer);busy=true
 const n=order[++step],last=[...box.children],art=render(n,n===0?0:1),s=document.createElement('section')
 s.innerHTML='<p>'+captions[n]+'</p>';box.append(art,s)
 const fade=(el,duration,delay)=>el.animate([{opacity:0},{opacity:1}],{duration,delay,fill:'both'})
 fade(art,400,0);fade(s,220,200)
 if(!n){const lit=render(0);box.insertBefore(lit,s);fade(lit,1900,900)}
 setTimeout(()=>{last.forEach(k=>k.remove());busy=false
  if(n<2)timer=setTimeout(play,7200)
 },400)
}
box.onclick=()=>{if(!busy)play()}
onkeydown=e=>{if(!e.repeat&&!busy&&['Enter','ArrowRight',' '].includes(e.key))play()}
Promise.all([...Object.values(imgs).map(i=>i.decode()),document.fonts.load('92px F')]).then(play)

