;window.offer23=(order,token)=>new Promise((resolve,reject)=>{
 const d=document.createElement('dialog')
 d.id='kv23';d.dir='rtl'
 d.innerHTML='<style>#kv23{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(420px,94vw);max-height:94dvh;padding:22px;border:none;border-radius:22px;background:#fff;color:#1b2445;font:14px/1.9 inherit;box-shadow:0 12px 70px #17174033;overflow:auto}#kv23::backdrop{background:#131738a8;backdrop-filter:blur(5px)}#kv23 .r23{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:12px 0}#kv23 input,#kv23 button{font:inherit;border:1px solid #e1e4f0;border-radius:12px;background:white;color:#473bba;padding:10px;cursor:pointer;width:auto;height:auto}#kv23 input{min-width:0;flex:1;cursor:text}#kv23 .pay23{background:#5646d9;color:white;width:100%;margin-top:12px}#kv23 button:disabled{opacity:.5}#kv23 output{display:block;color:#ad3757;font-size:13px}#kv23 .box23{background:#f2f1ff;padding:12px 16px;border-radius:16px;margin:12px 0}#kv23 h3{margin:0;color:#212749}</style><div class="r23"><h3>تأیید مبلغ اشتراک</h3><button type="button" class="exit23">بازگشت</button></div><div class="r23"><input dir="ltr" autocomplete="off" placeholder="کد تخفیف" maxlength="32"><button type="button" class="check23">اعمال کد</button></div><div class="box23"></div><output role="alert"></output><button type="button" class="pay23" disabled>ادامه پرداخت</button>'
 document.body.append(d)
 const find=q=>d.querySelector(q),input=find('input'),pay=find('.pay23'),check=find('.check23'),box=find('.box23'),msg=find('output'),money=n=>Number(n).toLocaleString('fa-IR')+' تومان'
 let current,seq=0
 function exit(){d.close();d.remove();reject(Error('پرداخت انجام نشد.'))}
 d.oncancel=e=>{e.preventDefault();exit()};find('.exit23').onclick=exit
 input.oninput=()=>{seq++;pay.disabled=true;current=null;msg.textContent='برای محاسبه مبلغ، اعمال کد را بزنید.';check.disabled=false}
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();calc()}}
 async function calc(){
 const id=++seq;check.disabled=pay.disabled=true;msg.textContent='';box.textContent='در حال محاسبه…'
 try{
 const r=await fetch('/account/offer',{method:'POST',headers:{'X-CSRF-TOKEN':token,Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({...order,coupon:input.value.trim()})})
 const v=await r.json();if(id!==seq||!d.open)return
 if(!r.ok)throw Error(v.errors?.person?.[0]||'کد یا مشخصات اشتراک معتبر نیست.')
 box.textContent=''
 const line=(a,b)=>{const row=document.createElement('div'),label=document.createElement('span'),price=document.createElement('b');row.className='r23';label.textContent=a;price.textContent=money(b);row.append(label,price);box.append(row)}
 line('تعرفه',v.base);if(v.saved){line(v.name,v.saved);box.lastChild.style.color='#007969';if(!v.manual&&v.coupon)msg.textContent='پیشنهاد خودکار تخفیف بیشتری دارد.'}
 line('قابل پرداخت',v.amount)
 current={amount23:v.amount,campaign23:v.campaign,rev23:v.rev,coupon:v.coupon};pay.disabled=false
 }catch(e){if(id===seq){box.textContent='برای ادامه بدون کد، آن را پاک و دوباره اعمال کنید.';msg.textContent=e.message}}finally{if(id===seq)check.disabled=false}
 }
 pay.onclick=()=>{if(current&&!pay.disabled){d.close();d.remove();resolve(current)}}
 check.onclick=calc;d.showModal();calc()
})
