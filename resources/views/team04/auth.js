const $=q=>document.querySelector(q), icon=k=>'<i data-lucide="'+k+'"></i>', box=$('#box');
let mode=state.mode,origin=mode,busy=false;
const names={login:"ورود مدیران",security:"امنیت حساب"};
const dates=t=>new Date(t*1000).toLocaleString('fa-IR',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Tehran'});
function field(key,title,ic,attrs,placeholder){
 return '<label for="'+key+'">'+title+'</label><div class="field">'+icon(ic)+'<input required dir="ltr" id="'+key+'" name="'+key+'" '+attrs+' placeholder="'+placeholder+'">'+(key==='password'?'<button type="button" id="eye" aria-label="نمایش رمز">'+icon('eye')+'</button>':'')+'</div>'
}
function security(){
 const labels={login:'ورود موفق',failed:'تلاش ناموفق',recover:'بازیابی حساب',setup:'راه‌اندازی حساب',logout:'خروج',revoke:'لغو نشست'};
 return '<h1>امنیت حساب</h1><p>'+state.user+' • ورود با نام کاربری و رمز عبور</p><div class="row"><button data-go="panel">'+icon('arrow-right')+' بازگشت به پیشخوان</button><button class="danger" data-act="logout">'+icon('log-out')+' خروج از حساب</button></div><a class="primary" style="display:block;text-align:center;padding:12px" href="/admin/team?credentials=me">تغییر نام کاربری و رمز عبور</a><h2>نشست‌های فعال</h2>'+state.sessions.map(s=>'<div class="item">'+icon('monitor')+'<span>'+s.browser+'<small>آخرین فعالیت • '+dates(s.seen)+'</small></span>'+(s.id===state.current?'<b>نشست فعلی</b>':'<button data-act="revoke" data-id="'+s.id+'">پایان نشست</button>')+'</div>').join('')+'<details open><summary>آخرین رویدادهای ورود</summary>'+state.logs.map(s=>'<div class="item">'+icon(s.event==='failed'?'shield-alert':'shield-check')+'<span>'+labels[s.event]+'<small>'+s.browser+' • '+dates(s.stamp)+'</small></span></div>').join('')+'</details>'
}
function render(){
 document.body.classList.toggle('security',mode==='security');
 document.title=names[mode]+' | پینسو';
 const err='<div id="error" role="alert"></div>';
 const form='<h1>ورود مدیران</h1><p>برای دسترسی به پیشخوان پینسو وارد شوید.</p><form method="post" action="/admin/access">'+field('username','نام کاربری','user-round','autocomplete="username" maxlength="40" autocapitalize="none"','نام کاربری مدیر')+field('password','رمز عبور','lock-keyhole','type="password" maxlength="72" autocomplete="current-password"','رمز عبور خود را وارد کنید')+err+'<button class="primary">ورود به پنل مدیریت '+icon('arrow-left')+'</button></form>';
 box.innerHTML='<div>'+(mode==='security'?security()+err:form)+'</div>';
 if($('form'))$('form').onsubmit=e=>{e.preventDefault();send('login',Object.fromEntries(new FormData(e.target)))};
 lucide.createIcons()
}
async function send(action,data={}){
 if(busy)return;
 busy=true;$('#error').textContent='';if($('.primary'))$('.primary').disabled=true;
 try{
  const res=await fetch('/admin/access',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({action,...data})});
  if(res.status===419){location.replace('/admin/login');return}
  const out=await res.json();
  if(!res.ok){$('#error').textContent=out.error||'درخواست انجام نشد. صفحه را تازه کنید.';return}
  if(out.url){location.replace(out.url);return}
  location.reload()
 }catch{$('#error').textContent='پاسخ دریافت نشد. اتصال به سرور محلی را بررسی کنید.'}
 finally{busy=false;if($('.primary'))$('.primary').disabled=false}
}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 if(b.id==='help')$('dialog').showModal();
 if(b.id==='eye'){const p=$('#password');p.type=p.type==='password'?'text':'password';b.innerHTML=icon(p.type==='text'?'eye-off':'eye');b.ariaLabel=p.type==='text'?'پنهان کردن رمز':'نمایش رمز';lucide.createIcons()}
 if(b.dataset.go==='panel'){if(state.demo)render('login');else location.href='/admin';return}
 if(state.join&&b.dataset.go==='login'){location.href='/admin/login';return}
 if(b.dataset.go)render(b.dataset.go);
 if(b.dataset.act)send(b.dataset.act,{id:b.dataset.id})
};
window.addEventListener('pageshow',e=>{if(e.persisted&&!state.demo)location.reload()});
render(mode);