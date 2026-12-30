const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const cats={account:'حساب کاربری',booking:'رزرو و نوبت',billing:'پرداخت و اشتراک',listing:'کسب‌وکار',ads:'تبلیغات',technical:'مشکل فنی',other:'سایر'},glyph={account:'user',booking:'calendar-days',billing:'credit-card',listing:'store',ads:'megaphone',technical:'wrench',other:'message-square'},statuses={all:'کل تیکت‌ها',open:'منتظر پاسخ',answered:'پاسخ داده شده',closed:'بسته شده'},levels={normal:'عادی',high:'بالا',urgent:'فوری'},admin=()=>state.role==='admin',root=()=>admin()&&state.root,agent=id=>{const a=state.agents.find(v=>v.id==id);return a?.display||a?.username||(id?'مدیر غیرفعال':'بدون مسئول')},opt=(i,t)=>'<option value="'+esc(i)+'">'+esc(t)+'</option>',options=o=>Object.entries(o).map(([k,t])=>opt(k,t)).join(''),chip=(v,t)=>'<span class="chip '+v+'">'+t+'</span>',dt=(s,full=false)=>new Date(s*1000).toLocaleString('fa-IR',{timeZone:'Asia/Tehran',month:full?'long':'short',day:'numeric',...(full?{hour:'2-digit',minute:'2-digit'}:{})}),now=()=>Math.floor(Date.now()/1000),btn=(k,t,i,c='')=>'<button type="button" class="'+c+'" data-op="'+k+'" aria-label="'+esc(t)+'">'+(i?ic(i):'')+'<span>'+t+'</span></button>',avatar=x=>'<span class="avatar '+x.category+'">'+ic(glyph[x.category])+'</span>',mobile=matchMedia('(max-width:760px)')
let current=null,serial=0,busy=false,tab='all',timer,mode='reply',version=0
const ownName=()=>state.role==='owner'?'مهسا نوری':'نیلوفر صبوری',rows=()=>state.rows.filter(x=>!state.demo||admin()||x.name===ownName()).sort((a,b)=>b.stamp-a.stamp||b.id-a.id),byId=i=>rows().find(x=>x.id==i)
function message(t){if(D.open){$('p[role]').textContent=t;return}clearTimeout(timer);$('#toast').textContent=t;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3500)}
function modal(t,s){$('#heading').textContent=t;$('#inside').innerHTML=s;$('p[role]').textContent='';D.showModal();icons()}
async function request(path='',data=null){
 const r=await fetch(location.pathname+path,{method:data?'POST':'GET',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:data?JSON.stringify(data):undefined,cache:'no-store'})
 if(!r.ok)throw Error(({401:'دوباره وارد حساب شوید.',403:'شما به این مورد دسترسی ندارید.',404:'این تیکت دیگر در دسترس نیست.',409:'گفت‌وگو تغییر کرده است. فهرست را تازه کنید.',419:'نشست پایان یافته. دوباره وارد شوید.',422:'اطلاعات یا تصویر پیوست را بررسی کنید.',429:'تعداد درخواست‌ها زیاد است. یک دقیقه دیگر تلاش کنید.'})[r.status]||'ارتباط برقرار نشد. دوباره تلاش کنید.')
 return r.json()
}
function filters(){
 $('#options').innerHTML='<select id="category" aria-label="موضوع">'+opt('','همه موضوع‌ها')+options(cats)+'</select><select id="priority" aria-label="اولویت">'+opt('','همه اولویت‌ها')+options(levels)+'</select>'+(root()?'<select id="agent" aria-label="مسئول">'+opt('','همه مسئولان')+opt(0,'بدون مسئول')+state.agents.map(a=>opt(a.id,agent(a.id))).join('')+'</select>':'')
}
function drawList(){
 const all=rows(),cat=$('#category').value,pr=$('#priority').value,who=$('#agent')?.value||'',q=$('#q').value.trim().toLowerCase().replace(/[۰-۹]/g,c=>c.charCodeAt(0)%16)
 $('#counts').innerHTML=Object.entries(statuses).map(([k,t],i)=>'<button data-tab="'+k+'" style="--d:'+i*50+'ms" class="'+(k===tab?'on':'')+'">'+ic(['messages-square','clock-3','message-circle-check','circle-check'][i])+'<div><b>'+n(all.filter(x=>k==='all'||x.status===k).length)+'</b><small>'+t+'</small></div></button>').join('')
 const list=all.filter(x=>(tab==='all'||x.status===tab)&&(!cat||x.category===cat)&&(!pr||x.priority===pr)&&(!who||+who===(x.agent||0))&&[x.code,x.subject,x.business,x.snippet,admin()?x.name:'',admin()?x.phone:''].join(' ').toLowerCase().includes(q))
 $('#filter').classList.toggle('on',!!(cat||pr||who)||!$('#options').hidden)
 $('#list').innerHTML=list.map((x,i)=>'<button data-row="'+x.id+'" style="--d:'+Math.min(7,i)*31+'ms" class="'+(x.id===current?'active':'')+'"><div class="line">'+avatar(x)+'<div><b>'+esc(x.subject)+'</b><small>'+esc(admin()?x.name||'کاربر':cats[x.category])+'</small></div><time>'+dt(x.stamp)+'</time></div><p>'+esc(x.snippet)+'</p><div class="title">'+chip(x.status,statuses[x.status])+'<small dir="ltr">'+esc(x.code)+'</small></div></button>').join('')||'<div class="empty">'+ic('inbox')+'<p>تیکتی پیدا نشد.</p>'+(all.length?btn('clear','پاک کردن فیلترها'):'')+'</div>'
 icons();return list
}
function start(){
 current=null;serial++;document.body.classList.remove('focused');tab='all';$('#q').value='';filters();$('#options').hidden=true
 $('#desc').textContent=(state.demo?'پیش‌نمایش · ':'')+(admin()?root()?'مدیریت تیکت‌ها':'ارجاع‌شده به من':state.role==='owner'?'پنل کسب‌وکار':'حساب کاربری')
 $('#new').hidden=admin()
 $('#back').innerHTML=ic(state.demo?'repeat':'arrow-right')+(state.demo?({admin:'نمای کاربر',account:'نمای مالک',owner:'نمای مدیر'})[state.role]:'بازگشت')
 const list=drawList();openThread(list[0]?.id,false)
}
function attachment(){return '<label class="attach" title="پیوست تصویر">'+ic('paperclip')+'<input type="file" aria-label="پیوست تصویر" accept="image/png,image/jpeg,image/webp"></label>'}
function bindImage(f){
 const file=f.querySelector('input[type=file]'),box=f.querySelector('.file')
 f.photo='';file.onchange=async()=>{
 const v=file.files[0];if(!v)return
 f.photo='';f.loading=true;file.disabled=true;box.textContent='آماده‌سازی تصویر…'
 try{
 if(v.size>10000000||!['image/png','image/jpeg','image/webp'].includes(v.type))throw Error()
 const im=await createImageBitmap(v),canvas=document.createElement('canvas')
 let size=1800,url
 do{const k=Math.min(1,size/Math.max(im.width,im.height));canvas.width=Math.max(1,Math.round(im.width*k));canvas.height=Math.max(1,Math.round(im.height*k));canvas.getContext('2d').drawImage(im,0,0,canvas.width,canvas.height);url=canvas.toDataURL('image/jpeg',.86);size*=.8}while(url.length>1100000)
 im.close();f.photo=url.split(',')[1];box.innerHTML='<img alt="پیوست" src="'+url+'"><button type="button">حذف تصویر</button>'
 box.querySelector('button').onclick=()=>{box.innerHTML='';f.photo=''}
 }catch{box.textContent='تصویر JPG، PNG یا WebP تا ۱۰ مگابایت انتخاب کنید.'}finally{file.value='';f.loading=false;file.disabled=false}
 }
}
function bubble(m,x){
 if(['event','assignment'].includes(m.kind))return '<div class="event"><span>'+esc(m.body)+' · '+dt(m.stamp,true)+'</span></div>'
 const note=m.kind==='note',mine=admin()?m.kind==='staff':m.kind==='customer',label=note?'یادداشت داخلی · فقط پشتیبانی':mine?'شما':admin()?x.name||'کاربر':'پشتیبانی پینسو'
 return '<div class="bubble '+(note?'note':mine?'mine':'')+'"><div class="sender">'+esc(label)+'　'+dt(m.stamp,true)+'</div><div class="body">'+esc(m.body)+(m.photo?'<a target="_blank" rel="noopener" href="'+(state.demo?m.photo:location.pathname+'/image/'+m.id)+'"><img alt="تصویر پیوست" src="'+(state.demo?m.photo:location.pathname+'/image/'+m.id)+'"></a>':'')+'</div></div>'
}
function canLeave(){const f=$('#compose');return !f||(!f.photo&&!f.loading&&!f.elements.body.value.trim())||confirm('متن یا تصویر ارسال‌نشده کنار گذاشته شود؟')}
async function openThread(id,focus=true){
 const token=++serial,x=byId(id),host=$('#chat')
 current=x?.id;mode='reply'
 document.querySelectorAll('[data-row]').forEach(b=>b.classList.toggle('active',b.dataset.row==current))
 if(!x){host.innerHTML='<div class="empty">'+ic('headset')+'<p>برای مشاهده گفت‌وگو، یک تیکت انتخاب کنید.</p>'+(admin()?'':btn('create','ارسال اولین تیکت','plus','primary'))+'</div>';icons();document.body.classList.remove('focused');return}
 if(focus){document.body.classList.add('focused');if(mobile.matches)scrollTo(0,0)}
 host.innerHTML='<div class="empty">دریافت پیام‌ها…</div>'
 try{
 const data=state.demo?{rev:x.rev,messages:state.threads[id].filter(m=>admin()||!['assignment','note'].includes(m.kind))}:await request('/thread/'+id)
 if(token!==serial)return
 if(data.rev!==x.rev)throw Error('این تیکت تغییر کرده است.')
 version=x.rev
 host.innerHTML='<div class="head"><div class="title"><div class="line">'+btn('return','فهرست','chevron-right')+avatar(x)+'<div><h2>'+esc(x.subject)+'</h2><small>'+esc(x.code)+' · '+cats[x.category]+(admin()?' · '+esc(x.name)+' · '+esc(x.phone):'')+'</small></div></div><div class="controls">'+btn('reload','تازه‌سازی','refresh-cw')+(root()?btn('manage','ارجاع','user-round'):'')+(x.status==='closed'?btn('reopen','بازگشایی',null,'soft'):btn('close','بستن تیکت'))+'</div></div><div class="badges">'+chip(x.status,statuses[x.status])+chip(x.priority,levels[x.priority])+(x.business?'<small class="ellipsis">'+esc(x.business)+'</small>':'')+(root()?'<small>· '+esc(agent(x.agent))+'</small>':'')+'</div></div><div id="thread">'+data.messages.map(m=>bubble(m,x)).join('')+'</div>'+(x.status==='closed'?'<div class="event" style="padding:14px">برای ادامه گفت‌وگو تیکت را بازگشایی کنید.</div>':'<form id="compose">'+(admin()?'<div class="switch">'+btn('reply','پاسخ','reply','on')+btn('note','یادداشت داخلی','lock','private')+'<small></small></div>':'')+'<div class="file"></div><div class="reply">'+attachment()+'<textarea name="body" aria-label="متن پیام" maxlength="3500" rows="2" placeholder="پیام خود را بنویسید…" required></textarea><button class="primary" aria-label="ارسال">'+ic('send')+'<span>ارسال</span></button></div></form>')
 icons()
 const t=$('#thread');t.scrollTop=t.scrollHeight;t.querySelectorAll('img').forEach(im=>im.onload=()=>t.scrollTop=t.scrollHeight)
 const f=$('#compose');if(f){bindImage(f);f.onsubmit=e=>{e.preventDefault();send({op:mode},f)}}
 }catch(e){if(token===serial){host.innerHTML='<div class="empty">'+esc(e.message)+btn('reload','تازه‌سازی')+btn('return','فهرست')+'</div>'}}
}
function create(){
 modal('ارسال تیکت جدید','<form id="create">'+(state.shops.length?'<label>کسب‌وکار مرتبط<select name="listing">'+opt('','حساب شخصی')+state.shops.map(x=>opt(x.id,x.name)).join('')+'</select></label>':'')+'<label>عنوان درخواست<input name="subject" required minlength="3" maxlength="140" placeholder="خلاصه موضوع"></label><div class="two"><label>بخش مربوط<select name="category">'+options(cats)+'</select></label><label>اولویت<select name="priority">'+options(levels)+'</select></label></div><label>شرح درخواست<textarea name="body" required maxlength="3500" rows="4" placeholder="جزئیات و کد پیگیری مرتبط را بنویسید."></textarea></label><small>رمز عبور و کد تأیید را در پیام یا تصویر ارسال نکنید.</small><div class="file"></div><div class="actions">'+attachment()+'<small>پیوست تصویر</small><button class="primary">ثبت تیکت</button></div></form>')
 const f=$('#create'),token=crypto.randomUUID().replaceAll('-','');bindImage(f)
 f.onsubmit=e=>{e.preventDefault();const p=f.elements;send({op:'create',token,listing:+p.listing?.value||null,subject:p.subject.value.trim(),category:p.category.value,priority:p.priority.value},f)}
}
function edit(op){
 const x=byId(current),manage=op==='manage'
 modal(manage?'مدیریت تیکت':op==='close'?'بستن تیکت':'بازگشایی تیکت','<p class="info">'+esc(x.subject)+'</p><form id="update">'+(manage?'<label>مسئول رسیدگی<select name="agent">'+opt('','بدون مسئول')+state.agents.map(a=>opt(a.id,agent(a.id))).join('')+'</select></label><label>اولویت<select name="priority">'+options(levels)+'</select></label>':'<p>'+(op==='close'?'گفت‌وگو پس از بستن قابل بازگشایی است.':'درخواست به صف پاسخ‌گویی بازمی‌گردد.')+'</p>')+'<div class="actions"><button id="yes" class="primary">تأیید</button></div></form>')
 const f=$('#update');if(manage){f.elements.agent.value=x.agent||'';f.elements.priority.value=x.priority}
 f.onsubmit=e=>{e.preventDefault();send({op,agent:+f.elements.agent?.value||null,priority:f.elements.priority?.value})}
}
function simulate(a){
 let id=a.id,x=byId(id),kind=admin()?'staff':'customer',body=a.body
 if(a.op==='create'){
 id=state.rows.length+1;x={id,name:ownName(),subject:a.subject,business:state.shops.find(s=>s.id===a.listing)?.name,category:a.category,priority:a.priority,code:'TK-'+(28410+id),stamp:now(),rev:0,status:'open'};state.rows.unshift(x);state.threads[id]=[]
 }
 if(a.op==='manage'){x.agent=a.agent;x.priority=a.priority;kind='assignment';body='مسئول رسیدگی · '+agent(a.agent)+' · '+levels[a.priority]}
 if(a.op==='note')kind='note'
 if(['close','reopen'].includes(a.op)){kind='event';x.status=a.op==='close'?'closed':'open';body=a.op==='close'?'تیکت بسته شد.':'تیکت بازگشایی شد.'}
 if(a.op==='reply')x.status=admin()?'answered':'open'
 if(!['note','assignment'].includes(kind)){x.snippet=body;x.stamp=now()}
 x.rev++;state.threads[id].push({kind,stamp:now(),body,photo:a.photo?'data:image/jpeg;base64,'+a.photo:null})
 return {id}
}
async function refresh(id=current,focus=document.body.classList.contains('focused')){
 if(!state.demo)state=await request('?sync=1')
 const list=drawList();await openThread(byId(id)?id:list[0]?.id,focus)
}
async function send(a,f){
 if(busy)return
 if(f){if(f.loading)return message('کمی صبر کنید تا تصویر آماده شود.');a.body=f.elements.body.value.trim();if(!a.body)return message('متن پیام لازم است.');a.photo=f.photo||null}
 if(a.op!=='create'){a.id=current;a.rev=version}
 busy=true;document.body.classList.add('busy');$('#inside').inert=true;$('#desk').inert=true
 let sent=false
 try{
 const result=state.demo?simulate(a):await request('',a)
 sent=true;D.close();if(f)f.reset()
 tab='all';$('#q').value='';filters()
 await refresh(result.id,true)
 message(({create:'تیکت ثبت شد',note:'یادداشت داخلی ثبت شد',reply:'پیام ارسال شد'})[a.op]||'تغییرات ثبت شد')
 }catch(e){if(sent){$('#chat').textContent='ثبت انجام شد. صفحه را تازه کنید.'}message(e.message)}
 finally{busy=false;document.body.classList.remove('busy');$('#inside').inert=false;$('#desk').inert=false}
}
async function sync(){
 if(busy||!canLeave())return
 busy=true;document.body.classList.add('busy');$('#desk').inert=true
 try{await refresh()}catch(e){message(e.message)}finally{busy=false;document.body.classList.remove('busy');$('#desk').inert=false}
}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#refresh').onclick=sync
$('#new').onclick=()=>{if(!busy&&canLeave())create()}
$('#filter').onclick=()=>{$('#options').hidden=!$('#options').hidden;drawList()}
$('#q').oninput=$('#options').onchange=()=>drawList()
$('#back').onclick=()=>{
 if(busy||!canLeave())return
 if(state.demo){state.role=({admin:'account',account:'owner',owner:'admin'})[state.role];state.shops=state.role==='owner'?[{id:1,name:'کافه عمارت'}]:[];start()}
 else location.assign(({admin:root()?'/admin':'/admin/team',owner:'/account?panel=owner',account:'/account'})[state.role])
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const k=b.dataset,op=k.op
 if(k.row&&canLeave())openThread(+k.row)
 if(k.tab||op==='clear'){
 if(!canLeave())return
 tab=k.tab||'all';$('#q').value='';filters();openThread(drawList()[0]?.id,false)
 }
 if(op==='reload')sync()
 if(op==='create')create()
 if(op==='return'){document.body.classList.remove('focused');$('#list').scrollTop=0}
 if(['close','reopen','manage'].includes(op)&&canLeave())edit(op)
 if(['note','reply'].includes(op)&&op!==mode&&canLeave()){
 const f=$('#compose'),note=op==='note';mode=op;f.reset();f.photo='';f.querySelector('.file').innerHTML='';f.classList.toggle('private',note)
 f.querySelectorAll('.switch button').forEach(el=>el.classList.toggle('on',el.dataset.op===mode))
 f.querySelector('.switch small').textContent=note?'برای کاربر ارسال نمی‌شود':''
 f.elements.body.placeholder=note?'فقط برای پشتیبانی…':'پاسخ به کاربر…'
 f.querySelector('.primary span').textContent=note?'ثبت یادداشت':'ارسال'
 f.querySelector('.primary').setAttribute('aria-label',note?'ثبت یادداشت':'ارسال')
 f.elements.body.focus()
 }
})
start()
