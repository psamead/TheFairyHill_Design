function render(n,phase=1){
 const a=document.createElement('canvas');a.width=1920;a.height=1080
 const c=a.getContext('2d');c.imageSmoothingQuality='high'
 let seed=2212
 const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
 function tint(style){c.fillStyle=style;c.fillRect(0,0,1920,1080)}
 function light(x,y,r,color){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');tint(g)}
 function line(d,col,w){c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(d))}
 if(n<2){
  const {wood}=imgs
  // Both routes use exactly the same unlit clearing. Focus the eye at the fork.
  c.drawImage(wood,0,-80,1920,1080)
  c.drawImage(wood,0,wood.height*.682,wood.width*.32,wood.height*.31,0,657,1920,423)
  const soil=c.createLinearGradient(0,624,0,1080)
  soil.addColorStop(0,'#665441');soil.addColorStop(.48,'#947556');soil.addColorStop(1,'#514038')
  for(const sign of [-1,1]){
   c.save();c.translate(960,0);c.scale(sign,1)
   const track=new Path2D(sign===1?
   'M-40 1080L-15 875 Q54 822 285 770 Q620 700 564 641 Q703 680 426 786 Q204 868 250 985 L293 1080Z':
   'M-42 1080L-15 869 Q114 792 447 717 Q627 672 567 644 Q697 671 484 741 Q218 835 223 931 L296 1080Z')
   c.fillStyle=soil;c.fill(track);c.save();c.clip(track)
   for(let j=0;j<1600;j++){
    const x=rnd()*695,y=636+450*rnd()
    line('M'+x+' '+y+'l'+(rnd()*73-32)+' '+(rnd()*6-3),rnd()>.45?'#3b252643':'#c69b763d',1+2*rnd())
   }
   c.restore()
   for(let j=0;j<310;j++){
    const x=rnd()*950,y=668+rnd()*390
    if(c.isPointInPath(track,960+sign*x,y))continue
    const k=(y-630)/410
    line('M'+x+' '+y+'q4 -7 '+(k*(rnd()*39-26))+' '+(-k*(9+32*rnd())),rnd()>.35?'#11221b':'#625b2f',1+k*2)
   }
   c.restore()
  }
  tint('#081b2c6b')
  const duskBand=c.createLinearGradient(0,230,0,690)
  duskBand.addColorStop(0,'transparent');duskBand.addColorStop(.59,'#0512227d');duskBand.addColorStop(1,'transparent');tint(duskBand)
  if(!n){
   c.save();c.globalAlpha=phase;c.globalCompositeOperation='screen'
   c.shadowColor='#ffc868';c.shadowBlur=24
   for(let i=0;i<155;i++){
    const t=i/154,x=960+580*Math.sin(t*1.76),y=885-235*t
    const size=3+rnd()*33*(1.42-t)
    line('M'+(x-size)+' '+y+'l'+(size*2)+' '+(-3*rnd()),'#ffdb845e',1+2*rnd())
    if(!(i%4))light(x,y,80-32*t,'#ffbc5129')
    c.fillStyle='#fff0a9';c.fillRect(x+rnd()*108-54,y-73*rnd(),1+rnd()*3,2)
   }
   light(1535,650,140,'#ffcf7570');c.restore()
  }
  let shade=c.createLinearGradient(0,831,0,1080)
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'#010b14bf');tint(shade)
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

