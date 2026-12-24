const {chromium}=require('playwright'),{spawn}=require('child_process'),{once}=require('events')
;(async()=>{
 const b=await chromium.launch({channel:'msedge'})
 const frames=[]
 let start
 try{
 const p=await b.newPage({viewport:{width:1280,height:720}})
 const c=await p.context().newCDPSession(p)
 await p.goto(require('url').pathToFileURL(process.cwd()+'/index.html').href+'?music=1')
 await p.locator('#start button').waitFor()
 await p.waitForFunction(()=>track.readyState>=2)
 c.on('Page.screencastFrame',f=>{
 c.send('Page.screencastFrameAck',{sessionId:f.sessionId}).catch(()=>{})
 frames.push([f.metadata.timestamp,Buffer.from(f.data,'base64')])
 })
 await c.send('Page.startScreencast',{format:'jpeg',quality:95,maxWidth:1280,maxHeight:720,everyNthFrame:1})
 await p.locator('button').click()
 await p.waitForFunction(()=>track.currentTime>.35)
 start=await p.evaluate(()=>Date.now()/1000-track.currentTime)
 await p.waitForFunction(()=>page===6,null,{timeout:47000})
 await c.send('Page.stopScreencast')
 console.log(frames.length,'frames',frames[0][0]-start,frames.at(-1)[0]-start)
 }finally{await b.close()}
 const fps=30,n=1071,proc=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-i','../../../../TechArtAsset/Audio/Chapter_II/Epilogue_At_the_Edge_of_the_Wood_cue_v1.wav','-vf','fade=t=in:d=0.28,fade=t=out:st=35.27:d=0.43,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','17','-c:a','aac','-b:a','192k','-movflags','+faststart','Epilogue_R06.mp4'],{stdio:['pipe','inherit','inherit']})
 let pos=frames.findIndex(([t])=>t-start>.36)
 for(let f=0;f<n;f++){
  while(pos+1<frames.length&&frames[pos+1][0]-start<=f/fps)pos++
  if(!proc.stdin.write(frames[pos][1]))await once(proc.stdin,'drain')
 }
 proc.stdin.end()
 const [status]=await once(proc,'exit');if(status)throw Error(status)
 console.log('MP4 ready')
})()
