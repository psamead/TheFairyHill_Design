const assets={}
for(const [k,file] of Object.entries({hall:'A3_grid',offer:'offer',withdraw:'withdraw',back:'back',girl:'Niamh_side_static_v3',iron:'Niamh_cross_chest_local_v1'})){
 const img=new Image();img.src='art/'+file+'.png';assets[k]=img
}
function paint(i,pose,zoom=0,opacity=0,frame){
 const plate=frame||document.createElement('canvas')
 if(!frame){plate.width=1920;plate.height=1080}
 const c=plate.getContext('2d'),{hall,girl,iron,offer,withdraw,back}=assets
 c.imageSmoothingQuality='high'
 let seed=3307
 function rand(){return (seed=seed*16807%2147483647)/2147483647}
 function wash(color){c.fillStyle=color;c.fillRect(0,0,1920,1080)}
 function aura(x,y,r,color){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color);g.addColorStop(1,'transparent');wash(g)}
 function path(d,fill,stroke,w=2){
  const a=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(a)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(a)}
 }
 function ivy(x,y,h,scale){
  c.save();c.translate(x,y);c.scale(scale,scale)
  let xx=0,yy=0,dir=rand()*4
  while(yy<h/scale){
   const a=xx,b=yy;dir+=.49;xx+=Math.sin(dir)*17+rand()*11-6;yy+=18+rand()*25
   path('M'+a+' '+b+'L'+xx+' '+yy,null,'#10231e',5)
   c.save();c.translate(xx,yy);c.rotate((.35+rand()*.97)*(rand()<.5?-1:1))
   let k=(.5+rand()*.8)*(1-.46*yy*scale/h);c.scale(k,k)
   path('M0 1Q-18 -9 -21 9L-27 16L-14 14Q-6 20 -3 42L9 18L24 15L16 7Q13 -6 0 1Z',['#214034','#21382a','#385543','#142f29'][Math.floor(4*rand())],'#0c211e',2)
   path('M-3 41L0 3L13 12L7 14Z','#86a55252')
   c.restore()
  }c.restore()
 }
 function sparks(x,y,w,h,num,color){
  c.save();c.shadowBlur=13;c.shadowColor=color
  for(let j=0;j<num;j++){
   const xx=x+w*rand(),yy=y+h*rand(),r=rand()**3*4+.8
   c.globalAlpha=.32+rand()*.68
   path('M'+xx+' '+yy+'l'+r+' '+(-r*1.3)+'l'+(-r)+' '+(-r*1.6)+'l'+(-r)+' '+(r*1.7)+'Z',color)
  }c.restore()
 }
 if(i<=1){
  c.save()
  // Track the slit at the top of the stairs. Keep the vignette and type screen-fixed.
  c.translate(-1280*zoom,-94*zoom)
  c.scale(1+.83*zoom,1+.83*zoom)
  c.drawImage(hall,896,558,676,378,0,0,1920,1080)
  if(!i){
   wash('#06223162')
   // A veil in the same plane as the top step.
   for(let j=0;j<3;j++)for(let k=0;k<17;k++){
    ivy(799+k*42+rand()*36,-50,873+rand()*167,1.2+j*.27)
   }
   sparks(915,276,663,501,27,'#ffe8b3')

  }else{
   wash('#2354860b')
   aura(1234,267,295,'#c8ffff70');sparks(1100,288,285,392,33,'#e7fffd');c.save();c.globalCompositeOperation='soft-light';aura(1270,667,515,'#ffb243fa');c.restore();if(opacity>0){c.globalAlpha=opacity;c.save();c.fillStyle='#382417a6';c.filter='blur(3px)';c.beginPath();c.ellipse(1233,425,46,6,0,0,Math.PI*2);c.fill();c.restore()
   c.drawImage(back,1169,216,118,212)}
  }
  c.restore()
 }else{
  const close=i===3
  c.save();c.filter='blur(7px) brightness(.64)'
  c.drawImage(hall,896,558,676,378,-255,-85,2300,1300);c.restore()
  wash('#07142842');aura(1422,397,628,'#ffc57054')
  const hasIron=pose!=='welcome'
  if(close){
   c.drawImage(withdraw,418,-25,1496,1468)
   c.drawImage(iron,40,346,797,1592)
  }else{
   c.drawImage(pose==='withdraw'?withdraw:offer,694,20,1148,1127)
   c.drawImage(hasIron?iron:girl,119,312,573,1144)
  }
  if(hasIron&&!close){
   aura(627,686,97,'#ffeb9e58');sparks(594,644,63,63,7,'#fff3bf')
  }
 }
 const edge=c.createRadialGradient(960,515,424,960,515,1120)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'#00131c85');wash(edge)
 const shade=c.createLinearGradient(0,0,0,1080)
 shade.addColorStop(i<=1?.71:.73,'transparent');shade.addColorStop(.9,'#02121bc2');shade.addColorStop(1,'#020c13f7');wash(shade)
 return plate
}








