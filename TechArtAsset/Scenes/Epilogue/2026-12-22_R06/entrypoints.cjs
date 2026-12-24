const fs=require('fs')
const page=fs.readFileSync('index.html','utf8')
for(const [file,start] of [['music.html',0],['noble.html',2]])
 fs.writeFileSync(file,page.replace('<html lang="en">','<html lang="en" data-music="'+start+'">'))
