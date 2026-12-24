const {createCanvas,loadImage}=require('@napi-rs/canvas'),fs=require('fs')
;(async()=>{
const names=fs.readdirSync('character/layers').sort()
for(const [state,inds] of [['welcome',[1,2,3,6]],['iron',[1,2,4,7,8,9]],['ask',[1,2,5,7,8,9]]]){
const a=createCanvas(1140,1010),c=a.getContext('2d')
for(const n of inds)c.drawImage(await loadImage('character/layers/'+names[n-1]),0,0)
fs.writeFileSync('checks/'+state+'-temp.png',a.toBuffer('image/png'))
}
})()

