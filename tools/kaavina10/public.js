const b10Live=new Map(),b10Town=new Map()
for(const x of window.kv10.public){
 const cat=+x.category.slice(1),pos=+x.city.slice(1),i=10000000000+x.id
 if(!services[cat]||!cities[pos])continue
 const info=x.info
 const item={i,cat,n:x.name,a:info.address,z:info.district||cities[pos],city:cities[pos],r:0,v:0,listing:x,cover:x.pics[0],demo:true,img:null,h:x.hours.map(([n,s,e])=>[demoHours[n][0],s,e]),lat:info.lat,lng:info.lng,pos}
 b10Live.set(i,item)
 if(!b10Town.has(pos))b10Town.set(pos,[])
 b10Town.get(pos).push(item)
}
const b10Rows=(pos)=>b10Town.get(pos)||[]
async function b10Media(form){
 const pics=[]
 for(const type of ['cover','logo','gallery','portfolio','certificates']){
  for(const file of form.elements[type]?.files||[]){
   if(pics.length>=16||file.size>10000000||!/^image\/(jpeg|png|webp)$/.test(file.type))throw Error('حداکثر ۱۶ عکس PNG، JPG یا WebP تا ۱۰ مگابایت برای هر تصویر مجاز است.')
   const img=await createImageBitmap(file),c=document.createElement('canvas'),ctx=c.getContext('2d')
   let size=type==='logo'?420:1150,src
   do{
    const scale=Math.min(1,size/Math.max(img.width,img.height))
    c.width=Math.max(1,Math.round(img.width*scale));c.height=Math.max(1,Math.round(img.height*scale))
    ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.drawImage(img,0,0,c.width,c.height)
    src=c.toDataURL('image/jpeg',.78).split(',')[1];size*=.8
   }while(src.length>220000)
   img.close();pics.push({type,data:src})
  }
 }
 return pics
}
function b10Key(ticket){return key09('media10_'+ticket)}
async function b10Send(d,level,period,edit){
 const {ticket10,reviewed,pos,category10,...data}=d
 const saved=sessionStorage.getItem(b10Key(ticket10))
 if(!saved)throw Error('اطلاعات این زبانه پیدا نشد. فرم را دوباره ثبت کنید.')
 data.mobile=String(data.mobile||'').replace(/[۰-۹٠-٩]/g,n=>n.charCodeAt(0)%16).replace(/[\s-]/g,'').replace(/^\+98/,'0')
 if(data.publicPhone)data.publicPhone=data.publicPhone.replace(/[۰-۹٠-٩]/g,n=>n.charCodeAt(0)%16)
 const r=await fetch('/member/listings',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json','X-CSRF-TOKEN':kv09.csrf},body:JSON.stringify({ticket:ticket10,data,city:'c'+pos,category:category10,tier:level,months:period,id:edit?.id,version:edit?.version,images:JSON.parse(saved),agree:true})})
 if(r.status===401||r.status===419)throw Error('دوباره وارد حساب کاربری شوید.')
 if(!r.ok){const j=await r.json().catch(()=>({}));throw Error(j.errors?.person?.[0]||'اطلاعات فرم، نوع و حجم تصاویر و شماره تماس را بررسی کنید.')}
 const result=await r.json()
 return result
}
function b10Panel(host){
 if(!host||!kv10.mine.length)return
 const p=document.createElement('section')
 p.style.cssText='padding:18px;margin:12px 0 22px;background:white;border-radius:20px;box-shadow:0 6px 25px #1527560a;color:#14264c'
 const status={pending:'در صف بررسی',changes:'نیاز به اصلاح',rejected:'رد شده',paused:'انتشار متوقف',archived:'بایگانی',published:'تأیید شده'}
 p.innerHTML='<h2 style="font-size:18px">پیگیری ثبت کسب‌وکار</h2>'+kv10.mine.map(x=>'<div style="padding:15px 0;border-top:1px solid #e7ebf4;line-height:2;overflow-wrap:anywhere"><strong>'+esc(x.name)+'</strong>　<b style="color:#08776e">'+(x.live?'منتشر شده':x.state==='published'?'فعلاً خارج از نمایش':status[x.state])+'</b><br><small>'+esc(x.type)+' • '+esc(x.region)+' • '+['سیلور','گلد','الماس'][x.tier]+' • '+x.months+' ماه • رسید آزمایشی <bdi>'+x.receipt+'</bdi></small>'+(x.reason?'<p>'+esc(x.reason)+'</p>':'')+(x.state==='changes'?'<a class="primary" href="/submit?fix='+x.id+'">اصلاح و ارسال دوباره</a>':x.live?'<a class="primary" href="/listing/'+x.id+'">مشاهده صفحه</a>':'')+'</div>').join('')
 host.prepend(p)
}
