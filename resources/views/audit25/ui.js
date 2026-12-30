const $=s=>document.querySelector(s),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=x=>Number(x).toLocaleString('fa-IR')
const titles={change:'تغییرات',access:'امنیت',request:'درخواست‌ها',version:'نسخه‌ها'},icons={change:'layers',access:'shield-check',request:'activity',version:'palette'}
const names={login:'ورود موفق',failed:'ورود ناموفق',recover:'بازیابی حساب',setup:'راه‌اندازی حساب',logout:'خروج',revoke:'لغو نشست',invite:'دعوت مدیر',credentials:'تغییر مشخصات ورود',save:'ذخیره',edit:'ویرایش',add:'افزودن',submit:'ثبت',create:'ایجاد',update:'به‌روزرسانی',delete:'حذف',approve:'تأیید',publish:'انتشار',draft:'پیش‌نویس',restore:'بازیابی',test:'آزمایش',run:'اجرا',send:'ارسال',confirm:'تأیید',cancel:'لغو',pause:'توقف',allow:'تأیید',message:'پیام',read:'مشاهده',reject:'رد',extend:'تمدید',reply:'پاسخ',local_login_v1:'تنظیم ورود محلی'}
const sections={pages:'صفحات',journal:'مجله',ticket:'تیکت',alert:'اعلان',seo:'سئو',media:'رسانه',review:'نظر',campaign:'کمپین'}
const label=x=>x.op.split(/[. ]/).map(s=>Object.hasOwn(names,s)?names[s]:Object.hasOwn(sections,s)?sections[s]:s).join(' ')
const fmt=(t,opt)=>new Date(t*1000).toLocaleString('fa-IR',{timeZone:'Asia/Tehran',...opt}),date=t=>fmt(t,{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}),day=t=>fmt(t,{year:'numeric',month:'numeric',day:'numeric'}),norm=s=>String(s).toLowerCase().replace(/[۰-۹]/g,c=>c.charCodeAt(0)-1776).replace(/[\s\u200c]/g,'').replaceAll('ي','ی').replaceAll('ك','ک')
let kind='change',page=1,selected='',matches=[],timer
const msg=s=>{clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2500)}
const badge=x=>x.kind==='request'?['HTTP '+x.status,x.status>=400?'fail':'neutral']:x.op==='failed'?['ناموفق','fail']:x.kind==='version'?['مقایسه','neutral']:x.kind==='access'?['ثبت امنیتی','neutral']:['ثبت شده','']
const field=(key,value)=>'<div><dt>'+key+'</dt><dd>'+esc(value)+'</dd></div>'
function dialog(title,content){$('#heading').textContent=title;$('#details').innerHTML=content;$('dialog').showModal()}
$('#close').onclick=()=>$('dialog').close()
$('#about').onclick=()=>dialog('راهنمای گزارش','<p>نمودار هفت روز اخیر فقط مربوط به تب انتخابی است. برای فیلتر یک روز، ستون آن را بزنید.</p><p>تغییرات و امنیت از گزارش‌های قبلی پنل خوانده می‌شوند. نام حساب در رویدادهای امنیتی براساس شناسه فعلی است.</p><p>درخواست‌ها از زمان نصب، وضعیت HTTP درخواست‌های غیرخواندنی مدیر واردشده را نشان می‌دهد. پاسخ موفق لزوماً به معنی تغییر داده نیست. یک اقدام ممکن است در چند تب دیده شود.</p><p>نسخه‌ها تغییرات متنی، رنگ‌ها، فونت و تنظیمات ظاهری هویت بصری را با نسخه قبلی مقایسه می‌کند.</p><p>خروجی CSV شامل تمام ردیف‌های فیلترشده همین تب است.</p>')
function detail(x){
 let body=field('شناسه گزارش',x.id)+field('عملیات',label(x))+field('مدیر',x.actor)+field('زمان تهران',day(x.stamp)+' • '+fmt(x.stamp,{hour:'2-digit',minute:'2-digit',second:'2-digit'}))+field(({access:'مرورگر',request:'بخش',change:'موضوع',version:'نسخه'})[kind],x.info||'—')+field('وضعیت',badge(x)[0])
 if(kind==='request')body+=field('شناسه مدیر',x.uid)+field('زمان پاسخ',n(x.ms)+' میلی‌ثانیه')
 dialog('جزئیات رویداد','<dl>'+body+'</dl>'+(x.diff?'<h3>قبل و بعد</h3>'+x.diff.map(([t,a,b])=>'<section><b>'+esc(t)+'</b><br><del>'+esc(a)+'</del> ← <ins>'+esc(b)+'</ins></section>').join(''):''))
}
function filters(){
 page=1;const a=$('#actor').value,q=norm($('#q').value),days=+$('#period').value
 const allowed=new Set(Array.from({length:days},(_,i)=>day(state.now-i*86400)))
 matches=state.rows.filter(x=>x.kind===kind&&(!a||x.actor===a)&&(!selected||day(x.stamp)===selected)&&(!days||allowed.has(day(x.stamp)))&&(!q||norm([x.actor,x.id,label(x),x.info,x.op,badge(x)[0]].join(' ')).includes(q)))
 table()
}
function table(){
 const count=Math.max(1,Math.ceil(matches.length/8))
 $('#events').innerHTML=matches.slice((page-1)*8,page*8).map((x,i)=>'<button class="row" data-i="'+i+'" style="--d:'+i*24+'ms"><span><i class="tile '+kind+'" data-symbol="'+icons[kind]+'"></i><div><b>'+esc(label(x))+'</b><small>'+esc(x.info||x.id)+'</small></div></span><span class="user">'+esc(x.actor)+'</span><small>'+date(x.stamp)+'</small><span class="badge '+badge(x)[1]+'">'+badge(x)[0]+'</span><i data-lucide="chevron-left"></i></button>').join('')||'<div class="empty">رویدادی برای این انتخاب پیدا نشد.</div>'
 document.querySelectorAll('[data-symbol]').forEach(el=>el.innerHTML='<i data-lucide="'+el.dataset.symbol+'"></i>')
 $('#prev').disabled=page===1;$('#next').disabled=page===count;$('#counter').textContent=n(matches.length)+' رویداد'+(selected?' • '+selected:'');$('#page').textContent=n(page)+' از '+n(count);$('#csv').disabled=!matches.length
 window.lucide?.createIcons()
}
function chart(){
 const days=Array.from({length:7},(_,i)=>state.now-(6-i)*86400),nums=days.map(t=>state.rows.filter(x=>x.kind===kind&&day(x.stamp)===day(t)).length),max=Math.max(...nums,1)
 $('#total').textContent=n(nums.reduce((a,b)=>a+b,0))
 $('#summary').textContent=titles[kind]+' · امروز '+n(nums[6])+' رویداد'
 $('#chart').innerHTML=days.map((t,i)=>'<button class="'+((selected||day(state.now))===day(t)?'active':'')+'" title="'+day(t)+'" data-date="'+day(t)+'"><span>'+n(nums[i])+'</span><i style="height:'+(4+nums[i]/max*73)+'px;--d:'+i*45+'ms"></i><span>'+fmt(t,{weekday:'short'})+'</span></button>').join('')
}
function init(){
 state.rows.sort((a,b)=>b.stamp-a.stamp)
 $('#mode').textContent=state.demo?'پیش‌نمایش تعاملی • اطلاعات نمونه':'آخرین دریافت '+fmt(state.now,{hour:'2-digit',minute:'2-digit'})
 $('#tabs').innerHTML=Object.entries(titles).map(([k,t])=>'<button aria-pressed="'+(k===kind)+'" class="'+(k===kind?'active':'')+'" data-k="'+k+'">'+t+'</button>').join('')
 const a=$('#actor').value
 $('#actor').innerHTML='<option value="">همه مدیران</option>'
 for(const name of new Set(state.rows.filter(x=>x.kind===kind).map(x=>x.actor)))$('#actor').add(new Option(name,name))
 $('#actor').value=a;if(!$('#actor').value)$('#actor').selectedIndex=0
 chart();filters()
}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){kind=b.dataset.k;$('#reset').click()}}
$('#events').onclick=e=>{const b=e.target.closest('button');if(b)detail(matches[(page-1)*8+Number(b.dataset.i)])}
$('#chart').onclick=e=>{const b=e.target.closest('button');if(!b)return;selected=selected===b.dataset.date?'':b.dataset.date;$('#period').value='';chart();filters()}
$('#q').oninput=$('#actor').onchange=filters;$('#period').onchange=()=>{selected='';chart();filters()}
$('#reset').onclick=()=>{selected=$('#q').value=$('#actor').value=$('#period').value='';init()}
for(const id of ['next','prev'])$('#'+id).onclick=()=>{page+=id==='next'?1:-1;table();$('#tabs').scrollIntoView({block:'nearest'})}
$('#refresh').onclick=async()=>{
 const b=$('#refresh');b.disabled=true;b.classList.add('spin')
 try{if(!state.demo){let r=await fetch('/admin/audit',{headers:{Accept:'application/json'},cache:'no-store'});if(!r.ok)throw Error();state=await r.json()}init();msg(state.demo?'داده‌های نمونه بازخوانی شدند':'گزارش به‌روز شد')}catch{msg('دریافت گزارش ممکن نشد. ورود به پنل را بررسی کنید.')}finally{setTimeout(()=>{b.disabled=false;b.classList.remove('spin')},650)}
}
$('#csv').onclick=()=>{
 const data=[['شناسه','زمان تهران','مدیر','عملیات','موضوع','وضعیت','تغییرات'],...matches.map(x=>[x.id,fmt(x.stamp,{}),x.actor,label(x),x.info,badge(x)[0],x.diff?.map(i=>i.join(' | ')).join(' ؛ ')])]
 const a=document.createElement('a');a.download='Pinsu-'+kind+'.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(r=>r.map(c=>'"'+String(c??'').replace(/^\s*[=+@-]/,v=>"'"+v).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
init()
