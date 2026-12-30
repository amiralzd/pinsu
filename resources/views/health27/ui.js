(()=>{
let S=window.kv27,$=s=>document.querySelector(s),tab=window.tab27=S.tab,filter='all',section='head',draft,dirty=false,busy=false,timer
const names={health:'سلامت سایت',backups:'پشتیبان‌گیری',menus:'منوها و لینک‌ها'},glyph={health:'activity',backups:'database-backup',menus:'panels-top-left'}
const h=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),dt=n=>new Date(n*1000).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Tehran'}),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),dialog=$('dialog')
const actions=(t,buttons)=>'<div class="intro row"><div><h1>'+t+'</h1><p>'+(S.demo?'پیش‌نمایش تعاملی • اطلاعات نمونه':'مدیریت پینسو')+'</p></div><div class="btns row">'+buttons+'</div></div>'
function toast(s){$('#notice').textContent=s;$('#notice').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#notice').classList.remove('show'),4000)}
function modal(t,b){dialog.innerHTML='<div class="row"><h2>'+t+'</h2><button aria-label="بستن" id="dismiss">'+ic('x')+'</button></div>'+b;$('#dismiss').onclick=()=>dialog.close();icons();dialog.showModal()}
async function task(fn){if(busy)return;busy=true;document.body.classList.add('busy');try{await fn()}catch(e){if(dialog.open)dialog.close();toast(e.message||'خطا در اجرای درخواست')}finally{busy=false;document.body.classList.remove('busy')}}
async function req(body){
 const r=await fetch('/admin/'+tab,{headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':S.csrf},method:body?'POST':'GET',body:body?JSON.stringify(body):undefined,cache:'no-store'})
 if(!r.ok)throw Error(({401:'دوباره وارد شوید',403:'دسترسی ندارید',409:'ناسازگاری نسخه یا تغییر هم‌زمان. صفحه را تازه کنید.',419:'نشست منقضی شده است',422:'مقدار یا نشانی وارد شده معتبر نیست',429:'کمی بعد دوباره امتحان کنید'})[r.status]||'عملیات کامل نشد. گزارش لاراول را بررسی کنید.')
 return r.json()
}
const tests={
 db:['پاسخ پایگاه داده','database','زمان اجرای پرس‌وجوی ساده. اگر از ۲۵۰ میلی‌ثانیه گذشت، بار سرویس دیتابیس را بررسی کنید.'],
 tables:['جدول‌های اصلی','table-2','تنظیمات، هویت، مدیران، کسب‌وکارها و تورها بررسی می‌شوند. در صورت کمبود، نصب مرحلهٔ مربوط را بررسی کنید.'],
 disk:['فضای آزاد دیسک','hard-drive','کمتر از ۱۰٪ فضای آزاد هشدار است و کمتر از ۵۱۲ مگابایت بحرانی است. پیش از تهیه نسخه، فضای کافی فراهم کنید.'],
 storage:['دسترسی نوشتن','folder-check','دسترسی PHP به پوشه‌های ذخیره‌سازی، نماها، گزارش‌ها و کش راه‌اندازی بررسی می‌شود.'],
 cache:['خواندن و نوشتن کش','layers','یک کلید موقت ثبت و خوانده می‌شود و سپس حذف می‌شود. در صورت خطا تنظیمات کش و دسترسی سرویس را بررسی کنید.'],
 assets:['فایل‌های رابط کاربری','files','وجود و خوانایی قالب، فونت‌ها، لوگو، آیکون‌ها و اسکریپت اصلی بررسی می‌شود.'],
 routes:['مسیرهای پنل','route','ثبت مسیرهای پیشخوان، تور، تاریخچه، سلامت، هویت و تیم در لاراول بررسی می‌شود.'],
 php:['نسخه PHP','code-xml','نسخهٔ در حال اجرا باید دست‌کم ۸٫۲ باشد.'],
 media:['پردازش تصویر','images','اگر ساخت و خواندن WebP با GD غیرفعال است، افزونهٔ GD را در PHP فعال کنید.']
}
const labels={all:'کل بررسی‌ها',ok:'سالم',warn:'نیاز به توجه',error:'بحرانی'}
function health(){
 const entries=Object.entries(S.checks),count=k=>entries.filter(([i,[s]])=>k==='all'||k===s).length
 const rate=Math.round(count('ok')*100/entries.length)
 $('#subtitle').textContent=S.demo?'پیش‌نمایش تعاملی • داده‌های نمونه':'گزارش وضعیت فنی پینسو'
 $('#stamp').textContent='آخرین بررسی • '+dt(S.time)
 $('#headline').textContent=count('error')?'خطای بحرانی شناسایی شد':count('warn')?'چند مورد نیاز به توجه دارد':'همهٔ بررسی‌ها موفق بودند'
 $('#summary27').textContent=fa(count('ok')+' مورد از '+entries.length+' بررسی موفق بود • '+S.duration+' میلی‌ثانیه')
 $('#progress').style.strokeDashoffset=100-rate
 $('#percent').textContent=fa(rate)+'٪'
 $('#filters').innerHTML=Object.keys(labels).map((k,i)=>'<button class="'+k+'" data-f="'+k+'" aria-pressed="'+(filter===k)+'">'+ic(['layout-grid','circle-check','triangle-alert','octagon-alert'][i])+labels[k]+'<b>'+fa(count(k))+'</b></button>').join('')
 const q=$('#query').value.trim().toLowerCase()
 $('#rows').innerHTML=entries.filter(([k,[s,v]])=>(filter==='all'||filter===s)&&(tests[k][0]+v).toLowerCase().includes(q)).sort((a,b)=>['error','warn','ok'].indexOf(a[1][0])-['error','warn','ok'].indexOf(b[1][0])).map(([k,[s,v]])=>'<details><summary>'+ic(tests[k][1])+'<strong>'+tests[k][0]+'</strong><bdi dir="ltr">'+h(fa(v))+'</bdi><small class="'+s+'">'+labels[s]+'</small>'+ic('chevron-down')+'</summary><p>'+tests[k][2]+'</p></details>').join('')||'<p class="empty">موردی با این فیلتر پیدا نشد.</p>'
 icons()
}
$('#filters').onclick=e=>{let b=e.target.closest('button');if(b){filter=b.dataset.f;health()}}
$('#query').oninput=health
$('#scan').onclick=()=>task(async()=>{let [res]=await Promise.all([S.demo?{time:Date.now()/1000}:req(),new Promise(r=>setTimeout(r,620))]);Object.assign(S,res);health();toast('بررسی کامل شد')})
$('#export27').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({demo:S.demo,time:dt(S.time),duration_ms:S.duration,checks:S.checks},null,2)],{type:'application/json'}));a.download='Pinsu-health.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
const scope='نسخه شامل داده‌های کاربردی، پرداخت‌ها، کاربران سایت، رسانه‌ها، تورها و منوهاست. کد، فایل محیط، حساب مدیران، سوابق سیستمی و تنظیمات اتصال پیامک و درگاه خارج از نسخه‌اند.'
function vault(){
 const list=S.items,mb=v=>fa((v/1048576).toFixed(2))+' مگابایت'
 $('#other').innerHTML=actions('پشتیبان‌گیری و بازیابی','<button id="make" class="run">'+ic('plus')+'ساخت نسخه</button>')+
 '<section class="hero row"><div class="vaultIcon">'+ic('database-backup')+'</div><div class="copy"><h2>'+fa(list.length)+' نسخهٔ محلی</h2><p>حجم نسخه‌ها • '+mb(list.reduce((a,x)=>a+(x.bytes||0),0))+'</p></div></section><p class="scope">'+scope+'<br>محل نگهداری در پروژه <bdi>storage/app/private/b27</bdi> است. قبل از بازیابی، ثبت اطلاعات توسط دیگران را متوقف کنید.</p><div class="box"><h2>تاریخچهٔ نسخه‌ها</h2>'+
 (list.map((x,i)=>'<div class="snapshot row"><div><strong>'+h(x.label||'نسخهٔ نامعتبر')+'</strong><p>'+dt(x.time)+'</p></div>'+(x.bad?'امضای نامعتبر':'<div>'+mb(x.bytes)+'<p>'+fa(x.tables+' جدول • '+x.files+' فایل')+'</p></div><button data-verify="'+i+'">'+ic('shield-check')+'بررسی و بازیابی</button>')+'</div>').join('')||'<p class="empty">هنوز نسخه‌ای نساخته‌اید.</p>')+'</div>'
 $('#make').onclick=()=>{modal('نسخهٔ جدید','<form><label>نام نسخه<input required maxlength="60" name="title" value="پشتیبان '+dt(Date.now()/1000)+'"></label><p>'+scope+'</p><button class="run">ساخت نسخه</button></form>')
 $('dialog form').onsubmit=e=>{e.preventDefault();const label=e.target.elements.title.value.trim();if(!label)return;task(async()=>{
 if(S.demo)S.items.unshift({...S.items[0],label,id:Date.now(),time:Date.now()/1000});else Object.assign(S,await req({op:'create',label}));dialog.close();vault();toast('نسخه ساخته شد')})}}
 document.querySelectorAll('[data-verify]').forEach(b=>b.onclick=()=>task(async()=>{
 const x=S.items[b.dataset.verify],check=S.demo?{diff:['kv_listings','kv_articles'],media:true}:await req({op:'verify',id:x.id})
 modal('بازبینی نسخه','<p class="ok">صحت نسخه و ساختار جدول‌ها تأیید شد</p><h3>'+h(x.label)+'</h3><p>'+fa(x.rows)+' ردیف • '+fa(x.files)+' فایل</p><p>جدول‌های متفاوت</p><div class="diff">'+h(check.diff.join('، ')||'بدون تغییر')+'</div><p>'+(check.media?'فایل‌ها یا منوها تغییر کرده‌اند.':'فایل‌ها یکسان‌اند.')+'</p><p>داده‌های فعلی در محدودهٔ نسخه جایگزین می‌شوند. ابتدا نسخهٔ ایمنی ساخته می‌شود. این عملیات پرداخت‌های بیرونی را برنمی‌گرداند.</p><form><label>برای ادامه «بازیابی» را بنویسید<input required name="confirm" pattern="بازیابی" autocomplete="off"></label><button class="danger">بازیابی نسخه</button></form>')
 $('dialog form').onsubmit=e=>{e.preventDefault();const confirm=e.target.elements.confirm.value;task(async()=>{
 if(S.demo)S.items.unshift({...S.items[0],label:'خودکار پیش از بازیابی',time:Date.now()/1000});else Object.assign(S,await req({op:'restore',id:x.id,confirm}));dialog.close();vault();toast(S.demo?'بازیابی شبیه‌سازی شد':'نسخه بازیابی شد')})}
 }))
 icons()
}
const areas={head:'نوار دسکتاپ',mobile:'منوی موبایل',explore:'فوتر • گشت‌وگذار',owner:'فوتر • کسب‌وکار',help:'فوتر • همراه شما'}
function menus(){
 draft??=structuredClone(S.menus)
 const rows=draft[section]
 $('#other').innerHTML=actions('منوها و لینک‌ها','<button id="reset">'+ic('undo-2')+'بازنشانی بخش</button><button id="publish" class="run" '+(!dirty?'disabled':'')+'>'+ic('check')+'ذخیره و انتشار</button>')+
 '<section class="hero"><div class="stamp">پیش‌نمایش • '+areas[section]+'</div><div class="sample">'+(rows.filter(r=>r[2]).map(r=>'<span>'+h(r[0])+(r[3]?ic('arrow-up-left'):'')+'</span>').join('')||'لینک فعالی وجود ندارد')+'</div></section><div class="box"><div class="bar row"><select id="area" aria-label="جایگاه">'+Object.entries(areas).map(([k,t])=>'<option value="'+k+'" '+(section===k?'selected':'')+'>'+t+'</option>').join('')+'</select><button id="add" '+(rows.length>=(section==='head'?7:15)?'disabled':'')+'>'+ic('plus')+'افزودن لینک</button></div>'+
 rows.map(([t,u,on,blank],i)=>'<div class="entry row" data-i="'+i+'"><div><strong>'+h(t)+'</strong><p dir="ltr">'+h(u)+'</p></div><div class="mini">'+['up','down','toggle','edit','del'].map((k,j)=>'<button data-op="'+k+'" title="'+['بالا','پایین',on?'پنهان کردن':'نمایش','ویرایش','حذف'][j]+'" '+((!i&&!j||i===rows.length-1&&j===1)?'disabled':'')+'>'+ic(['arrow-up','arrow-down',on?'eye':'eye-off','pencil','trash-2'][j])+'</button>').join('')+'</div></div>').join('')+'<p class="foot">فقط لینک‌های فعال نمایش داده می‌شوند. تغییرات هر پنج بخش با هم ذخیره می‌شوند.</p></div>'
 const update=()=>{dirty=true;menus()}
 function editor(i){
  const [t,u,on,blank]=rows[i]||['','/',true,false]
  modal(rows[i]?'ویرایش لینک':'افزودن لینک','<form><label>عنوان<input name="label" maxlength="32" required value="'+h(t)+'"></label><label>مسیر داخلی یا آدرس HTTPS<input dir="ltr" name="url" required maxlength="600" value="'+h(u)+'"></label><label><input name="enabled" type="checkbox" '+(on?'checked':'')+'> نمایش در سایت</label><label><input name="blank" type="checkbox" '+(blank?'checked':'')+'> باز شدن در تب جدید</label><p role="alert"></p><button class="run">ثبت در پیش‌نویس</button></form>')
 $('dialog form').onsubmit=e=>{e.preventDefault();const f=e.target.elements,a=f.url.value.trim(),t=f.label.value.trim()
 if(!t||!/^\/(?!\/)|^https:\/\/[^/]/.test(a)||/[\\\s]/.test(a)){$('dialog [role=alert]').textContent='عنوان و مسیر معتبر وارد کنید.';return}
 rows[i]=[t,a,f.enabled.checked,f.blank.checked];dialog.close();update()}
 }
 $('#area').onchange=e=>{section=e.target.value;menus()}
 $('#add').onclick=()=>editor(rows.length)
 $('#reset').onclick=()=>{if(confirm('لینک‌های این بخش به پیش‌فرض برگردند؟')){draft[section]=structuredClone(S.defaults[section]);update()}}
 document.querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>{
 const i=+b.closest('.entry').dataset.i,k=b.dataset.op
 if(k==='edit')return editor(i)
 if(k==='del'){if(!confirm('لینک حذف شود؟'))return;rows.splice(i,1)}
 else if(k==='toggle')rows[i][2]=!rows[i][2]
 else{const j=i+(k==='up'?-1:1);[rows[i],rows[j]]=[rows[j],rows[i]]}
 update()
 })
 $('#publish').onclick=()=>task(async()=>{if(S.demo)S.menus=structuredClone(draft);else Object.assign(S,await req({menus:draft,rev:S.rev}));dirty=false;menus();toast(S.demo?'تغییرات فقط در پیش‌نمایش اعمال شد':'تغییرات منتشر شد')})
 icons()
}
function draw(k){
 if(!names[k])return toast('در این پیش‌نمایش فقط سه بخش B27 فعال‌اند')
 if(busy)return
 tab=window.tab27=k;document.title=names[k]+' | پینسو'
 $('#switch27').innerHTML=Object.keys(names).map(x=>'<a '+(x===k?'aria-current="page"':'')+' href="/admin/'+x+'">'+ic(glyph[x])+names[x]+'</a>').join('')
 if(S.demo)document.querySelectorAll('#switch27 a').forEach((a,i)=>a.onclick=e=>{e.preventDefault();const key=Object.keys(names)[i];const l=$('kv-admin-nav')?.shadowRoot?.querySelector('[data-route="'+key+'"]');if(l)l.click();else draw(key)})
 $('#healthView').hidden=k!=='health';$('#other').innerHTML=''
 ;({health,backups:vault,menus})[k]()
}
window.addEventListener('beforeunload',e=>{if(dirty&&!S.demo){e.preventDefault();e.returnValue=''}})
window.demoHint=draw;draw(tab)
})()
