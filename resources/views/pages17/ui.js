const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const P=state.pages,copy=x=>JSON.parse(JSON.stringify(x)),names={about:'درباره ما',contact:'تماس با ما',help:'راهنما',faq:'سؤالات متداول'},modes={new:'جدید',working:'در حال پیگیری',done:'رسیدگی شده'},labels={home:'صفحه اصلی',categories:'خدمات',journal:'مجله',submit:'ثبت کسب‌وکار',plans:'طرح‌ها',contact:'تماس',help:'راهنما'},date=t=>new Date(t*1000).toLocaleDateString('fa-IR',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tehran'}),get=k=>P[k].draft||P[k].live,opt=(v,l)=>'<option value="'+esc(v)+'">'+esc(l)+'</option>',chip=(l,k='')=>'<span class="chip '+k+'">'+esc(l)+'</span>',button=(k,l,i='',c='')=>'<button type="button" class="'+c+'" data-do="'+k+'" aria-label="'+esc(l)+'">'+(i?ic(i):'')+(c.includes('iconOnly')?'':esc(l))+'</button>',input=(k,l,v,max=100,area=false,req=true)=>'<label>'+l+'<'+(area?'textarea':'input')+' name="'+k+'" maxlength="'+max+'" '+(req?'required':'')+(area?'>'+esc(v)+'</textarea>':' value="'+esc(v)+'">')+'</label>',check=(k,l,v)=>'<label class="check"><input type="checkbox" name="'+k+'" '+(v?'checked':'')+'>'+l+'</label>'
let screen17='pages',busy=false,groups=copy(get('faq').groups),dirty=false,tmr
function art(k){
 return '<div class="art '+k+'">'+(k==='about'?$('#scene').innerHTML:k==='contact'?'<svg aria-hidden="true" class="envelope" viewBox="0 0 200 160"><path fill="#4831ab" d="M22 66L94 14Q100 9 106 14L178 66V143H22Z"/><g class="letter"><rect x="44" y="21" width="112" height="112" rx="10" fill="#fff"/><path d="M64 46H114M64 60H137M64 74H121" stroke="#cbc7ff" stroke-width="6" stroke-linecap="round"/><circle cx="150" cy="27" r="20" fill="#ffcb76"/><path d="M140 27l7 7 12-14" stroke="#925917" stroke-width="4" fill="none"/></g><path fill="#aca6ff" d="M22 62l78 48 78-48v76q0 8-8 8H30q-8 0-8-8Z"/><path fill="#dfdcff" d="M22 141l72-48q6-4 12 0l72 48q-1 5-9 5H31q-7 0-9-5"/></svg>':'<div class="bubble">؟<b>•••</b></div>')+'</div>'
}
function modal(t,s,w=false){$('#heading').textContent=t;$('#inside').innerHTML=s;D.classList.toggle('wide',w);$('p[role]').textContent='';if(!D.open)D.showModal();D.scrollTop=0;icons()}
function notice(s){clearTimeout(tmr);$('#toast').hidden=false;$('#toast').textContent=s;tmr=setTimeout(()=>$('#toast').hidden=true,3500)}
function error(s){if(D.open)$('p[role]').textContent=s;else notice(s)}
function line(x){return '<button class="line" data-do="msg:'+x.id+'"><div><b>'+esc(x.subject)+' · '+esc(x.name)+'</b><small>'+esc(x.city)+'　'+date(x.stamp)+'　'+esc(x.code)+'</small></div>'+chip(modes[x.status],x.status)+ic('chevron-left')+'</button>'}
function draw(){
 const unread=state.messages.filter(x=>x.status==='new').length
 $('#nav').innerHTML=[['pages','صفحات','panels-top-left'],['faq','پرسش‌ها','messages-square'],['inbox','پیام‌ها','inbox']].map(([k,t,i])=>'<button class="'+(k===screen17?'on':'')+'" data-do="tab:'+k+'">'+ic(i)+t+(k==='inbox'?'<b>'+n(unread)+'</b>':'')+'</button>').join('')
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی · ':'')+({pages:'ویرایش محتوا و انتشار نسخه جدید',faq:'مدیریت موضوعات و ترتیب نمایش پرسش‌ها',inbox:'پیگیری درخواست‌های فرم تماس با ما'})[screen17]
 const host=$('#screen')
 if(screen17==='pages'){
 const list=P.faq.live.groups,total=list.flatMap(g=>g.items).length,on=list.filter(g=>g.on).flatMap(g=>g.items).filter(x=>x.on).length
 host.innerHTML='<div id="grid">'+['about','contact','help'].map((k,i)=>'<div class="tile" style="--d:'+i*90+'ms">'+art(k)+'<div class="title"><h2>'+names[k]+'</h2>'+(P[k].draft?chip('پیش‌نویس','working'):chip('منتشر شده'))+'</div><p>'+esc(get(k).title)+'</p><div class="actions">'+button('edit:'+k,'ویرایش','pencil','soft')+button('view:'+k,'مشاهده','eye')+'</div></div>').join('')+'</div><div class="panes"><div class="panel"><div class="title"><h2>سؤالات متداول</h2>'+button('tab:faq','مدیریت','arrow-left')+'</div><div class="faqSum"><div class="ring" style="--ratio:'+100*on/(total||1)+'%"><div><strong>'+n(total)+'</strong><small>پرسش</small></div></div><div><p><b>'+n(list.length)+'</b> موضوع</p><p><b>'+n(on)+'</b> پرسش فعال</p><small>'+(P.faq.draft?'پیش‌نویس منتشرنشده':'نسخه منتشرشده')+'</small></div></div></div><div class="panel"><div class="title"><h2>آخرین پیام‌ها</h2>'+button('tab:inbox','همه پیام‌ها','arrow-left')+'</div>'+(state.messages.slice(0,3).map(line).join('')||'<p class="hint">هنوز پیامی دریافت نشده است.</p>')+'</div></div>'
 }else if(screen17==='inbox'){
 host.innerHTML='<div class="title bar"><label class="search">'+ic('search')+'<input id="q" placeholder="نام، شماره، کد پیگیری یا متن پیام"></label><select aria-label="وضعیت" id="status">'+opt('','همه پیام‌ها')+Object.entries(modes).map(a=>opt(...a)).join('')+'</select></div><div class="panel" id="results"></div>'
 function find(){const s=$('#q').value.trim().toLowerCase().replace(/[۰-۹]/g,d=>d.charCodeAt(0)%16);$('#results').innerHTML=state.messages.filter(x=>(!$('#status').value||$('#status').value===x.status)&&[x.name,x.phone,x.code,x.subject,x.ref,x.body,x.city].join(' ').toLowerCase().includes(s)).map(line).join('')||'پیامی پیدا نشد.';icons()}
 $('#q').oninput=$('#status').onchange=find;find()
 }else faqDraw()
 icons()
}
function preview(k,d){
 let body=''
 if(k==='about')body=d.cards.map(c=>'<h3>'+esc(c.title)+'</h3><p>'+esc(c.text)+'</p>').join('')+'<h3>'+esc(d.storyTitle)+'</h3><p>'+esc(d.story)+'</p><h3>'+esc(d.ownerTitle)+'</h3><p>'+esc(d.owner)+'</p><p>'+esc(d.mapText)+'</p>'
 if(k==='contact')body='<p>'+[d.phone,d.hours,d.address,d.notice].map(esc).join('<br>')+'</p>'+(d.enabled?'<h3>موضوع‌های تماس</h3><p>'+esc(d.subjects)+'</p>':'فرم غیرفعال است')
 if(k==='help')body=groups.filter(g=>g.on&&g.items.some(v=>v.on)).map(g=>'<h3>'+esc(g.name)+'</h3>'+g.items.filter(v=>v.on).map(v=>'<details><summary>'+esc(v.q)+'</summary><p>'+esc(v.a)+'</p></details>').join('')).join('')+'<h3>'+esc(d.cta)+'</h3><p>'+esc(d.lead)+'</p>'
 $('#reader article').innerHTML=art(k)+'<small>'+esc(d.badge)+'</small><h2>'+esc(d.title)+'</h2>'+(k==='help'?'':'<p>'+esc(d.lead)+'</p>')+body
 $('#reader').showModal();$('#reader').scrollTop=0
}
function controls(k){
 return '<div class="sticky"><small>'+(k==='faq'&&dirty?'تغییرات ذخیره نشده':P[k].draft?'پیش‌نویس':'منتشر شده')+'</small>'+button('preview','پیش‌نمایش')+button('draft','ذخیره پیش‌نویس','','soft')+button('publish','انتشار','','primary')+'</div>'
}
function history17(k){return '<div class="flex">'+(P[k].prev?button('restore:'+k,'نسخه قبلی به پیش‌نویس','history'):'')+(P[k].draft?button('discard:'+k,'حذف پیش‌نویس','','danger'):'')+'</div>'}
let collect,editing
function editor(k){
 editing=k;const x=copy(get(k))
 const fields={about:[['lead','معرفی',1500],['action','دکمه خدمات',60],['storyTitle','عنوان داستان',150],['story','داستان پینسو',5000],['ownerTitle','عنوان بخش کسب‌وکارها',150],['owner','توضیحات کسب‌وکارها',3000],['mapText','راهنمای نقشه',500],['mapLabel','عنوان پیوند نقشه',100],['lat','عرض جغرافیایی',15],['lng','طول جغرافیایی',15]],contact:[['lead','معرفی',800],['phone','تلفن تماس با کد شهر (اختیاری)',16],['address','نشانی (اختیاری)',450],['hours','ساعت پاسخ‌گویی (اختیاری)',180],['notice','راهنمای فرم',500],['subjects','موضوع‌ها، هر مورد در یک خط',1200],['success','پیام پس از ثبت',150]],help:[['placeholder','راهنمای جست‌وجو',120],['cta','عنوان بخش تماس',120],['lead','متن بخش تماس',500],['action','دکمه تماس',60]]}
 const all=[['badge','برچسب بالای صفحه',90],['title','عنوان اصلی',160],...fields[k]]
 modal('ویرایش '+names[k],'<form><div class="editor"><div>'+all.map(([v,l,m])=>input(v,l,x[v],m,m>200||v==='title'&&k==='about',!['phone','hours','address'].includes(v))).join('')+(k==='contact'?check('enabled','پذیرش پیام جدید',x.enabled):'')+(x.cards||[]).map((c,i)=>'<details><summary>کارت '+n(i+1)+' · '+esc(c.title)+'</summary>'+input('t'+i,'عنوان',c.title,100)+input('p'+i,'متن',c.text,600,true)+input('l'+i,'عنوان دکمه',c.label,60)+'<label>مقصد<select name="s'+i+'">'+Object.entries(labels).map(v=>opt(...v)).join('')+'</select></label></details>').join('')+history17(k)+'</div><div class="side">'+art(k)+'<h2></h2><p></p></div></div>'+controls(k)+'</form>',true)
 const f=$('form').elements
 ;(x.cards||[]).forEach((c,i)=>f['s'+i].value=c.link)
 collect=()=>{for(const [v] of all)x[v]=f[v].value.trim();if(k==='contact'){x.enabled=f.enabled.checked;x.phone=x.phone.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16).replace(/[ -]/g,'')}
 ;(x.cards||[]).forEach((c,i)=>Object.assign(c,{title:f['t'+i].value.trim(),text:f['p'+i].value.trim(),label:f['l'+i].value.trim(),link:f['s'+i].value}));return x}
 $('form').onsubmit=e=>e.preventDefault()
 $('form').oninput=()=>{$('.side h2').textContent=f.title.value;$('.side p').textContent=f.lead.value};$('form').oninput()
}
function message(x){
 modal('پیگیری پیام '+esc(x.code),'<div class="info">'+esc(x.name)+' · '+esc(x.phone)+'<br>'+esc(x.province)+'، '+esc(x.city)+' · '+esc(x.period)+'<br>'+date(x.stamp)+'</div><h3>'+esc(x.subject)+'</h3><p>'+esc(x.ref)+'</p><div class="info">'+esc(x.body)+'</div><form><label>وضعیت رسیدگی<select name="status">'+Object.entries(modes).map(a=>opt(...a)).join('')+'</select></label>'+input('note','یادداشت داخلی • برای فرستنده ارسال نمی‌شود',x.note,2000,true,false)+'<button class="primary">ثبت تغییرات</button></form>')
 const f=$('form').elements;f.status.value=x.status
 $('form').onsubmit=e=>{e.preventDefault();save({op:'message',id:x.id,rev:x.rev||1,status:f.status.value,note:f.note.value.trim()})}
}
function faqDraw(){
 function tools(i,j=-1){
 const ar=j<0?groups:groups[i].items,k=j<0?i:j,key=':'+i+':'+j
 return '<div class="flex">'+(j<0?button('question:'+i,'پرسش','plus','soft'):'')+button('modify'+key,'ویرایش','pencil','iconOnly')+(k?button('up'+key,'بالا','arrow-up','iconOnly'):'')+(k<ar.length-1?button('down'+key,'پایین','arrow-down','iconOnly'):'')+button('delete'+key,'حذف','trash-2','iconOnly danger')+'</div>'
 }
 $('#screen').innerHTML='<div class="title bar">'+button('group','موضوع جدید','plus','primary')+history17('faq')+'</div>'+groups.map((g,i)=>'<div class="row"><div class="title"><div><h3>'+esc(g.name)+' '+chip(n(g.items.length)+' پرسش',g.on?'new':'working')+'</h3>'+(!g.on?'<small>موضوع غیرفعال</small>':'')+'</div>'+tools(i)+'</div>'+g.items.map((x,j)=>'<details><summary>'+esc(x.q)+(!x.on?'　'+chip('مخفی','working'):'')+'</summary><p>'+esc(x.a)+'</p>'+tools(i,j)+'</details>').join('')+'</div>').join('')+controls('faq')
 icons()
}
function groupEdit(i,j){
 const ar=j===-1?groups:groups[i].items,k=j===-1?i:j,x=ar[k]
 modal(j===-1?'موضوع راهنما':'پرسش و پاسخ','<form>'+(j===-1?input('title','نام موضوع',x?.name,90):input('q','پرسش',x?.q,250)+input('a','پاسخ',x?.a,3000,true))+check('enabled','نمایش در راهنما',x?.on??true)+'<button class="primary">اعمال تغییرات</button></form>')
 $('form').onsubmit=e=>{e.preventDefault();const f=e.target.elements,v={on:f.enabled.checked}
 if(j===-1){v.name=f.title.value.trim();if(!v.name||groups.some((g,n)=>g.name===v.name&&n!==i))return error('نام موضوع معتبر و غیرتکراری وارد کنید.');v.items=x?.items||[]}
 else{v.q=f.q.value.trim();v.a=f.a.value.trim();if(!v.q||!v.a)return error('پرسش و پاسخ را کامل کنید.')}
 if(!x&&ar.length>=(j===-1?35:60))return error('ظرفیت این فهرست تکمیل شده است.')
 ar[k]=v;D.close();dirty=true;faqDraw();notice('برای ثبت نهایی، پیش‌نویس را ذخیره یا منتشر کنید.')}
}
async function save(a){
 if(busy)return
 busy=true;$('#inside').inert=true;$('#screen').inert=true;$('p[role]').textContent=''
 try{
 const x=P[a.slug]
 if(x)a.rev=x.rev
 if(!state.demo){
 const res=await fetch(location.pathname,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(a)})
 const j=await res.json().catch(()=>({}))
 if(!res.ok||!j.ok)throw Error(({409:'نسخه تغییر کرده، صفحه را تازه کنید.',419:'نشست پایان یافته، دوباره وارد شوید.',403:'دسترسی ندارید.'})[res.status]||j.errors?.pages?.[0]||'اطلاعات فرم را بررسی و دوباره تلاش کنید.')
 if(x)P[a.slug]=j.page
 }else if(x){
 if(a.op==='publish'){x.prev=x.live;x.live=copy(a.data);x.draft=null}
 else x.draft=a.op==='restore'?copy(x.prev):a.op==='discard'?null:copy(a.data)
 x.rev++
 }
 if(a.op==='message')Object.assign(state.messages.find(m=>m.id===a.id),{note:a.note,status:a.status,rev:a.rev+1})
 if(a.slug==='faq'){groups=copy(get('faq').groups);dirty=false}
 D.close();draw();notice(({message:'وضعیت پیام ثبت شد',restore:'نسخه قبلی در پیش‌نویس قرار گرفت',publish:'تغییرات منتشر شد',discard:'پیش‌نویس حذف شد',draft:'پیش‌نویس ذخیره شد'})[a.op])
 }catch(e){error(e.message)}finally{busy=false;$('#inside').inert=false;$('#screen').inert=false}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-do]');if(!b||busy)return
 const [op,key,idx]=b.dataset.do.split(':'),i=+key,j=+idx
 if(op==='tab'){screen17=key;draw();scrollTo(0,0)}
 if(op==='view')preview(key,get(key))
 if(op==='edit')editor(key)
 if(op==='msg')message(state.messages.find(x=>x.id===i))
 if(op==='group')groupEdit(groups.length,-1)
 if(op==='question')groupEdit(i,groups[i].items.length)
 if(op==='modify')groupEdit(i,j)
 if(['up','down','delete'].includes(op)){
 const ar=j===-1?groups:groups[i].items,k=j===-1?i:j
 if(op==='delete'){if(!confirm('این مورد و محتوای آن از فهرست ویرایش حذف شود؟'))return;ar.splice(k,1)}
 else{const dst=k+(op==='up'?-1:1);ar.splice(dst,0,ar.splice(k,1)[0])}
 dirty=true;faqDraw()
 }
 if(['restore','discard'].includes(op)&&confirm('پیش‌نویس و تغییرات ذخیره‌نشده جایگزین شوند؟'))save({op,slug:key})
 if(['publish','draft','preview'].includes(op)){
 const faq=screen17==='faq',slug=faq?'faq':editing
 if(op==='preview')return faq?preview('help',get('help')):preview(slug,collect())
 if(!faq){
 const bad=$('form :invalid');if(bad){const d=bad.closest('details');if(d)d.open=true;bad.reportValidity();return}
 }
 const data=faq?{groups}:collect()
 if(slug==='about'&&(!data.lat||!data.lng||!(Math.abs(+data.lat)<=90&&Math.abs(+data.lng)<=180)))return error('مختصات نقشه معتبر نیست.')
 if(slug==='contact'&&data.phone&&!/^\+?[0-9]{7,15}$/.test(data.phone))return error('شماره تماس معتبر نیست.')
 save({op,slug,data})
 }
})
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#return').onclick=()=>$('#reader').close()
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#back').onclick=()=>state.demo?preview('about',get('about')):location.assign('/admin')
$('#back').innerHTML=ic(state.demo?'eye':'arrow-right')+(state.demo?'پیش‌نمایش':'بازگشت')
draw()
