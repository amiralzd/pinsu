function displayAds13(){
 const position=id=>document.getElementById(id)
 const host=document.createElement('div')
 host.className='k13spot';host.hidden=true
 const toolbar=document.querySelector('.kh-tabs')
 if(toolbar)toolbar.after(host);else document.getElementById('picks')?.before(host)
 const targets=[host,position('adRow'),position('endAd'),position('sponsor')]
 fetch('/promotions/c'+cityIndex,{headers:{Accept:'application/json'}}).then(r=>r.ok?r.json():[]).then(rows=>{
  for(const a of rows){
   let target=targets[a.slot]
   if(a.slot===4){
    target=document.createElement('section');target.className='k13float';target.hidden=true
    const btn=document.createElement('button');btn.textContent='×';btn.setAttribute('aria-label','بستن تبلیغ');btn.onclick=()=>target.remove()
    target.append(btn);document.body.append(target)
    const reveal=()=>{if(scrollY>520||!target.isConnected){target.hidden=false;removeEventListener('scroll',reveal)}}
    addEventListener('scroll',reveal,{passive:true});reveal()
   }else if(target){target.classList.add('k13spot');target.hidden=false}
   if(!target)continue
   const link=document.createElement('a');link.className='k13unit t'+a.tone;link.href='/listing/'+a.listing
   if(a.src){const img=new Image();img.src=a.src;img.alt='';img.onerror=()=>img.remove();link.append(img)}
   const content=document.createElement('div')
   for(const [tag,str] of [['small','تبلیغ · '+a.name],['strong',a.title],['span',a.copy],['b',a.cta+' ←']]){
    const el=document.createElement(tag);el.textContent=str;content.append(el)
   }
   link.append(content);target.append(link)
   const ping=event=>fetch('/promotions/event',{method:'POST',keepalive:true,headers:{'X-CSRF-TOKEN':window.kv09.csrf,'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({event,token:a.token})}).catch(()=>{})
   link.addEventListener('click',()=>ping('clicks'),{once:true})
   let timer,visible=false,seen=false
   const watch=()=>{clearTimeout(timer);if(!seen&&visible&&!document.hidden)timer=setTimeout(()=>{if(link.isConnected){ping('views');seen=true;observer.disconnect();document.removeEventListener('visibilitychange',watch)}},1000)}
   const observer=new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>=.5;watch()},{threshold:[0,.5]})
   observer.observe(link);document.addEventListener('visibilitychange',watch)
   const expire=()=>{const left=a.ends*1000-Date.now();if(left>0)return setTimeout(expire,Math.min(left,3600000));observer.disconnect();document.removeEventListener('visibilitychange',watch);target.remove()}
   expire()
  }
 }).catch(()=>{})
}
queueMicrotask(displayAds13)
