 if(!staff()&&!x&&state.user&&!find('#add35')){
 const b=document.createElement('button')
 b.type='button';b.id='add35';b.textContent='افزودن به سبد رزرو'
 b.style.cssText='display:block;width:100%;margin-top:12px;padding:12px;background:#d9f9ee;color:#006451;border-radius:14px'
 f.append(b)
 b.onclick=async()=>{
 if(!t||b.disabled)return
 b.disabled=true
 try{
 const r=await fetch('/member/cart35',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({...req,op:'add',starts:t,note:f.elements.note?.value})})
 if(r.ok){location.assign('/cart');return}
 error(r.status===409?'زمان انتخابی آزاد نیست، با سبد تداخل دارد یا سبد پر است.':'ثبت در سبد انجام نشد. وارد حساب شوید و دوباره تلاش کنید.')
 }catch{error('اتصال برقرار نشد.')}finally{b.disabled=false}
 }
 }
