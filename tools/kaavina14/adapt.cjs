const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b13.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B13 integration: '+a);s=s.replace(a,()=>b)}
sub("const [k,v]=el.dataset.ow.split(':'),i=Number(v)","const [k,v]=el.dataset.ow.split(':'),i=Number(v)\n if(['bookings','queue'].includes(k))return location.assign('/owner/reservations?shop='+(baseData.listing10||'')+(k==='queue'?'&pending=1':''))")
sub("function bookings(short=false){","function bookings(short=false){if(!short)location.replace('/owner/reservations');return '<section class=\"ow-panel\"><h2>مدیریت نوبت‌ها</h2><p>برنامه هفتگی، خدمات و درخواست‌های نوبت</p><a class=\"primary\" href=\"/owner/reservations?shop='+(baseData.listing10||'')+'\">تقویم نوبت‌دهی</a></section>';")
sub("'نوبت در انتظار',demo?pending():0","'نوبت در انتظار',Number(window.kv14counts?.[baseData.listing10]||0)")
sub("const route=t=>url('account')+'?tab='+t","const route=t=>t==='times'?'/account/reservations':url('account')+'?tab='+t")
sub("if(!host)return;host.insertAdjacentHTML","if(!host)return;host.insertAdjacentHTML('afterbegin','<a class=\"primary\" href=\"/account/reservations\">نوبت‌های من</a>'+(kv10.mine.some(x=>x.published)?'<a class=\"primary\" style=\"margin:8px\" href=\"/owner/reservations\">نوبت‌دهی کسب‌وکار</a>':''));host.insertAdjacentHTML")
sub("params.get('next')==='submit'?url('submit')","/^\\d+$/.test(params.get('reserve')||'')?'/reserve/'+params.get('reserve'):params.get('next')==='submit'?url('submit')")
new (require('vm').Script)(s)
const f='public/assets/app-b14.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B14 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
