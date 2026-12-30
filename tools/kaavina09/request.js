if(params.get('ownership')==='1'&&user.role!=='owner'){
 const panel=document.createElement('section')
 panel.className='me-box me-form';panel.style.marginBottom='18px'
 panel.innerHTML='<h2>دسترسی صاحب کسب‌وکار</h2>'+(user.role==='pending'?'<p>درخواست «'+esc(user.business)+'» در انتظار بررسی مدیر است.</p>':(user.role==='rejected'?'<p>درخواست قبلی تأیید نشد. می‌توانید دوباره درخواست بدهید.</p>':'')+'<form class="me-form"><label>نام کسب‌وکار<input name="business" required maxlength="100" value="'+esc(user.business||'')+'"></label><button class="me-btn on">ارسال درخواست مالکیت</button></form>')
 $('#mePage').prepend(panel)
 const f=panel.querySelector('form')
 if(f)f.onsubmit=async e=>{e.preventDefault();try{await post09({op:'request',business:f.elements.business.value});location.reload()}catch(err){toast(err.message)}}
}
