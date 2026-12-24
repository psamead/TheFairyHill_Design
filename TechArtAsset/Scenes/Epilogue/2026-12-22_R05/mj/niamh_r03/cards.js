jobs.forEach(([file,prompt],i)=>{
 const [name,img,note]=data[i],a=document.createElement('article')
 a.id=i===2?'D':'N'+(i+1)
 a.innerHTML='<figure><a href="'+img+'"><img src="'+img+'" alt="'+name+'"></a><figcaption><a href="'+img+'" download>保存'+(i<2?'笔触截图':'构图参考')+'</a>　·　<a href="mj/'+file+'">查看模板</a></figcaption></figure><div><small>'+(i<2?'OP01　 /　 笔触试验 R03':'林间岔路　 /　 旧词留档')+'　·　'+a.id+'</small><h2>'+name+'</h2><p>'+note+'</p><label>'+(i<2?'粘贴左侧截图的 Discord 图片链接，自动填入 --sref':'构图参考链接')+'<input type="url" placeholder="https://cdn.discordapp.com/…"></label><textarea readonly aria-label="MJ"></textarea><button>复制完整词</button><output aria-live="polite"></output></div>'
 document.getElementById('cards').append(a)
 const input=a.querySelector('input'),ta=a.querySelector('textarea'),status=a.querySelector('output')
 input.oninput=()=>{
  const link=input.value.trim()
  ta.value=i<2?prompt.replace('[INK_URL]',()=>link||'[INK_URL]'):[link,prompt].filter(Boolean).join(' ')
  status.textContent=''
 }
 input.oninput()
 a.querySelector('button').onclick=async()=>{
  if(!input.checkValidity()||!/^https:\/\/\S+$/i.test(input.value.trim())){status.textContent='请先粘贴左侧这张图的 HTTPS 链接。';input.focus();return}
  try{await navigator.clipboard.writeText(ta.value);status.textContent='已复制完整词，贴入 /imagine 即可。'}
  catch{ta.focus();ta.select();status.textContent='文字已选中，按 Ctrl+C 复制。'}
 }
})
