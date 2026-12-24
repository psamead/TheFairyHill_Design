const fs=require('fs')
const jobs=fs.readdirSync('mj').filter(n=>['A_passage.txt','B_invitation.txt','C_withdraw.txt'].includes(n)).sort().map(n=>[n,fs.readFileSync('mj/'+n,'utf8').trim()])
fs.writeFileSync('review.html',fs.readFileSync('mj/review.template','utf8').replace('__JOBS__',JSON.stringify(jobs)))

