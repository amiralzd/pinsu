const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';'),ic=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),fa=n=>n.toLocaleString('fa-IR'),date=t=>t?new Date(t*1000).toLocaleDateString('fa-IR'):'بدون ورود',norm=s=>String(s).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[\s‌-]/g,'').toLowerCase()
const roles={member:'کاربر عادی',owner:'صاحب کسب‌وکار',pending:'در انتظار بررسی',rejected:'مالکیت رد شده'},statuses={active:'فعال',suspended:'معلق',archived:'بایگانی'},dlg=$('dialog'),city=x=>state.cities[x.city]?.[0]||(x.city?'شهر غیرفعال':'—'),avatar=x=>'<span class="avatar tone'+x.id%5+'">'+esc(x.name.split(/\s+/).slice(0,2).map(s=>s[0]).join('‌'))+'</span>',pill=x=>'<span class="pill '+x.status+'">'+statuses[x.status]+'</span>',btn=(a,t,i='',cls='')=>'<button type="button" class="'+cls+'" data-a="'+a+'">'+(i?ic(i):'')+t+'</button>',opts=(o,k)=>Object.entries(o).map(([v,n])=>'<option value="'+esc(v)+'" '+(k===v?'selected':'')+'>'+esc(n)+'</option>').join('')
let page=1,group='all',current=null,tab='info',busy=false,timer,logs={},view=0
const groups={all:['همه کاربران','users',x=>true],owner:['صاحبان کسب‌وکار','store',x=>x.role==='owner'&&x.status!=='archived'],pending:['درخواست مالکیت','clock-3',x=>x.role==='pending'&&x.status==='active'],suspended:['حساب‌های معلق','user-round-x',x=>x.status==='suspended']}
function toast(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3200)}
function reset(){group='all';page=1;for(const k of ['q','roleFilter','statusFilter','cityFilter'])$('#'+k).value='';$('#sort').value='joined'}
function draw(keep=false){
 $('#stats').innerHTML=Object.entries(groups).map(([k,[t,i,f]],j)=>'<button data-group="'+k+'" style="--i:'+j+'" class="'+(k===group?'selected':'')+'"><span class="ico tone'+[3,1,2,0][j]+'">'+ic(i)+'</span><span>'+t+'<b>'+fa(state.rows.filter(f).length)+'</b></span></button>').join('')
 const q=norm($('#q').value),sort=$('#sort').value,f=['role','status','city'].filter(k=>$('#'+k+'Filter').value)
 $('#total').textContent=f.length?fa(f.length):''
 const data=state.rows.filter(x=>groups[group][2](x)&&f.every(k=>x[k]===$('#'+k+'Filter').value)&&norm([x.name,x.phone,x.business||'',x.id,city(x)].join(' ')).includes(q)).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'fa'):b[sort]-a[sort]||b.id-a.id)
 const count=Math.max(1,Math.ceil(data.length/8));page=Math.min(page,count)
 const lo=(page-1)*8,list=data.slice(lo,lo+8)
 if(!keep||!current)current=list[0]
 if(!keep)tab='info'
 $('#rows').innerHTML=list.map((x,j)=>'<button style="--i:'+j+'" class="line '+(current?.id===x.id?'sel':'')+'" data-id="'+x.id+'"><span class="person">'+avatar(x)+'<span><b>'+esc(x.name)+'</b><bdi dir="ltr">'+esc(x.phone)+'</bdi></span></span><span>'+roles[x.role]+(x.business?'<small>'+esc(x.business)+'</small>':'')+'</span><span>'+esc(city(x))+'</span>'+pill(x)+ic('chevron-left')+'</button>').join('')||'<div class="empty">'+(state.rows.length?'حسابی با این مشخصات پیدا نشد.'+btn('reset','پاک کردن فیلترها'):'هنوز حسابی ثبت نشده است.'+btn('new','افزودن اولین کاربر','plus','primary'))+'</div>'
 $('#range').textContent=data.length?fa(lo+1)+' تا '+fa(lo+list.length)+' از '+fa(data.length)+' نفر':'۰ نفر'
 $('#page').textContent=fa(page)+' / '+fa(count);$('[data-a=prev]').disabled=page===1;$('[data-a=next]').disabled=page>=count
 detail();icons()
}
function row(icon,label,value){return '<div class="data">'+ic(icon)+label+'<strong>'+esc(value)+'</strong></div>'}
async function detail(){
 const x=current,id=++view
 if(!x){$('#detail').innerHTML='<div class="empty">'+ic('contact')+'<p>با انتخاب یک حساب، مشخصات آن را اینجا می‌بینید.</p></div>';return}
 let info=row('badge','نوع حساب',roles[x.role])+(x.business?row('store','کسب‌وکار',x.business):'')+row('map-pin','شهر',state.cities[x.city]?.join('، ')||city(x))+row('calendar-days','عضویت',date(x.joined))+row('clock-3','آخرین ورود',date(x.seen))
 if(x.reason)info+='<div class="notice alert">'+esc(x.reason)+'</div>'
 if(x.note)info+='<div class="notice"><b>یادداشت مدیر</b><br>'+esc(x.note)+'</div>'
 if(x.role==='pending'&&x.status==='active')info+='<div class="actions">'+btn('approve','تأیید مالکیت','badge-check','primary')+btn('reject','رد درخواست','x','outline danger')+'</div>'
 info+='<div class="actions">'+btn('edit','ویرایش حساب','pencil','outline')+(x.status==='active'?btn('suspend','تعلیق','pause-circle','danger'):btn('activate','فعال‌سازی','check','primary'))+'</div><div class="tools">'+btn('revoke','خروج از دستگاه‌ها','log-out')+(x.status!=='archived'?btn('archive','بایگانی','archive'):'')+'</div>'
 $('#detail').innerHTML='<div class="cover">'+pill(x)+'<small dir="ltr">#'+fa(x.id)+'</small>'+avatar(x)+'<h2>'+esc(x.name)+'</h2><bdi dir="ltr">'+esc(x.phone)+'</bdi></div><div class="content"><div class="tabs">'+btn('info','مشخصات','contact',tab==='info'?'chosen':'')+btn('history','تاریخچه','history',tab==='history'?'chosen':'')+'</div>'+(tab==='info'?info:'<div class="history">در حال دریافت…</div>')+'</div>';icons()
 if(tab==='history')try{
 const h=state.demo?[...(logs[x.id]||[]),...(x.seen?[{event:'ورود',stamp:x.seen,actor:'کاربر'}]:[]),{event:'ایجاد حساب',stamp:x.joined,actor:'نمونه'}]:(await post({op:'history',id:x.id})).log
 if(view===id)$('.history').innerHTML=h.map(l=>'<div class="log">'+esc(l.event)+'<small>'+esc(l.actor)+' • '+date(l.stamp)+'، '+new Date(l.stamp*1000).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})+'</small></div>').join('')||'بدون رویداد'
 }catch(e){if(view===id)$('.history').textContent=e.message}
}
function openForm(action){
 const x=action==='new'?{role:'member',status:'active'}:current
 const titles={new:'کاربر جدید',edit:'ویرایش حساب',approve:'تأیید مالکیت',reject:'رد درخواست',suspend:'تعلیق حساب',archive:'بایگانی حساب',activate:'فعال‌سازی حساب',revoke:'خروج از همه دستگاه‌ها'}
 const edit=['edit','new'].includes(action),reason=['suspend','reject','archive'].includes(action)
 const input=(k,t,extra='')=>'<label>'+t+'<input name="'+k+'" value="'+esc(x[k])+'" '+extra+'></label>'
 let body=edit?'<div class="pair">'+input('name','نام و نام خانوادگی','required minlength="2" maxlength="48"')+input('phone','شماره موبایل','required dir="ltr" inputmode="tel" maxlength="16"')+'</div><div class="pair"><label>نوع حساب<select name="role">'+opts(roles,x.role)+'</select></label><label>وضعیت<select name="status">'+opts(statuses,x.status)+'</select></label></div>'+input('business','نام کسب‌وکار','maxlength="100"')+'<label>شهر و استان<input id="cityName" list="cities" autocomplete="off" placeholder="نام شهر را بنویسید" value="'+esc(cityNames[x.city]||'')+'"></label><label>یادداشت داخلی<textarea name="note" rows="2" maxlength="1000">'+esc(x.note)+'</textarea></label>':'<p>'+esc(x.name)+' • '+esc(x.business||x.phone)+'</p><p>'+({approve:'دسترسی به پنل کسب‌وکار فعال می‌شود. مدارک مالکیت را بررسی کرده‌اید؟',reject:'دسترسی عادی کاربر حفظ می‌شود.',revoke:'در درخواست بعدی، ورود دوباره لازم است.',archive:'اطلاعات حفظ می‌شود و دسترسی حساب قطع خواهد شد.',suspend:'ورود و نشست‌های فعال حساب متوقف می‌شوند.',activate:'کاربر دوباره می‌تواند وارد شود.'}[action])+'</p>'
 if(edit||reason)body+='<label id="why">دلیل تصمیم (داخلی)<textarea name="reason" maxlength="250" rows="2">'+esc(edit?x.reason:'')+'</textarea></label>'
 $('dialog h2').textContent=titles[action];$('#err').textContent=''
 $('#inner').innerHTML='<form>'+body+'<div class="actions">'+btn('close','انصراف')+'<button class="primary">'+(edit?'ذخیره تغییرات':'تأیید')+'</button></div></form>'
 const form=$('form'),el=form.elements
 if(edit){
 const update=()=>{el.business.closest('label').hidden=el.role.value==='member';el.business.required=el.role.value!=='member';$('#why').hidden=el.status.value==='active'&&el.role.value!=='rejected';el.reason.required=!$('#why').hidden}
 el.role.onchange=el.status.onchange=update;update()
 }
 form.onsubmit=async e=>{
 e.preventDefault();if(busy)return
 const d={...x,...Object.fromEntries(new FormData(form)),op:action==='revoke'?'revoke':'save'}
 if(edit){
 const c=$('#cityName').value.trim();d.city=c?Object.keys(cityNames).find(k=>cityNames[k]===c):null
 if(c&&!d.city)return $('#err').textContent='شهر را از فهرست پیشنهادها انتخاب کنید.'
 d.phone=norm(d.phone).replace(/^(\+98|0098)/,'0');d.name=d.name.trim()
 if(!/^09\d{9}$/.test(d.phone)||d.name.length<2)return $('#err').textContent='نام و شماره موبایل معتبر وارد کنید.'
 if(d.role==='member')d.business=null
 if($('#why').hidden)d.reason=null
 }
 if(action==='approve'||action==='reject')d.role=action==='approve'?'owner':'rejected'
 if(action==='suspend'||action==='archive'||action==='activate')d.status={suspend:'suspended',archive:'archived',activate:'active'}[action]
 if(action==='approve'||action==='activate'&&d.role!=='rejected')d.reason=null
 if(d.op==='save'&&(d.status!=='active'||d.role==='rejected')&&!d.reason?.trim())return $('#err').textContent='دلیل تصمیم را وارد کنید.'
 if(d.op==='save'&&d.role!=='member'&&!d.business?.trim())return $('#err').textContent='نام کسب‌وکار را بنویسید.'
 busy=true;form.querySelector('.primary').disabled=true
 try{
 let out
 if(state.demo){
 if(state.rows.some(y=>y.phone===d.phone&&y.id!==d.id))throw Error('شماره موبایل تکراری است.')
 if(!d.id){d.id=Math.max(0,...state.rows.map(y=>y.id))+1;d.joined=Math.floor(Date.now()/1000)}
 ;(logs[d.id]??=[]).unshift({event:titles[action],actor:'مدیر',stamp:Math.floor(Date.now()/1000)})
 out={id:d.id,rows:[d,...state.rows.filter(y=>y.id!==d.id)]}
 }else out=await post(d)
 state.rows=out.rows;current=state.rows.find(y=>y.id===out.id);tab='info';dlg.close();reset();page=Math.floor([...state.rows].sort((a,b)=>b.joined-a.joined||b.id-a.id).findIndex(y=>y.id===out.id)/8)+1;draw(true);toast((state.demo?'نمونه • ':'')+'تغییرات ثبت شد.')
 }catch(err){$('#err').textContent=err.message}finally{busy=false;form.querySelector('.primary').disabled=false}
 }
 dlg.showModal();icons()
}
async function post(d){
 const res=await fetch('/admin/people',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(d)})
 if(![200,409,422].includes(res.status))throw Error('دسترسی یا نشست را بررسی و صفحه را تازه کنید.')
 const data=await res.json();if(!res.ok)throw Error(data.errors?.person?.[0]||data.error||'اطلاعات فرم را بررسی کنید.')
 return data
}
const cityNames=Object.fromEntries(Object.entries(state.cities).map(([k,x])=>[k,x.join('، ')]))
document.body.insertAdjacentHTML('beforeend','<datalist id="cities">'+Object.values(cityNames).map(n=>'<option value="'+esc(n)+'"></option>').join('')+'</datalist>')
$('#cityFilter').innerHTML='<option value="">همه شهرها</option>'+opts(cityNames)
$('#roleFilter').innerHTML='<option value="">نوع حساب</option>'+opts(roles)
$('#statusFilter').innerHTML='<option value="">وضعیت</option>'+opts(statuses)
$('#q').oninput=$('#filters').onchange=()=>{page=1;draw()}
$('em').textContent=state.demo?'پیش‌نمایش آفلاین':'مدیر اصلی'
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const {a,id,group:g}=b.dataset
 if(id){current=state.rows.find(y=>y.id===+id);tab='info';document.body.classList.add('open');document.querySelectorAll('.line.sel').forEach(n=>n.classList.remove('sel'));b.classList.add('sel');detail();if(innerWidth<=1000)scrollTo(0,0);return}
 if(g){reset();group=g;draw();return}
 if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;draw();$('.directory').scrollIntoView({block:'start'});return}
 if(a==='info'||a==='history'){tab=a;detail();return}
 if(a==='filters')$('#filters').hidden=!$('#filters').hidden
 if(a==='reset'){reset();draw()}
 if(a==='close')dlg.close()
 if(a==='dark'){document.body.classList.toggle('dark');try{localStorage.setItem('kv02theme',document.body.classList.contains('dark')?'dark':'light')}catch{}}
 if(a==='help'){dlg.showModal();$('dialog h2').textContent='راهنمای مدیریت حساب‌ها';$('#inner').innerHTML='<p>با انتخاب کاربر، مشخصات و تاریخچه را ببینید. پیش از تأیید مالکیت، مدارک را جداگانه بررسی کنید. تعلیق و بایگانی ورود را متوقف می‌کنند. با فعال‌سازی، کاربر دوباره امکان ورود دارد.</p>';$('#err').textContent=''}
 if(['new','edit','archive','activate','suspend','revoke','approve','reject'].includes(a))openForm(a)
 if(a==='back'||a==='tree'||a==='home'&&innerWidth<=1000&&document.body.classList.contains('open'))return document.body.classList.remove('open')
 if(['site','home','taxonomy','team','identity','builder','locations','security'].includes(a)){
 if(state.demo)return toast('سایر صفحات پس از نصب فعال می‌شوند.')
 location.href=a==='site'?'/':a==='home'?'/admin':'/admin/'+a
 }
}
dlg.oncancel=e=>{if(busy)e.preventDefault()}
try{document.body.classList.toggle('dark',localStorage.getItem('kv02theme')==='dark')}catch{}
draw()
