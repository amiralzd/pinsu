const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b19.js')
if(!s.includes(': location.search,'))throw Error('Missing B19 parameters')
s=s.replace(': location.search,',': window.kv20search ?? location.search,')
new (require('vm').Script)(s)
const f='public/assets/app-b20.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B20 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
