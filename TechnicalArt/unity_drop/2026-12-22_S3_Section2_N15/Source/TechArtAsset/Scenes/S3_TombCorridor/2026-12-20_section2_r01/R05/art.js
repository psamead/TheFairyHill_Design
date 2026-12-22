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

function drawKitForeground(t,i){
 if(i%3===1)c.drawImage(kitImages[4],t-75,-51,203,284);
 else drawKitIvy(t+68,-36,118+(i%4)*36,1.2,i+2);
 c.drawImage(hanging[5],t-146,855+21*Math.cos(i*4),540,131);
}
document.getElementById('upper').onclick=()=>{
 if(!gate.lit||book||mode!=='walk')return;
 walkTo(5.52);on=4;eye=y=8.3;dir=-1;cv.focus()
};

function kitHeader(){
 c.drawImage(kitImages[0],-196,-402,386,144);
 c.drawImage(kitImages[4],-189,-374,108,180);
 c.drawImage(hanging[3],94,-368,84,259)
}
function kitHint(msg,record=false){
 c.save();const size=record?23:28;
 c.font=size+'px Fondamento, Georgia, serif';
 const w=c.measureText(msg).width+36,h=record?44:48,l=800-w/2,t=record?822:755;
 rect(l,t,w,h,'#051316dc');c.strokeStyle='#dfbe80';
 for(const d of [0,4]){c.lineWidth=d?1:1.7;c.strokeRect(l+d,t+d,w-2*d,h-2*d)}
 for(const px of [l,l+w])for(const py of [t,t+h]){
  c.save();c.translate(px,py);c.rotate(Math.PI/4);rect(-3,-3,6,6,'#142326');c.lineWidth=2;c.strokeRect(-3,-3,6,6);c.restore()
 }
 text(msg,800,t+h*.5+.34*size,size);c.restore()
}
