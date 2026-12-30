const $=q=>document.querySelector(q),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=v=>Number(v).toLocaleString('fa-IR'),ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),D=$('dialog')
const pics=['/assets/p0.webp','/assets/p1.webp','/assets/p2.webp','/assets/p3.webp','/assets/p4.webp','/assets/p5.webp','/assets/p6.webp','/assets/p7.webp','/assets/p8.webp']
const time0=Date.now(),now=()=>state.now+Math.floor((Date.now()-time0)/1000),fmt=t=>new Date(t*1000).toLocaleDateString('fa-IR',{day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Tehran'}),local=t=>new Date((t+12600)*1000).toISOString().slice(0,16),opt=(v,l)=>'<option value="'+esc(v)+'">'+esc(l)+'</option>',topic=id=>state.topics.find(x=>x.id==id),post=id=>state.rows.find(x=>x.id==id),src=x=>x.img==='custom'?x.src:pics[Number(x.img.slice(1))],city=x=>state.cities[x.city]?.split(' · ')[0]||'',labels={all:'کل مقالات',published:'منتشرشده',scheduled:'زمان‌بندی',draft:'پیش‌نویس',archived:'بایگانی',off:'دسته غیرفعال'},status=x=>x.status!=='published'?x.status:!topic(x.topic)?.enabled?'off':x.starts>now()?'scheduled':'published',order=(a,b)=>b.featured-a.featured||b.starts-a.starts||b.id-a.id
let tab='all',page=0,busy=false
function paintHeader(){
 $('#desc').textContent=(state.demo?'پیش‌نمایش تعاملی · ':'')+fmt(now())
 const x=state.rows.filter(x=>status(x)==='published').sort(order)[0]
 $('#top').innerHTML='<div id="hero">'+(x?'<img alt="" src="'+src(x)+'"><span>'+ic('sparkles')+(x.featured?'انتخاب سردبیر':'تازه‌ترین مطلب')+'</span><div class="copy"><small>'+esc(topic(x.topic).name)+'　'+esc(city(x))+'</small><h2>'+esc(x.title)+'</h2><small>'+esc(x.author)+'　 ·　'+fmt(x.starts)+'</small></div><button data-read="'+x.id+'" aria-label="خواندن مقاله">'+ic('arrow-up-left')+'</button>':'هنوز مقاله‌ای منتشر نشده است.')+'</div><div id="meters">'+['all','published','scheduled','draft'].map((k,i)=>'<button class="meter" data-tab="'+k+'" style="--d:'+i*65+'ms">'+ic(['newspaper','circle-check','clock-3','file-pen-line'][i])+'<strong>'+n(state.rows.filter(x=>k==='all'||status(x)===k).length)+'</strong>'+labels[k]+'</button>').join('')+'</div>'
 const old=$('#topic').value
 $('#topic').innerHTML=opt('','همه دسته‌ها')+state.topics.map(t=>opt(t.id,t.name)).join('')+opt('archived','فقط بایگانی')+opt('off','دسته غیرفعال')
 $('#topic').value=old;render()
}
function render(){
 const q=$('#q').value.trim().toLowerCase(),f=$('#topic').value
 const list=state.rows.filter(x=>(tab==='all'||status(x)===tab)&&(!f||x.topic==f||status(x)===f)&&[x.title,x.author,city(x),topic(x.topic)?.name].join(' ').toLowerCase().includes(q)).sort(({new:(a,b)=>b.stamp-a.stamp,az:(a,b)=>a.title.localeCompare(b.title,'fa'),pick:order})[$('#sort').value])
 page=Math.max(0,Math.min(page,Math.ceil(list.length/9)-1))
 $('#qty').textContent=n(list.length)
 document.querySelectorAll('.meter').forEach(el=>el.classList.toggle('on',tab===el.dataset.tab))
 $('#list').innerHTML=list.slice(page*9,page*9+9).map((x,i)=>'<div class="card" style="--d:'+i*44+'ms"><div class="photo"><img alt="" src="'+src(x)+'"><span class="chip '+status(x)+'">'+labels[status(x)]+'</span>'+(x.featured?'<span class="flag" title="انتخاب سردبیر">'+ic('sparkles')+'</span>':'')+'</div><div class="meta">'+esc(topic(x.topic).name)+(city(x)?' · '+esc(city(x)):'')+'<small>'+fmt(x.starts)+(status(x)==='scheduled'?' '+local(x.starts).slice(-5):'')+'</small></div><h3>'+esc(x.title)+'</h3><div class="title"><small>'+esc(x.author)+'</small><div class="flex">'+(x.status!=='archived'?'<button data-archive="'+x.id+'" aria-label="بایگانی" title="بایگانی">'+ic('archive')+'</button>':'')+'<button data-read="'+x.id+'" aria-label="پیش‌نمایش" title="پیش‌نمایش">'+ic('eye')+'</button><button class="soft" data-edit="'+x.id+'">'+ic('pencil')+'ویرایش</button></div></div></div>').join('')||'<div class="empty">مقاله‌ای پیدا نشد.<button id="reset">پاک کردن فیلترها</button></div>'
 $('footer').hidden=list.length<=9;$('footer').innerHTML='<button data-go="-1" '+(page?'':'disabled')+'>قبلی</button><small>صفحه '+n(page+1)+' از '+n(Math.ceil(list.length/9))+'</small><button data-go="1" '+((page+1)*9>=list.length?'disabled':'')+'>بعدی</button>'
 icons()
}
function modal(title,body,wide=false){
 $('#heading').textContent=title;$('#inside').innerHTML=body;D.classList.toggle('wide',wide);$('p[role]').textContent='';if(!D.open)D.showModal();D.scrollTop=0;icons()
}
function read(x){
 const c=x.content
 $('#reader article').innerHTML='<img alt="" src="'+src(x)+'"><small>'+esc(topic(x.topic)?.name)+' · '+esc(city(x))+' · '+esc(x.author)+' · '+fmt(x.starts)+'</small><h2>'+esc(x.title)+'</h2><p>'+esc(c.lead)+'</p><h3>'+esc(c.h1||'متن مقاله')+'</h3><p>'+esc(c.a)+'</p>'+(c.b||c.detail?'<h3>'+esc(c.h2||'بیشتر بخوانید')+'</h3><p>'+esc(c.b)+'</p><p>'+esc(c.detail)+'</p>':'')+(c.tips?'<h3>پیش از حرکت</h3>'+c.tips.split('|').map(v=>'<div>✓ '+esc(v)+'</div>').join(''):'')
 $('#reader').showModal();$('#reader').scrollTop=0
}
const input=(k,t,v,m,required=false)=>'<label>'+t+'<input name="'+k+'" maxlength="'+m+'" value="'+esc(v)+'" '+(required?'required':'')+'></label>',check=(k,t,v)=>'<label class="check"><input name="'+k+'" type="checkbox" '+(v?'checked':'')+'>'+t+'</label>',err=m=>$('p[role]').textContent=m
function groups(g){
 modal(g?'ویرایش دسته':'دسته‌بندی مطالب','<form>'+input('name','نام دسته',g?.name,60,true)+check('enabled','نمایش دسته و مطالب آن در مجله',g?.enabled??true)+'<div class="flex"><button class="primary">'+(g?'ذخیره تغییرات':'افزودن دسته')+'</button>'+(g?'<button type="button" id="cancel">انصراف</button>':'')+'</div></form><small>با غیرفعال‌کردن دسته، مقاله‌های آن از سایت پنهان می‌شوند.</small>'+state.topics.map(t=>'<div class="title group"><div><b>'+esc(t.name)+'</b><small>'+n(state.rows.filter(x=>x.topic==t.id).length)+' مقاله · '+(t.enabled?'فعال':'غیرفعال')+'</small></div><div class="flex"><button data-group="'+t.id+'" aria-label="ویرایش دسته">'+ic('pencil')+'</button><button class="danger" data-remove="'+t.id+'" aria-label="حذف دسته">'+ic('trash-2')+'</button></div></div>').join(''))
 if(g)$('#cancel').onclick=()=>groups()
 $('form').onsubmit=e=>{e.preventDefault();const f=e.target.elements,name=f.name.value.trim();if(!name||name==='همه'||state.topics.some(x=>x.id!==g?.id&&x.name===name))return err('نام دسته معتبر و غیرتکراری وارد کنید.');save({op:'topic',name,id:g?.id,enabled:f.enabled.checked,rev:g?.rev||0})}
}
function edit(x={content:{},author:'تحریریه پینسو',img:'p5',status:'draft',starts:now(),home:true}){
 if(!state.topics.length)return groups()
 const c=x.content,area=(k,t,m)=>'<label>'+t+'<textarea name="'+k+'" maxlength="'+m+'">'+esc(c[k])+'</textarea></label>'
 let img=x.img,photo='',url=src(x),loading=false
 modal(x.id?'ویرایش مقاله':'مقاله جدید','<form><div class="editor"><div>'+input('title','عنوان مقاله',x.title,145,true)+area('lead','چکیده',550)+input('h1','تیتر بخش اول',c.h1,150)+area('a','متن اصلی',15000)+input('h2','تیتر بخش دوم',c.h2,150)+area('b','ادامه مقاله',15000)+area('detail','توضیحات تکمیلی',5000)+area('tips','نکات پایانی • هر نکته در یک خط',1500)+'</div><div class="side"><label>تصویر شاخص<img id="cover" alt="" src="'+url+'"><input id="file" type="file" accept="image/jpeg,image/webp,image/png"></label><div class="thumbs">'+pics.map((p,i)=>'<button type="button" data-pic="'+i+'" aria-label="تصویر '+n(i+1)+'"><img alt="" src="'+p+'"></button>').join('')+'</div><div class="two"><label>دسته<select name="topic" required>'+state.topics.map(v=>opt(v.id,v.name+(v.enabled?'':' (غیرفعال)'))).join('')+'</select></label>'+input('author','نویسنده',x.author,80,true)+'</div><label>شهر<input name="town" list="cities" placeholder="همه شهرها" value="'+esc(state.cities[x.city])+'"></label><datalist id="cities">'+Object.entries(state.cities).map(([k,v])=>opt(v,k)).join('')+'</datalist><label>خدمات مرتبط<select name="cat">'+['کافه','داروخانه','آرایشگاه','باشگاه ورزشی','اقامتگاه','وکیل','کارواش','کلینیک زیبایی'].map((t,i)=>opt(i,t)).join('')+'</select></label><label>وضعیت<select name="status">'+['draft','published','scheduled','archived'].map(k=>opt(k,k==='published'?'انتشار':labels[k])).join('')+'</select></label><label id="when">زمان انتشار • میلادی به وقت تهران<input type="datetime-local" name="starts" value="'+local(x.starts)+'"><small></small></label>'+check('home','نمایش در اسلایدر صفحه اصلی',x.home)+check('featured','انتخاب سردبیر',x.featured)+'</div></div><div class="actions"><button type="button" id="preview">'+ic('eye')+'پیش‌نمایش</button><button class="primary" id="save">ذخیره مقاله</button></div></form>',true)
 const f=$('form').elements
 f.tips.value=(c.tips||'').replaceAll('|','\n')
 if(x.topic)f.topic.value=x.topic;f.cat.value=c.cat||0;f.status.value=x.status==='published'&&x.starts>now()?'scheduled':x.status
 const unix=()=>Date.parse(f.starts.value+'+03:30')/1000
 f.status.onchange=()=>$('#when').hidden=f.status.value!=='scheduled';f.status.onchange()
 f.starts.oninput=()=>$('#when small').textContent=unix()?fmt(unix()):'';f.starts.oninput()
 $('.thumbs').onclick=e=>{let b=e.target.closest('button');if(b&&!loading){img='p'+b.dataset.pic;photo='';$('#file').value='';$('#cover').src=url=pics[+b.dataset.pic]}}
 $('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 const cover=$('#cover');loading=true;err('')
 try{
 if(file.size>10000000||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error()
 const im=await createImageBitmap(file),can=document.createElement('canvas')
 let size=1600
 do{const scale=Math.min(1,size/Math.max(im.width,im.height));can.width=Math.max(1,Math.round(im.width*scale));can.height=Math.max(1,Math.round(im.height*scale));can.getContext('2d').drawImage(im,0,0,can.width,can.height);url=can.toDataURL('image/jpeg',.84);size*=.8}while(url.length>1050000)
 im.close();img='custom';photo=url.split(',')[1];cover.src=url
 }catch{if(cover.isConnected)err('تصویر JPG، PNG یا WebP تا ۱۰ مگابایت انتخاب کنید.')}finally{loading=false}
 }
 function collect(){
 const content={cat:+f.cat.value}
 for(let k of ['lead','a','b','detail','h1','h2','tips'])content[k]=f[k].value.trim()
 content.tips=content.tips.split('\n').map(s=>s.trim()).filter(Boolean).join('|')
 const town=f.town.value.trim(),city=Object.keys(state.cities).find(k=>state.cities[k]===town)
 if(town&&!city)throw Error('نام شهر را از پیشنهادها انتخاب کنید.')
 if(loading)throw Error('تصویر هنوز آماده نیست.')
 return {op:'post',id:x.id,rev:x.rev||0,content,city:city||null,author:f.author.value.trim(),topic:+f.topic.value,title:f.title.value.trim(),home:f.home.checked,featured:f.featured.checked,img,photo,src:url,status:f.status.value==='scheduled'?'published':f.status.value,starts:f.status.value==='scheduled'?unix():x.status==='published'&&x.starts<=now()?x.starts:now()}
 }
 $('#preview').onclick=()=>{try{read(collect())}catch(e){err(e.message)}}
 $('form').onsubmit=e=>{e.preventDefault();try{const a=collect()
 if(!a.title||!a.author)return err('عنوان و نام نویسنده را وارد کنید.')
 if(a.status==='published'&&(!a.content.a||!a.content.lead))return err('چکیده و متن اصلی برای انتشار لازم است.')
 if(f.status.value==='scheduled'&&!(a.starts>now()))return err('زمان انتشار را در آینده انتخاب کنید.')
 save(a)}catch(e){err(e.message)}}
}
async function save(a){
 if(busy)return
 busy=true;$('#inside').inert=true;err('')
 try{
 if(!state.demo){
 const {src,...body}=a
 const res=await fetch(location.pathname,{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(body)})
 const j=await res.json().catch(()=>({}))
 if(!res.ok||!j.id)throw Error(({409:'اطلاعات تغییر کرده است. صفحه را تازه کنید.',419:'نشست پایان یافته است. صفحه را تازه کنید.',403:'دسترسی ندارید.'})[res.status]||j.errors?.journal?.[0]||'ثبت انجام نشد. اطلاعات فرم را بررسی کنید.')
 a.id=j.id
 if(a.img==='custom')a.src='/admin/journal/image/'+a.id+'?v='+(a.rev+1)
 }
 if(a.op==='remove')state.topics=state.topics.filter(x=>x.id!==a.id)
 else{
 const arr=a.op==='topic'?state.topics:state.rows
 if(!a.id)a.id=Math.max(0,...arr.map(x=>x.id))+1
 let item=arr.find(x=>x.id===a.id)
 if(!item){item={};arr.push(item)}
 delete a.photo
 Object.assign(item,a,{rev:a.rev+1,stamp:now()});if(a.op==='archive')item.status='archived'
 }
 D.close();page=0;tab='all';$('#q').value='';$('#topic').value='';$('#sort').value='new';paintHeader()
 if(['topic','remove'].includes(a.op))groups()
 $('#toast').hidden=false;$('#toast').textContent='تغییرات ذخیره شد';setTimeout(()=>$('#toast').hidden=true,2400)
 }catch(e){err(e.message)}finally{busy=false;$('#inside').inert=false}
}
function confirmOp(op,x){
 const remove=op==='remove',count=state.rows.filter(v=>v.topic===x.id).length
 modal(remove?'حذف دسته':'بایگانی مقاله','<p class="info">'+esc(remove?x.name:x.title)+'</p>'+(remove&&count?'ابتدا '+n(count)+' مقاله این دسته را منتقل کنید.':'<p>'+(remove?'دسته خالی حذف شود؟':'مقاله از نمایش عمومی خارج می‌شود. از بخش ویرایش می‌توانید آن را بازگردانید.')+'</p><div class="actions"><button id="yes" class="primary">تأیید</button></div>'))
 if($('#yes'))$('#yes').onclick=()=>save({op,id:x.id,rev:x.rev})
}
$('#theme').onclick=()=>document.body.classList.toggle('dark')
$('#back').onclick=()=>state.demo?read(state.rows.filter(x=>status(x)==='published').sort(order)[0]||state.rows[0]):location.assign('/admin')
$('#back').innerHTML=ic(state.demo?'book-open':'arrow-right')+(state.demo?'مطالعه':'بازگشت')
$('#new').onclick=()=>edit()
$('#topics').onclick=()=>groups()
$('#return').onclick=()=>$('#reader').close()
$('#close').onclick=()=>{if(!busy)D.close()}
D.oncancel=e=>{if(busy)e.preventDefault()}
for(const s of ['#topic','#q','#sort'])$(s).oninput=()=>{if(s==='#topic'&&['archived','off'].includes($('#topic').value))tab='all';page=0;render()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const k=b.dataset
 if(k.tab||b.id==='reset'){tab=k.tab||'all';page=0;$('#topic').value='';$('#q').value='';render()}
 if(k.read)read(post(k.read))
 if(k.edit)edit(post(k.edit))
 if(k.group)groups(topic(k.group))
 if(k.remove)confirmOp('remove',topic(k.remove))
 if(k.archive)confirmOp('archive',post(k.archive))
 if(k.go){page+=+k.go;render();$('.bar').scrollIntoView()}
})
paintHeader()
setInterval(()=>{if(!D.open&&!$('#reader').open)paintHeader()},60000)
