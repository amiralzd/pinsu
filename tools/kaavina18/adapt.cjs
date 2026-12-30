const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b17.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B17 integration: '+a);s=s.replace(a,()=>b)}
sub("const menu=nav.map(x=>link(...x)).join('')+","const menu=nav.map(x=>link(...x)).join('')+'<a href=\"/account/tickets\">'+ico('headset')+'تیکت‌های من</a>'+")
sub("$('.ow-nav').innerHTML=menu()","$('.ow-nav').innerHTML=menu()+'<a class=\"primary\" href=\"/owner/tickets\">'+ico('headset')+'پشتیبانی</a>'")
sub("home:()=>shortcuts()+analytics()","home:()=>'<a class=\"primary\" style=\"margin-bottom:14px\" href=\"/owner/tickets\">'+ico('headset')+'تیکت‌های پشتیبانی</a>'+shortcuts()+analytics()")
sub("params.get('next')==='submit'?url('submit')","params.get('next')==='tickets'?'/account/tickets':params.get('next')==='submit'?url('submit')")
sub("const mount=$('#s9main')","const mount=$('#s9main');if(!about)mount.insertAdjacentHTML('beforebegin','<div style=\"margin:14px 0\"><a class=\"s9go\" href=\"/account/tickets\">'+ico('headset')+' ثبت و پیگیری تیکت</a></div>')")
new (require('vm').Script)(s)
const f='public/assets/app-b18.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B18 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
