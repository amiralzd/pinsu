const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),dt=t=>new Date(t*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'}),tm=t=>new Date(t*1000).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit'}),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const plans=['سیلور','گلد','الماس'],slots=['پیشنهادهای شهر','میان‌صفحه','پایین صفحه','بالای صفحه','کارت شناور'],descs=['قبل از کارت‌های پیشنهادی شهر','میان پیشنهادها و معرفی خدمات پینسو','پایین بخش معرفی صاحبان کسب‌وکار','بعد از دسته‌بندی‌ها و پیش از پیشنهادها','پس از پیمایش صفحه با امکان بستن'],labels={active:'در حال نمایش',pending:'در انتظار بررسی',future:'زمان‌بندی شده',paused:'متوقف',held:'توقف مدیر',ended:'پایان‌یافته',blocked:'غیرفعال',rejected:'رد شده',archived:'بایگانی'},actions={approve:'تأیید انتشار',reject:'رد درخواست',edit:'ویرایش',pause:'توقف',resume:'ادامه نمایش',archive:'بایگانی',create:'ارسال برای بررسی',slot:'تأیید تغییر'}
const shop=id=>state.shops.find(x=>x.id==id),campaign=id=>state.rows.find(x=>x.id==id),rate=(c,v)=>n(v?Math.round(c*1000/v)/10:0)+'٪'
const now=()=>Math.floor(Date.now()/1000),clock=()=>state.now+(now()-opened),opened=now()
let tab='list',page=0,current,busy=false,tone=0,art='',reset=false,waiting=false,upload=0
function status(x){
 if(x.state!=='approved')return x.state
 if(x.ends<=clock())return 'ended'
 const s=shop(x.listing),p=state.slots[x.slot]
 if(!s?.active||s.expires<=clock()||!p.enabled||s.tier<p.minimum)return 'blocked'
 return x.starts>clock()?'future':'active'
}
const chip=x=>'<span class="chip '+status(x)+'">'+labels[status(x)]+'</span>'
const opt=(k,v)=>'<option value="'+esc(k)+'">'+esc(v)+'</option>'
const btn=(k,c='')=>'<button type="button" class="'+c+'" data-op="'+k+'">'+actions[k]+'</button>'
function banner(x){
 const s=shop(x.listing),src=x.src||s?.cover
 return '<div class="k13unit t'+x.tone+'">'+(src?'<img alt="" src="'+esc(src)+'">':'')+'<div><small>تبلیغ · '+esc(s?.name)+'</small><strong>'+esc(x.title||'عنوان تبلیغ')+'</strong><span>'+esc(x.copy||'متن کوتاه معرفی کسب‌وکار')+'</span><b>'+esc(x.cta||'مشاهده کسب‌وکار')+' ←</b></div></div>'
}
function numbers(x){
 return '<div class="numbers">'+[['نمایش',n(x.views)],['کلیک',n(x.clicks)],['نرخ کلیک',rate(x.clicks,x.views)]].map(([l,v])=>'<div><b>'+v+'</b><small>'+l+'</small></div>').join('')+'</div>'
}
function draw(){
 const a=state.admin
 $('#crumb').textContent=a?'مرکز مدیریت　 /　 تبلیغات':'پنل کسب‌وکار'
 $('h1').textContent=a?'مدیریت تبلیغات':'تبلیغات من'
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی · ':'')+(a?'بنرها و جایگاه‌های صفحه اصلی':'طراحی بنر و پیگیری کمپین‌ها')
 $('#back').innerHTML=ic(state.demo?'repeat':a?'layout-dashboard':'user')+(state.demo?(a?'نمای مالک':'نمای مدیر'):a?'پیشخوان':'حساب من')
 const sum=k=>state.rows.reduce((s,x)=>s+x[k],0),v=sum('views'),c=sum('clicks')
 $('#stats').innerHTML=[['کمپین فعال',n(state.rows.filter(x=>status(x)==='active').length),'megaphone'],['کل نمایش‌ها',n(v),'eye'],['کل کلیک‌ها',n(c),'mouse-pointer-click'],['نرخ کلیک',rate(c,v),'chart-no-axes-combined']].map(([l,value,i],j)=>'<article class="title" style="--d:'+j*60+'ms"><div><small>'+l+'</small><b>'+value+'</b></div><span class="symbol">'+ic(i)+'</span></article>').join('')
 $('#waiting').textContent=n(state.rows.filter(x=>x.state==='pending').length)
 render()
}
function render(){
 document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('on',tab===b.dataset.tab))
 $('#bar').hidden=$('footer').hidden=tab==='slots'
 $('#filter').hidden=tab==='pending'
 if(tab==='slots'){
  $('#list').innerHTML=state.slots.map((s,i)=>'<section class="placement" style="--d:'+i*50+'ms"><div class="mini">'+[9,3,0,1,2,4].map(k=>'<i class="'+(k===i?'on':'')+'"></i>').join('')+'</div><h2>'+slots[i]+'</h2><p>'+descs[i]+'</p><div class="title"><small>'+plans[s.minimum]+(s.minimum<2?' و بالاتر':'')+'</small><span class="chip '+(s.enabled?'active':'paused')+'">'+(s.enabled?'فعال':'متوقف')+'</span></div><div class="title"><small>کمپین فعال</small><b>'+n(state.rows.filter(x=>x.slot==i&&status(x)==='active').length)+'</b></div>'+(state.admin?'<button data-slot="'+i+'">'+(s.enabled?'توقف جایگاه':'فعال‌سازی جایگاه')+'</button>':'')+'</section>').join('')
  icons();return
 }
 const q=$('#q').value.trim().toLowerCase(),sort=$('#sort').value
 const list=state.rows.filter(x=>(tab==='pending'?x.state==='pending':(!$('#filter').value?x.state!=='archived':status(x)===$('#filter').value))&&(!$('#type').value||x.slot==$('#type').value)&&[x.title,shop(x.listing)?.name,shop(x.listing)?.region].join(' ').toLowerCase().includes(q)).sort((a,b)=>(sort==='ends'?1:-1)*(a[sort]-b[sort]))
 page=Math.max(0,Math.min(page,Math.ceil(list.length/6)-1))
 $('#list').innerHTML=list.slice(page*6,page*6+6).map((x,i)=>'<article class="card" style="--d:'+i*55+'ms" data-id="'+x.id+'">'+banner(x)+'<div class="title"><span class="flex">'+ic('layout-template')+slots[x.slot]+'</span>'+chip(x)+'</div>'+numbers(x)+'<div class="title"><small>'+dt(x.starts)+' تا '+dt(x.ends)+'</small><button>'+(state.admin&&x.state==='pending'?'بررسی':'جزئیات')+ic('chevron-left')+'</button></div></article>').join('')||'<section class="empty">'+ic('megaphone')+'<h2>'+(state.rows.length?'کمپینی پیدا نشد':'اولین بنر خود را بسازید')+'</h2><button data-new="yes">کمپین جدید</button></section>'
 $('footer').innerHTML='<small>'+n(list.length)+' کمپین</small><div class="flex"><button data-go="-1" '+(!page?'disabled':'')+'>قبلی</button>'+n(page+1)+'<button data-go="1" '+((page+1)*6>=list.length?'disabled':'')+'>بعدی</button></div>'
 icons()
}
function modal(title,html,wide=false){
 $('#heading').textContent=title;$('#inside').innerHTML=html;D.classList.toggle('wide',wide);$('p[role]').textContent='';if(!D.open)D.showModal();D.scrollTop=0;icons()
}
const pair=(l,v)=>'<div class="title"><small>'+l+'</small><b>'+esc(v)+'</b></div>'
function details(x){
 current=x;const s=shop(x.listing),k=x.state
 let body=banner(x)+numbers(x)+'<div class="title">'+chip(x)+'<small>'+plans[s.tier]+' · '+esc(s.region)+'</small></div>'+pair('جایگاه',slots[x.slot])+pair('شروع',dt(x.starts)+' · '+tm(x.starts))+pair('پایان',dt(x.ends)+' · '+tm(x.ends))+(x.reason?'<p class="warning">'+esc(x.reason)+'</p>':'')
 let buttons=k==='pending'&&state.admin?btn('approve','primary')+btn('reject','warning'):''
 if(k==='approved')buttons+=btn('pause')
 if(k==='paused'||(k==='held'&&state.admin))buttons+=btn('resume','primary')
 if(k!=='archived')buttons+=btn('edit')+btn('archive')
 body+='<div class="actions">'+buttons+'</div><div class="log">'+x.history.slice().reverse().map(([t,label,actor,reason])=>'<p>'+esc(label)+'<small>'+esc(actor)+' · '+dt(t)+' · '+tm(t)+'</small>'+esc(reason)+'</p>').join('')+'</div>'
 modal('جزئیات کمپین',body)
}
let toastTimer
function notice(msg){clearTimeout(toastTimer);$('#toast').textContent=msg;$('#toast').hidden=false;toastTimer=setTimeout(()=>$('#toast').hidden=true,3200)}
const iso=t=>new Date((t+12600)*1000).toISOString().slice(0,16),unix=s=>Date.parse(s+':00+03:30')/1000
function editor(x){
 const available=state.shops.filter(s=>s.active&&s.expires>clock()&&(!x||s.id===x.listing))
 if(!available.length)return modal('کمپین جدید','<p>برای ثبت بنر، کسب‌وکار منتشرشده با اشتراک معتبر لازم است.</p>')
 current=x;tone=x?.tone||0;art='';reset=waiting=false;upload++
 const first=available[0],start=x?.starts||clock(),end=x?.ends||Math.min(start+7*86400,first.expires)
 modal(x?'ویرایش کمپین':'ساخت کمپین جدید','<form id="design"><div><label>کسب‌وکار<select name="listing" required>'+available.map(s=>opt(s.id,s.name+' · '+plans[s.tier])).join('')+'</select></label><label>جایگاه تبلیغ<select name="slot" required></select></label><label>عنوان<input name="headline" maxlength="65" required value="'+esc(x?.title)+'" placeholder="مثلاً صبحانه در کافه عمارت"></label><label>متن کوتاه<textarea name="copy" rows="2" required maxlength="160">'+esc(x?.copy)+'</textarea></label><label>متن دکمه<input name="cta" maxlength="28" required value="'+esc(x?.cta||'مشاهده کسب‌وکار')+'"></label><div class="pair"><label>شروع به وقت تهران<input type="datetime-local" dir="ltr" name="starts" required value="'+iso(start)+'"></label><label>پایان به وقت تهران<input type="datetime-local" dir="ltr" name="ends" required value="'+iso(end)+'"></label></div><small id="dates"></small></div><div class="side"><b>پیش‌نمایش زنده</b><div id="preview"></div><small>رنگ زمینه و سایه تصویر</small><div class="tones">'+['#49308e','#006762','#993a5c','#2b58a6'].map((c,i)=>'<button type="button" aria-label="'+['بنفش','سبز','زرشکی','آبی'][i]+'" style="--c:'+c+'" data-tone="'+i+'"></button>').join('')+'</div><label>تصویر اختصاصی<input type="file" id="image" accept="image/jpeg,image/png,image/webp"></label><small>حداکثر ۸ مگابایت · افقی و بدون متن، ترجیحاً ۱۶۰۰ × ۷۲۰</small><button id="reset" type="button">استفاده از تصویر کسب‌وکار</button><div class="info" id="place"></div></div><div class="actions"><button type="button" data-discard="1">انصراف</button><button class="primary" id="send">ارسال برای بررسی</button></div></form>',true)
 const f=$('#design'),e=f.elements
 function choose(){
  const s=shop(e.listing.value)
  e.slot.innerHTML=state.slots.map((p,i)=>'<option value="'+i+'" '+(p.minimum>s.tier||!p.enabled?'disabled':'')+'>'+slots[i]+(!p.enabled?' · بسته':p.minimum>s.tier?' · '+plans[p.minimum]:'')+'</option>').join('')
  if(x)e.slot.value=x.slot
  e.ends.max=iso(s.expires)
  if(!x&&unix(e.ends.value)>s.expires)e.ends.value=iso(s.expires)
  preview()
 }
 function data(){return {op:x?'edit':'create',listing:+e.listing.value,slot:+e.slot.value,title:e.headline.value.trim(),copy:e.copy.value.trim(),cta:e.cta.value.trim(),tone,art,reset,starts:unix(e.starts.value),ends:unix(e.ends.value)}}
 function preview(){
  const a=data(),s=shop(a.listing)
  $('#preview').innerHTML=banner({...a,src:art?'data:image/jpeg;base64,'+art:reset?'':x?.src})
  $('#place').textContent=s.region+' · اعتبار تا '+dt(s.expires)+' • '+(descs[a.slot]||'')
  $('#dates').textContent=a.starts&&a.ends?dt(a.starts)+' تا '+dt(a.ends)+' · تاریخ ورودی میلادی':'تاریخ کامل را وارد کنید'
  document.querySelectorAll('[data-tone]').forEach(b=>b.classList.toggle('on',+b.dataset.tone===tone))
 }
 e.listing.onchange=choose;choose();f.oninput=preview
 $('.tones').onclick=ev=>{const b=ev.target.closest('button');if(b){tone=+b.dataset.tone;preview()}}
 $('#reset').onclick=()=>{upload++;reset=true;art='';waiting=false;$('#image').value='';$('p[role]').textContent='';preview()}
 $('#image').onchange=async ev=>{
  const file=ev.target.files[0];if(!file)return
  const serial=++upload;waiting=true;$('p[role]').textContent='در حال آماده‌سازی تصویر…'
  try{
   if(file.size>8388608||!['image/jpeg','image/webp','image/png'].includes(file.type))throw Error()
   const img=await createImageBitmap(file),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
   const scale=Math.min(1,1600/Math.max(img.width,img.height));canvas.width=img.width*scale;canvas.height=img.height*scale
   if(Math.min(canvas.width,canvas.height)<120)throw Error()
   ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close()
   let b64;for(let q=.86;q>.26;q-=.1){b64=canvas.toDataURL('image/jpeg',q).split(',')[1];if(b64.length<=650000)break}
   if(b64.length>650000)throw Error()
   if(serial!==upload)return
   art=b64;reset=false;$('p[role]').textContent='';preview()
  }catch{if(serial===upload){ev.target.value='';$('p[role]').textContent='تصویر مناسب نیست. عکس افقی دیگری انتخاب کنید.'}}
  finally{if(serial===upload)waiting=false}
 }
 f.onsubmit=ev=>{
  ev.preventDefault();const a=data(),s=shop(a.listing),p=state.slots[a.slot]
  if(waiting)return
  if(!a.title||!a.copy||!a.cta||!e.slot.value||!p.enabled||s.tier<p.minimum||a.ends<=Math.max(clock(),a.starts)||a.ends>s.expires){$('p[role]').textContent='متن، جایگاه و بازه نمایش را بررسی کنید.';return}
  save(a)
 }
}
async function save(v){
 if(busy)return
 busy=true
 const op=v.op,slot=op==='slot',x=slot?state.slots[v.slot]:current
 const msg=slot?'وضعیت جایگاه تغییر کرد':op==='create'||op==='edit'?'کمپین به صف بررسی رفت':'وضعیت کمپین تغییر کرد'
 D.querySelectorAll('button').forEach(b=>b.disabled=true)
 try{
 if(!state.demo){
  const res=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({...v,id:x?.id,rev:x?.rev})})
  const j=await res.json().catch(()=>({}))
  if(!res.ok)throw Error(j.errors?.person?.[0]||(res.status===409?'پرونده تغییر کرده است. صفحه را تازه کنید.':'ذخیره انجام نشد. فرم و نشست را بررسی کنید.'))
  try{sessionStorage.setItem('ads13notice',msg)}catch{}
  location.replace(location.pathname+(slot?'?slots=1':''));return
 }
 if(slot)x.enabled=v.enabled
 else{
  const c=x||{id:Date.now(),views:0,clicks:0,history:[]}
  if(!x)state.rows.unshift(c)
  if(op==='create'||op==='edit'){
   const {art,reset,...fields}=v
   if(art)c.src='data:image/jpeg;base64,'+art;else if(reset)c.src=''
   Object.assign(c,fields)
  }
  c.state=({create:'pending',edit:'pending',approve:'approved',reject:'rejected',pause:state.admin?'held':'paused',resume:'approved',archive:'archived'})[op]
  c.reason=v.reason||'';c.stamp=clock();c.history.push([clock(),actions[op],state.admin?'مدیر':'مالک',c.reason])
 }
 D.close();notice(msg);if(!slot)setTab('list');draw()
 }catch(err){$('p[role]').textContent=err.message}finally{busy=false;D.querySelectorAll('button').forEach(b=>b.disabled=false)}
}
function setTab(t){page=0;tab=t;$('#type').value=$('#q').value=$('#filter').value='';render()}
$('#type').innerHTML=opt('','همه جایگاه‌ها')+slots.map((s,i)=>opt(i,s)).join('')
$('#filter').innerHTML=opt('','همه وضعیت‌ها')+Object.entries(labels).map(([v,l])=>opt(v,l)).join('')
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#help').setAttribute('aria-label','راهنمای تبلیغات')
$('#back').onclick=()=>{if(!state.demo)return location.assign(state.admin?'/admin':'/account?panel=owner');state.admin=!state.admin;setTab('list');draw()}
$('#add').onclick=()=>editor(null)
$('#close').onclick=()=>{upload++;D.close()}
D.oncancel=e=>{if(busy)e.preventDefault();else upload++}
$('#help').onclick=()=>modal('راهنمای تبلیغات','<p>بنر تنها در شهر کسب‌وکار و در بازه تعیین‌شده نمایش داده می‌شود. از میان کمپین‌های واجد شرایط هر جایگاه، در هر بار بارگذاری یک بنر به صورت تصادفی انتخاب می‌شود.</p><p>ویرایش، انتشار را تا تأیید دوباره متوقف می‌کند. آمار نسخه‌های قبلی همان کمپین حفظ می‌شود.</p><p>برای ثبت نمایش، حداقل نیمی از بنر باید یک ثانیه دیده شود. کلیک سریع هم یک نمایش محسوب می‌شود. برای هر نشست در هر ۳۰ دقیقه یک نمایش و یک کلیک ثبت می‌شود. این آمار برای گزارش عملکرد است.</p><p>مقصد دکمه، صفحه همان کسب‌وکار است. بنرهای ارسالی پس از تأیید مدیر قابل نمایش هستند.</p>')
for(const e of document.querySelectorAll('#bar input,#bar select'))e.oninput=()=>{page=0;render()}
document.onclick=e=>{
 const b=e.target.closest('button'),card=e.target.closest('[data-id]')
 if(busy)return
 if(card)return details(campaign(card.dataset.id))
 if(!b)return
 const d=b.dataset
 if(d.new)editor(null)
 if(d.discard){upload++;D.close()}
 if(d.tab)setTab(d.tab)
 if(d.go){page+=+d.go;render();$('#tabs').scrollIntoView()}
 if(d.slot!==undefined){const i=+d.slot,s=state.slots[i];current=null;modal(slots[i],'<p>'+(s.enabled?'نمایش همه بنرهای این جایگاه متوقف شود؟':'نمایش کمپین‌های واجد شرایط از سر گرفته شود؟')+'</p><div class="actions"><button data-toggle="'+i+'" class="primary">تأیید تغییر</button></div>')}
 if(d.toggle!==undefined)save({op:'slot',slot:+d.toggle,enabled:!state.slots[+d.toggle].enabled})
 if(d.op){
  if(d.op==='edit')return editor(current)
  if(['approve','resume'].includes(d.op)&&current.ends<=clock()){$('p[role]').textContent='پایان نمایش گذشته است. بازه را ویرایش کنید.';return}
  modal(actions[d.op],'<p>'+esc(current.title)+'</p>'+(d.op==='reject'?'<textarea id="reason" placeholder="دلیل رد برای صاحب کسب‌وکار" maxlength="400"></textarea>':d.op==='archive'?'<p>این کمپین از نمایش خارج می‌شود و در بایگانی قابل مشاهده است.</p>':'')+'<div class="actions"><button data-return="1">بازگشت</button><button class="primary" data-save="'+d.op+'">'+actions[d.op]+'</button></div>')
 }
 if(d.return)details(current)
 if(d.save){
  const reason=$('#reason')?.value.trim()
  if(d.save==='reject'&&!reason){$('p[role]').textContent='دلیل رد را بنویسید.';return}
  save({op:d.save,reason})
 }
}
const params=new URLSearchParams(location.search)
if(params.has('slots'))tab='slots'
draw()
if(params.has('new'))editor(null)
if(!state.demo)try{const m=sessionStorage.getItem('ads13notice');sessionStorage.removeItem('ads13notice');if(m)notice(m)}catch{}
