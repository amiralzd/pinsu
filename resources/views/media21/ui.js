(()=>{
const $=q=>document.querySelector(q),icons=()=>lucide.createIcons(),ico=k=>'<i data-lucide="'+k+'"></i>',esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),num=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:1}),size=n=>n>=1048576?num(n/1048576)+' مگابایت':num(Math.ceil(n/1024))+' کیلوبایت',src=x=>x.src||'/admin/media/'+x.id
const edit=$('#edit'),form=$('#edit form'),el=form.elements,add=$('#add'),folders=$('#folders'),start=$('#start'),gallery=$('#gallery'),pick=$('#pick')
let mode=0,limit=24,chosen,queue=[],busy=false,timer,list=false
const say=s=>{clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3200)}
function render(){
 const rows=state.rows,old=folders.value,dirs=[...new Set(rows.map(x=>x.folder).filter(Boolean))]
 $('#stats').innerHTML='<span><b>'+num(rows.length)+'</b> رسانه</span><span><b>'+num(rows.filter(x=>+x.pano).length)+'</b> پانوراما</span><span><b>'+size(rows.reduce((n,x)=>n+x.bytes,0))+'</b></span>'
 folders.innerHTML='<option value="">همه پوشه‌ها</option>';$('#suggest').innerHTML=''
 dirs.forEach(s=>{folders.add(new Option(s,s));$('#suggest').append(new Option(s,s))});if(dirs.includes(old))folders.value=old
 $('#tabs').innerHTML=['همه رسانه‌ها','تصاویر','پانوراما','منتشرشده'].map((s,i)=>'<button data-tab="'+i+'" class="'+(mode===i?'on':'')+'">'+s+'</button>').join('')
 const result=rows.filter(x=>[true,!+x.pano,!!+x.pano,!!x.listing][mode]&&(!folders.value||folders.value===x.folder)&&[x.name,x.alt,x.folder].join(' ').toLowerCase().includes($('#q').value.trim().toLowerCase()))
 $('#more').hidden=result.length<=limit
 $('#layout').innerHTML=ico(list?'layout-grid':'list')
 gallery.className=list?'list':''
 gallery.innerHTML=result.slice(0,limit).map((x,i)=>'<div class="card" style="--n:'+Math.min(i,8)+'" data-id="'+x.id+'"><button class="shot" aria-label="نمایش '+esc(x.name)+'"><img loading="lazy" src="'+src(x)+'" alt="'+esc(x.alt||x.name)+'"><span class="tag">'+(+x.pano?ico('rotate-3d')+' ۳۶۰°':'WebP')+(x.listing?'<span class="live" title="منتشرشده">●</span>':'')+'</span><span class="view">'+ico(+x.pano?'orbit':'expand')+'</span></button><div class="meta"><div><b>'+esc(x.name)+'</b><span>'+num(x.w)+' × '+num(x.h)+' · '+size(x.bytes)+'</span></div><button aria-label="ویرایش '+esc(x.name)+'">'+ico('sliders-horizontal')+'</button></div></div>').join('')||(rows.length?'<div class="empty">رسانه‌ای پیدا نشد.<button id="clear">حذف فیلترها</button></div>':'<button class="empty">'+ico('image-plus')+'اولین تصویر یا پانورامای خود را اضافه کنید</button>')
 icons()
}
function clear(){mode=0;limit=24;folders.value='';$('#q').value='';render()}
$('#tabs').onclick=e=>{if(e.target.dataset.tab!=null){mode=+e.target.dataset.tab;limit=24;render()}}
$('#layout').onclick=()=>{list=!list;render()};$('#more').onclick=()=>{limit+=24;render()};folders.onchange=$('#q').oninput=()=>{limit=24;render()}
async function post(data){
 const body=new FormData()
 for(const [k,v] of Object.entries(data))body.append(k,v)
 const r=await fetch('/admin/media',{method:'POST',headers:{Accept:'application/json','X-CSRF-TOKEN':state.csrf},body})
 if(!r.ok)throw Error(({409:'فایل تغییر کرده یا منتشر شده است. صفحه را تازه کنید.',422:'فرمت تصویر یا مشخصات آن معتبر نیست.',413:'حجم ارسال از محدودیت سرور بیشتر است.',403:'مجوز دسترسی ندارید.',419:'نشست پایان یافته است. صفحه را تازه کنید.'})[r.status]||'ذخیره انجام نشد. دوباره تلاش کنید.')
 return (await r.json()).row
}
function show(x){
 chosen=x;$('#edit [role=alert]').textContent=''
 for(const k of ['name','alt','folder'])el[k].value=x[k]
 el.pano.checked=!!+x.pano;el.pano.disabled=x.w!==2*x.h
 el.listing.innerHTML='<option value="">خصوصی · فقط مدیر اصلی</option>'
 for(const s of state.shops)el.listing.add(new Option(s.name+' · '+s.region+' #'+s.id,s.id))
 if(x.listing&&!state.shops.some(s=>s.id==x.listing))el.listing.add(new Option('کسب‌وکار غیرفعال · لغو انتشار برای ویرایش',x.listing))
 el.listing.value=x.listing||''
 $('#copy').hidden=!x.listing||state.demo;$('#del').disabled=!!x.listing;$('#del').title=x.listing?'ابتدا تصویر را خصوصی کنید':'حذف تصویر'
 $('#download').href=src(x);$('#download').download=x.name+'.webp'
 $('#big').innerHTML='<img alt="" src="'+src(x)+'"><span class="view">'+ico('expand')+'</span>'
 $('#big').onclick=()=>window.kv21View(src(x),el.pano.checked,x.name)
 $('#info').textContent=x.w+' × '+x.h+' · WebP · '+Math.ceil(x.original/1024)+' KB → '+Math.ceil(x.bytes/1024)+' KB'
 icons();edit.showModal();edit.scrollTop=0
}
gallery.onclick=e=>{
 if(e.target.closest('#clear'))return clear()
 if(e.target.closest('.empty'))return openAdd()
 const b=e.target.closest('[data-id]');if(!b)return
 const x=state.rows.find(y=>y.id===b.dataset.id)
 if(e.target.closest('.shot'))window.kv21View(src(x),!!+x.pano,x.name);else show(x)
}
$('#copy').onclick=async()=>{const link=location.origin+'/media21/'+chosen.id+'.webp';try{await navigator.clipboard.writeText(link);$('#copy').textContent='کپی شد';setTimeout(()=>$('#copy').textContent='کپی لینک',1800)}catch{prompt('نشانی تصویر',link)}}
async function change(remove){
 if(busy)return
 const x=chosen,d={id:x.id,rev:x.rev,op:remove?'delete':'edit',name:el.name.value.trim(),alt:el.alt.value.trim(),folder:el.folder.value.trim(),listing:el.listing.value||'',pano:+el.pano.checked}
 if(remove){if(x.listing||!confirm('تصویر «'+x.name+'» برای همیشه حذف شود؟'))return}
 else if(d.listing&&d.listing!=x.listing&&!confirm('این تصویر روی صفحهٔ کسب‌وکار انتخاب‌شده منتشر شود؟'))return
 busy=true
 try{
 if(!remove&&!d.name)throw Error('نام تصویر را وارد کنید.')
 const row=state.demo?{...x,...d,rev:x.rev+1}:await post(d)
 if(remove)state.rows=state.rows.filter(y=>y!==x);else Object.assign(x,row)
 edit.close();render();say(remove?'تصویر حذف شد':'مشخصات ذخیره شد')
 }catch(e){$('#edit [role=alert]').textContent=e.message}finally{busy=false}
}
form.onsubmit=e=>{e.preventDefault();change(false)};$('#del').onclick=()=>change(true)
function openAdd(){if(busy)return;queue=[];pick.value='';$('#folder').value=folders.value;$('#progress').hidden=true;drawQueue();add.showModal()}
$('#new').onclick=openAdd;document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>{if(!busy)b.closest('dialog').close()})
for(const d of [edit,add])d.oncancel=e=>{if(busy)e.preventDefault()}
function drawQueue(){
 $('#queue').innerHTML=queue.map((x,i)=>'<div class="'+(x.done?'ok':x.fail?'fail':'')+'">'+esc(x.file.name)+' · '+esc(x.msg)+(busy||x.done?'':'<button data-remove="'+i+'" style="display:inline;padding:0 10px">حذف</button>')+'</div>').join('')
 const n=queue.filter(x=>!x.done).length
 start.disabled=busy||!n;start.textContent=busy?'در حال پردازش…':n?'تبدیل و ذخیره '+num(n)+' فایل':'تبدیل و ذخیره'
}
$('#queue').onclick=e=>{if(!busy&&e.target.dataset.remove!=null){queue.splice(+e.target.dataset.remove,1);drawQueue()}}
function push(files){if(busy)return;if(files.length+queue.length>20)return alert('حداکثر ۲۰ تصویر در هر نوبت انتخاب کنید.');for(const file of files)queue.push({file,msg:size(file.size)});drawQueue()}
pick.onchange=()=>{push(pick.files);pick.value=''}
for(const d of [$('#drop'),$('#zone')]){
 d.ondragover=e=>{e.preventDefault();d.classList.add('drag')};d.ondragleave=()=>d.classList.remove('drag')
 d.ondrop=e=>{e.preventDefault();d.classList.remove('drag');if(!add.open)openAdd();push(e.dataTransfer.files)}
}
$('#quality').oninput=e=>$('#percent').textContent=num(e.target.value)+'٪'
const reader=file=>new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(fr.result);fr.onerror=()=>rej(Error('خواندن فایل ممکن نیست.'));fr.readAsDataURL(file)})
async function prepare(file){
 if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>41943040||!file.size)throw Error('نوع یا حجم نامعتبر')
 let img
 try{img=await createImageBitmap(file)}catch{throw Error('تصویر قابل خواندن نیست')}
 const c=document.createElement('canvas')
 try{
 const w=img.width,h=img.height,type=$('#type').value,pano=type==='pano'||(type==='auto'&&w===2*h)
 if(pano&&w!==2*h)throw Error('نسبت پانوراما باید ۲ به ۱ باشد.')
 const max=pano?8192:3200
 let scale=Math.min(1,max/Math.max(w,h)),q=+$('#quality').value/100
 for(let i=0;i<10;i++){
 c.height=Math.max(1,Math.round(h*scale));c.width=pano?2*c.height:Math.max(1,Math.round(w*scale))
 const ctx=c.getContext('2d');ctx.drawImage(img,0,0,c.width,c.height)
 const blob=await new Promise(r=>c.toBlob(r,'image/webp',q))
 if(!blob||blob.type!=='image/webp')throw Error('این مرورگر از خروجی WebP پشتیبانی نمی‌کند.')
 if(blob.size<=1850*1024)return {photo:new File([blob],'photo.webp',{type:blob.type}),pano:+pano,w:c.width,h:c.height}
 scale*=.82
 }
 throw Error('تصویر را با کیفیت پایین‌تر امتحان کنید.')
 }finally{img.close();c.width=c.height=1}
}
start.onclick=async()=>{
 if(busy)return;busy=true
 const bar=$('#progress');bar.hidden=false;bar.max=queue.length;bar.value=queue.filter(x=>x.done).length
 const fields=add.querySelectorAll('input,select');fields.forEach(el=>el.disabled=true)
 try{
 for(const x of queue){
 if(x.done)continue
 x.msg='در حال تبدیل…';x.fail=false;drawQueue()
 try{
 const {photo,pano,w,h}=await prepare(x.file)
 const d={op:'add',name:x.file.name.replace(/\.[^.]+$/,'').trim().slice(0,120)||'تصویر',alt:'',original:x.file.size,pano,folder:$('#folder').value.trim()}
 const row=state.demo?{...d,w,h,src:await reader(photo),id:'tmp'+Date.now()+'-'+queue.indexOf(x),listing:null,bytes:photo.size,rev:1}:await post({...d,photo})
 state.rows.unshift(row);x.done=true;x.msg='ذخیره شد · '+size(row.bytes)
 }catch(e){x.fail=true;x.msg=e.message}
 bar.value++;drawQueue()
 }
 clear()
 if(queue.every(x=>x.done)){add.close();say(num(queue.length)+' تصویر خصوصی ذخیره شد');queue=[]}
 }finally{busy=false;fields.forEach(el=>el.disabled=false);drawQueue()}
}
if(state.demo){$('#mode').textContent='پیش‌نمایش تعاملی · ذخیره موقت';$('#back').onclick=e=>{e.preventDefault();say('نسخهٔ نمایشی پینسو')}}
render()
})()
