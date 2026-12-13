// R06 lighting study. Static art and movement use the R04 world coordinates.
const iron=pic('../../S1b_ForestPath/props/F_prop_cross_v2.png');
const smooth=u=>{u=clamp(u);return u*u*(3-2*u)};
const mask=layer(800,450),m=mask.getContext('2d');
function pool(px,py,rx,ry,amount){
 if(amount<=0)return;
 m.save();m.translate(px/2,py/2);m.scale(rx/2,ry/2);m.globalAlpha=clamp(amount);
 const g=m.createRadialGradient(0,0,0,0,0,1);
 g.addColorStop(0,'#000');g.addColorStop(.32,'#000b');g.addColorStop(.74,'#0003');g.addColorStop(1,'#0000');
 m.fillStyle=g;m.fillRect(-1,-1,2,2);m.restore()
}
function tone(hz,endHz,vol,duration,offset=0){
 if(ring?.state!=='running')return;
 let osc=ring.createOscillator(),gain=ring.createGain(),at=ring.currentTime+offset;
 osc.frequency.setValueAtTime(hz,at);osc.frequency.exponentialRampToValueAtTime(endHz,at+duration);
 gain.gain.setValueAtTime(0,at);gain.gain.linearRampToValueAtTime(vol,at+.012);
 gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
 osc.connect(gain).connect(ring.destination);osc.start(at);osc.stop(at+duration+.03)
}
function stoneImpact(){tone(138,35,.25,.7);tone(71,39,.14,1.2,.04);tone(202,61,.08,.32,.07)}
function firstChime(){tone(246,370,.035,.75);tone(740,740,.025,1.3,.43);tone(1109,1110,.012,1.1,.46)}
function shape(points){
 c.beginPath();for(const [i,[a,b]] of points.entries())i?c.lineTo(a,b):c.moveTo(a,b);c.closePath()
}
function stonePiece(outline,src,tint,angle=0){
 let xx=outline.map(p=>p[0]),yy=outline.map(p=>p[1]),L=Math.min(...xx),T=Math.min(...yy),W=Math.max(...xx)-L,H=Math.max(...yy)-T;
 c.save();shape(outline);c.clip();
 c.fillStyle='#293536';c.fillRect(L,T,W,H);
 if(back)c.drawImage(back[2],...src,L,T,W,H);
 c.fillStyle=tint;c.fillRect(L,T,W,H);
 const shade=c.createLinearGradient(L,T,L+W*angle,T+H);
 shade.addColorStop(0,'#bca16e19');shade.addColorStop(.64,'#00050b17');shade.addColorStop(1,'#02080fb8');
 c.fillStyle=shade;c.fillRect(L,T,W,H);c.restore();
 shape(outline);c.strokeStyle='#080d10';c.lineWidth=4.5;c.stroke()
}
// Use the owner's grid as a temporary texture. Clip U3 to its right post and cap.
const frameGrid=pic('../../../../MJ_ref/Scenes/S3_TombCorridor_v1/S3_gate_frame_r01_grid_capture.png');
function frameU3(){
 c.save();c.scale(1.28,1.395);c.translate(-269,-538);
 shape([[247,610],[298,616],[357,621],[401,637],[433,646],[440,654],[437,680],
 [421,694],[403,696],[411,777],[409,824],[413,849],[418,961],[418,994],
 [429,1005],[440,1018],[335,1028],[331,993],[335,867],[341,838],[336,830],
 [341,718],[344,707],[327,698],[317,698],[308,691],[248,686]]);
 c.clip();c.drawImage(frameGrid,0,0);
 const g=c.createLinearGradient(319,750,422,750);
 g.addColorStop(0,'#030c1570');g.addColorStop(.55,'#18262818');g.addColorStop(1,'#02071095');
 rect(245,605,210,430,g);c.restore()
}
function gate(X,seal){
 let x0=X(0);if(x0<-340)return;
 c.save();c.translate(x0,0);
 const a=seal*497-497;
 const light=c.createLinearGradient(0,162,88,674);
 light.addColorStop(0,'#deb16e');light.addColorStop(.65,'#ffe7a8');light.addColorStop(1,'#fff3d4');
 rect(-2,161,149,516,'#101718');
 rect(-2,161,99,516,light);
 c.save();c.beginPath();c.rect(-2,156,156,520);c.clip();c.translate(0,a);
 stonePiece([[-38,121],[105,109],[170,136],[155,660],[125,682],[75,675],[48,680],[-24,683]], [1440,134,345,522],'#0a191a55');
 c.restore();
 if(frameGrid.naturalWidth===930){frameU3();c.restore();return}
 // R05 fallback until the gate texture is ready.
 stonePiece([[121,146],[187,134],[204,206],[180,368],[189,431],[175,548],[178,652],[160,676],[111,675],[104,612],[118,480],[109,421],[120,242]], [588,195,136,453],'#14191b4d',.9);
 stonePiece([[99,219],[116,204],[114,333],[100,467],[106,576],[93,660],[68,675],[79,554],[88,410]], [820,202,81,400],'#0309119e');
 stonePiece([[-30,123],[60,127],[127,118],[183,136],[236,140],[219,190],[187,195],[166,214],[97,210],[45,221],[-22,210]], [511,20,655,134],'#2e2b1b44',.1);
 stonePiece([[157,675],[166,622],[187,588],[206,622],[207,655],[234,669],[220,680]], [910,490,125,151],'#02070355');
 c.restore()
}
function ray(x,y,w,dx,bottom,alpha,tilt=0){
 if(alpha<.001||x+dx+220<0)return;
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=clamp(alpha);
 const width=w*1.9+34;
 for(let j=0;j<4;j++){
   const spread=width*(.14+j*.116);
   let g=c.createLinearGradient(x,y,x+dx,bottom);
   g.addColorStop(0,'rgba(255,203,116,.088)');g.addColorStop(.7,'rgba(255,193,93,.028)');g.addColorStop(1,'rgba(255,217,156,0)');
   c.fillStyle=g;shape([[x-w/2-j*.6,y+1+tilt],[x+w/2+j*.6,y-2-tilt],[x+dx+spread,bottom],[x+dx-spread,bottom]]);c.fill()
 }
 // The thin skylight stays just visible after its beam has faded.
 c.globalAlpha=Math.pow(alpha,.74);
 shape([[x-w*.55,y+1+tilt],[x-w*.13,y-1+tilt*.38],[x+w*.5,y-2-tilt],[x+w*.16,y+1-tilt*.32],[x-w*.24,y+3+tilt*.44]]);c.fillStyle='#ffdc92';c.fill();
 c.globalAlpha=alpha;
 halo(x,y,w*1.45,'#ffc57766');
 for(let i=1;i<=19;i++){
   const f=((i*.618+now*.032)%1);
   c.globalAlpha=alpha*Math.sin(f*Math.PI)*(.48+.28*Math.sin(now*2.7+i*7));
   const px=x+dx*f+Math.cos(i*57+now*.4)*(w*.46+f*35);
   rect(px,y+f*(bottom-y),2.5,2.5,'#ffe2b6')
 }
 c.restore()
}
function firelight(px,py,i,k){
 if(k<=0||px< -420||px>2020)return;
 let s=now*4.6+i*2.55;
 c.save();c.translate(px+Math.sin(s*.6)*4,py+Math.sin(s*.86)*6);
 c.globalCompositeOperation='lighter';c.globalAlpha=k;
 halo(0,-18,76,'#14c4e460');
 c.scale(.65+.35*k,(.63+.37*k)*(1+.12*Math.sin(s*1.4)));
 // Independent curling tongues, lifted off the wall, no supporting dish.
 for(let j=0;j<5;j++){
   const wave=s+j*1.7,tip=13*Math.sin(wave)+6*Math.cos(2.2*wave);
   const h=[77,53,63,42,26][j]*(1+.16*Math.cos(wave*1.2)),r=[17,12,10,9,6][j];
   const u=[0,-10,10,1,-2][j];
   c.beginPath();c.moveTo(u,3);
   c.bezierCurveTo(u-r*1.72,-9,u-r+tip,-h*.38,u+tip*.3,-h*.58);
   c.quadraticCurveTo(u+tip*1.5,-h*.82,u+tip,-h);
   c.bezierCurveTo(u+tip*.35,-h*.68,u+r*.2,-h*.57,u+r,-h*.33);
   c.quadraticCurveTo(u+r*1.66,-6,u,3);
   c.fillStyle=['#0364ed94','#0db8eb92','#17d7f992','#a4f9f7','#fffad5'][j];c.fill();
 }
 for(let j=0;j<11;j++){
   const a=(now*(.43+.05*(j%4))+i*.99+j*.618)%1;
   c.globalAlpha=k*Math.sin(a*Math.PI)*.82;
   const sx=Math.sin(j*34+a*4)*(18+14*a);
   halo(sx,-13-a*103,j%3+2.4,'#7ffbff');
 }
 c.restore()
}
// Distance from the standing mark, independent of the camera's dead zone.
function residualDaylight(age,worldX){
 return (1-.76*smooth((age-.08)/.9))*(1-smooth((worldX-2.7)/6.5))
}
function point(a,b,r,strength){
 if(strength<=0||a < -r||a>1600+r)return;
 pool(a,b,r,r,strength);
 c.save();c.globalCompositeOperation='lighter';c.globalAlpha=clamp(strength);
 halo(a,b,r,'#16aff389');c.restore()
}
function drawStage(){
 const cam=Math.min(19.2,Math.max(0,x-8)),X=a=>(a-cam)*unit,px=X(x),py=floor-y*unit;
 const seal=mode==='wait'?0:mode==='door'?Math.pow(clamp((t-1.22)/.32),2):1;
 const age=litAt===-Infinity?-1:now-litAt;
 const seep=mode==='leak'?smooth(t/1.05):mode==='wait'||opening()?0:1;
 const lit=smooth(age/.32),direct=1-seal;
 const warm=seep*residualDaylight(age,x);
 const seam=434-cam*unit*.5; // same parallax as the U3 wall
 const flare=Math.exp(-Math.pow((age-.58)/.18,2));
 const lantern=lamp?smooth((age-.35)/.32)*(.84+.04*Math.sin(now*Math.PI*2/3)+.12*flare):0;
 const face=age>.16&&age<1.02?-1:dir;
 const cx=px+face*14,cy=py-84+(speed>.01&&grounded?Math.abs(Math.sin(stride))*3:0);
 rect(0,0,1600,900,'#000');
 if(mode==='black')return;
 if(!back)bakeWall();
 if(back)c.drawImage(back[sel.value],-cam*unit*.5,0);
 const fade=c.createLinearGradient(0,585,0,712);
 fade.addColorStop(0,'#08101700');fade.addColorStop(1,'#081017');rect(0,585,1600,128,fade);
 gate(X,seal);drawDeck(cam);
 // Use a soft light mask so the cold light reveals surface detail underfoot.
 m.clearRect(0,0,800,450);m.globalCompositeOperation='source-over';
 m.fillStyle='rgba(1,7,16,'+(.96-.24*lit-.22*direct-.03*warm)+')';m.fillRect(0,0,800,450);
 m.globalCompositeOperation='destination-out';
 pool(X(1),546,1000,900,.96*direct);
 pool(X(1),209,394,381,.46*warm);
 pool(seam+106,441,490,580,.6*warm);
 const fires=[4.7,12.6,19,28.6,35.5].map((f,i)=>{
   const k=smooth((age-i*.28)/.34),a=X(f),b=461-26*(i%2);
   const pulse=.92+.05*Math.sin(5.3*now+i*2)+.03*Math.cos(8*now+i);
   const s=now*4.6+i*2.55;
   point(a+Math.sin(s*.6)*4,b-22+Math.sin(s*.86)*6,4.6*unit,.96*k*pulse);
   return {k,a,b,i}
 });
 point(cx,cy,3.2*unit,.9*lantern);
 c.drawImage(mask,0,0,1600,900);
 drawSupport(X,lit);
 if(direct>0){
   c.save();c.globalAlpha=direct;c.globalCompositeOperation='lighter';
   halo(X(1),558,700,'#ffc76979');ray(X(.55),203,99,509,664,.92);
   c.translate(X(2.3),673);c.scale(1,.13);halo(0,0,570,'#ffbb5da6');c.restore()
 }
 if(warm>0){
   ray(X(.54),214,63,198,681,warm*.91);
   ray(X(.49),122,34,237,675,warm*.46);
   ray(seam,134,43,193,671,warm*.94,5);
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=warm*.62;
   halo(X(3.3),460,443,'#ffb35740');c.translate(X(3.45),673);c.scale(1,.12);
   halo(0,0,210,'#ffbb5d92');halo(seam+184-X(3.45),-90,160,'#ffbb5d69');c.restore()
 }
 for(const {a,b,i,k} of fires)firelight(a,b,i,k);
 if(!picked&&x>=14){
   const a=X(pin),pulse=Math.pow(.5+.5*Math.cos(4*now),4),p=floor-ground(pin)*unit;
   flower(a,p-9,10);halo(a-12,p-10,30+42*pulse,'#ffdd88bb');words('✦',a-14,p-13,23+21*pulse)
 }

 c.save();if(ground(x)<-1&&!showSlab)c.globalAlpha=0;
 c.translate(px,floor-ground(x)*unit);c.scale(1,.17);halo(0,0,49,'#000000d9');c.restore();
 c.save();c.globalAlpha=.26+.65*direct+.39*seep+.27*lit;
 pose(px,py,face);c.restore();
 if(iron.naturalWidth){
   c.save();c.translate(cx,cy);c.scale(face,1);c.rotate(-.94);c.globalAlpha=.85;
   c.drawImage(iron,-12,-10,24,20);c.restore()
 }
 if(lantern>0){
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=lantern;
   c.globalAlpha=lantern*(.54+.46*flare);
   halo(cx,cy,64+flare*47,'#20aaff72');halo(cx,cy,18+flare*18,'#55dfffbc');
   c.translate(cx,cy);c.rotate(face*.12);
   const size=6+flare*10;c.fillStyle='#bdffff';
   shape([[0,-size],[-1,-1],[-size*.7,0],[-1,1],[0,size*1.25],[1,1],[size*.7,0],[1,-1]]);c.fill();c.restore()
 }
 if(mode==='leak')rect(0,0,1600,900,'rgba(0,0,0,'+(1-seep)+')')
}
