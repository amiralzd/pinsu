const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const params=new URLSearchParams(location.search),titles={admin:'مدیریت نظرات',owner:'نظرات مشتریان',public:'تجربه مشتریان',mine:'نظرات من'},labels={pending:'در انتظار بررسی',approved:'منتشر شده',rejected:'رد شده',withdrawn:'پس گرفته شده'},ops={allow:'انتشار نظر',block:'رد نظر',publish:'انتشار پاسخ',deny:'رد پاسخ',reply:'پاسخ به مشتری',write:'ثبت نظر',withdraw:'پس گرفتن نظر'},shop=id=>state.shops.find(x=>x.id==id),star=v=>'<span class="stars" aria-label="'+n(v)+' از پنج">'+[1,2,3,4,5].map(i=>'<span class="'+(i<=v?'lit':'')+'">'+ic('star')+'</span>').join('')+'</span>',fmt=t=>new Date(t*1000).toLocaleDateString('fa-IR',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tehran'}),chip=k=>'<span class="tag '+k+'">'+labels[k]+'</span>',opt=(v,l)=>'<option value="'+v+'">'+esc(l)+'</option>'
let tab=params.has('open')?'open':'all',page=0,busy=false,id=shop(params.get('shop'))?.id||state.shops[0]?.id
const visible=()=>state.rows.filter(x=>({owner:x.status==='approved',mine:x.mine,public:x.listing==id&&(x.mine||x.status==='approved'),admin:x.status!=='withdrawn'})[state.role]&&(!$('#shop').value||x.listing==$('#shop').value))
function start(){
 const r=state.role,s=shop(id)
 $('#back').innerHTML=ic(state.demo?'repeat':'arrow-right')+(state.demo?({admin:'نمای مالک',owner:'نمای مشتری',public:'نظرات من',mine:'نمای مدیر'})[r]:'بازگشت')
 $('h1').textContent=r==='public'?s.name:titles[r]
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی · ':'')+({admin:'بررسی دیدگاه‌ها و پاسخ‌های کسب‌وکارها',owner:'پیگیری بازخوردها و پاسخ به مشتریان',public:'دیدگاه‌ها و امتیازهای مشتریان',mine:'وضعیت انتشار و پاسخ کسب‌وکارها'})[r]
 $('#shop').hidden=r==='public'||state.shops.length<2
 $('#shop').innerHTML=opt('','همه کسب‌وکارها')+state.shops.map(s=>opt(s.id,s.name)).join('')
 if(!$('#shop').hidden&&params.has('shop')&&s)$('#shop').value=id
 $('#write').hidden=r!=='public'||state.own
 $('#write').textContent=state.user?(visible().some(x=>x.mine)?'ویرایش نظر':'ثبت نظر'):'ورود برای ثبت نظر'
 $('#stars').innerHTML=opt('','همه امتیازها')+[5,4,3,2,1].map(i=>opt(i,n(i)+' ستاره')).join('')
 $('#q').value='';page=0;summary();render()
}
function summary(){
 const a=visible().filter(x=>x.status==='approved'),avg=a.reduce((s,x)=>s+x.stars,0)/(a.length||1)
 $('#summary').innerHTML='<div class="score"><h2>'+(state.role==='mine'?'میانگین نظرات من':'میانگین امتیاز')+'</h2><i class="big" data-lucide="star"></i><div class="flex"><strong>'+(a.length?n(avg.toFixed(1)):'—')+'</strong>'+star(Math.round(avg))+'</div><small>'+n(a.length)+' نظر منتشر شده</small></div><div class="card hist"><h2>توزیع امتیازها</h2>'+[5,4,3,2,1].map(i=>{let c=a.filter(x=>x.stars===i).length;return '<button data-star="'+i+'" aria-label="'+n(i)+' ستاره">'+n(i)+ic('star')+'<em><i style="width:'+100*c/(a.length||1)+'%"></i></em><small>'+n(c)+'</small></button>'}).join('')+'</div><div class="card help">'+ic('badge-check')+'نشان «مراجعه تأییدشده» برای مشتریانی است که در زمان ثبت نظر، نوبت انجام‌شده در همین کسب‌وکار دارند.</div>'
}
function render(){
 const r=state.role,all=visible(),tabs={all:'همه',pending:'در انتظار',approved:'منتشر شده',replies:'بررسی پاسخ',rejected:'رد شده',open:'بی‌پاسخ',answered:'پاسخ‌دار',verified:'مراجعه تأییدشده'},keys={admin:['all','pending','replies','approved','rejected'],owner:['all','open','answered'],mine:['all','pending','approved','rejected'],public:['all','verified','answered']}[r]
 const match=(x,k)=>k==='all'||(k==='replies'?x.answer==='pending'&&x.status==='approved':k==='open'?!x.reply||x.answer==='rejected':k==='answered'?x.answer==='approved':k==='verified'?x.verified:k===x.status)
 if(!keys.includes(tab))tab='all'
 $('#tabs').innerHTML=keys.map(k=>'<button class="'+(tab===k?'on':'')+'" data-tab="'+k+'">'+tabs[k]+' <b>'+n(all.filter(x=>match(x,k)).length)+'</b></button>').join('')
 const q=$('#q').value.trim().toLowerCase(),f=$('#stars').value
 const list=all.filter(x=>match(x,tab)&&(!f||x.stars==f)&&[x.author,x.body,shop(x.listing).name,(['public','mine'].includes(r)&&x.answer!=='approved')?'':x.reply].join(' ').toLowerCase().includes(q)).sort((a,b)=>({high:-1,low:1,new:0}[$('#sort').value])*(a.stars-b.stars)||b.stamp-a.stamp)
 document.querySelectorAll('[data-star]').forEach(b=>b.classList.toggle('on',b.dataset.star===f))
 page=Math.max(0,Math.min(page,Math.ceil(list.length/8)-1))
 $('#list').innerHTML=list.slice(page*8,page*8+8).map((x,i)=>{
 const btn=(k,c='',t=ops[k])=>'<button data-op="'+k+'" data-id="'+x.id+'" class="'+c+'">'+t+'</button>',admin=r==='admin',owner=r==='owner',pub=x.status==='approved',show=x.reply&&(admin||owner||x.answer==='approved')
 let buttons=''
 if(admin){
 if(!pub)buttons+=btn('allow','primary')
 if(x.status!=='rejected')buttons+=btn('block','warn',pub?'توقف انتشار':'رد نظر')
 if(pub&&show){if(x.answer!=='approved')buttons+=btn('publish','primary');if(x.answer!=='rejected')buttons+=btn('deny','warn')}
 }else if(owner)buttons=btn('reply','cta',show?'ویرایش پاسخ':'پاسخ به مشتری')
 else if(x.mine){if(shop(x.listing).active&&!state.own)buttons+=btn('write','cta','ویرایش نظر');if(x.status!=='withdrawn')buttons+=btn('withdraw','warn')}
 return '<article class="card" style="--delay:'+i*36+'ms"><div class="title"><div class="flex person"><span class="avatar">'+esc(x.author[0])+'</span><div><b>'+esc(x.author)+'</b><small>'+esc(r==='public'?fmt(x.stamp):shop(x.listing).name)+'</small></div></div>'+star(x.stars)+'</div><p>'+esc(x.body)+'</p><div class="meta"><span>'+(r==='public'&&pub?'':chip(x.status))+(x.verified?'<small class="verify">'+ic('badge-check')+'مراجعه تأییدشده</small>':'')+'</span><small>'+(r==='public'?'':fmt(x.stamp))+'</small></div>'+(x.reason?'<p class="info">دلیل رد نظر · '+esc(x.reason)+'</p>':'')+(show?'<div class="answer"><div class="title"><b>پاسخ کسب‌وکار</b>'+chip(x.answer)+'</div><p>'+esc(x.reply)+'</p>'+((admin||owner)&&x.why?'<p>دلیل رد پاسخ · '+esc(x.why)+'</p>':'')+'</div>':'')+'<div class="actions">'+buttons+'</div></article>'
 }).join('')||'<div id="empty">'+ic('message-square')+'<p>نظری برای نمایش وجود ندارد.</p>'+(all.length?'<button id="reset">پاک کردن فیلترها</button>':'')+'</div>'
 $('footer').hidden=list.length<=8;$('footer').innerHTML='<button data-go="-1" '+(!page?'disabled':'')+'>قبلی</button><small>صفحه '+n(page+1)+' از '+n(Math.ceil(list.length/8))+'</small><button data-go="1" '+((page+1)*8>=list.length?'disabled':'')+'>بعدی</button>'
 icons()
}
function modal(op,x){
 const writing=op==='write',reply=op==='reply',reject=['deny','block'].includes(op),max=writing?1200:reply?900:300
 let stars=x?.stars||0
 $('#heading').textContent=ops[op]
 $('#inside').innerHTML='<form><div class="info">'+esc(shop(x?.listing||id).name)+(writing?'<br>نام کوچک شما نمایش داده می‌شود. '+(x?'ویرایش، نظر و پاسخ قبلی را از نمایش خارج می‌کند. ':'')+'نظر پس از تأیید منتشر می‌شود.':'<br>'+esc(['deny','publish'].includes(op)?x.reply:x.body))+'</div>'+(writing?'<div class="rate"></div>':'')+(writing||reply||reject?'<label>'+(writing?'تجربه شما (حداقل ۱۰ نویسه)':reply?'پاسخ شما پس از تأیید منتشر می‌شود':'دلیل تصمیم')+'<textarea required minlength="'+(writing?10:3)+'" maxlength="'+max+'">'+esc(writing?x?.body:reply?x.reply:'')+'</textarea><small id="count"></small></label>':'')+'<div class="actions"><button id="yes" class="primary">'+(writing||reply?'ارسال برای بررسی':'تأیید')+'</button></div></form>'
 const err=$('p[role]'),t=$('textarea');err.textContent=''
 if(t){t.oninput=()=>$('#count').textContent=n(t.value.length)+' از '+n(max);t.oninput()}
 function rate(){$('.rate').innerHTML=[1,2,3,4,5].map(i=>'<button type="button" aria-pressed="'+(i<=stars)+'" aria-label="'+n(i)+' ستاره" class="'+(i<=stars?'lit':'')+'" data-rate="'+i+'">'+ic('star')+'</button>').join('');icons()}
 if(writing){rate();$('.rate').onclick=e=>{let b=e.target.closest('button');if(b){stars=+b.dataset.rate;rate()}}}
 D.showModal()
 $('form').onsubmit=async e=>{
 e.preventDefault();if(busy)return
 if(writing&&!stars){err.textContent='امتیاز را انتخاب کنید.';return}
 const body=t?.value.trim()
 if(t&&body.length<(writing?10:3)){err.textContent='متن کوتاه است.';return}
 const a={op,listing:x?.listing||id,rev:x?.rev||0,id:x?.id,stars,body,reason:reject?body:null}
 busy=true;$('#yes').disabled=true
 try{
 if(state.demo){
 if(!x){x={id:state.rows.length+1,author:'مریم',mine:true,listing:id,rev:0};state.rows.unshift(x)}
 if(writing)Object.assign(x,{stars,body,status:'pending',stamp:Date.now()/1000,reason:null,reply:null,answer:null})
 if(reply)Object.assign(x,{reply:body,answer:'pending',why:null})
 if(['allow','block','withdraw'].includes(op))Object.assign(x,{status:{allow:'approved',block:'rejected',withdraw:'withdrawn'}[op],reason:a.reason})
 if(['publish','deny'].includes(op))Object.assign(x,{answer:reject?'rejected':'approved',why:a.reason})
 x.rev++;D.close();summary();render();$('#toast').hidden=false;$('#toast').textContent=writing||reply?'برای بررسی ارسال شد':'تغییر ثبت شد';setTimeout(()=>$('#toast').hidden=true,2200)
 }else{
 const res=await fetch(location.pathname,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(a)})
 if(!res.ok)throw Error(({409:'نسخه نظر تغییر کرده، صفحه را تازه کنید.',419:'نشست منقضی شده است.',403:'دسترسی ندارید.',422:'اطلاعات ورودی را بررسی کنید.'})[res.status]||'ثبت انجام نشد.')
 location.reload()
 }
 }catch(e){err.textContent=e.message}finally{busy=false;$('#yes').disabled=false}
 }
}
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
$('#back').onclick=()=>{if(state.demo){state.role=({admin:'owner',owner:'public',public:'mine',mine:'admin'})[state.role];tab='all';start()}else location.assign(({admin:'/admin',owner:'/account?panel=owner',mine:'/account',public:'/listing/'+id})[state.role])}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#write').onclick=()=>state.user?modal('write',visible().find(x=>x.mine)):location.assign('/login?review='+id)
$('#shop').onchange=e=>{id=+e.target.value||state.shops[0]?.id;page=0;summary();render()}
for(let q of ['#q','#sort','#stars'])$(q).oninput=()=>{page=0;render()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const k=b.dataset
 if(k.op){const x=state.rows.find(x=>x.id==k.id);if(k.op==='write'&&state.role==='mine'){if(!state.demo)return location.assign('/reviews/'+x.listing);id=x.listing;state.role='public';start()}modal(k.op,x)}
 if(k.tab){page=0;tab=k.tab;render()}
 if(k.star){$('#stars').value=$('#stars').value===k.star?'':k.star;page=0;render()}
 if(k.go){page+=+k.go;render();$('.filters').scrollIntoView()}
 if(b.id==='reset'){tab='all';start()}
})
start()
