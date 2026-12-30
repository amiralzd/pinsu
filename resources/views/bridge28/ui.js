(()=>{
const S=window.state28,$=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],h=x=>String(x).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),fa=n=>String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d]),dt=n=>new Date(n*1000).toLocaleString('fa-IR',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Tehran'}),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),dialog=$('dialog')
let timer
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),3700)}
window.demoHint=()=>toast('این فایل پیش‌نمایش مرحله B28 است.')
function modal(t,b){dialog.innerHTML='<div class="between"><h2>'+t+'</h2><button aria-label="بستن" id="dismiss">'+ic('x')+'</button></div>'+b;$('#dismiss').onclick=()=>dialog.close();icons();dialog.showModal()}
const root=$('#view28'),titles={bridge:'اتصال صفحات',hours:'ساعات کاری',reports:'گزارش‌ها و اصلاحات'},glyph=['cable','clock-3','flag'],days=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'],topics={address:'نشانی',hours:'ساعت کاری',phone:'شماره تماس',closed:'تعطیلی',abuse:'تخلف',other:'سایر'},steps={new:'جدید',review:'در بررسی',resolved:'رسیدگی شد',rejected:'رد شد'}
let tab=window.tab28=S.tab,busy=false,dirty=false,sel=0,draft,filter='all',q=''
const norm=s=>String(s).replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌]/g,'').toLowerCase()
const intro=(t,sub,buttons)=>'<div class="between intro"><div><h1>'+t+'</h1><p>'+(S.demo?'پیش‌نمایش تعاملی با داده‌های نمونه • ':'')+sub+'</p></div><div class="line">'+buttons+'</div></div>'
const btn=(id,i,t,c='')=>'<button id="'+id+'" class="'+c+'">'+ic(i)+t+'</button>'
const search=()=>'<label class="find28">'+ic('search')+'<input type="search" aria-label="جست‌وجو" placeholder="جست‌وجو…" id="query" value="'+h(q)+'"></label>'
const empty=t=>'<div class="empty">'+ic('inbox')+'<p>'+t+'</p></div>'
function draw(k){
 if(!titles[k])return toast('در پیش‌نمایش فقط سه بخش B28 فعال‌اند.')
 if(busy)return
 if(dirty&&!confirm('تغییرات ذخیره نشده کنار گذاشته شود؟'))return
 dirty=false;draft=null;tab=window.tab28=k;filter='all';q=''
 document.title=titles[k]+' | پینسو'
 $('#switch28').innerHTML=Object.keys(titles).map((x,i)=>'<a href="/admin/'+x+'" data-page28="'+x+'" '+(x===k?'aria-current="page"':'')+'>'+ic(glyph[i])+titles[x]+'</a>').join('')
 if(S.demo)all('[data-page28]').forEach(a=>a.onclick=e=>{e.preventDefault();const page=a.dataset.page28;const l=$('kv-admin-nav')?.shadowRoot?.querySelector('[data-route="'+page+'"]');if(l)l.click();else draw(page)})
 ;({bridge,hours,reports})[tab]();icons()
}
window.demoHint=draw
window.onbeforeunload=e=>{if(dirty&&!S.demo){e.preventDefault();e.returnValue=''}}
async function work(fn){
 if(busy)return
 busy=true;document.body.classList.add('waiting')
 try{await fn()}catch(e){if(dialog.open)dialog.close();toast(e.message||'درخواست انجام نشد')}finally{busy=false;document.body.classList.remove('waiting')}
}
async function request(data){
 const r=await fetch('/admin/'+tab,{method:data?'POST':'GET',cache:'no-store',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':S.csrf},body:data?JSON.stringify(data):undefined})
 if(!r.ok)throw Error(({401:'دوباره وارد شوید',403:'دسترسی ندارید',409:'اطلاعات تغییر کرده است. صفحه را تازه کنید.',419:'نشست منقضی شده است',422:'مقادیر فرم و زمان‌بندی را بررسی کنید.',429:'کمی بعد دوباره تلاش کنید.'})[r.status]||'پاسخ معتبر دریافت نشد.')
 return r.json()
}
const probes=[
 ['کسب‌وکارهای شهر','store','/categories','listings','kv10','directory','کسب‌وکارهای تأییدشده و دارای اشتراک معتبر را با فهرست عمومی تطبیق دهید.'],
 ['جست‌وجو و دسته‌ها','search','/search','categories','kv07','taxonomy','تعداد دسته‌های فعال با کل دسته‌های ثبت‌شده متفاوت است.'],
 ['موقعیت‌ها و نقشه','map-pin','/','locations','kv08','locations','استان‌ها، شهرها و موقعیت نشانگرها را روی نقشه بررسی کنید.'],
 ['مجلهٔ شهرها','book-open','/journal','articles','kv16','journal','تاریخ انتشار و وضعیت مقاله را بررسی کنید.'],
 ['تعرفه و اشتراک','layers','/plans','rates','kv11','billing','قیمت ماهانه و سالانه را با پنل مالی تطبیق دهید.'],
 ['تماس با ما','phone','/contact','info_pages','kv17','pages','تحویل محتوای صفحه بررسی می‌شود. هیچ پیامی ارسال نمی‌شود.'],
 ['راهنمای سایت','circle-help','/help','info_pages','kv17','pages','انتشار راهنما و سؤال‌های متداول را بررسی کنید.'],
 ['دربارهٔ ما','info','/about','info_pages','kv17','pages','عنوان، متن و اطلاعات منتشرشده را کنترل کنید.'],
 ['ورود کاربران','user-round','/login','people','kv09','people','فقط دادهٔ اولیهٔ صفحه بررسی می‌شود. کد ورود ارسال نمی‌شود.'],
 ['امتیازهای عمومی','star','/categories','reviews','kv15','reviews','امتیازهای منتشرشده را با گزارش نظرات مقایسه کنید.'],
 ['وضعیت پرداخت','credit-card','/plans','payments','kv12','payments','حالت درگاه بررسی می‌شود. تراکنشی انجام نمی‌شود.'],
 ['رزرو عمومی','calendar-days','/booking','reservations',null,'reservations','نسخه عمومی ممکن است نمایشی باشد. رزرو واقعی هر کسب‌وکار را از صفحه اختصاصی آن امتحان کنید.']
]
const legend={all:'همه',ok:'داده دریافت شد',sample:'نشانهٔ نمونه',empty:'بدون داده',fail:'نیاز به بررسی',idle:'بررسی نشده'}
let result=probes.map((p,i)=>S.demo?{status:[0,2,10,11].includes(i)?'sample':i===9?'empty':'ok',n:[34,724,1360,10,3,1,1,1,1,0,1,0][i],ms:36+i*7,code:200,sign:[0,2,10,11].includes(i)?'مسیر نمایشی در پیش‌نمایش':''}:{status:'idle'})
let checked=S.demo?S.time:0
function bridge(){
 root.innerHTML=intro('مرکز اتصال صفحات','کنترل داده‌های ارسالی از لاراول به صفحات عمومی',btn('export28','download','خروجی گزارش')+btn('scan','scan-line','بررسی صفحات','primary'))+
 '<div class="hero28 between"><div><div class="beacon"><i></i><span id="last"></span></div><h2 id="score"></h2><p id="caption"></p></div><div class="network"><span>'+ic('database')+'</span><b></b><span>'+ic('server')+'</span><b></b><span>'+ic('monitor')+'</span></div></div><section class="box"><div class="between bar"><div class="line" id="filters"></div>'+search()+'</div><div id="grid"></div></section><p class="hint">آزمون، پاسخ HTML و دادهٔ اولیه را می‌خواند. وجود عبارت نمونه در کد فعال، هشدار احتمالی است. صحت نمایش و عملکرد نهایی باید جداگانه بررسی شود.</p>'
 $('#query').oninput=e=>{q=e.target.value;grid()}
 $('#scan').onclick=()=>work(async()=>{
  if(!S.demo)Object.assign(S,await request())
  filter='all';q='';$('#query').value=''
  const cache={},next=[]
  for(const [i,p] of probes.entries()){
   $('#last').textContent=fa('در حال بررسی '+(i+1)+' از '+probes.length)+' • '+p[0]
   if(S.demo){await new Promise(r=>setTimeout(r,85));next.push(result[i]);continue}
   try{next.push(await inspect(p,cache))}catch{next.push({status:'fail',sign:'پاسخ خوانده نشد'})}
  }
  result=next;checked=Date.now()/1000;grid();toast('بررسی کامل شد')
 })
 $('#export28').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({demo:S.demo,checked,rows:probes.map(([title,,url,k],i)=>({title,url,count:S.counts[k],...result[i]}))},null,2)],{type:'application/json'}));a.download='Pinsu-bridge.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
 grid()
}
async function inspect(p,cache){
 const [,,,table,token]=p,url=p[2]
 if(!cache[url]){
  const t=performance.now(),r=await fetch(url,{headers:{Purpose:'prefetch'},cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)})
  const text=await r.text(),script=text.match(/src="[^"]*\/assets\/(app(?:-b\d+)?\.js)/)?.[1]
  cache[url]={code:r.status,ms:Math.round(performance.now()-t),text,script}
 }
 const {code,ms,text,script}=cache[url],base={code,ms}
 if(code!==200||!script||S.counts[table]==null)return {...base,status:'fail',sign:'صفحه، فایل برنامه یا جدول در دسترس نیست'}
 if(!cache[script]){const r=await fetch('/assets/'+script,{signal:AbortSignal.timeout(10000)});if(!r.ok)throw Error();cache[script]=await r.text()}
 const js=cache[script]
 if(!token)return {...base,status:js.includes('رزرو نمایشی ثبت شد')?'sample':'fail',sign:'اتصال این فرم به ثبت نوبت واقعی تأیید نشد'}
 const raw=text.split('window.'+token+'=')[1]?.split(';<'+ '/script>')[0]?.split(';window.count15=')[0]
 if(!raw||!js.includes(token))return {...base,status:'fail',sign:'متغیر یا مصرف‌کنندهٔ داده پیدا نشد'}
 const obj=JSON.parse(raw),data=token==='kv10'?obj.public:['kv07','kv08'].includes(token)?obj.rows:token==='kv17'?obj[url.slice(1)]:obj
 const n=['kv17','kv09','kv12'].includes(token)?Number(!!data):Object.keys(data||{}).length
 const sign=token==='kv10'&&js.includes('فهرست نمایشی')?'فهرست نمایشی':token==='kv08'&&js.includes('نشانگر نزدیک مرکز شهر')?'نشانگر نزدیک مرکز شهر':token==='kv12'&&data!=='live'?'درگاه در حالت آزمایشی است':''
 return {...base,status:sign?'sample':!n?'empty':'ok',n,sign}
}
function grid(){
 const count=k=>result.filter(x=>x.status===k).length
 $('#last').textContent=checked?'آخرین بررسی • '+dt(checked):'آمادهٔ بررسی'
 $('#score').textContent=checked?fa(count('ok')+' از '+result.length+' بررسی بدون هشدار'):fa(result.length)+' بررسی در انتظار اجرا'
 $('#caption').textContent=checked?fa(count('sample')+' نشانهٔ نمونه  •  '+count('empty')+' بدون داده  •  '+count('fail')+' نیاز به بررسی'):'برای شروع، بررسی صفحات را بزنید.'
 $('#filters').innerHTML=Object.keys(legend).filter(k=>k==='all'||count(k)).map(k=>'<button data-f="'+k+'" class="'+(k===filter?'chosen':'')+'">'+legend[k]+' '+fa(k==='all'?result.length:count(k))+'</button>').join('')
 all('[data-f]').forEach(b=>b.onclick=()=>{filter=b.dataset.f;grid()})
 $('#grid').innerHTML=probes.map(([t,g,u,k,token,link,desc],i)=>{
 const x=result[i]
 if((filter!=='all'&&x.status!==filter)||!norm(t+u+k).includes(norm(q)))return ''
 return '<button class="probe" data-id="'+i+'"><div class="between"><span class="cube">'+ic(g)+'</span><small class="'+x.status+'">'+legend[x.status]+'</small></div><strong>'+t+'</strong><div class="between"><p>'+fa(S.counts[k]??'—')+' ردیف جدول</p><bdi>'+fa(x.ms==null?'—':x.ms+' ms')+'</bdi>'+ic('chevron-left')+'</div></button>'
 }).join('')||empty('نتیجه‌ای پیدا نشد')
 all('.probe').forEach(b=>b.onclick=()=>{
 const i=+b.dataset.id,[t,g,u,k,token,link,desc]=probes[i],x=result[i]
 modal(t,'<p>'+desc+'</p><div class="info28">'+[['صفحه',u],['جدول','kv_'+k],['ردیف‌های جدول',S.counts[k]],['متغیر',token||'—'],['کد پاسخ',x.code||'—'],['واحد دادهٔ اولیه',x.n??'—'],['نتیجه',legend[x.status]]].map(([a,v])=>'<div class="between">'+a+'<bdi>'+h(v??'—')+'</bdi></div>').join('')+'</div><p>'+h(x.sign||'')+'</p>'+(S.demo?'':'<div class="line"><a class="action primary" href="/admin/'+link+'">مدیریت بخش</a><a href="'+u+'" target="_blank" rel="noopener">مشاهدهٔ صفحه ↗</a></div>'))
 })
 icons()
}
const localDate=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tehran',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())
const today=()=> (new Date(localDate()+'T12:00Z').getUTCDay()+1)%7
const isOpen=d=>{
 if(d.closed.includes(localDate()))return 'تعطیل ویژه'
 const [a,b,c,e]=d.week[today()],now=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'})
 if(!d.rev&&!d.week.some(r=>r[0]))return 'تنظیم نشده'
 return (a&&a<=now&&now<b)||(c&&c<=now&&now<e)?'اکنون باز':'اکنون بسته'
}
function hours(){
 root.innerHTML=intro('ساعات کاری','برنامهٔ هفتگی و تعطیلات • به وقت تهران',S.shops.length?btn('save','check','ذخیرهٔ تقویم','primary'):'')
 if(!S.shops.length){root.innerHTML+=empty('هنوز کسب‌وکاری ثبت نشده است.');return}
 draft??=structuredClone(S.shops[sel])
 root.innerHTML+='<div class="columns"><aside class="box list28"><h2>کسب‌وکارها</h2>'+search()+'<div id="shops"></div></aside><div class="box editor"><div class="between"><div><h2>'+h(draft.name)+'</h2><p>'+h(draft.region)+'</p></div><small class="ok" id="status28"></small></div><p class="scope">'+(draft.enabled?'رزرو فعال است. این برنامه زمان‌های قابل رزرو را تغییر می‌دهد. رزروهای قبلی خودکار لغو نمی‌شوند.':'رزرو غیرفعال است. ذخیرهٔ این برنامه، رزرو را فعال نمی‌کند.')+'</p><div class="between toolbar"><b>برنامه هفتگی</b><button id="copy">کپی شنبه تا پنجشنبه</button></div><div id="week"></div><div class="between toolbar"><b>تعطیلات ویژه</b><div class="line"><input type="date" id="date28" aria-label="تاریخ میلادی"><button id="holiday">افزودن</button></div></div><p>تاریخ را به میلادی انتخاب کنید. روز تعطیل در فهرست به شمسی نمایش داده می‌شود.</p><div class="line" id="closed"></div></div></div>'
 const list=()=>{$('#shops').innerHTML=S.shops.map((x,i)=>norm(x.name+x.region).includes(norm(q))?'<button data-shop="'+i+'" class="'+(i===sel?'chosen':'')+'">'+ic('store')+'<span>'+h(x.name)+'<p>'+h(x.region)+'</p></span></button>':'').join('')||empty('موردی پیدا نشد')
 all('[data-shop]').forEach(b=>b.onclick=()=>{if(dirty&&!confirm('تغییرات ذخیره نشده کنار گذاشته شود؟'))return;sel=+b.dataset.shop;dirty=false;draft=null;hours()});icons()}
 $('#query').oninput=e=>{q=e.target.value;list()};list()
 const mark=()=>{dirty=true;$('#save').disabled=false;$('#status28').textContent=isOpen(draft)}
 const render=()=>{
 $('#status28').textContent=isOpen(draft);$('#save').disabled=!dirty
 $('#week').innerHTML=draft.week.map((w,i)=>'<div class="day28 '+(i===today()?'today':'')+'"><label><input type="checkbox" data-day="'+i+'" '+(w[0]?'checked':'')+'>'+days[i]+'</label><div>'+(w[0]?[0,...(w[2]?[2]:[])].map(j=>'<div class="slot"><input aria-label="شروع '+days[i]+'" type="time" step="900" data-time="'+i+':'+j+'" value="'+h(w[j])+'"><span>تا</span><input aria-label="پایان '+days[i]+'" type="time" step="900" data-time="'+i+':'+(j+1)+'" value="'+h(w[j+1])+'"></div>').join(''):'<p>تعطیل</p>')+'</div>'+(w[0]?'<button data-shift="'+i+'">'+(w[2]?'حذف شیفت دوم':'شیفت دوم +')+'</button>':'')+'</div>').join('')
 $('#closed').innerHTML=draft.closed.map((d,i)=>'<button data-rm="'+i+'" title="حذف تعطیلی">'+new Date(d+'T12:00Z').toLocaleDateString('fa-IR')+ic('x')+'</button>').join('')||'<p>تاریخی ثبت نشده است.</p>'
 all('[data-day]').forEach(b=>b.onchange=()=>{draft.week[b.dataset.day]=b.checked?['09:00','17:00','','']:['','','',''];mark();render()})
 all('[data-time]').forEach(b=>b.onchange=()=>{let [i,j]=b.dataset.time.split(':');draft.week[i][j]=b.value;mark()})
 all('[data-shift]').forEach(b=>b.onclick=()=>{let w=draft.week[b.dataset.shift];w.splice(2,2,...(w[2]?['','']:['18:00','22:00']));mark();render()})
 all('[data-rm]').forEach(b=>b.onclick=()=>{draft.closed.splice(+b.dataset.rm,1);mark();render()})
 icons()
 }
 $('#copy').onclick=()=>{for(let i=1;i<=5;i++)draft.week[i]=[...draft.week[0]];mark();render()}
 $('#holiday').onclick=()=>{const d=$('#date28').value;if(!d||draft.closed.includes(d))return toast('یک تاریخ جدید انتخاب کنید.');draft.closed.push(d);draft.closed.sort();mark();render()}
 $('#save').onclick=()=>work(async()=>{
 for(const [i,w] of draft.week.entries()){
  const [a,b,c,d]=w
  if(w.every(x=>!x))continue
  if(!a||!b||a>=b||((c||d)&&(!c||!d||c<b||c>=d))||w.some(t=>t&&!/:(00|15|30|45)$/.test(t)))throw Error(days[i]+' • بازه‌ها باید یک‌روزه، بدون هم‌پوشانی و با گام ۱۵ دقیقه باشند.')
 }
 if(draft.enabled&&!draft.week.some(w=>w[0]))throw Error('برای رزرو فعال دست‌کم یک روز کاری لازم است.')
 if(S.demo){draft.rev++;S.shops[sel]=structuredClone(draft)}else{const {week,closed,id,rev}=draft;Object.assign(S,await request({id,week,closed,rev}));sel=Math.max(0,S.shops.findIndex(x=>x.id===id))}
 dirty=false;draft=null;hours();toast(S.demo?'ذخیره در پیش‌نمایش':'تقویم ذخیره شد')
 })
 render()
}
function reports(){
 const rows=S.reports
 root.innerHTML=intro('گزارش‌ها و اصلاحات','درخواست‌های کاربران دربارهٔ اطلاعات کسب‌وکارها',btn('refresh28','refresh-cw','به‌روزرسانی'))+'<div class="stats28">'+Object.entries(steps).map(([k,t],i)=>'<button data-stat="'+k+'">'+ic(['inbox','clock-3','circle-check','circle-x'][i])+t+'<b>'+fa(rows.filter(x=>x.state===k).length)+'</b></button>').join('')+'</div><div class="box"><div class="between bar"><select id="state" aria-label="وضعیت"><option value="all">همه وضعیت‌ها</option>'+Object.entries(steps).map(([k,t])=>'<option value="'+k+'">'+t+'</option>').join('')+'</select>'+search()+'</div><div id="inbox"></div></div>'
 function refresh(){
 $('#state').value=filter
 all('[data-stat]').forEach(b=>b.classList.toggle('chosen',b.dataset.stat===filter))
 $('#inbox').innerHTML=rows.map((x,i)=>(filter==='all'||filter===x.state)&&norm([x.name,x.id,fa(x.id),x.body,topics[x.topic]].join(' ')).includes(norm(q))?'<button class="report28" data-report="'+i+'"><span class="cube">'+ic(x.kind==='edit'?'file-pen-line':'flag')+'</span><div><b>'+h(x.name||'بدون نام')+'</b><p>'+fa('#'+x.id)+' • '+(x.kind==='edit'?'اصلاح اطلاعات':'گزارش تخلف')+' • '+topics[x.topic]+'</p></div><p>'+dt(x.stamp)+'</p><small class="'+x.state+'">'+steps[x.state]+'</small>'+ic('chevron-left')+'</button>':'').join('')||empty('گزارشی با این مشخصات وجود ندارد.')
 all('[data-report]').forEach(b=>b.onclick=()=>{
 const x=rows[+b.dataset.report],done=['resolved','rejected'].includes(x.state)
 modal('درخواست '+fa('#'+x.id),'<div class="scope"><b>'+h(x.name||'بدون نام')+' • '+topics[x.topic]+'</b><p>کاربر '+fa('#'+x.person)+' • '+dt(x.stamp)+'</p></div><p class="body28">'+h(x.body)+'</p>'+(S.demo?'':'<div class="line"><a href="/listing/'+x.listing+'" target="_blank" rel="noopener">مشاهدهٔ صفحه ↗</a><a href="/admin/directory" target="_blank" rel="noopener">مدیریت کسب‌وکار ↗</a></div>')+(done?'<p>'+steps[x.state]+' • '+h(x.note)+'</p>':'<form><select name="decision" aria-label="نتیجه"><option value="review">در حال بررسی</option><option value="resolved">رسیدگی شد</option><option value="rejected">رد درخواست</option></select><textarea name="note" rows="3" placeholder="یادداشت مدیر و دلیل تصمیم" required maxlength="600">'+h(x.note)+'</textarea><p>ثبت نتیجه، اطلاعات کسب‌وکار را ویرایش نمی‌کند. پس از بستن، نتیجه نهایی است.</p><button class="primary">ثبت نتیجه</button></form>'))
 if(!done)$('dialog form').onsubmit=e=>{e.preventDefault();const f=e.target.elements,note=f.note.value.trim(),state=f.decision.value;if(!note)return;work(async()=>{
 if(S.demo)Object.assign(x,{note,state});else Object.assign(S,await request({id:x.id,rev:x.rev,note,state}))
 dialog.close();reports();toast('نتیجه ثبت شد')})}
 })
 icons()
 }
 $('#query').oninput=e=>{q=e.target.value;refresh()}
 $('#state').onchange=e=>{filter=e.target.value;refresh()}
 all('[data-stat]').forEach(b=>b.onclick=()=>{filter=filter===b.dataset.stat?'all':b.dataset.stat;refresh()})
 $('#refresh28').onclick=()=>work(async()=>{if(!S.demo)Object.assign(S,await request());reports();toast('فهرست به‌روز شد')})
 refresh()
}
draw(tab)
})()
