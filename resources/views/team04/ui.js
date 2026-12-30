const $=q=>document.querySelector(q),esc=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';'),icon=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),num=n=>Number(n).toLocaleString('fa-IR'),dt=n=>n?new Date(n*1000).toLocaleString('fa-IR',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Tehran'}):'بدون ورود';
const dlg=$('dialog'),can=k=>data.can.includes(k),member=id=>data.members.find(m=>m.id==id),role=id=>data.roles.find(r=>r.id==id);
const groups={admins:'مدیران',roles:'نقش‌ها',history:'فعالیت‌ها',finance:'گزارش مالی',settings:'تنظیمات سایت'},sym={admins:'users-round',roles:'shield-check',history:'history',finance:'wallet',settings:'settings-2'};
const ops={credentials:'تغییر نام کاربری و رمز عبور',invite:'افزودن مدیر',update:'ویرایش مدیر',remove:'حذف مدیر',renew:'صدور کد جدید',toggle:'تغییر وضعیت',reactivate:'فعال‌سازی دوباره',newRole:'ساخت نقش',editRole:'ویرایش نقش',delRole:'حذف نقش'};
const colors=['#7457ea','#069e89','#3a85ec','#d98a20','#d2598f'],actions=['view','create','edit','delete'];
let tab=Object.keys(groups).find(k=>can(k+'.view'))||'self',q='',rf='',sf='',page=1,timer,waiting=false;
function button(a,t,i,cls='',id=''){return '<button type="button" class="'+cls+'" data-a="'+a+'" data-id="'+id+'" aria-label="'+esc(t||'عملیات')+'">'+icon(i)+esc(t)+'</button>'}
const av=m=>'<span class="avatar" style="--c:'+colors[(m.id-1)%5]+'">'+esc((m.display||m.username).trim().slice(0,1))+'</span>';
function ident(m){return '<div class="ident">'+av(m)+'<div><b>'+esc(m.display||m.username)+'</b><small>@'+esc(m.username)+'</small></div></div>'}
const rn=m=>m.id==1?'مدیر اصلی':role(m.role_id)?.name||'بدون نقش';
function menu(){let me=member(data.uid),nav=Object.keys(groups).filter(k=>can(k+'.view')).map(k=>button(k,groups[k],sym[k],tab===k?'on':''));
 $('#nav').innerHTML=(data.uid==1?button('home','پیشخوان','layout-dashboard'):'')+'<small>مدیریت دسترسی</small>'+nav.join('')+'<small>حساب من</small>'+button('security','امنیت و خروج','lock-keyhole');
 $('#mobile').innerHTML=nav.slice(0,3).join('')+button('security','حساب من','user-round');
 $('#profile').innerHTML='<button data-a="security">'+av(me)+'<span>'+esc(me.display||me.username)+'<small>'+esc(rn(me))+'</small></span>'+icon('chevron-left')+'</button>';
 $('#tabs').innerHTML=nav.slice(0,3).join('');
}
function stat(label,n,i,c,j){return '<div class="stat" style="--n:'+j+';--c:'+c+'"><div class="tile">'+icon(i)+'</div><div><small>'+label+'</small><b>'+num(n)+'</b></div></div>'}
function render(){
 menu();$('#crumb').textContent=groups[tab]||'حساب من';
 $('h1').textContent=({admins:'مدیریت مدیران',roles:'نقش‌ها و مجوزها',history:'تاریخچه فعالیت‌ها'})[tab]||groups[tab]||'حساب من';
 $('#subtitle').textContent=({admins:'اعضای تیم و سطح دسترسی هر مدیر را مدیریت کنید.',roles:'برای هر بخش، مجوزهای موردنیاز را مشخص کنید.',history:'۱۰۰ تغییر اخیر حساب‌ها و نقش‌ها',finance:'آمار نمایشی پیشخوان B02',settings:'تنظیمات عمومی هسته پینسو'})[tab]||'';
 $('#action').innerHTML=tab==='admins'&&can('admins.create')?button('invite','افزودن مدیر','user-round-plus','primary'):tab==='roles'&&can('roles.create')?button('newRole','نقش جدید','plus','primary'):'';
 const m=data.members;
 $('#stats').innerHTML=can('admins.view')&&['roles','admins'].includes(tab)?[['کل مدیران',m.length,'users-round'],['مدیران فعال',m.filter(x=>+x.active&&+x.ready).length,'user-round-check'],['نقش‌ها',data.roles.length+1,'layers'],['در انتظار ورود',m.filter(x=>+x.active&&!+x.ready).length,'clock-3']].map(([t,n,i],j)=>stat(t,n,i,colors[j],j)).join(''):'';
 const c=$('#content');
 if(tab==='admins'){
 c.innerHTML='<article class="list"><div class="tools"><div class="search">'+icon('search')+'<input id="query" aria-label="جست‌وجو" placeholder="جست‌وجوی نام یا نام کاربری…" value="'+esc(q)+'"></div><select id="roles" aria-label="فیلتر نقش"><option value="">همه نقش‌ها</option><option value="root">مدیر اصلی</option>'+options()+'</select><select id="status" aria-label="وضعیت"><option value="">همه وضعیت‌ها</option><option value="active">فعال</option><option value="pending">در انتظار ورود</option><option value="off">غیرفعال</option></select></div><div id="rows"></div></article>';
 $('#roles').value=rf;$('#status').value=sf;
 $('#query').oninput=$('#roles').onchange=$('#status').onchange=()=>{q=$('#query').value;rf=$('#roles').value;sf=$('#status').value;page=1;rows()};rows()
 }else if(tab==='roles'){
 c.innerHTML='<div class="cards">'+[{id:0,name:'مدیر اصلی',abilities:[]},...data.roles].map((r,j)=>'<div class="card" style="--n:'+Math.min(j,5)+';--c:'+colors[j%5]+'"><div class="bar"><span class="tile">'+icon(j?'shield-check':'crown')+'</span>'+button('role','جزئیات','arrow-up-left','',r.id)+'</div><h3>'+esc(r.name)+'</h3><p>'+(j?num(r.abilities.length)+' مجوز':'دسترسی کامل و محافظت‌شده')+(can('admins.view')?' • '+num(m.filter(x=>(x.role_id||0)==r.id).length)+' مدیر':'')+'</p><div class="flex">'+(j?Object.keys(groups).filter(k=>r.abilities.includes(k+'.view')).map(k=>'<span class="role">'+groups[k]+'</span>').join(''):'<span class="role">تمام بخش‌ها</span>')+'</div></div>').join('')+'</div>'
 }else if(tab==='history')c.innerHTML='<article>'+(data.history.map(h=>'<div class="event">'+icon('activity')+'<span><b>'+esc(h.actor)+'</b> • '+esc(ops[h.operation])+' • '+esc(h.target)+'</span><small>'+dt(h.stamp)+'</small></div>').join('')||empty('هنوز تغییری ثبت نشده است.'))+'</article>';
 else if(tab==='settings')c.innerHTML='<article>'+Object.entries(data.settings).map(([k,v])=>'<div class="event">'+icon('settings')+esc(({brand:'نام سایت',timezone:'منطقه زمانی',calendar:'تقویم',currency:'ارز'})[k])+'<b>'+esc(v)+'</b></div>').join('')+'</article>';
 else if(tab==='finance')c.innerHTML='<article class="card"><p>درآمد ۷ روز اخیر • دادهٔ نمونه</p><h2>'+num(data.finance.amount)+' تومان</h2></article>';
 else c.innerHTML='<article class="card">برای شما هنوز مجوزی فعال نشده است.</article>';
 icons()
}
function options(){return data.roles.map(r=>'<option value="'+r.id+'">'+esc(r.name)+'</option>').join('')}
function empty(t){return '<div class="empty">'+icon('search-x')+'<p>'+t+'</p></div>'}
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[ً-ٟ\s‌]/g,'');
const status=m=>!+m.active?'off':+m.ready?'active':'pending';
const label=m=>({off:'غیرفعال',active:'فعال',pending:'نیاز به رمز'})[status(m)];
function rows(){
 const arr=data.members.filter(m=>(!rf||(m.role_id||'root')==rf)&&(!sf||sf===status(m))&&norm((m.display||'')+m.username).includes(norm(q)));
 const pages=Math.ceil(arr.length/8);page=Math.max(1,Math.min(pages,page));
 $('#rows').innerHTML=arr.length?'<table><thead><tr><th>نام مدیر</th><th>نقش</th><th>وضعیت</th><th>آخرین ورود</th><th>عملیات</th></tr></thead><tbody>'+arr.slice((page-1)*8,page*8).map((m,j)=>'<tr style="--n:'+j+'"><td>'+ident(m)+'</td><td><span class="role">'+icon(m.id==1?'crown':'shield')+esc(rn(m))+'</span></td><td><span class="tag '+status(m)+'">'+label(m)+'</span></td><td class="quiet">'+dt(m.last_login)+'</td><td>'+button('member','','ellipsis','',m.id)+'</td></tr>').join('')+'</tbody></table><div class="foot"><small>'+num(arr.length)+' مدیر • صفحه '+num(page)+' از '+num(pages)+'</small><div>'+(page>1?button('prev','قبلی','chevron-right'):'')+(page<pages?button('next','بعدی','chevron-left'):'')+'</div></div>':empty('مدیری با این مشخصات پیدا نشد.')+button('clear','پاک کردن فیلترها','rotate-ccw');icons()
}
function show(title,html){
 $('#modal').textContent=title;$('#inside').innerHTML=html+'<div role="alert" class="warn"></div>';icons();if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
function form(op,id,html){
 show(ops[op],'<form>'+html+'<button class="primary">'+icon('check')+(op==='invite'?'ساخت مدیر':'ذخیره تغییرات')+'</button></form>');
 $('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);save({op,id,...Object.fromEntries(f),abilities:f.getAll('abilities')})}
}
function matrix(rights,read=false){
 return '<div class="matrix"><b>بخش</b><span>مشاهده</span><span>ایجاد</span><span>ویرایش</span><span>حذف</span>'+Object.keys(groups).map(k=>'<b>'+groups[k]+'</b>'+actions.map((act,i)=>{
 const key=k+'.'+act;
 return i&& !['admins','roles'].includes(k)?'<span>—</span>':'<label><input type="checkbox" name="abilities" aria-label="'+groups[k]+' '+['مشاهده','ایجاد','ویرایش','حذف'][i]+'" value="'+key+'" '+(rights.includes(key)?'checked ':'')+(read||!can(key)?'disabled':'')+'></label>'
 }).join('')).join('')+'</div>'
}
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2800)}
function passFields(required){
 const item=(k,t,req)=>'<label>'+t+'</label><input type="password" dir="ltr" name="'+k+'" '+(req?'required':'')+' autocomplete="'+(k==='current_password'?'current-password':'new-password')+'" maxlength="72">';
 return item('current_password','رمز فعلی خودتان',true)+item('password',required?'رمز عبور مدیر جدید':'رمز جدید (برای حفظ رمز قبلی خالی بگذارید)',required)+item('password_confirmation','تکرار رمز جدید',required);
}
function change(a,id){
 if(a==='credentials'){
  const x=member(id);
  return form(a,id,'<label>نام کاربری</label><input name="username" autocomplete="off" dir="ltr" minlength="3" maxlength="40" required value="'+esc(x.username)+'">'+passFields(!+x.ready)+'<p>با ذخیره، نشست‌های این حساب بسته می‌شوند.</p>')
 }
 let m=member(id),r=role(id);
 if(a==='member'){
 let edit=m.id!=1&&m.id!=data.uid;
 return show('مشخصات مدیر',ident(m)+'<p style="margin:15px 0">'+esc(rn(m))+' • '+label(m)+'</p>'+(data.uid==1||m.id==data.uid?button('credentials','نام کاربری و رمز عبور','key-round','opt',m.id):'')+(m.id==data.uid?button('security','امنیت حساب من','lock','opt'):'')+(edit&&can('admins.edit')?button('update','ویرایش مشخصات و نقش','pencil','opt',id)+button('toggle',+m.active?'غیرفعال کردن':'فعال کردن','power','opt',id):'')+(edit&&can('admins.delete')?button('remove','حذف مدیر','trash-2','opt danger',id):'')+(m.id==1?'<p>این حساب اصلی محافظت شده است.</p>':''))
 }
 if(a==='invite'||a==='update'){
 form(a,id,'<label for="name">نام و نام خانوادگی</label><input id="name" name="name" required minlength="2" maxlength="60" value="'+esc(m?.display)+'"><label for="username">نام کاربری انگلیسی</label><input id="username" dir="ltr" name="username" required pattern="[A-Za-z0-9._\\-]{3,40}" value="'+esc(m?.username)+'" '+(m?'disabled':'')+'><label for="role">نقش</label><select required name="role_id" id="role"><option value="">انتخاب نقش</option>'+options()+'</select><p style="margin-top:12px">'+(m?'با ذخیره، نشست‌های مدیر بسته می‌شوند.':passFields(true))+'</p>');
 if(m)$('#role').value=m.role_id;return
 }
 if(a==='role'){
 const editable=id&&member(data.uid).role_id!=id;
 return show(r?.name||'مدیر اصلی',id?matrix(r.abilities,true)+(editable&&can('roles.edit')?button('editRole','ویرایش نقش','pencil','opt',id):'')+(editable&&can('roles.delete')?button('delRole','حذف نقش','trash-2','opt danger',id):''):'<p>دسترسی کامل به همه بخش‌ها. این نقش قابل تغییر و واگذاری نیست.</p>')
 }
 if(a==='editRole'||a==='newRole'){
 form(a,id,'<label for="name">عنوان نقش</label><input name="name" id="name" required minlength="2" maxlength="60" value="'+esc(r?.name)+'">'+matrix(r?.abilities||[])+'<p>'+(r?'نشست‌ها و دعوت‌های قبلی این نقش باطل می‌شوند. برای اعضای در انتظار ورود، مدیر اصلی باید کد تازه صادر کند.':'مجوزهای تیک‌خورده برای همه اعضای این نقش فعال می‌شوند.')+'</p>');
 $('.matrix').onchange=e=>{const [g,key]=e.target.value.split('.');if(key!=='view'&&e.target.checked)$('[value="'+g+'.view"]').checked=true;else if(key==='view'&&!e.target.checked)document.querySelectorAll('input[value^="'+g+'."]').forEach(x=>x.checked=false)};return
 }
 if(['renew','toggle','remove','delRole'].includes(a)){
 let t=a==='delRole'?r.name:m.display||m.username;
 show(ops[a],'<b>'+esc(t)+'</b><p>'+({renew:'رمز و رمزساز فعلی باطل و همه نشست‌های این حساب بسته می‌شود. کد جدید را به مدیر تحویل دهید.',toggle:+m?.active?'دسترسی این مدیر فوراً قطع می‌شود.':'دسترسی این مدیر دوباره فعال می‌شود.',remove:'این حساب و دسترسی‌های آن حذف می‌شوند. این کار قابل بازگشت نیست.',delRole:'فقط نقش‌های بدون عضو قابل حذف هستند.'})[a]+'</p>'+button('confirm','تأیید','check','primary'));$('[data-a=confirm]').onclick=()=>save({op:a,id});return
 }
}
function demoSave(d){
 let m=member(d.id),r=role(d.id),roleOp=d.op.endsWith('Role'),target=roleOp?(d.name||r.name):(d.username||m.username),ticket=null;
 if(roleOp&&d.op!=='delRole'&&!d.abilities.length)throw Error('حداقل یک مجوز انتخاب کنید.');
 if(roleOp&&data.roles.some(x=>x.name===d.name&&x.id!==d.id))throw Error('عنوان نقش تکراری است.');
 switch(d.op){
 case 'invite':if(data.members.some(x=>x.username.toLowerCase()===d.username.toLowerCase()))throw Error('نام کاربری تکراری است.');data.members.unshift({id:Date.now(),username:d.username,display:d.name,active:1,ready:0,role_id:+d.role_id,expires:Date.now()/1000+600});ticket='DEMO-ONLY';break;
 case 'update':Object.assign(m,{display:d.name,role_id:+d.role_id});break;
 case 'toggle':m.active=+!+m.active;break;
 case 'remove':data.members=data.members.filter(x=>x.id!=d.id);break;
 case 'renew':m.ready=0;m.expires=Date.now()/1000+600;ticket='DEMO-ONLY';break;
 case 'newRole':data.roles.push({id:Date.now(),name:d.name,abilities:d.abilities});break;
 case 'editRole':Object.assign(r,{name:d.name,abilities:d.abilities});break;
 case 'delRole':if(data.members.some(x=>x.role_id==d.id))throw Error('ابتدا نقش مدیران وابسته را تغییر دهید.');data.roles=data.roles.filter(x=>x.id!=d.id)
 }
 data.history.unshift({actor:member(data.uid).username,operation:d.op,target,stamp:Date.now()/1000});return {data,ticket,target}
}
async function save(d){
 if(waiting)return;waiting=true;dlg.querySelectorAll('button').forEach(x=>x.disabled=true);
 try{
 let out;
 if(data.demo)out=demoSave(d);
 else{
 let res=await fetch('/admin/team',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':data.csrf},body:JSON.stringify(d)});
 if([401,419].includes(res.status)){location.reload();return}
 if(res.status===403)throw Error('اجازه این تغییر را ندارید. سطح دسترسی نقش و حساب را بررسی کنید.');
 out=await res.json();if(!res.ok)throw Error(out.errors?.form?.[0]||'ذخیره انجام نشد. صفحه را تازه کنید.')
 }
 if(out.url){location.replace(out.url);return}data=out.data;q=sf=rf='';page=1;render();
 dlg.close();toast('تغییرات ذخیره شد.');
 }catch(e){$('.warn').textContent=e.message}finally{waiting=false;dlg.querySelectorAll('button').forEach(x=>x.disabled=false)}
}
function theme(dark){document.body.classList.toggle('dark',dark);$('[data-a=theme]').innerHTML=icon(dark?'sun':'moon');icons();try{localStorage.setItem('kv02theme',dark?'dark':'light')}catch{}}
document.onclick=async e=>{
 const b=e.target.closest('[data-a]');if(!b||waiting)return;let a=b.dataset.a,id=+b.dataset.id;
 if(a==='menu'){document.body.classList.toggle('open');return}
 document.body.classList.remove('open');
 if(a==='theme')return theme(!document.body.classList.contains('dark'));
 if(a==='close')return dlg.close();
 if(a==='copy'){try{await navigator.clipboard.writeText($('.ticket').textContent);b.textContent='کپی شد'}catch{b.textContent='کد را انتخاب و کپی کنید'}return}
 if(a==='security'||a==='home'){
 if(data.demo)return show(a==='home'?'پیشخوان':'امنیت حساب','<p>این بخش در نسخه نصب‌شده به '+(a==='home'?'داشبورد B02':'صفحه نشست‌ها و خروج B03')+' متصل است.</p>');
 location.href=a==='home'?'/admin':'/admin/security';return
 }
 if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;rows();return}
 if(groups[a]||a==='clear'){tab=a==='clear'?tab:a;page=1;q=rf=sf='';render();scrollTo(0,0);return}
 change(a,id)
};
$('#mask').onclick=()=>document.body.classList.remove('open');document.onkeydown=e=>{if(e.key==='Escape')document.body.classList.remove('open')};
dlg.oncancel=e=>{if(waiting)e.preventDefault()};dlg.onclose=()=>{$('#inside').innerHTML=''};
$('#preview').textContent=data.demo?'نسخه نمایشی':'';
try{theme(localStorage.getItem('kv02theme')==='dark')}catch{theme(false)}
window.onpageshow=e=>{if(e.persisted&&!data.demo)location.reload()};render()

if(new URLSearchParams(location.search).get('credentials')==='me')change('credentials',data.uid);