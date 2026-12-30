;(()=>{
const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR',{maximumFractionDigits:1}),money=x=>n(x)+' تومان',dt=t=>new Date(t*1000).toLocaleString('fa-IR',{timeZone:'Asia/Tehran',month:'short',day:'numeric',year:'numeric'}),ico=k=>'<i data-lucide="'+k+'"></i>',icons=()=>lucide.createIcons(),form=$('form'),el=form.elements,edit=$('#edit'),details=$('#details'),tabs=['همه','کد تخفیف','ویژه خودکار','تمدید'],names=['سیلور','گلد','الماس'],scopes={sale:'خرید اولیه',renew:'تمدید',both:'خرید و تمدید'}
const epoch=Date.now(),now=()=>Math.floor(state.now+(Date.now()-epoch)/1000),fmt=t=>new Date((+t+12600)*1000).toISOString().slice(0,16)
let tab=0,mode='live',selected,timer,busy=false
function say(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3500)}
function report(id){
 let paid=0,pending=0,failed=0,renew=0,saved=0,revenue=0
 for(const x of state.stats){
 if((id&&+x.campaign!==+id)||x.mode!==mode)continue
 if(x.state==='paid'){paid+=+x.orders;revenue+=+x.revenue;saved+=+x.saved;if(x.kind==='renew')renew+=+x.orders}
 else if(['failed','cancelled'].includes(x.state))failed+=+x.orders
 else pending+=+x.orders
 }
 return {paid,pending,failed,renew,revenue,saved,held:pending+paid}
}
const status=x=>!+x.enabled?'متوقف':now()>=x.ends?'پایان‌یافته':now()<x.starts?'زمان‌بندی':+x.quota&&report(x.id).held>=x.quota?'تکمیل ظرفیت':'فعال'
const amount=x=>x.kind==='percent'?n(x.value)+'٪':money(x.value)
function render(){
 const s=report(),rows=state.rows
 $('#stats').innerHTML=[[rows.length,'کمپین'],[rows.filter(x=>status(x)==='فعال').length,'فعال'],[rows.filter(x=>!x.coupon).length,'ویژه']].map(([a,b])=>'<span><b>'+n(a)+'</b>'+b+'</span>').join('')
 $('#metrics').innerHTML=[['سفارش موفق',n(s.paid),'shopping-bag','#5945dc'],['درآمد پس از تخفیف',n(s.revenue),'wallet','#009e86'],['تخفیف پرداخت‌شده',n(s.saved),'badge-percent','#de7c2d'],['تمدید موفق',n(s.renew),'refresh-cw','#477add']].map(([t,v,i,c],j)=>'<div class="metric" style="--c:'+c+';--n:'+j+'"><div class="symbol">'+ico(i)+'</div><div><span>'+t+'</span><b>'+v+'</b></div></div>').join('')
 $('#note').textContent='مبالغ به تومان • کل دوره • '+(mode==='live'?'فقط تراکنش‌های واقعی':'فقط تراکنش‌های آزمایشی')+' • '+n(s.pending)+' سفارش در انتظار تعیین تکلیف'
 $('#tabs').innerHTML=tabs.map((t,i)=>'<button data-tab="'+i+'" class="'+(tab===i?'on':'')+'">'+t+'</button>').join('')
 $('#cards').innerHTML=rows.filter(x=>[true,x.coupon,!x.coupon,x.scope!=='sale'][tab]&&(!$('#filter').value||$('#filter').value===status(x))&&(x.name+' '+(x.coupon||'')).toLowerCase().includes($('#q').value.trim().toLowerCase())).map((x,i)=>{
 const r=report(x.id),st=status(x),c=x.scope==='renew'?'#047d71':!x.coupon?'#bf651e':'#5945dc'
 return '<div class="card" data-id="'+x.id+'" style="--c:'+c+';--n:'+Math.min(7,i)+'"><div class="cap"><div class="line"><h3>'+esc(x.name)+'</h3><span class="badge">'+amount(x)+'</span></div><div class="line"><bdi class="code">'+esc(x.coupon||'پیشنهاد ویژه خودکار')+'</bdi><span class="chip '+(st==='فعال'?'active':'')+'">'+st+'</span></div></div><div class="inside"><div class="line"><b>'+scopes[x.scope]+'</b><span>'+ (names[x.tier]||'همه پلن‌ها')+' · '+({0:'همه دوره‌ها',1:'ماهانه',12:'سالانه'}[x.months])+'</span></div><p class="muted">'+dt(x.starts)+' تا '+dt(x.ends)+'</p><div class="line"><span>مصرف ظرفیت</span><b>'+n(r.held)+' / '+(+x.quota?n(x.quota):'∞')+'</b></div><div class="bar"><i style="width:'+(+x.quota?Math.min(100,r.held/x.quota*100):0)+'%"></i></div><div class="line"><span>درآمد</span><b>'+money(r.revenue)+'</b></div><div class="line foot"><button data-op="report">'+ico('chart-column')+'گزارش</button><button data-op="edit" aria-label="ویرایش">'+ico('pencil')+'</button><button data-op="toggle" aria-label="'+(+x.enabled?'توقف':'فعال‌سازی')+'">'+ico(+x.enabled?'pause':'play')+'</button></div></div></div>'
 }).join('')||'<div class="empty">'+(rows.length?'کمپینی با این مشخصات پیدا نشد.':'برای شروع، اولین کمپین خود را بسازید.')+'</div>'
 icons()
}
function sample(){
 el.coupon.disabled=el.method.value==='auto';el.coupon.required=!el.coupon.disabled
 const pct=el.kind.value==='percent'
 el.cap.disabled=!pct;el.value.max=pct?99:1200000000;$('#unit').textContent=pct?'درصد تخفیف':'مبلغ به تومان'
 const base=Math.max(1000000,+el.minimum.value),cut=Math.min(base-1000,pct?Math.min(Math.floor(base*el.value.value/100),+el.cap.value||base):+el.value.value)
 $('#sample').textContent='نمونه محاسبه برای '+money(base)+' ← '+money(base-Math.max(0,cut))
}
function openEdit(x){
 selected=x;$('#caption').textContent=x.id?'ویرایش کمپین':'ساخت کمپین'
 for(const k of Object.keys(x))if(el.namedItem(k)&&k!=='enabled')el.namedItem(k).value=['starts','ends'].includes(k)?fmt(x[k]):x[k]??''
 el.method.value=x.coupon===null?'auto':'manual';el.enabled.checked=!!+x.enabled
 $('[role=alert]').textContent='';sample();edit.showModal();edit.scrollTop=0
}
function show(title,html){$('#head').textContent=title;$('#body').innerHTML=html;details.showModal()}
async function save(v){
 if(busy)return;busy=true;$('.primary').disabled=true
 try{
 let x=state.rows.find(y=>+y.id===v.id),result
 if(state.demo){
 if(v.coupon&&state.rows.some(y=>y!==x&&y.coupon===v.coupon))throw Error('کد تکراری است.')
 result={...v,id:v.id||Date.now(),rev:v.rev+1}
 }else{
 const res=await fetch('/admin/campaigns',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(v)})
 const j=await res.json().catch(()=>({}))
 if(!res.ok)throw Error(j.errors?.person?.[0]||(res.status===409?'نسخه تغییر کرده، صفحه را تازه کنید.':'ذخیره انجام نشد. فیلدها و وضعیت ورود را بررسی کنید.'))
 result=j
 }
 if(x)Object.assign(x,result);else state.rows.unshift(result)
 edit.close();tab=0;$('#q').value=$('#filter').value='';render();say(state.demo?'تغییرات فقط در پیش‌نمایش اعمال شد':'تغییرات ذخیره شد')
 }catch(e){if(edit.open)$('[role=alert]').textContent=e.message;else say(e.message)}finally{busy=false;$('.primary').disabled=false}
}
$('#new').onclick=()=>openEdit({id:0,rev:0,name:'',coupon:'',scope:'both',months:0,tier:-1,kind:'percent',value:15,cap:0,minimum:0,quota:100,personal:1,starts:now(),ends:now()+30*86400,enabled:1})
form.oninput=sample
form.onsubmit=e=>{
 e.preventDefault()
 const v={...Object.fromEntries(new FormData(form)),op:'save',id:+selected.id,rev:+selected.rev,enabled:el.enabled.checked,coupon:el.coupon.disabled?null:el.coupon.value.trim().toUpperCase()}
 for(const k of ['cap','value','tier','months','minimum','quota','personal'])v[k]=Number(v[k]||0)
 for(const k of ['starts','ends'])v[k]=Date.parse(v[k]+':00+03:30')/1000
 if(v.ends<=v.starts||!v.name.trim())return $('[role=alert]').textContent='نام و زمان پایان را بررسی کنید.'
 save(v)
}
$('#cards').onclick=e=>{
 const b=e.target.closest('[data-op]');if(!b||busy)return
 const x=state.rows.find(y=>y.id==b.closest('.card').dataset.id)
 if(b.dataset.op==='edit')return openEdit(x)
 if(b.dataset.op==='toggle')return save({op:'toggle',id:+x.id,rev:+x.rev,enabled:!+x.enabled})
 const r=report(x.id),total=r.held+r.failed
 show(x.name,'<p class="muted">'+$('#paymode').selectedOptions[0].textContent+' · تمام دوره‌های این کمپین</p>'+[['پرداخت موفق',n(r.paid)],['خرید جدید',n(r.paid-r.renew)],['تمدید',n(r.renew)],['در انتظار',n(r.pending)],['لغو یا ناموفق',n(r.failed)],['نرخ پرداخت موفق',total?n(r.paid/total*100)+'٪':'—'],['ارزش قبل از تخفیف',money(r.revenue+r.saved)],['تخفیف استفاده‌شده',money(r.saved)],['درآمد پس از تخفیف',money(r.revenue)]].map(([k,v])=>'<div class="line"><span>'+k+'</span><b>'+v+'</b></div>').join(''))
}
$('#tabs').onclick=e=>{if(e.target.dataset.tab!=null){tab=+e.target.dataset.tab;render()}}
$('#paymode').onchange=e=>{mode=e.target.value;render()};$('#q').oninput=$('#filter').onchange=render
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{if(!busy)b.closest('dialog').close()})
$('#help').onclick=()=>show('نحوه اعمال تخفیف','<p>با ساخت پیشنهاد خودکار، تخفیف در مرحلهٔ تأیید مبلغ برای همهٔ سفارش‌های واجد شرایط نمایش داده می‌شود. در صورت ورود کد، تخفیف بزرگ‌تر اعمال می‌شود. تخفیف‌ها با هم جمع نمی‌شوند.</p><p>حداقل مبلغ قابل پرداخت ۱٬۰۰۰ تومان است. سفارش در انتظار تا تعیین تکلیف ظرفیت می‌گیرد. انصراف یا شکست پرداخت آن را آزاد می‌کند. ظرفیت برای هر محیط پرداخت مستقل است.</p><p>ویرایش یا توقف، مبلغ سفارش‌های قبلی را عوض نمی‌کند. نرخ موفقیت برابر سهم پرداخت‌های موفق از همهٔ سفارش‌های تخفیف‌دار است. گزارش‌ها با بارگذاری دوباره تازه می‌شوند.</p>')
if(state.demo){$('#mode').textContent='پیش‌نمایش · داده‌های نمونه';$('#back').onclick=e=>{e.preventDefault();$('#help').click()}}
render();setInterval(()=>{if(!document.hidden&&!edit.open&&!details.open)render()},60000)
})()
