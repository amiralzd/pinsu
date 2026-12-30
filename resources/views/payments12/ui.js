const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),dt=t=>new Date(t*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'}),tm=t=>new Date(t*1000).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'}),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),money=x=>n(x)+' تومان',names=['سیلور','گلد','الماس'],kinds={sale:'ثبت کسب‌وکار',renew:'تمدید اشتراک'},modes={local:'شبیه‌ساز محلی',live:'زرین‌پال واقعی',sandbox:'زرین‌پال تست',legacy:'آزمایشی قبلی'},labels={paid:'موفق',starting:'در حال اتصال',pending:'در انتظار',uncertain:'نیاز به استعلام',review:'نیاز به بررسی',failed:'ناموفق',cancelled:'لغوشده'},D=$('dialog')
const groups={all:'همه تراکنش‌ها',paid:'موفق',open:'در انتظار',check:'نیاز به بررسی',failed:'ناموفق',cancelled:'لغوشده'},group=x=>['uncertain','review'].includes(x.state)?'check':['pending','starting'].includes(x.state)?'open':x.state
let tab='all',page=0,current,busy=false,filtered=[]
const chip=x=>'<span class="chip '+({paid:'green',open:'gold',check:'gold',failed:'red',cancelled:'gray'}[group(x)])+'">'+labels[x.state]+'</span>'
function draw(){
 const a=state.admin,active=state.ready&&state.enabled
 $('#crumb').textContent=a?'مرکز مدیریت　 /　 امور مالی':'حساب کاربری'
 $('h1').textContent=a?'پرداخت‌ها و تراکنش‌ها':'پرداخت‌های من'
 $('#desc').textContent=(state.demo?'پیش‌نمایش با داده‌های نمونه　·　':'')+(modes[state.mode]||'پیکربندی نامعتبر')+'　·　'+(active?'فعال':'غیرفعال')
 $('#back').innerHTML=ic(state.demo?'repeat':a?'layout-dashboard':'user')+(state.demo?(a?'نمای مالک':'نمای مدیر'):a?'پیشخوان':'حساب من')
 $('#gate').hidden=!a
 $('#gate').innerHTML='<span class="dot '+(active?'':'off')+'"></span>تنظیمات درگاه'
 const paid=state.rows.filter(x=>x.state==='paid'),sum=xs=>xs.reduce((s,x)=>s+x.amount,0),live=paid.filter(x=>x.mode==='live'),test=paid.filter(x=>x.mode!=='live')
 const scope=state.mode==='live'?live:test
 const days=Array.from({length:14},(_,i)=>{let d=dt(state.now-(13-i)*86400);return [d,sum(scope.filter(x=>dt(x.updated)===d))]})
 const max=Math.max(1,...days.map(x=>x[1]))
 $('#balance').innerHTML='<div class="title"><span>'+ (a?'مجموع دریافتی':'مجموع پرداخت')+'</span><span class="tag">'+(state.mode==='live'?'واقعی':'آزمایشی')+'</span></div><strong>'+n(sum(scope))+'</strong> تومان<div class="chart">'+days.map(([d,x],i)=>'<i style="--d:'+i*34+'ms;height:'+100*x/max+'%" title="'+d+' · '+money(x)+'"></i>').join('')+'</div><div class="title"><small>۱۴ روز اخیر</small><small>'+(state.mode==='live'?'آزمایشی '+money(sum(test)):'واقعی '+money(sum(live)))+'</small></div>'
 $('#metrics').innerHTML=[['paid','موفق','circle-check','green'],['open','در انتظار','clock-3','gold'],['check','نیاز به بررسی','scan-search',''],['failed','ناموفق','circle-x','red']].map(([k,t,i,c],j)=>'<button data-tab="'+k+'" style="--d:'+j*70+'ms"><span class="logo '+c+'">'+ic(i)+'</span><span><small>'+t+'</small><b>'+n(state.rows.filter(x=>group(x)===k).length)+'</b></span></button>').join('')
 $('#tabs').innerHTML=Object.entries(groups).map(([k,t])=>'<button data-tab="'+k+'">'+t+'</button>').join('')
 render()
}
function render(){
 $('#tabs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.tab===tab))
 const q=$('#q').value.trim().toLowerCase().replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16)
 filtered=state.rows.filter(x=>(tab==='all'||group(x)===tab)&&(!$('#mode').value||x.mode===$('#mode').value)&&(!$('#type').value||x.kind===$('#type').value)&&(!+$('#range').value||x.stamp>=state.now-86400*$('#range').value)&&[x.name,x.owner,x.reference,x.receipt,x.code].join(' ').toLowerCase().includes(q))
 page=Math.max(0,Math.min(page,Math.ceil(filtered.length/8)-1))
 $('#list').innerHTML=filtered.length?'<div class="line head"><div>کسب‌وکار و مالک</div><div>عملیات</div><div>مبلغ به تومان</div><div>تاریخ ثبت</div><div>وضعیت</div><div></div></div>'+filtered.slice(page*8,page*8+8).map((x,i)=>'<div class="line" style="--d:'+i*26+'ms"><div class="flex"><span class="logo">'+ic(x.kind==='sale'?'store':'refresh-cw')+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.owner)+'</small></div></div><div>'+kinds[x.kind]+'<small>'+modes[x.mode]+'</small></div><div><b>'+n(x.amount)+'</b><small>'+names[x.tier]+' · '+n(x.months)+' ماه</small></div><div>'+dt(x.stamp)+'<small>'+tm(x.stamp)+'</small></div><div>'+chip(x)+'</div><div><button aria-label="جزئیات تراکنش" data-code="'+esc(x.code)+'">'+ic('chevron-left')+'</button></div></div>').join(''):''
 $('footer').innerHTML='<small>'+n(filtered.length)+' تراکنش</small><div class="flex"><button data-go="-1" '+(!page?'disabled':'')+'>قبلی</button>'+n(page+1)+'<button data-go="1" '+((page+1)*8>=filtered.length?'disabled':'')+'>بعدی</button></div>'
 $('#export').disabled=!filtered.length;icons()
}
function modal(title,html){
 $('#heading').textContent=title;$('#inside').innerHTML=html;$('p[role]').textContent='';if(!D.open)D.showModal();D.scrollTop=0;icons()
}
const act=(op,t,c='')=>'<button class="'+c+'" data-op="'+op+'">'+t+'</button>'
function settings(){
 current=null
 modal('تنظیمات درگاه','<div class="info">'+(modes[state.mode]||'ناشناخته')+' · '+(state.ready?'پیکربندی موجود':'تنظیمات ناقص')+'</div><p>توقف درگاه فقط سفارش‌های جدید را می‌بندد. استعلام و تکمیل پرداخت‌های قبلی ادامه دارد.</p><div class="actions">'+act('switch',state.enabled?'توقف سفارش جدید':'فعال‌سازی سفارش جدید','primary')+'</div><div class="timeline">حالت اتصال از فایل .env خوانده می‌شود. کلید پذیرنده در پنل نمایش داده نمی‌شود.<code>KAAVINA_PAYMENT_MODE=local<br>KAAVINA_ZARINPAL_MERCHANT=<br>KAAVINA_PAYMENT_ORIGIN=</code></div><small>برای آزمایش زرین‌پال، حالت sandbox و شناسه پذیرنده آزمایشی را تنظیم کنید. در حالت live مبدأ بازگشت باید دامنه HTTPS پذیرنده باشد و مسیر /payments/return/{code} به همین برنامه برسد. این نصب برای محیط محلی است.</small>')
}
function detail(x){
 if(!x)return
 current=x;const local=x.mode==='local',admin=state.admin
 let body='<div class="info"><div class="title"><b>'+money(x.amount)+'</b>'+chip(x)+'</div>'+esc(x.name)+' · '+kinds[x.kind]+' · '+names[x.tier]+' '+n(x.months)+' ماه</div>'
 if(!admin&&local&&state.mode==='local'&&['pending','uncertain'].includes(x.state))body+='<b>شبیه‌ساز پرداخت</b><p>پولی جابه‌جا نمی‌شود. نتیجه را انتخاب کنید.</p><div class="actions">'+act('success','پرداخت موفق','primary')+act('cancelled','انصراف')+act('failed','ناموفق')+act('unknown','پاسخ نامشخص')+'</div>'
 if(!admin&&x.resume)body+='<a class="primary" href="'+esc(x.resume)+'">ادامه پرداخت</a>'
 if((!local&&['pending','uncertain','review'].includes(x.state))||(local&&x.state==='review'&&!admin))body+='<p>تا مشخص شدن نتیجه دوباره پرداخت نکنید.</p><div class="actions">'+act('verify',x.state==='review'?'تلاش مجدد برای ثبت':'استعلام از درگاه','primary')+'</div>'
 if(x.state==='starting')body+='<p>در حال ارتباط با درگاه. اگر پس از سه دقیقه نتیجه نرسید، از صفحه خرید دوباره اقدام کنید.</p>'
 if(x.state==='paid'&&!admin)body+='<p>'+ (x.kind==='sale'?'درخواست ثبت شد. انتشار پس از تأیید مدیر انجام می‌شود.':'اشتراک تمدید شد.')+'</p>'+(state.demo?'':'<a class="primary" href="'+(x.kind==='sale'?'/account?listings=1':'/account/subscriptions')+'">پیگیری کسب‌وکار</a>')
 if(!admin&&!state.demo&&['failed','cancelled'].includes(x.state))body+='<a class="primary" href="'+(x.kind==='sale'?'/plans':'/account/subscriptions')+'">بازگشت و تلاش دوباره</a>'
 body+=[['مالک',x.owner],['درگاه',modes[x.mode]],['سفارش',x.code],['پیگیری',x.reference],['رسید',x.receipt]].map(([k,v])=>'<div class="title detail">'+k+'<bdi>'+esc(v||'—')+'</bdi></div>').join('')
 body+='<div class="timeline">'+x.log.map(([t,m])=>'<div class="event">'+esc(m)+'<small>'+dt(t)+' · '+tm(t)+'</small></div>').join('')+'</div>'
 if(x.mode!=='live')body+='<small>این تراکنش آزمایشی است و ارزش مالی ندارد.</small>'
 modal('جزئیات تراکنش',body)
}
async function send(op){
 if(busy)return;busy=true
 D.querySelectorAll('button').forEach(b=>b.disabled=true)
 try{
 if(!state.demo){
 let res=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({op,code:current?.code,enabled:!state.enabled})})
 if(!res.ok)throw Error('عملیات انجام نشد. صفحه را تازه و وضعیت سفارش را بررسی کنید.')
 location.replace(location.pathname+(current?'?order='+current.code:''));return
 }
 if(op==='switch'){state.enabled=!state.enabled;D.close()}
 else{current.state=({success:'paid',unknown:'uncertain',verify:'uncertain'})[op]||op;current.log.push([state.now,'نتیجه نمونه · '+labels[current.state]]);if(op==='success'){current.reference='TEST-910';current.receipt='KB-SAMPLE'}detail(current)}
 draw()
 }catch(e){$('p[role]').textContent=e.message}finally{busy=false;D.querySelectorAll('button').forEach(b=>b.disabled=false)}
}
$('#close').onclick=()=>D.close();D.oncancel=e=>{if(busy)e.preventDefault()}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#gate').onclick=settings
$('#back').onclick=()=>{if(!state.demo)return location.assign(state.admin?'/admin':'/account');state.admin=!state.admin;tab='all';$('#q').value=$('#type').value=$('#mode').value='';$('#range').value='0';draw();if(!state.admin)detail(state.rows.find(x=>x.mode==='local'&&x.state==='pending'))}
document.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset
 if(d.tab){tab=d.tab;page=0;render();$('#tabs').scrollIntoView({block:'nearest'})}
 if(d.go){page+=+d.go;render()}
 if(d.code)detail(state.rows.find(x=>x.code===d.code))
 if(d.op)send(d.op)
}
for(let e of document.querySelectorAll('#bar input,#bar select'))e.oninput=()=>{page=0;render()}
$('#export').onclick=()=>{
 const rows=[['سفارش','نام','مالک','نوع','تومان','درگاه','وضعیت','تاریخ','پیگیری','رسید'],...filtered.map(x=>[x.code,x.name,x.owner,kinds[x.kind],x.amount,modes[x.mode],labels[x.state],dt(x.stamp),x.reference,x.receipt])]
 const csv=rows.map(r=>r.map(v=>'"'+String(v??'').replace(/^\s*([=+@-])/,"'$1").replaceAll('"','""')+'"').join(',')).join('\r\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));a.download='Pinsu-Payments.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
draw()
const chosen=state.rows.find(x=>x.code===new URLSearchParams(location.search).get('order'))
if(chosen)detail(chosen)
if(state.uid)try{
 const key='kb09_'+state.uid+'_',draft=JSON.parse(localStorage.getItem(key+'draft'))
 const x=draft?.ticket10&&state.rows.find(r=>r.ticket===draft.ticket10&&r.state==='paid')
 if(x){
  const subs=JSON.parse(localStorage.getItem(key+'subscriptions')||'[]')
  if(!subs.some(s=>s?.listing10===x.listing)){
   subs.push({...draft,listing10:x.listing,level:x.tier,months:x.months,receipts:[{when:x.updated*1000,code:x.receipt,sum:x.amount,duration:x.months}]})
   localStorage.setItem(key+'subscriptions',JSON.stringify(subs))
   localStorage.setItem(key+'ownerActive',JSON.stringify(String(subs.length-1)))
  }
  sessionStorage.removeItem(key+'media10_'+draft.ticket10)
  localStorage.removeItem(key+'draft');localStorage.removeItem(key+'launchChoice')
  const prior=JSON.parse(localStorage.getItem(key+'businessDraft'))
  if(prior&&Object.keys(prior).every(k=>JSON.stringify(prior[k])===JSON.stringify(draft[k])))localStorage.removeItem(key+'businessDraft')
 }
}catch{}
