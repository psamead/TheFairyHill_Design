const assets={}
for(const [k,file] of Object.entries({hall:'S04_VINE_HALL_REF',girl:'Niamh_side_static_v3',iron:'Niamh_cross_chest_local_v1',roots:'F_prop_thornwall_v4'})){
 const img=new Image();img.src='art/'+file+'.png';assets[k]=img
}
function paint(i,pose){
 const plate=document.createElement('canvas')
 plate.width=1920;plate.height=1080
 const c=plate.getContext('2d'),{hall,girl,iron,roots}=assets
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
 function hallView(x,y,w){
  c.drawImage(hall,x*hall.width/1280,y*hall.height/550,w*hall.width/1280,w*9/16*hall.height/550,0,0,1920,1080)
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
  // Same crop and ground line. The distant child in the source is hidden by the near bank.
  hallView(66,156,723)
  c.save();c.filter='brightness(.62) saturate(.8)';c.drawImage(roots,440,491,595,610);c.restore()
  const open=i===1
  if(open){wash('#4cbbdc31');aura(1215,609,520,'#caffffeb')}
  c.save();c.beginPath();c.rect(0,0,1920,839);c.clip()
  function curtain(x,w,bottom,mirror){
   c.save();c.translate(x,bottom);c.scale(mirror?-1:1,-1)
   c.filter='hue-rotate(58deg) saturate(.78) brightness(.8)'
   c.drawImage(roots,0,0,w,1440);c.restore()
  }
  curtain(1620,1010,1120,true);curtain(1230,1100,1130,false)
  if(open){
   // Clear only the slit, retaining the surrounding vine silhouettes.
   c.save()
   const slit=new Path2D('M1055 853Q1080 794 1050 673T1100 431Q1190 253 1301 371L1358 492Q1333 600 1370 685L1400 853Z')
   c.clip(slit);hallView(66,156,723);wash('#79c6e04d');aura(1230,636,411,'#c6ffffaf');c.restore()
   c.save();c.shadowColor='#bafffe';c.shadowBlur=32
   path('M1063 853Q1080 794 1050 673T1100 431Q1190 253 1301 371L1358 492Q1333 600 1370 685L1400 853',null,'#b7f9fa99',5);c.restore()
  }
  c.restore()
  for(let n=0;n<32;n++){
   const x=710+n*40
   ivy(x,-40,(x>1060&&x<1390?230:578)+rand()*330,1.14+rand()*.66)
  }
  for(let n=0;n<13;n++)ivy(n*55,-30,100+rand()*360,1.2)
  if(open){
   for(let n=0;n<9;n++)ivy(1060+n*38,-12,287+rand()*188,.9)
   ivy(1072,424,353,.93);ivy(1334,394,420,1.11);ivy(1030,520,314,1.44);aura(1224,820,250,'#a8fffb9c');sparks(1060,416,302,402,60,'#e6ffff')
   c.drawImage(girl,1160,531,150,306)
  }else{
   wash('#0119294a');sparks(792,310,205,526,29,'#ffe2a4')
   c.drawImage(girl,290,354,248,484)
  }
 }else{
  const close=i===3
  hallView(close?754:580,close?142:115,close?360:610)
  wash('#0b181b29')
  if(!close&&pose!=='withdraw'){
   // Temporary gesture study. Replace the sleeve and hand together after the MJ test.
   c.save();c.translate(1207,505);c.rotate(-.09)
   path('M8 -41Q-49 -43 -82 -4L-218 20L-276 6L-302 150L-254 132L-191 180L-62 122L-12 64Z','#292626','#181919',5)
   path('M-8 -33L-86 4L-259 21L-206 47L-75 30Z','#544d40')
   path('M-256 93L-87 54L-151 96L-44 79L-196 171L-235 108Z','#1b1b1c')
   path('M-255 15Q-226 117 -192 166L-217 153L-268 14Z','#64533b')
   path('M-273 12Q-242 103 -213 151M-30 -30L-91 -1L-203 16',null,'#b39360',3)
   path('M-276 10Q-212 104 -241 137L-300 151Q-320 92 -276 10','#151619','#43382a',4)
   path('M-274 48L-319 48Q-339 27 -363 27L-390 7Q-407 11 -394 26L-365 52L-421 44L-473 13Q-485 13 -478 26L-440 59L-405 78L-426 76L-463 53Q-476 49 -468 64L-427 98L-370 111L-320 94L-268 100Z','#514a42','#201e20',4)
   path('M-277 59L-324 55L-361 34L-395 14L-363 54L-385 65L-418 50L-433 52L-384 84L-337 77Z','#716352')
   path('M-479 16L-421 44L-371 54M-395 12L-365 34L-341 37M-276 48L-317 48',null,'#d5bf8c',3)
   path('M-440 59L-379 91L-342 86M-433 80L-386 101',null,'#302a26',3)
   c.restore()
  }
  const hasIron=pose!=='welcome'
  c.save();c.shadowBlur=25;c.shadowColor='#081b23a6'
  if(close)c.drawImage(iron,16,315,816,1630)
  else c.drawImage(hasIron?iron:girl,114,206,561,1120)
  c.restore()
  if(hasIron&&!close){
   aura(614,583,99,'#fff2b048');sparks(580,541,72,68,8,'#fff3bf')
  }
  sparks(1340,55,443,680,34,'#fff1b4')
 }
 const edge=c.createRadialGradient(960,515,424,960,515,1120)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'#00131c85');wash(edge)
 const shade=c.createLinearGradient(0,0,0,1080)
 shade.addColorStop(i<=1?.77:.55,'transparent');shade.addColorStop(.9,'#02121bc2');shade.addColorStop(1,'#020c13f7');wash(shade)
 return plate
}


