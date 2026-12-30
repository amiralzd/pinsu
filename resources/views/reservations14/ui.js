const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const stamp=Date.now(),now=()=>state.now+Math.floor((Date.now()-stamp)/1000),day=t=>Math.floor((t+12600)/86400)*86400-12600,today=day(now()),iso=t=>new Date((t+12600)*1000).toISOString().slice(0,10),date=(t,opt={year:'numeric',month:'numeric',day:'numeric'})=>new Date(t*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran',...opt}),tm=t=>new Date(t*1000).toLocaleTimeString('fa-IR',{timeZone:'Asia/Tehran',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}),num=t=>+date(t,{day:'numeric'}).replace(/[۰-۹]/g,c=>c.charCodeAt(0)%16),weekday=t=>(new Date((t+12600)*1000).getUTCDay()+1)%7,days=['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'],short=['ش','ی','د','س','چ','پ','ج'],full=t=>days[weekday(t)]+' '+date(t,{day:'numeric',month:'long'}),money=x=>x?n(x)+' تومان':'رایگان',digit=s=>s.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16)
const titles={admin:'مدیریت رزروها',owner:'نوبت‌دهی کسب‌وکار',mine:'نوبت‌های من',book:'رزرو نوبت'},labels={confirmed:'تأیید شده',pending:'در انتظار',cancelled:'لغو شده',rejected:'رد شده',done:'انجام شده',absent:'عدم حضور'},actions={create:'ثبت نوبت',move:'تغییر زمان',cancel:'لغو نوبت',confirm:'تأیید نوبت',reject:'رد درخواست',done:'انجام شد',absent:'عدم حضور',settings:'ذخیره تنظیمات'},staff=()=>['admin','owner'].includes(state.role),shop=id=>state.shops.find(x=>x.id==id),opt=(v,t)=>'<option value="'+esc(v)+'">'+esc(t)+'</option>',btn=(k,c='')=>'<button type="button" class="'+c+'" data-op="'+k+'">'+actions[k]+'</button>',chip=x=>'<span class="chip '+x.state+'">'+labels[x.state]+'</span>',pair=(l,v)=>'<div class="title"><small>'+l+'</small><b>'+esc(v)+'</b></div>'
const params=new URLSearchParams(location.search),step=86400
let selected=today,month=today,page=0,mode=params.has('pending')?'all':'day',current,busy=false,serial=0,shopId=shop(params.get('shop'))?.id||state.shops[0]?.id,expanded=false,bookInfo,closed=[]
const records=()=>state.rows.filter(x=>(staff()?(!$('#shops').value||x.listing==$('#shops').value):x.person===state.user?.id||!state.demo))
function draw(){
 const book=state.role==='book',s=shop(shopId)
 $('#crumb').textContent=staff()?'مرکز مدیریت　 /　 تقویم':'حساب کاربری'
 $('h1').textContent=book?s?.name||titles.book:titles[state.role]
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی · ':'')+(book?'انتخاب خدمت و زمان مراجعه':full(today)+' · به وقت تهران')
 $('#back').innerHTML=ic(state.demo?'repeat':'arrow-right')+(state.demo?({admin:'نمای مالک',owner:'نمای مشتری',book:'نوبت‌های من',mine:'نمای مدیر'})[state.role]:'بازگشت')
 $('#setup').hidden=!staff()||!s;$('#add').hidden=book||!s;$('#add').innerHTML=ic('plus')+(staff()?'نوبت جدید':'رزرو دوباره')
 $('#board').hidden=$('#stats').hidden=book;$('#booking').hidden=!book
 if(book){booking(null,s);icons();return}
 $('#shops').innerHTML=(state.role==='admin'?opt('','همه کسب‌وکارها'):'')+state.shops.map(x=>opt(x.id,x.name)).join('')
 $('#shops').hidden=!staff()
 if(shopId&&(state.role!=='admin'||params.has('shop')||state.shops.length===1))$('#shops').value=shopId
 $('#filter').innerHTML=opt('','همه وضعیت‌ها')+Object.entries(labels).map(([v,l])=>opt(v,l)).join('')
 if(params.has('pending'))$('#filter').value='pending'
 render()
}
function render(){
 let rows=records(),daily=rows.filter(x=>day(x.starts)===selected),active=rows.filter(x=>x.state==='confirmed'&&x.ends>now()).sort((a,b)=>a.starts-b.starts)
 $('#stats').innerHTML=[['نوبت‌های امروز',rows.filter(x=>day(x.starts)===today&&!['cancelled','rejected'].includes(x.state)).length,'calendar-days'],['تأیید شده پیش رو',active.length,'circle-check'],['انجام شده',rows.filter(x=>x.state==='done').length,'check-check'],['در انتظار تأیید',rows.filter(x=>x.state==='pending').length,'clock-3']].map(([l,x,i],j)=>'<article class="title" style="--d:'+j*60+'ms"><div><small>'+l+'</small><b>'+n(x)+'</b></div><span class="symbol">'+ic(i)+'</span></article>').join('')
 const first=month-(num(month)-1)*step,base=first-weekday(first)*step
 const dateBtn=(d,strip=false)=>{
 const mark=rows.some(x=>day(x.starts)===d&&!['cancelled','rejected'].includes(x.state))
 return '<button aria-label="'+full(d)+'" data-date="'+d+'" class="'+(mode==='day'&&d===selected?'sel ':'')+(d===today?'today ':'')+(mark?'mark ':'')+(!strip&&(d<first||date(d,{month:'long'})!==date(first,{month:'long'}))?'out':'')+'">'+(strip?'<small>'+short[weekday(d)]+'</small>':'')+n(num(d))+'</button>'}
 const mobile=matchMedia('(max-width:780px)').matches&&!expanded
 $('#calendar').classList.toggle('expanded',expanded)
 $('#calendar').innerHTML='<div class="title"><button aria-label="قبلی" data-nav="-1">'+ic('chevron-right')+'</button><button id="expand">'+date(month,{month:'long',year:'numeric'})+ic('calendar-days')+'</button><button id="today">امروز</button><button aria-label="بعدی" data-nav="1">'+ic('chevron-left')+'</button></div><div class="grid7">'+short.map(x=>'<small>'+x+'</small>').join('')+Array.from({length:42},(_,i)=>dateBtn(base+i*step)).join('')+'</div><div class="range dateStrip">'+Array.from({length:7},(_,i)=>dateBtn(selected+(i-weekday(selected))*step,true)).join('')+'</div>'
 $('#today').onclick=()=>pick(today)
 $('#expand').onclick=()=>{expanded=!expanded;render()}
 for(const b of document.querySelectorAll('[data-nav]'))b.onclick=()=>{const v=+b.dataset.nav;if(mobile)return pick(selected+7*step*v);month=first+(v<0?-1:32)*step;render()}
 let nx=active[0]
 $('#summary').innerHTML='<div class="title"><small>نزدیک‌ترین نوبت</small>'+ic('clock-3')+'</div>'+(nx?'<h2>'+full(nx.starts)+' · '+tm(nx.starts)+'</h2><p>'+esc(nx.service)+' · '+esc(staff()?nx.customer:shop(nx.listing).name)+'</p><button data-row="'+nx.id+'">مشاهده جزئیات '+ic('arrow-left')+'</button>':'<p>نوبت تأییدشده‌ای در پیش نیست.</p>')
 let q=digit($('#q').value.trim().toLowerCase()),f=$('#filter').value
 let list=(mode==='day'?daily:rows).filter(x=>(!f||x.state===f)&&[x.customer,x.phone,x.service,x.code,shop(x.listing)?.name].join(' ').toLowerCase().includes(q)).sort((a,b)=>mode==='all'?(a.ends<now())-(b.ends<now())||(a.ends<now()?b.starts-a.starts:a.starts-b.starts):a.starts-b.starts)
 document.querySelectorAll('[data-mode]').forEach(x=>x.classList.toggle('on',x.dataset.mode===mode))
 page=Math.max(0,Math.min(page,Math.ceil(list.length/9)-1))
 $('#list').innerHTML='<div class="title subline"><b>'+(mode==='day'?full(selected):'همه تاریخ‌ها')+'</b><small>'+n(list.length)+' نوبت</small></div>'+ (list.slice(page*9,page*9+9).map((x,i)=>{
 const s=shop(x.listing),title=staff()?x.customer:s.name
 return '<button class="entry" style="--d:'+i*36+'ms" data-row="'+x.id+'"><div class="hour"><b>'+tm(x.starts)+'</b><small>'+(mode==='day'?tm(x.ends):date(x.starts))+'</small></div><div class="flex person"><span class="avatar">'+esc(title[0])+'</span><div><b>'+esc(title)+'</b><small>'+esc(staff()?s.name:x.code)+'</small></div></div><div class="serviceName">'+esc(x.service)+'<small>'+n(x.minutes)+' دقیقه</small></div>'+chip(x)+ic('chevron-left')+'</button>'
 }).join('')||'<div class="empty">'+ic('calendar-search')+'<p>نوبتی در این بخش پیدا نشد.</p>'+(staff()&&shop(shopId)&&!shop(shopId).schedule.enabled?'<button data-config="'+shopId+'">تنظیم و فعال‌سازی نوبت‌دهی</button>':'<button data-mode="all">نمایش همه نوبت‌ها</button>')+'</div>')
 $('footer').hidden=list.length<=9;$('footer').innerHTML='<small>صفحه '+n(page+1)+'</small><div class="flex"><button data-go="-1" '+(!page?'disabled':'')+'>قبلی</button><button data-go="1" '+((page+1)*9>=list.length?'disabled':'')+'>بعدی</button></div>'
 icons()
}
function pick(t){selected=month=t;page=0;mode='day';render()}
function modal(title,body,wide=false){
 $('#heading').textContent=title;$('#inside').innerHTML=body;D.classList.toggle('wide',wide);$('p[role]').textContent='';if(!D.open)D.showModal();D.scrollTop=0;icons()
}
function details(x){
 current=x;const s=shop(x.listing),live=['pending','confirmed'].includes(x.state),can=staff()||x.starts>now()+s.schedule.cutoff*60
 let ops=''
 if(live){
 if(staff()&&x.state==='pending')ops+=(x.ends>now()?btn('confirm','primary'):'')+btn('reject','warning')
 if(x.starts>now()&&can&&s.active&&s.schedule.enabled)ops+=btn('move')
 if(staff()&&x.state==='confirmed'&&x.starts<=now())ops+=btn('done','primary')+btn('absent')
 if(can)ops+=btn('cancel','warning')
 }
 modal('جزئیات نوبت','<div class="info"><div class="title"><b>'+esc(s.name)+'</b>'+chip(x)+'</div>'+full(x.starts)+' · '+tm(x.starts)+' تا '+tm(x.ends)+'</div>'+pair('مراجعه‌کننده',x.customer)+pair('تلفن',x.phone)+pair('خدمت',x.service)+pair('پرداخت در محل',money(x.price))+pair('کد پیگیری',x.code)+(x.note?pair('یادداشت',x.note):'')+'<div class="actions">'+ops+'</div>'+(!can&&live?'<p>مهلت تغییر و لغو آنلاین پایان یافته است.</p>':'')+'<div class="log">'+x.history.slice().reverse().map(e=>'<p>'+actions[e.op]+' · '+esc(e.actor)+'<small>'+date(e.at)+' · '+tm(e.at)+'</small>'+(e.op==='move'?'<small>از '+date(e.from)+' '+tm(e.from)+' به '+date(e.to)+' '+tm(e.to)+'</small>':'')+esc(e.reason)+'</p>').join('')+'</div>')
}
const field=(name,label,value,attrs='')=>'<label>'+label+'<input name="'+name+'" value="'+esc(value)+'" '+attrs+'></label>'
function serviceRow(a){return '<div class="service"><input aria-label="نام خدمت" placeholder="نام خدمت" maxlength="60" required value="'+esc(a.name)+'"><input aria-label="دقیقه" type="number" min="15" max="360" step="15" required value="'+a.minutes+'"><input aria-label="قیمت به تومان" type="number" min="0" max="1000000000" required value="'+a.price+'"><button type="button" data-del="1" aria-label="حذف خدمت">×</button></div>'}
function settings(s){
 if(!s)return modal('تنظیمات','کسب‌وکار منتشرشده‌ای وجود ندارد.')
 const c=s.schedule;closed=c.closed.slice()
 modal('تنظیم نوبت‌دهی','<form id="config"><label>کسب‌وکار<select id="pickShop">'+state.shops.map(x=>opt(x.id,x.name)).join('')+'</select></label><div class="pair"><label class="flex"><input type="checkbox" name="enabled" '+(c.enabled?'checked':'')+'>پذیرش نوبت آنلاین</label><label class="flex"><input type="checkbox" name="auto" '+(c.auto?'checked':'')+'>تأیید خودکار</label></div><div class="section"><strong>خدمات، مدت به دقیقه و قیمت به تومان</strong><div id="services">'+(c.services.length?c.services:[{name:'',minutes:30,price:0}]).map(serviceRow).join('')+'</div><button id="plus" type="button">افزودن خدمت</button></div><div class="pair">'+field('capacity','ظرفیت هم‌زمان کل مجموعه',c.capacity,'type="number" min="1" max="20" required')+field('days','بازه رزرو به روز',c.days,'type="number" min="1" max="90" required')+field('notice','حداقل فاصله تا مراجعه (دقیقه)',c.notice,'type="number" min="0" max="10080" required')+field('cutoff','مهلت تغییر و لغو قبل از مراجعه (دقیقه)',c.cutoff,'type="number" min="0" max="10080" required')+'</div><div class="section"><strong>ساعت کاری به وقت تهران</strong><p class="hoursLabel">شروع و پایان نوبت اول و دوم، با فاصله‌های ۱۵ دقیقه‌ای. برای یک شیفت دو کادر آخر را خالی بگذارید.</p>'+days.map((d,i)=>'<div class="shift"><label class="flex"><input type="checkbox" '+(c.week[i][0]?'checked':'')+'>'+d+'</label>'+['شروع اول','پایان اول','شروع دوم','پایان دوم'].map((l,j)=>'<input aria-label="'+l+'" type="time" step="900" dir="ltr" value="'+esc(c.week[i][j])+'">').join('')+'</div>').join('')+'</div><div class="section"><strong>تعطیلی‌های خاص</strong><div class="flex"><input id="off" type="date" aria-label="تاریخ میلادی"><button type="button" id="addOff">افزودن</button></div><div class="days"></div></div><small>تغییر برنامه روی رزروهای قبلی اثر ندارد.</small><div class="actions"><button class="primary">ذخیره تنظیمات</button></div></form>',true)
 $('#pickShop').value=s.id;$('#pickShop').onchange=e=>settings(shop(e.target.value))
 $('#plus').onclick=()=>{if($('.service:last-child')&&$('#services').children.length>=25)return;$('#services').insertAdjacentHTML('beforeend',serviceRow({name:'',minutes:30,price:0}))}
 function paint(){$('.days').innerHTML=closed.map((d,i)=>'<button type="button" data-off="'+i+'">'+date(Date.parse(d)/1000)+' ×</button>').join('')}
 paint();$('#addOff').onclick=()=>{let d=$('#off').value;if(d&&!closed.includes(d))closed.push(d);paint()}
 $('.days').onclick=e=>{if(e.target.dataset.off!==undefined){closed.splice(+e.target.dataset.off,1);paint()}}
 $('#config').onsubmit=e=>{
  e.preventDefault();const f=e.target.elements,services=[...document.querySelectorAll('.service')].map(r=>({name:r.children[0].value.trim(),minutes:+r.children[1].value,price:+r.children[2].value}))
  const week=[...document.querySelectorAll('.shift')].map(r=>r.querySelector('[type=checkbox]').checked?[...r.querySelectorAll('[type=time]')].map(el=>el.value):['','','',''])
  if((f.enabled.checked&&(!services.length||!week.some(x=>x[0])))||week.some(([a,b,c,d])=>(a||b||c||d)&&(!a||!b||a>=b||((c||d)&&(!c||!d||c<b||c>=d)))))return error('خدمات و ساعت کاری را بررسی کنید.')
  save({op:'settings',listing:s.id,rev:c.rev,enabled:f.enabled.checked,auto:f.auto.checked,capacity:+f.capacity.value,days:+f.days.value,notice:+f.notice.value,cutoff:+f.cutoff.value,week,closed,services})
 }
}
function error(m){(D.open?$('p[role]'):$('#booking .error')||$('#toast')).textContent=m}
async function post(data){
 const res=await fetch(location.pathname,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(data)})
 const j=await res.json().catch(()=>({}))
 if(!res.ok)throw Error(({409:'اطلاعات تغییر کرده، صفحه را تازه کنید.',403:'دسترسی ندارید.',419:'نشست منقضی شد. صفحه را تازه کنید.',429:'کمی بعد دوباره تلاش کنید.'})[res.status]||Object.values(j.errors||{})[0]?.[0]||'درخواست انجام نشد. دوباره تلاش کنید.')
 return j
}
function sample(s,d,min,x){
 const c=s.schedule,w=c.week[weekday(d)],result=[]
 if(c.closed.includes(iso(d)))return []
 function time(a){return d+3600*Number(a.slice(0,2))+60*Number(a.slice(3))}
 for(let i of [0,2])if(w[i])for(let t=time(w[i]);t+min*60<=time(w[i+1]);t+=900){
 if(t<=now()+60*c.notice)continue
 let free=c.capacity
 for(let k=t;k<t+60*min;k+=900)free=Math.min(free,c.capacity-state.rows.filter(r=>r.id!==x?.id&&r.listing===s.id&&!['cancelled','rejected'].includes(r.state)&&r.starts<=k&&r.ends>k).length)
 if(free>0)result.push([t,free])
 }
 return result
}
function booking(x,s){
 ++serial
 const c=s.schedule,popup=staff()||x,choose=staff()&&!x?'<label>کسب‌وکار<select id="choose">'+state.shops.map(y=>opt(y.id,y.name)).join('')+'</select></label>':'<h2>'+esc(s.name)+'</h2>'
 const open=c.enabled&&s.active&&c.services.length
 let content='<div class="bookgrid"><section class="box">'+choose+(open?
 (x?pair('خدمت',x.service):'<label>انتخاب خدمت<select id="svc">'+c.services.map((v,i)=>opt(i,v.name)).join('')+'</select></label>')+'<div class="title"><button id="prev" aria-label="هفته قبل">'+ic('chevron-right')+'</button><b id="when"></b><button id="next" aria-label="هفته بعد">'+ic('chevron-left')+'</button></div><div class="range"></div><small>ساعت‌های آزاد به وقت تهران</small><div class="times"></div></section><form class="box" id="order"><h2>خلاصه نوبت</h2><div id="bill"></div>'+
 (x?pair('نام',x.customer):staff()?field('customer','نام و نام خانوادگی','','required maxlength="80"')+field('phone','تلفن همراه','','required inputmode="tel" dir="ltr" maxlength="11"'):state.user?pair('نام',state.user.name):'')+
 (!x&&(staff()||state.user)?'<label>یادداشت اختیاری<textarea name="note" maxlength="250"></textarea></label>':'')+'<small>مهلت تغییر و لغو تا '+n(c.cutoff)+' دقیقه پیش از نوبت</small><p class="error" role="status"></p><button class="primary" disabled>'+(x?'تغییر زمان':!staff()&&!state.user?'ورود برای رزرو':'ثبت نوبت')+'</button></form>':'<p>نوبت‌دهی آنلاین در دسترس نیست.</p>'+(staff()?'<button data-config="'+s.id+'">تنظیم نوبت‌دهی</button>':'')+'</section>')+'</div>'
 if(popup)modal(x?'تغییر زمان نوبت':'نوبت جدید',content,true)
 else $('#booking').innerHTML=content
 if($('#choose')){$('#choose').value=s.id;$('#choose').onchange=e=>booking(null,shop(e.target.value))}
 if(!open)return
 let d=today,t=0,v,req
 const root=popup?$('#inside'):$('#booking'),find=q=>root.querySelector(q),f=find('#order')
 function bill(){
 find('#bill').innerHTML=pair('مدت خدمت',n(v.minutes)+' دقیقه')+pair('تاریخ',full(d))+pair('ساعت',t?tm(t)+' تا '+tm(t+60*v.minutes):'انتخاب کنید')+pair('پرداخت در محل',money(v.price))+'<p class="info">'+(staff()||c.auto?'تأیید خودکار':'نیازمند تأیید کسب‌وکار')+'</p>'
 find('#order button').disabled=!t
 }
 async function refresh(){
 const ticket=++serial,i=+(find('#svc')?.value||0),base=today+Math.floor((d-today)/(7*step))*7*step
 v=x||c.services[i];t=0;bill();error('')
 req={listing:s.id,schedule:c.rev,day:iso(d),service:i,id:x?.id,rev:x?.rev}
 find('#when').textContent=full(d);find('#prev').disabled=base===today;find('#next').disabled=base+7*step>=today+c.days*step
 find('.range').innerHTML=Array.from({length:7},(_,i)=>base+i*step).map(a=>'<button data-d="'+a+'" class="'+(a===d?'sel':'')+'" '+(a>=today+c.days*step?'disabled':'')+'><small>'+short[weekday(a)]+'</small><b>'+n(num(a))+'</b></button>').join('')
 const box=find('.times');box.textContent='بررسی ظرفیت…'
 try{
 const slots=(state.demo?sample(s,d,v.minutes,x):(await post({...req,op:'slots'})).slots).filter(([a])=>a!==x?.starts)
 if(serial!==ticket)return
 box.innerHTML=slots.map(([a,m])=>'<button data-t="'+a+'" title="'+n(m)+' ظرفیت">'+tm(a)+'</button>').join('')||'<small style="grid-column:1/-1">زمان آزادی برای این روز وجود ندارد.</small>'
 }catch(e){if(serial===ticket)box.textContent=e.message}
 }
 find('#prev').onclick=()=>{d-=7*step;refresh()};find('#next').onclick=()=>{d=Math.min(today+(c.days-1)*step,d+7*step);refresh()}
 find('.range').onclick=e=>{let b=e.target.closest('button');if(b){d=+b.dataset.d;refresh()}}
 find('.times').onclick=e=>{let b=e.target.closest('button');if(b){find('.times .sel')?.classList.remove('sel');b.className='sel';t=+b.dataset.t;bill()}}
 if(find('#svc'))find('#svc').onchange=refresh
 f.onsubmit=e=>{
 e.preventDefault();if(!t)return
 if(!staff()&&!x&&!state.user){location.href='/login?reserve='+s.id;return}
 const a={...req,op:x?'move':'create',starts:t,note:f.elements.note?.value}
 if(staff()&&!x){a.phone=digit(f.elements.phone.value);a.customer=f.elements.customer.value.trim();if(!a.customer||!/^09[0-9]{9}$/.test(a.phone))return error('نام و شماره موبایل معتبر وارد کنید.')}
 save(a)
 }
 refresh()
}
function simulate(a){
 const s=shop(a.listing),c=s.schedule
 if(a.op==='settings'){Object.assign(c,a);return {}}
 let x=state.rows.find(y=>y.id===a.id)
 if(!x){const v=c.services[a.service];x={id:state.rows.length+1,listing:s.id,person:staff()?null:state.user.id,customer:a.customer||state.user.name,phone:a.phone||state.user.phone,note:a.note,service:v.name,minutes:v.minutes,price:v.price,history:[],code:'K-'+Date.now().toString().slice(-7),rev:0};state.rows.push(x)}
 x.history.push({op:a.op,at:now(),from:x.starts,to:a.starts,reason:a.reason,actor:staff()?'مدیریت':'مشتری'})
 if(a.starts){x.starts=a.starts;x.ends=x.starts+x.minutes*60;x.state=staff()||c.auto?'confirmed':'pending'}
 else x.state={confirm:'confirmed',cancel:'cancelled',reject:'rejected',done:'done',absent:'absent'}[a.op]
 x.rev++;return x
}
async function save(a){
 if(busy)return
 busy=true
 const parent=D.open?$('#inside'):$('#booking');parent.inert=true
 try{
 const res=state.demo?simulate(a):await post(a)
 D.close();shopId=a.listing
 if(state.role==='book'){
 modal('نوبت ثبت شد','<div class="info">'+labels[res.state]+'</div>'+pair('کد پیگیری',res.code)+pair('زمان',full(a.starts)+' · '+tm(a.starts))+'<div class="actions"><button id="mine" class="primary">نوبت‌های من</button></div>')
 $('#mine').onclick=()=>state.demo?switchRole('mine'):location.assign('/account/reservations')
 booking(null,shop(shopId));icons();return
 }
 if(!state.demo){location.search='?shop='+shopId+(res.code?'&focus='+res.code:'');return}
 if(a.starts)selected=month=day(a.starts)
 draw();if(res.code)details(res)
 else{$('#toast').hidden=false;$('#toast').textContent='برنامه ذخیره شد';setTimeout(()=>$('#toast').hidden=true,2400)}
 }catch(e){error(e.message)}finally{busy=false;parent.inert=false}
}
function switchRole(role){D.close();state.role=role;mode=role==='mine'?'all':'day';page=0;$('#q').value='';$('#booking').innerHTML='';draw()}
$('#back').onclick=()=>state.demo?switchRole(({admin:'owner',owner:'book',book:'mine',mine:'admin'})[state.role]):location.assign(({admin:'/admin',owner:'/account?panel=owner',mine:'/account',book:'/listing/'+shopId})[state.role])
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#setup').onclick=()=>settings(shop(shopId))
$('#add').onclick=()=>staff()?booking(null,shop(shopId)):state.demo?switchRole('book'):location.assign('/reserve/'+shopId)
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#shops').onchange=e=>{shopId=shop(e.target.value)?.id||state.shops[0]?.id;page=0;render()}
$('#filter').onchange=()=>{page=0;render()}
$('#q').oninput=()=>{page=0;mode='all';render()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const k=b.dataset
 if(k.mode){page=0;mode=k.mode;render()}
 if(k.date)pick(+k.date)
 if(k.go){page+=+k.go;render()}
 if(k.row)details(state.rows.find(x=>x.id==k.row))
 if(k.config)settings(shop(k.config)||shop(shopId))
 if(k.del!==undefined)b.closest('.service').remove()
 if(k.op){
 let x=current,op=k.op
 if(op==='move')return booking(x,shop(x.listing))
 modal(actions[op],'<p>'+esc(x.customer)+' · '+full(x.starts)+' · '+tm(x.starts)+'</p>'+(['cancel','reject'].includes(op)?'<label>دلیل<textarea id="reason" maxlength="200"></textarea></label>':'')+'<div class="actions"><button id="yes" class="primary">'+actions[op]+'</button></div>')
 $('#yes').onclick=()=>{let reason=$('#reason')?.value.trim();if($('#reason')&&!reason)return error('دلیل را وارد کنید.');save({listing:x.listing,id:x.id,rev:x.rev,op,reason})}
 }
})
matchMedia('(max-width:780px)').onchange=()=>{if(state.role!=='book')render()}
if(state.role==='mine')mode='all'
const focusRow=state.rows.find(x=>x.code===params.get('focus'))
if(focusRow)selected=month=day(focusRow.starts)
draw()
if(focusRow)details(focusRow)
