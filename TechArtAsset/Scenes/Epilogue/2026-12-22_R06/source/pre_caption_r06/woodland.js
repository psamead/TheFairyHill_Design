function render(n,layer="all"){
 const a=document.createElement('canvas');a.width=1920;a.height=1080
 const c=a.getContext('2d');c.imageSmoothingQuality='high'
 function tint(style){c.fillStyle=style;c.fillRect(0,0,1920,1080)}
 if(n===1){
  // Original 5824x3264 with a baked-in letterbox. One 16:9 crop for both thoughts.
  if(layer!=='shade')c.drawImage(imgs.fork,376,206,5072,2853,0,0,1920,1080)
  if(layer==='base')return a
  const mist=c.createLinearGradient(0,245,0,788)
  mist.addColorStop(0,'transparent');mist.addColorStop(.50,'#04101c44');mist.addColorStop(1,'transparent');tint(mist)
 }else{
  // U1 has embedded letterboxing. Keep its complete artwork within the frame.
  const u1=new URLSearchParams(location.search).get('flower')==='1'
  if(layer!=='shade'&&u1)c.drawImage(imgs.flower,376,206,5072,2853,0,0,1920,1080)
  else if(layer!=='shade')c.drawImage(imgs.flower,16,3,5792,3258,0,0,1920,1080)
  if(layer==='base')return a
 }
 const edge=c.createRadialGradient(956,531,514,956,531,1135)
 edge.addColorStop(0,'transparent');edge.addColorStop(1,'#020912bb');tint(edge)
 return a
}

