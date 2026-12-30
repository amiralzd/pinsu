const person09=window.kv09.user
async function post09(data){
 const r=await fetch('/member/action',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json','X-CSRF-TOKEN':window.kv09.csrf},body:JSON.stringify({version:person09?.version,...data})})
 if(r.status===419||r.status===401)throw Error('نشست منقضی شده است. صفحه را تازه کنید.')
 const j=await r.json()
 if(!r.ok)throw Error(j.errors?.person?.[0]||'اطلاعات واردشده را بررسی کنید.')
 return j
}
function key09(k){return person09?'kb09_'+person09.id+'_'+k:'kb2_'+k}
window.addEventListener('pageshow',ev=>{if(ev.persisted&&page==='account')location.reload()})
