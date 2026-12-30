const $=q=>document.querySelector(q), icon=k=>'<i data-lucide="'+k+'"></i>', box=$('#box');
let mode=state.mode,origin=mode,busy=false;
const names={login:'ورود مدیران',setup:'ساخت مدیر اصلی',otp:'تأیید دومرحله‌ای',recover:'بازیابی حساب',security:'امنیت حساب'};
const dates=t=>new Date(t*1000).toLocaleString('fa-IR',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Tehran'});
const sample='JBSWY3DPEHPK3PXPJBSWY3DPEHPK3PXP';
if(state.demo){
 const now=Date.now()/1000;Object.assign(state,{sessions:[{id:1,browser:'Chrome',seen:now},{id:2,browser:'Safari',seen:now-540}],current:1,user:'demo',logs:[{event:'login',browser:'Chrome',stamp:now},{event:'failed',browser:'Safari',stamp:now-400}]});
 $('nav').hidden=false;$('nav').innerHTML='<small>پیش‌نمایش تعاملی • اطلاعات واقعی وارد نکنید</small>'+Object.keys(names).map(k=>'<button data-go="'+k+'">'+names[k]+'</button>').join('');
}
function field(key,title,ic,attrs,placeholder){
 return '<label for="'+key+'">'+title+'</label><div class="field">'+icon(ic)+'<input required dir="ltr" id="'+key+'" name="'+key+'" '+attrs+' placeholder="'+placeholder+'">'+(key==='password'?'<button type="button" id="eye" aria-label="نمایش رمز">'+icon('eye')+'</button>':'')+'</div>'
}
function security(){
 const labels={login:'ورود موفق',failed:'تلاش ناموفق',recover:'بازیابی حساب',setup:'راه‌اندازی حساب',logout:'خروج',revoke:'لغو نشست'};
 return '<h1>امنیت حساب</h1><p>'+state.user+' • تأیید دومرحله‌ای فعال است</p><div class="row"><button data-go="panel">'+icon('arrow-right')+' بازگشت به پیشخوان</button><button class="danger" data-act="logout">'+icon('log-out')+' خروج از حساب</button></div><h2>نشست‌های فعال</h2>'+state.sessions.map(s=>'<div class="item">'+icon('monitor')+'<span>'+s.browser+'<small>آخرین فعالیت • '+dates(s.seen)+'</small></span>'+(s.id===state.current?'<b>نشست فعلی</b>':'<button data-act="revoke" data-id="'+s.id+'">پایان نشست</button>')+'</div>').join('')+'<details open><summary>آخرین رویدادهای ورود</summary>'+state.logs.map(s=>'<div class="item">'+icon(s.event==='failed'?'shield-alert':'shield-check')+'<span>'+labels[s.event]+'<small>'+s.browser+' • '+dates(s.stamp)+'</small></span></div>').join('')+'</details>'
}
function render(next,key){
 mode=next;
 if(mode!=='otp')origin=mode;
 const enroll=['setup','recover'].includes(mode),otp=mode==='otp';
 document.body.classList.toggle('security',mode==='security');document.body.classList.toggle('short',enroll||otp);
 document.title=names[mode]+' | پینسو';
 const demo=state.demo?'<div class="demo">'+(otp?'کد نمونه ۱۲۳۴۵۶':mode==='security'?'پیش‌نمایش با نشست‌های نمونه':'اطلاعات ساختگی برای تست تکمیل شده‌اند.')+'</div>':'';
 let form='<h1>'+names[mode]+'</h1><p>'+({login:'برای دسترسی به پیشخوان پینسو وارد شوید.',setup:'کد نصب را از ترمینال بردارید و مشخصات مدیر را تعیین کنید.',recover:'کد بازیابی را در ترمینال پروژه بگیرید. نام کاربری و رمز جدید را تعیین کنید و رمزساز را دوباره متصل کنید.',otp:key?'QR را با برنامهٔ رمزساز اسکن کنید یا کلید زیر را به‌صورت زمان‌محور وارد کنید.':'کد شش‌رقمی برنامهٔ رمزساز خود را وارد کنید.'})[mode]+'</p>';
 if(mode==='recover')form+='<code>php artisan kaavina:admin --recover</code>';
 if(otp&&key)form+='<canvas aria-label="اتصال رمزساز"></canvas><code id="key"></code>';
 form+=demo+'<form method="post" action="/admin/access">';
 if(otp)form+=field('code','کد یک‌بارمصرف','hash','autocomplete="one-time-code" inputmode="numeric" maxlength="6" minlength="6"','۰۰۰۰۰۰');
 else {
 if(enroll)form+=field('ticket','کد '+(mode==='setup'?'نصب':'بازیابی'),'key-round','maxlength="24" autocomplete="off"','کد ۲۴ کاراکتری ترمینال');
 form+=field('username','نام کاربری','user-round','autocomplete="username" maxlength="40" autocapitalize="none"','نام کاربری مدیر')+field('password',enroll?'رمز عبور جدید':'رمز عبور','lock-keyhole','type="password" maxlength="72" '+(enroll?'minlength="12" autocomplete="new-password"':'autocomplete="current-password"'),enroll?'حداقل ۱۲ نویسه':'رمز عبور خود را وارد کنید');
 if(!enroll)form+='<div class="row"><small>ورود با تأیید دومرحله‌ای</small><button type="button" data-go="recover">رمز را فراموش کردید؟</button></div>'
 }
 form+='<div id="error" role="alert"></div><button class="primary">'+(otp?'تأیید و ورود':enroll?'اتصال رمزساز':'ادامه ورود')+icon('arrow-left')+'</button></form>';
 if(otp||mode==='recover')form+='<button class="back" data-go="'+(otp?origin:'login')+'">بازگشت</button>';
 box.innerHTML='<div>'+(mode==='security'?demo+security()+'<div id="error" role="alert"></div>':form)+'</div>';
 if(key&&otp){$('#key').textContent=key;qrCanvas($('canvas'),'otpauth://totp/Pinsu:Admin?secret='+key+'&issuer=Pinsu')}
 if(state.demo){
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.go===mode));
  for(let [k,v] of Object.entries({username:'demo',password:'Example-only-03',ticket:'AAAAAAAAAAAAAAAAAAAAAAAA'}))if($('#'+k))$('#'+k).value=v
 }
 if($('form'))$('form').onsubmit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.target));if(data.code)data.code=data.code.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15);send(mode,data)};
 lucide.createIcons()
}
async function send(action,data={}){
 if(busy)return;
 if(state.demo){
  if(action==='otp'&&data.code!=='123456'){$('#error').textContent='کد نمونه ۱۲۳۴۵۶ است.';return}
  if(action==='revoke')state.sessions=state.sessions.filter(s=>s.id!==+data.id);
  return render(action==='logout'?'login':['revoke','otp'].includes(action)?'security':'otp',action==='recover'||action==='setup'?sample:null)
 }
 busy=true;$('#error').textContent='';if($('.primary'))$('.primary').disabled=true;
 try{
  const res=await fetch('/admin/access',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({action,...data})});
  if(res.status===419){location.replace('/admin/login');return}
  const out=await res.json();
  if(!res.ok){$('#error').textContent=out.error||'درخواست انجام نشد. صفحه را تازه کنید.';return}
  if(out.url){location.replace(out.url);return}
  state.csrf=out.csrf;render(out.mode,out.key)
 }catch{$('#error').textContent='پاسخ دریافت نشد. اتصال به سرور محلی را بررسی کنید.'}
 finally{busy=false;if($('.primary'))$('.primary').disabled=false}
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 if(b.id==='help')$('dialog').showModal();
 if(b.id==='eye'){const p=$('#password');p.type=p.type==='password'?'text':'password';b.innerHTML=icon(p.type==='text'?'eye-off':'eye');b.ariaLabel=p.type==='text'?'پنهان کردن رمز':'نمایش رمز';lucide.createIcons()}
 if(b.dataset.go==='panel'){if(state.demo)render('login');else location.href='/admin';return}
 if(b.dataset.go)render(b.dataset.go);
 if(b.dataset.act)send(b.dataset.act,{id:b.dataset.id})
};
window.addEventListener('pageshow',e=>{if(e.persisted&&!state.demo)location.reload()});
render(mode);
