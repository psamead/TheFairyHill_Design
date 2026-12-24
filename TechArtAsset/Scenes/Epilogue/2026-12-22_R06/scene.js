const variant=new URLSearchParams(location.search).get('u')==='3'?3:4
const camera=variant===4?{crop:[400,220,5024,2826],x:1243,y:427}:{crop:[296,160,5232,2943],x:1194,y:514}
const assets={}
for(const [k,file] of Object.entries({offer:'offer',withdraw:'withdraw',back:'back',girl:'Niamh_OP01_welcome',iron:'Niamh_OP01_iron',ask:'Niamh_OP01_ask'})){
 const img=new Image();img.src='art/'+file+'.png';assets[k]=img
}
assets.hall=new Image()
assets.hall.src='../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_A_stairs_r03_U'+variant+'_download_v1.png'
const trialIvy=variant===4&&new URLSearchParams(location.search).get('vines')!=='old'
if(trialIvy){
 assets.ivyPlate=new Image()
 assets.ivyPlate.src='../../../../MJ_ref/Slideshow/Epilogue_v1/Epilogue_A_vines_r01_U4_download_v1.png'
}
function curtain(c){
 const tile=document.createElement('canvas');tile.width=1920;tile.height=1080
 const t=tile.getContext('2d')
 t.imageSmoothingQuality='high';t.filter='brightness(84%) saturate(91%)'
 t.drawImage(assets.ivyPlate,1827,60,2700,2675,732,-59,1060,1053)
 t.filter='none'
 t.globalCompositeOperation='destination-in'
 t.filter='blur(5px)'
 const cut=new Path2D('M826 -40 Q887 98 956 165 Q984 229 975 373 Q957 522 979 592 Q915 665 906 755 Q875 820 827 869 L851 904 L890 919 L933 945 L1011 954 L1059 938 L1109 954 L1179 938 L1230 952 L1280 937 L1402 956 L1515 933 L1640 942 L1760 951 L1724 903 L1687 818 Q1604 744 1556 689 Q1515 561 1436 470 L1402 411 Q1425 330 1530 214 L1598 -40 Z')
 t.fill(cut)
 c.drawImage(tile,0,0)
}
function paint(i,pose,zoom=0,opacity=0,frame,layer='all'){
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
  const {x,y,crop}=camera
  const draw=part=>layer==='all'||layer===part
  c.save()
  c.translate((960-x*1.83)*zoom,(669-y*1.83)*zoom)
  c.scale(1+.83*zoom,1+.83*zoom)
  if(draw('stone'))c.drawImage(hall,...crop,0,0,1920,1080)
  if(!i&&draw('vines')){
   if(trialIvy){
    curtain(c)
    wash('#061e2959')
   }else{
   wash('#06223162')
   for(let j=0;j<3;j++)for(let k=0;k<17;k++){
    ivy(x-423+k*46+rand()*36,-50,873+rand()*167,1.2+j*.27)
   }
   sparks(x-315,276,663,501,27,'#ffe8b3')
   }
  }
  if(i===1){
   if(draw('light')){
    aura(x,y-155,295,'#c8ffff58')
    sparks(x-130,y-130,285,392,33,'#e7fffd')
    aura(x,y+185,340,'#ffca6110')
   }
   if(draw('niamh')&&opacity>0){
    c.globalAlpha=opacity
    c.save();c.fillStyle='#382417aa';c.filter='blur(3px)';c.beginPath()
    c.ellipse(x+5,y-3,48,6,0,0,Math.PI*2);c.fill();c.restore()
    c.drawImage(back,x-59,y-212,118,212)
   }
  }
  c.restore()
 }else{
  const close=i===3
  c.save();c.filter='blur(7px) brightness(.64)'
  c.drawImage(hall,...camera.crop,-255,-85,2300,1300);c.restore()
  wash('#07142842');aura(1422,397,628,'#ffc57054')
  const hasIron=pose!=='welcome'
  function niamh(x,y,k){
   const art=close?assets.ask:hasIron?iron:girl
   c.save();c.translate(x,y);c.scale(k,k);c.drawImage(art,0,0);c.restore()
  }
  if(close){
   c.drawImage(withdraw,418,-25,1496,1468)
   niamh(-411,313,1.15)
  }else{
   c.drawImage(pose==='withdraw'?withdraw:offer,694,20,1148,1127)
   niamh(-483,305,1.14)
  }
  if(hasIron&&!close){
   if(pose==='iron'){aura(528,951,62,'#ffeb9e56');sparks(505,925,54,47,4,'#fff3bf')}
  }
 }
 if(layer!=='all' && layer!=='shade')return plate; const edge=c.createRadialGradient(960,515,424,960,515,1120)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'#00131c85');wash(edge)
 const shade=c.createLinearGradient(0,0,0,1080)
 shade.addColorStop(i<=1?.71:.73,'transparent');if(i>=2){const mask=c.createRadialGradient(i===3?609:528,958,42,i===3?609:528,958,166); mask.addColorStop(0,'#0003');mask.addColorStop(1,'#000'); const q=document.createElement('canvas');q.width=1920;q.height=1080;const g=q.getContext('2d');shade.addColorStop(.9,'#02121bab');shade.addColorStop(1,'#020c13f7');g.fillStyle=shade;g.fillRect(0,0,1920,1080);g.globalCompositeOperation='destination-in';g.fillStyle=mask;g.fillRect(0,0,1920,1080);c.drawImage(q,0,0);return plate}
 shade.addColorStop(.9,'#02121bc2');shade.addColorStop(1,'#020c13f7');wash(shade)
 return plate
}











