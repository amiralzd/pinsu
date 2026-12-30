const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b18.js')
for(const side of ['owner','account']){
 const a='<a '+(side==='owner'?'class="primary" ':'')+'href="/'+side+'/tickets">'
 if(!s.includes(a))throw Error('Missing tickets menu '+side)
 s=s.replace(a,a.replace('tickets','alerts')+"'+ico('bell')+'اعلان‌ها</a>"+a)
}
s=s.replace("params.get('next')==='tickets'","params.get('next')==='alerts'?'/account/alerts':params.get('next')==='tickets'")
new (require('vm').Script)(s)
const f='public/assets/app-b19.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B19 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
