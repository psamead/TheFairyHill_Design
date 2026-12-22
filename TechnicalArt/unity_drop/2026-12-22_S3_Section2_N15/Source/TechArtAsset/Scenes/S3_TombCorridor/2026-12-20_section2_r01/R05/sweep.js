// N14 · S3ChestSweep.shader + the defocus and white front from ChestMemoryTransition.shader.
// Wall origin in canvas pixels. UV points UP, as in WorldToViewportPoint.
const touchPush=1.45, sweepDuration=3.02;
const localPlates={};
if(location.protocol==='file:'){
 for(const source of ['fixed','raw'])localPlates[source]=pic(wallFrames[source]);
}
const wallFragment=`#version 300 es
precision highp float;
uniform sampler2D wall;
uniform float age;
uniform vec2 center;
in vec2 uv;
out vec4 pixel;
float sat(float x){return clamp(x,0.,1.);}
void main(){
 vec2 scale=vec2(1600./900.,1.);
 vec2 delta=(uv-center)*scale;
 float dist=length(delta),reach=length(max(center,1.-center)*scale);
 float wave=sat((age-2.06)/.96);
 float radius=(reach+.16)*wave*wave,softness=mix(.012,.16,wave);
 float front=exp(-abs(dist-radius)/max(.018,softness));
 float defocus=sat((age-.16)/2.86);
 vec2 blur=vec2(1./1600.,1./900.)*(900./360.)*9.*defocus;
 vec3 frame=vec3(0.);
 for(int k=0;k<24;k++){
  float angle=float(k)*2.39996,fraction=(float(k)+.5)/24.;
  vec2 tap=vec2(cos(angle),sin(angle))*sqrt(fraction)*blur;
  vec2 streak=(uv-center)*fraction*.24*front*sqrt(wave);
  frame+=texture(wall,clamp(uv+tap-streak,0.,1.)).rgb/24.;
 }
 // Unity Linear project, averaging the display-encoded capture first.
 frame=frame*(frame*(frame*.305306011+.682171111)+.012522878);
 float beats=sat(age/.96)*2.;
 float first=pow(sat(sin(3.14159*min(beats,1.))),1.4);
 float size=.22*first+.32*smoothstep(1.,2.,beats);
 float s=sin(age*2.3),c=cos(age*2.3);
 vec2 a=abs(vec2(c*delta.x-s*delta.y,s*delta.x+c*delta.y));
 float along=max(a.x,a.y)/max(size,.0001);
 float across=min(a.x,a.y)/max(.0004,size*.032*sat(1.-along));
 float rays=exp(-across*across)*sat(1.-along)*sat(size*180.);
 float halo=exp(-dist/max(.0001,size*.095))*sat(size*180.);
 float star=sat(rays+halo);
 float travel=sat((age-.68)/(2.06-.68));
 float width=mix(.011,.13,travel),r=(reach+.14)*pow(travel,1.36);
 float ring=(1.-smoothstep(0.,width,abs(dist-r)))*smoothstep(0.,.07,travel);
 float fade=1.-smoothstep(2.06,2.42,age);
 // Keep the wall visible outside the annulus. The corridor's black aperture is for waking in darkness.
 vec3 tint=mix(vec3(.15,.59,.89)*ring,vec3(.72,.96,1.),star);
 vec3 linear=frame*(1.-max(star,ring)*fade)+tint*fade;
 float white=(1.-smoothstep(radius-softness,radius+softness,dist))*smoothstep(0.,.045,wave);
 linear=mix(linear,vec3(1.),white);
 pixel=vec4(mix(12.92*linear,1.055*pow(linear,vec3(1./2.4))-.055,step(vec3(.0031308),linear)),1.);
}`;
function makeWallSweep(){
 const output=layer(1600,900);
 const gl=output.getContext('webgl2',{alpha:false,antialias:false,depth:false});
 if(!gl)return null;
 const program=gl.createProgram();
 function shader(type,src){
  const sh=gl.createShader(type);
  gl.shaderSource(sh,src);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(sh));
  gl.attachShader(program,sh);gl.deleteShader(sh)
 }
 shader(gl.VERTEX_SHADER,`#version 300 es
 out vec2 uv;
 void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,wallFragment);
 gl.linkProgram(program);
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const age=gl.getUniformLocation(program,'age'),center=gl.getUniformLocation(program,'center');
 const tex=gl.TEXTURE_2D;
 gl.bindTexture(tex,gl.createTexture());
 gl.texParameteri(tex,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 gl.texParameteri(tex,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
 for(const a of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(tex,a,gl.CLAMP_TO_EDGE);
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 output.onwebglcontextlost=e=>{e.preventDefault();wallRenderer=null};
 output.onwebglcontextrestored=()=>{wallRenderer=undefined};
 return (x,y,t,plate)=>{
  if(plate)gl.texImage2D(tex,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,plate);
  gl.uniform1f(age,t);gl.uniform2f(center,x/1600,1-y/900);
  gl.drawArrays(gl.TRIANGLES,0,3);
  c.drawImage(output,0,0)
 }
}
// Reduced Canvas path for browsers with WebGL disabled.
function simpleSweep(x,y,t,plate){
 const beat=clamp(t/.96)*2, travel=clamp((t-.68)/1.38);
 const size=900*(.22*Math.sin(Math.PI*Math.min(1,beat))**1.4+.32*ease(beat-1));
 const reach=Math.hypot(Math.max(x,1600-x),Math.max(y,900-y));
 c.save();c.filter='blur('+11.25*clamp((t-.16)/2.86)+'px)';c.drawImage(plate,0,0);c.restore();
 c.save();c.translate(x,y);c.rotate(t*2.3);c.globalAlpha=1-ease((t-2.06)/.36);
 if(travel>0){
  const r=(reach+126)*travel**1.36,w=900*(.011+.119*travel);
  const g=c.createRadialGradient(0,0,Math.max(0,r-w),0,0,r+w);
  g.addColorStop(0,'#67caff00');g.addColorStop(.5,'#67caff');g.addColorStop(1,'#67caff00');
  c.fillStyle=g;c.globalAlpha=ease(travel/.07);c.fillRect(-r-w,-r-w,2*(r+w),2*(r+w))
 }
 if(size>1){
  halo(0,0,size*.38,'#defaff');
  for(let i=0;i<4;i++){
   c.rotate(Math.PI/2);const g=c.createLinearGradient(0,0,size,0);
   g.addColorStop(0,'#e0fbff');g.addColorStop(1,'#e0fbff00');
   c.beginPath();c.moveTo(0,-size*.032);c.lineTo(size,0);c.lineTo(0,size*.032);c.fillStyle=g;c.fill()
  }
 }
 c.restore();
 if(t>2.06){c.save();c.globalAlpha=ease((t-2.06)/.96);rect(0,0,1600,900,'white');c.restore()}
}
let wallRenderer,wallPlate;
function pulseFX(x,y,t){
 if(t<0)return;
 if(wallRenderer===undefined){
  try{wallRenderer=makeWallSweep()}catch(e){console.warn(e);wallRenderer=null}
 }
 const capture=!wallPlate;
 if(capture){
  wallPlate=localPlates[study.source];
  if(!wallPlate){wallPlate=layer(1600,900);wallPlate.getContext('2d').drawImage(cv,0,0)}
 }
 if(wallRenderer)wallRenderer(x,y,t,capture?wallPlate:null);
 else simpleSweep(x,y,t,wallPlate)
}
