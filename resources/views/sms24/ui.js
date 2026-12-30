const $=s=>document.querySelector(s),names={otp:'کد تأیید',booking:'یادآوری نوبت',expiry:'انقضای اشتراک',test:'پیام تست'},labels={demo:'آزمایشی',accepted:'پذیرش درگاه',failed:'ناموفق',unknown:'نامشخص',pending:'در حال ارسال'}
const n=x=>Number(x).toLocaleString('fa-IR'),date=x=>new Date(x*1000).toLocaleString('fa-IR',{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tehran'})
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const options=(all,obj)=>'<option value="">'+all+'</option>'+Object.entries(obj).map(([v,t])=>'<option value="'+v+'">'+t+'</option>').join('')
$('#type').innerHTML=options('همه پیام‌ها',names);$('#status').innerHTML=options('همه وضعیت‌ها',labels)
let limit=8,op,key,busy=false,timer
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3600)}
const list=()=>state.rows.filter(x=>(!$('#type').value||x.kind===$('#type').value)&&(!$('#status').value||x.state===$('#status').value))
function rows(){
 const a=list()
 $('#metrics').innerHTML=[['','کل درخواست‌ها'],['accepted','پذیرش درگاه'],['demo','آزمایشی'],['failed','ناموفق']].map(([k,t])=>'<div>'+t+'<b>'+n(a.filter(x=>!k||x.state===k).length)+'</b></div>').join('')
 $('#count').textContent=n(a.length)+' مورد'
 $('#rows').innerHTML=a.slice(0,limit).map(x=>'<div class="row"><strong>'+names[x.kind]+'</strong><bdi dir="ltr">'+esc(x.recipient)+'</bdi><small>'+date(x.stamp)+'</small><span class="pill '+esc(x.state)+'">'+labels[x.state]+'</span><small>'+esc(x.result||'')+'</small></div>').join('')||'<p class="hint">پیامی با این مشخصات ثبت نشده است.</p>'
 $('#more').hidden=a.length<=limit;$('#csv').disabled=!a.length
}
$('#type').onchange=$('#status').onchange=()=>{limit=8;rows()};$('#more').onclick=()=>{limit+=12;rows()}
$('#csv').onclick=()=>{
 const a=document.createElement('a'),data=[['پیام','گیرنده','زمان تهران','وضعیت','شناسه یا خطا'],...list().map(x=>[names[x.kind],x.recipient,new Date(x.stamp*1000).toLocaleString('fa-IR',{timeZone:'Asia/Tehran'}),labels[x.state],x.result||''])]
 a.href=URL.createObjectURL(new Blob(['\ufeff'+data.map(row=>row.map(x=>'"'+String(x).replaceAll('"','""')+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Pinsu-sms.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)
}
function render(){
 const c=state.cfg
 $('#mode').textContent=state.demo?'پیش‌نمایش • داده‌های نمونه':c.live?'ارسال واقعی • کاوه‌نگار':'حالت آزمایشی • بدون هزینه'
 $('#cards').innerHTML=[['otp','shield-check','ورود، ثبت‌نام و بازیابی','#edeaff','#6450d9'],['booking','calendar-clock',n(c.hours)+' ساعت پیش از نوبت','#e1faf5','#0b907f'],['expiry','hourglass',n(c.days)+' روز پیش از پایان','#fff2dd','#c77c13']].map(([k,icon,desc,bg,t],i)=>'<article style="--d:'+i*.07+'s;--bg:'+bg+';--t:'+t+'"><div class="line"><span class="tile"><i data-lucide="'+icon+'"></i></span>'+(c[k+'On']?'<span class="pill">فعال</span>':'<span class="pill off">متوقف</span>')+'</div><h3>'+names[k]+'</h3><p>'+desc+'</p><button data-k="'+k+'">ویرایش قالب <i data-lucide="chevron-left"></i></button></article>').join('')
 rows();window.lucide?.createIcons()
}
const modal=$('dialog')
function openBox(action,k){
 op=action;key=k;const c=state.cfg
 $('#error').textContent='';$('#title').textContent=k?names[k]:{settings:'تنظیمات کاوه‌نگار',test:'ارسال پیام تست',run:'بررسی یادآوری‌ها'}[op]
 $('#submit').textContent=({test:c.live?'ارسال واقعی':'ثبت تست آزمایشی',run:c.live?'ارسال یادآوری‌ها':'شبیه‌سازی یادآوری‌ها'})[op]||'ذخیره تغییرات'
 let html=''
 if(k){
 const time=k==='booking'?'hours':'days'
 html='<label><input id="on" type="checkbox" '+(c[k+'On']?'checked':'')+'> فعال بودن این پیام</label>'+(k==='otp'?'':'<label for="lead">'+(k==='booking'?'چند ساعت قبل؟ (۱ تا ۷۲)':'چند روز قبل؟ (۱ تا ۳۰)')+'</label><input required id="lead" min="1" max="'+(k==='booking'?72:30)+'" type="number" value="'+c[time]+'">')+'<label for="text">متن پیام</label><textarea id="text" required maxlength="350">'+esc(c[k])+'</textarea><p>متغیرهای ضروری <bdi dir="ltr">'+(k==='otp'?'{code}':'{name} و {time}')+'</bdi></p><div id="sample"></div><p id="len"></p>'
 }else if(op==='settings'){
 html='<p>'+(state.demo?'در پیش‌نمایش فقط شبیه‌سازی فعال است. اطلاعات واقعی وارد نکنید.':'کلید به‌صورت رمزگذاری‌شده ذخیره می‌شود. از خط مجاز برای ارسال عادی استفاده کنید.')+'</p><label for="api">کلید API</label><input type="password" dir="ltr" id="api" autocomplete="off" '+(state.demo?'disabled':'')+' placeholder="'+(c.linked?'برای حفظ کلید قبلی خالی بگذارید':'API Key')+'"><label for="line">شماره خط ارسال</label><input id="line" dir="ltr" inputmode="numeric" pattern="[0-9]{3,20}" value="'+esc(c.sender)+'"><label><input type="checkbox" id="live" '+(c.live?'checked ':'')+(state.demo?'disabled':'')+'> فعال‌سازی ارسال واقعی</label><p>پس از فعال‌سازی، کدهای تأیید و یادآوری‌های فعال از اعتبار پنل شما مصرف می‌کنند.</p>'
 }else if(op==='test')html='<label for="phone">شماره موبایل گیرنده</label><input required autocomplete="off" dir="ltr" id="phone" inputmode="numeric" pattern="09[0-9]{9}" placeholder="09xxxxxxxxx"><div id="sample">پیام آزمایشی پینسو</div>'
 else html='<p>نوبت‌های تأییدشده و اشتراک‌های نزدیک به پایان در بازه تعیین‌شده بررسی می‌شوند. هر بار حداکثر ۳۰ پیام جدید پردازش می‌شود. برای اجرای خودکار، زمان‌بند لاراول باید فعال باشد.</p>'
 if(['test','run'].includes(op))html+='<p>'+(state.demo?'فقط شبیه‌سازی با داده‌های نمونه':c.live?'ارسال واقعی و هزینه‌دار است.':'هیچ پیامکی ارسال نمی‌شود.')+'</p>'
 $('#fields').innerHTML=html
 if(k){$('#text').oninput=()=>{let s=$('#text').value;$('#sample').textContent=s.replaceAll('{code}','۱۲۳۴').replaceAll('{name}','کافه باران').replaceAll('{time}','۱۴۰۵/۱۰/۱۲ ساعت ۱۷');$('#len').textContent=n(s.length)+' از ۳۵۰ نویسه'};$('#text').oninput()}
 modal.showModal()
}
$('#cards').onclick=e=>{let k=e.target.closest('button')?.dataset.k;if(k)openBox('save',k)}
for(const k of ['settings','test','run'])$('#'+k).onclick=()=>openBox(k)
$('#close').onclick=()=>modal.close()
modal.oncancel=e=>{if(busy)e.preventDefault()};modal.onclose=()=>$('#fields').replaceChildren()
$('form').onsubmit=async e=>{
 e.preventDefault();if(busy)return
 const c={...state.cfg},len=state.rows[0],data={op:op==='settings'?'save':op,live:c.live}
 try{
 if(key){
 c[key]=$('#text').value.trim();c[key+'On']=$('#on').checked
 const tokens=key==='otp'?['{code}']:['{name}','{time}']
 if(tokens.some(t=>!c[key].includes(t))||/[{}]/.test(tokens.reduce((s,t)=>s.replaceAll(t,''),c[key])))throw Error('متغیرهای ضروری قالب را بررسی کنید.')
 if(key!=='otp')c[key==='booking'?'hours':'days']=Number($('#lead').value)
 }else if(op==='settings'){
 c.sender=$('#line').value;c.live=$('#live').checked
 if(!state.demo)data.key=$('#api').value.trim()
 if(c.live&&!state.cfg.live&&!confirm('ارسال هزینه‌دار برای پیام‌های فعال روشن شود؟'))return
 }else if(op==='test')data.phone=$('#phone').value
 if(data.op==='save')Object.assign(data,c)
 busy=true;$('#submit').disabled=$('#close').disabled=true
 if(state.demo){
 state.cfg=c
 if(op==='test'||(op==='run'&&!state.ran)){state.rows.unshift({kind:op==='test'?'test':'booking',recipient:data.phone?data.phone.slice(0,4)+'***'+data.phone.slice(-4):'0911***4567',stamp:Date.now()/1000,state:'demo'});if(op==='run')state.ran=true}
 }else{
 const r=await fetch('/admin/sms',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(data)})
 if(!r.ok)throw Error(({401:'دوباره وارد شوید.',419:'صفحه را تازه کنید.',409:'تنظیمات تغییر کرده است. صفحه را تازه کنید.',429:'کمی صبر کنید.'})[r.status]||(r.status===422?'فیلدها، کلید و خط ارسال را بررسی کنید.':'درخواست انجام نشد. گزارش را بررسی کنید.'))
 state=await r.json()
 }
 modal.close();$('#type').value=$('#status').value='';render()
 toast(data.op==='save'?(state.demo?'در پیش‌نمایش ذخیره شد':'تغییرات ذخیره شد'):op==='run'&&state.rows[0]?.stamp===len?.stamp?'مورد جدیدی پیدا نشد':'وضعیت درخواست در گزارش ثبت شد')
 }catch(ex){$('#error').textContent=ex.message}finally{busy=false;$('#submit').disabled=$('#close').disabled=false}
}
render()
