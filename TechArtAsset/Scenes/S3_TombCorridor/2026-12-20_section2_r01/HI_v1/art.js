// S3.2 material study. Only the new preview loads this file.
const kitImages=["S3_2_01_First_v1","S3_2_02_Bridge_v1","S3_2_03_Tablet_v1","S3_2_04_Threshold_v1","S3_2_05_Canopy_v1","S3_2_06_Ink_v1","S3_2_07_Gallery_v1"].map(s=>pic('HI_v1/'+s+'.png'));
const hanging=['A1','A4','B1','B2','B4','H4b'].map(s=>pic('HI_v1/components/'+s+'.png'));
kitImages.push(...hanging);
function drawKitBoard(j,w){
 const W=w*[1.09,1.035,1.04,1.055][j], sy=[.082,.066,.106,.092][j];
 c.drawImage(kitImages[j],(w-W)/2,-W*sy*.4,W,W*.4);
}
function drawKitGallery(cam){
 c.save();
 c.globalAlpha=clamp((eye-.45)/1.5);
 if(c.globalAlpha){
  c.translate(-cam*unit,0);
  c.drawImage(kitImages[6],-302,-788,3505,885);
  c.drawImage(kitImages[4],164,-844,235,506);
  const shade=c.createLinearGradient(0,-738,0,105);
  shade.addColorStop(0,'#06141565');shade.addColorStop(.57,'#102c3270');shade.addColorStop(1,'#00111c00');
  rect(0,-738,3200,843,shade);
 }
 c.restore()
}
function drawKitIvy(px,py,h,k,seed){
 const i=seed%5,im=hanging[i],w=h*720/2144;
 c.save();c.translate(px,py);c.scale(k,1);
 c.drawImage(im,-w*[.40,.49,.46,.33,.43][i],-h*.022,w,h);c.restore()
}
function drawKitInk(turn){
 // Match charcoal hand anchor at (0,14). The kerchief turns independently.
 const im=kitImages[5],dx=-233,dy=-168,w=398,h=321;
 const head=new Path2D('M20 -165 H185 V-52 L122 -76 L107 -80 L94 -78 L82 -72 L52 -73 L20 -96 Z');
 c.save();
 if(turn>.52){
  const rest=new Path2D();rest.rect(-300,-190,600,400);rest.addPath(head);
  c.save();c.clip(rest,'evenodd');c.drawImage(im,dx,dy,w,h);c.restore();
  c.translate(78,-78);c.scale(-1,1);c.translate(-78,78);c.clip(head);
 }
 c.drawImage(im,dx,dy,w,h);c.restore()
}
function drawKitForeground(t,i){
 if(i%3===1)c.drawImage(kitImages[4],t-75,-51,203,284);
 else drawKitIvy(t+68,-36,118+(i%4)*36,1.2,i+2);
 c.drawImage(hanging[5],t-146,855+21*Math.cos(i*4),540,131);
}
document.getElementById('upper').onclick=()=>{
 if(book||mode!=='walk')return;
 walkTo(5.52);on=4;eye=y=8.3;dir=-1;cv.focus()
};

function kitHeader(){
 c.drawImage(kitImages[0],-196,-402,386,144);
 c.drawImage(kitImages[4],-189,-374,108,180);
 c.drawImage(hanging[3],94,-368,84,259)
}
function kitHint(msg){
 c.save();
 const bg=c.createLinearGradient(515,0,1085,0);
 bg.addColorStop(0,'#04101600');bg.addColorStop(.2,'#041016e8');bg.addColorStop(.8,'#041016e8');bg.addColorStop(1,'#04101600');
 rect(515,746,570,56,bg);text(msg,800,785,33);c.restore()
}

