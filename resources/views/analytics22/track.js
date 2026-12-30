;(()=>{
const token=document.currentScript.dataset.kv22
let last='',stamp=0
function send(q){
 const term=q?.value?.trim().slice(0,100)
 if(!term||term===last&&Date.now()-stamp<1500)return
 last=term;stamp=Date.now()
 fetch('/events22/search',{method:'POST',keepalive:true,headers:{'X-CSRF-TOKEN':token,Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({term})}).catch(()=>{})
}
document.addEventListener('submit',e=>{if(e.target.matches('.sTop form'))send(e.target.querySelector('#searchText'))},true)
document.addEventListener('click',e=>{
 if(e.target.closest('#kxGo'))send(document.querySelector('#filterBiz'))
 if(e.target.closest('.kn-hit'))send(document.querySelector('#instant'))
},true)
})()
