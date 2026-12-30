const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),dt=t=>new Date(t*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'}),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),money=x=>n(x)+' تومان',names=['سیلور','گلد','الماس'],kinds={sale:'ثبت اولیه',renew:'تمدید آزمایشی',grant:'هدیه مدیر',rate:'تغییر تعرفه'},statuses=['فعال','تا ۷ روز دیگر','منقضی','غیرفعال'],D=$('dialog'),F=$('form')
let period=1,tab=0,page=0,busy=false,action,idx,months=1
const left=r=>Math.ceil((r.expires-state.now)/86400),status=r=>r.state!=='published'||r.status!=='active'||r.role!=='owner'?3:left(r)<=0?2:left(r)<=7?1:0
function draw(){
 const member=state.member
 $('#crumb').textContent=member?'حساب کسب‌وکار':'مرکز مدیریت   /   مالی'
 $('h1').textContent=member?'اشتراک‌های من':'پلن‌ها و اشتراک‌ها'
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی   ·   ':'')+(member?'اعتبار و رسیدهای کسب‌وکارهای تأییدشده':'مدیریت تعرفه‌ها، فروش و تمدید اعتبار کسب‌وکارها')
 $('#back').innerHTML=ic(state.demo?'repeat':member?'user':'layout-dashboard')+(state.demo?(member?'نمای مدیر':'نمای مالک'):member?'حساب من':'پیشخوان')
 $('#period').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.m===period))
 $('#cards').innerHTML=state.plans.map((p,i)=>{
 let count=state.rows.filter(x=>x.tier===i&&status(x)<2).length
 return '<article class="plan p'+i+'" style="--d:'+i*65+'ms"><div class="orb"><i></i></div><div class="flex"><span class="seal">'+ic(['medal','crown','gem'][i])+'</span><div><h2>'+names[i]+'</h2><small lang="en">'+['SILVER','GOLD','DIAMOND'][i]+'</small></div></div><div class="price"><b>'+n(period===1?p.monthly:p.annual)+'</b> تومان / '+(period===1?'ماه':'سال')+'</div><small>تخفیف سالانه '+n(Math.round(1000*(1-p.annual/(p.monthly*12)))/10)+'٪　·　'+(p.sale?'فروش باز':'فروش بسته')+'　·　'+(p.renew?'تمدید باز':'تمدید بسته')+'</small><div class="title"><span><b>'+n(count)+'</b> اشتراک فعال</span>'+(member?'<small>'+money(period===1?p.annual:p.monthly)+(period===1?' سالانه':' ماهانه')+'</small>':'<button data-edit="'+i+'">'+ic('pencil')+'ویرایش تعرفه</button>')+'</div></article>'
 }).join('')
 $('#tabs').innerHTML=['اشتراک‌ها','سوابق مالی',...(member?[]:['تغییر تعرفه‌ها'])].map((s,i)=>'<button data-tab="'+i+'" class="'+(tab===i?'on':'')+'">'+s+'</button>').join('')
 $('#filter').hidden=tab===2
 $('#filter').innerHTML='<option value="">'+(tab?'همه عملیات':'همه وضعیت‌ها')+'</option>'+(tab?['sale','renew','grant'].map(t=>'<option value="'+t+'">'+kinds[t]+'</option>'):statuses.map((s,i)=>'<option value="'+i+'">'+s+'</option>')).join('')
 $('#q').placeholder=tab===2?'جست‌وجو در تغییرات':tab?'نام کسب‌وکار یا رسید':'نام کسب‌وکار یا مالک'
 render()
}
function render(){
 let events=state.events.filter(e=>tab===2?e.kind==='rate':e.kind!=='rate')
 const get=e=>state.rows.find(x=>x.id===e.listing)
 const arr=(tab?events:state.rows).filter(x=>{let r=tab?get(x):x
 return (!$('#tier').value||x.tier==$('#tier').value)&&(!$('#filter').value||(tab?x.kind:status(x))==$('#filter').value)&&[r?.name,x.business,r?.owner,x.receipt,x.actor,x.detail].join(' ').toLowerCase().includes($('#q').value.trim().toLowerCase())})
 const head=tab===2?['مدیر','طرح','تاریخ','عملیات','شرح']:tab?['عملیات','طرح','مبلغ','تاریخ','رسید']:['کسب‌وکار و مالک','طرح','پایان اعتبار','وضعیت','مدیریت']
 page=Math.max(0,Math.min(page,Math.ceil(arr.length/8)-1))
 $('#list').innerHTML=arr.length?'<div class="line head">'+head.map(s=>'<div>'+s+'</div>').join('')+'</div>'+arr.slice(page*8,page*8+8).map((x,i)=>{
 let r=tab?get(x):x,p=state.plans[x.tier],st=r?status(r):0
 let cols=tab?[tab===2?esc(x.actor):'<b>'+esc(r?.name||x.business||'پرونده '+n(x.listing))+'</b><small>'+kinds[x.kind]+' · '+n(x.months)+' ماه</small>',names[x.tier],tab===2?dt(x.stamp):money(x.amount),tab===2?kinds.rate:dt(x.stamp),'<button data-event="'+x.id+'">'+(tab===2?'جزئیات':'مشاهده')+'</button>']:['<div class="flex"><span class="logo">'+ic('store')+'</span><div><b>'+esc(x.name)+'</b><small>'+esc(x.owner)+'</small></div></div>',names[x.tier],dt(x.expires)+'<small>'+(left(x)>0?n(left(x))+' روز مانده':'پایان اعتبار')+'</small>','<span class="chip s'+st+'">'+statuses[st]+'</span>','<button data-renew="'+x.id+'" '+(!p.renew||st===3?'disabled':'')+'>'+(!p.renew?'تمدید بسته':st===3?'غیرفعال':state.member?'تمدید':'تمدید هدیه')+'</button>']
 return '<div class="line" style="--d:'+i*32+'ms">'+cols.map(c=>'<div>'+c+'</div>').join('')+'</div>'
 }).join(''):''
 $('footer').innerHTML='<small>'+n(arr.length)+' مورد</small><div class="flex"><button data-go="-1" '+(!page?'disabled':'')+'>قبلی</button>'+n(page+1)+'<button data-go="1" '+((page+1)*8>=arr.length?'disabled':'')+'>بعدی</button></div>'
 icons()
}
function openBox(title,body,ok){
 $('#inside').innerHTML='<h2>'+title+'</h2>'+body
 $('p[role]').textContent='';$('#ok').hidden=!ok;$('#ok').style.display=ok?'flex':'none';$('#ok').textContent=ok||''
 $('[data-close]').textContent=ok?'انصراف':'بستن'
 D.showModal();icons()
}
const parse=s=>Number(s.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16).replace(/[,٬ ]/g,''))
function edit(i){
 action='edit';idx=i;const p=state.plans[i]
 openBox('تعرفه طرح '+names[i],'<small>قیمت‌ها به تومان هستند و روی خریدهای قبلی اثر ندارند.</small><label>قیمت یک ماه<input name="monthly" dir="ltr" inputmode="numeric" required value="'+p.monthly+'"></label><label>قیمت یک سال<input name="annual" dir="ltr" inputmode="numeric" required value="'+p.annual+'"></label><div class="info"></div><label class="flex"><input type="checkbox" name="sale" '+(p.sale?'checked':'')+'>فروش به مشتری جدید</label><label class="flex"><input type="checkbox" name="renew" '+(p.renew?'checked':'')+'>تمدید اشتراک‌های قبلی</label>','ذخیره تعرفه')
 F.oninput=()=>{let m=parse(F.monthly.value),a=parse(F.annual.value);$('.info').textContent=valid(m,a)?'صرفه‌جویی سالانه '+money(m*12-a):'مبلغ سالانه باید بین یک تا دوازده برابر ماهانه باشد. حداقل ماهانه ۱٬۰۰۰ و حداکثر ۱۰۰ میلیون تومان است.'};F.oninput()
}
function valid(m,a){return Number.isInteger(m)&&Number.isInteger(a)&&m>=1000&&m<=1e8&&a>=m&&a<=m*12}
const row=()=>state.rows.find(x=>x.id===idx)
function extend(id){
 action='renew';idx=id;let r=row();months=period
 openBox(state.member?'تمدید اشتراک':'تمدید هدیه مدیر','<p>'+esc(r.name)+' · '+names[r.tier]+'</p><div class="seg" style="margin-top:15px"><button type="button" data-term="1">یک ماه</button><button type="button" data-term="12">یک سال</button></div><div class="info"></div>'+(state.member?'<small>پرداخت آزمایشی است و پولی کسر نمی‌شود.</small>':'<label>دلیل اعطای اعتبار<input name="note" maxlength="200" required></label>')+'<label class="flex"><input type="checkbox" required name="confirm">مدت و مبلغ را بررسی کردم</label>',state.member?'پرداخت آزمایشی':'اعطای اعتبار')
 update()
}
function until(r){
 let d=new Date(Math.max(state.now,r.expires)*1000+12600000),a=d.getUTCDate();d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+months);let t=new Date(d);t.setUTCMonth(t.getUTCMonth()+1,0);d.setUTCDate(Math.min(a,t.getUTCDate()));return d.getTime()/1000-12600
}
function update(){
 let r=row(),p=state.plans[r.tier];D.querySelectorAll('[data-term]').forEach(b=>b.classList.toggle('on',+b.dataset.term===months));F.confirm.checked=false
 $('.info').innerHTML='تاریخ شروع　'+dt(Math.max(state.now,r.expires))+'<br>پایان جدید　'+dt(until(r))+'<br><b>مبلغ　'+money(state.member?(months===1?p.monthly:p.annual):0)+'</b>'
}
function closeBox(){D.close();F.oninput=null;action=''}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#back').onclick=()=>{if(!state.demo){location.href=state.member?'/account':'/admin';return}state.member=!state.member;tab=page=0;$('#q').value=$('#tier').value='';draw()}
D.oncancel=e=>{if(busy)e.preventDefault();else F.oninput=null}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;const d=b.dataset
 if('close'in d)closeBox()
 if(d.edit)edit(+d.edit)
 if(d.m){period=+d.m;draw()}
 if(d.tab){tab=+d.tab;page=0;$('#q').value='';draw()}
 if(d.go){page+=+d.go;render()}
 if(d.renew)extend(+d.renew)
 if(d.term){months=+d.term;update()}
 if(d.event){let x=state.events.find(x=>x.id==d.event)
 action='';openBox(kinds[x.kind]+' · '+names[x.tier],'<div class="info">'+(x.kind==='rate'?'ماهانه / سالانه به تومان<br>':money(x.amount)+' · '+n(x.months)+' ماه<br>')+esc(state.member&&x.kind==='grant'?'هدیه مدیر':x.detail)+'<br>'+dt(x.stamp)+(x.until?'<br>اعتبار تا '+dt(x.until):'')+'</div><bdi>'+esc(x.receipt)+'</bdi>')}
}
for(let e of document.querySelectorAll('#bar input,#bar select'))e.oninput=()=>{page=0;render()}
F.onsubmit=async e=>{
 e.preventDefault();if(!action||busy)return
 const editing=action==='edit',r=editing?null:row(),tier=editing?idx:r.tier,p=state.plans[tier],rev=p.rev
 const v=editing?{op:'price',tier,rev,monthly:parse(F.monthly.value),annual:parse(F.annual.value),sale:F.sale.checked,renew:F.renew.checked}:{op:'extend',id:idx,months,rev,version:r.version,note:F.note?.value.trim(),confirm:F.confirm.checked}
 busy=true;$('#ok').disabled=true
 try{
 if(editing&&!valid(v.monthly,v.annual))throw Error('مبلغ ماهانه و سالانه را بررسی کنید.')
 if(!editing&&!state.member&&!v.note)throw Error('دلیل تمدید را بنویسید.')
 if(!state.demo){
 let res=await fetch(location.pathname,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(v)})
 let j=await res.json().catch(()=>({}));if(!res.ok)throw Error(j.errors?.person?.[0]||'اطلاعات یا نشست تغییر کرده است. صفحه را تازه کنید.')
 try{sessionStorage.setItem('kb11notice',editing?'تعرفه با موفقیت ذخیره شد':'اعتبار تا '+dt(j.until)+' تمدید شد · '+j.code)}catch{}location.reload();return
 }
 let ev={id:Date.now(),tier,stamp:state.now,actor:'مدیر نمونه',receipt:'KB-'+Date.now().toString(36),amount:0,months:0}
 if(editing){ev.kind='rate';ev.detail=money(p.monthly)+' / '+money(p.annual)+' ← '+money(v.monthly)+' / '+money(v.annual);Object.assign(p,v,{rev:rev+1})}
 else{ev.kind=state.member?'renew':'grant';ev.listing=idx;ev.months=months;ev.detail=v.note||'پرداخت آزمایشی';ev.amount=state.member?(months===1?p.monthly:p.annual):0;ev.until=r.expires=until(r);r.version++}
 state.events.unshift(ev);closeBox();draw();$('#toast').textContent=editing?'تعرفه نمونه ذخیره شد':'اعتبار تا '+dt(r.expires)+' تمدید شد';$('#toast').hidden=false;setTimeout(()=>$('#toast').hidden=true,2400)
 }catch(err){$('p[role]').textContent=err.message}finally{busy=false;$('#ok').disabled=false}
}
draw()

if(!state.demo)try{const notice=sessionStorage.getItem('kb11notice');sessionStorage.removeItem('kb11notice');if(notice){$('#toast').textContent=notice;$('#toast').hidden=false;setTimeout(()=>$('#toast').hidden=true,5000)}}catch{}
