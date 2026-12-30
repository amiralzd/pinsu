const $=s=>document.querySelector(s),esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),n=x=>Number(x).toLocaleString('fa-IR')
const titles={all:'همه',pending:'در انتظار',approved:'تأییدشده',paused:'متوقف',rejected:'ردشده'},actions={add:'ارسال برای بررسی',approve:'تأیید و انتشار',pause:'توقف نمایش',reject:'رد درخواست',delete:'حذف فضا'}
const modal=$('dialog'),load=viewer($('.space26')),admin=state.admin,shop=x=>state.shops.find(y=>y.id==x.listing),src=x=>state.demo?state.image:location.pathname+'/'+x.id
let id,filter='all',limit=10,op,busy=false,timer,chosen
const date=x=>new Date(x.stamp*1000).toLocaleString('fa-IR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Tehran'})
const badge=x=>'<span class="badge '+x.state+'">'+titles[x.state]+'</span>'
const msg=s=>{clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3200)}
const norm=s=>s.toLowerCase().replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[\s\u200c]/g,'')
const matches=()=>state.rows.filter(x=>(filter==='all'||filter===x.state)&&norm(x.title+' '+shop(x)?.name+' '+shop(x)?.region).includes(norm($('#q').value)))
const btn=(k,c='primary')=>'<button class="'+c+'" data-op="'+k+'">'+actions[k]+'</button>'
function select(x){
 id=x?.id;load(x?src(x):'',x?.angle||0)
 if(!x){
 $('#meta').innerHTML='<article><h2>'+(state.rows.length?'نتیجه‌ای پیدا نشد':admin?'صف بررسی خالی است':'تور خود را بسازید')+'</h2><p>'+(state.rows.length?'فیلتر یا عبارت جست‌وجو را تغییر دهید.':admin?'فضاهای ارسالی صاحبان کسب‌وکار اینجا نمایش داده می‌شوند.':'تصویر پانورامای ۲ به ۱ را از بخش فضای جدید ارسال کنید.')+'</p></article>';return
 }
 const s=shop(x)
 const ops=admin?(x.state==='pending'||x.state==='paused'?(s.live?btn('approve'):'')+(x.state==='pending'?btn('reject','bad'):''):x.state==='approved'?btn('pause','bad'):''):btn('delete','bad')
 $('#meta').innerHTML='<article>'+badge(x)+'<h2>'+esc(x.title)+'</h2><b>'+esc(s.name)+'</b><p>'+esc(s.region)+' · '+date(x)+'</p><div class="facts"><span><bdi>'+n(x.width)+' × '+n(x.width/2)+'</bdi></span><span>'+n(Math.round(x.bytes/1024))+' کیلوبایت</span></div><p>برای دیدن اطراف، تصویر را بکشید.</p>'+(x.reason?'<p class="bad">'+esc(x.reason)+'</p>':'')+(!s.live?'<p>صفحهٔ این کسب‌وکار فعال نیست. نمایش عمومی غیرفعال است.</p>':'')+'<div class="cta">'+ops+(s.live&&x.state==='approved'&&!state.demo?'<a href="/listing/'+s.id+'" target="_blank" rel="noopener">مشاهده در سایت</a>':'')+'</div></article>'
}
function draw(force=false){
 const list=matches()
 if(force||!list.some(x=>x.id===id))select(list.find(x=>x.id===id)||list.find(x=>x.state==='pending')||list[0])
 $('#mode').textContent=state.demo?'پیش‌نمایش • نماهای نمونه از یک کافه':admin?'کنترل انتشار • '+n(state.rows.filter(x=>x.state==='pending').length)+' در انتظار بررسی':'پنل صاحب کسب‌وکار'
 $('#queue').textContent=admin?'بررسی فضاها':'فضاهای من'
 $('#upload').hidden=admin
 $('#tabs').innerHTML=Object.entries(titles).map(([k,t])=>'<button class="'+(k===filter?'active':'')+'" aria-pressed="'+(k===filter)+'" data-k="'+k+'">'+t+'<b>'+n(state.rows.filter(x=>k==='all'||x.state===k).length)+'</b></button>').join('')
 $('#rows').innerHTML=list.slice(0,limit).map((x,i)=>'<button class="row" data-id="'+x.id+'" aria-pressed="'+(x.id===id)+'" style="--d:'+Math.min(i*32,224)+'ms"><img alt="" loading="lazy" src="'+src(x)+'" style="object-position:'+((i*33)%100)+'% 50%"><div><b>'+esc(shop(x).name)+'</b><small>'+esc(x.title)+'</small></div><small class="region">'+esc(shop(x).region)+'</small><small>'+date(x)+'</small>'+badge(x)+'<i data-lucide="chevron-left"></i></button>').join('')||'<div class="empty">فضایی برای نمایش وجود ندارد.</div>'
 $('#more').hidden=list.length<=limit
 window.lucide?.createIcons()
}
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b){filter=b.dataset.k;limit=10;draw()}}
$('#rows').onclick=e=>{const b=e.target.closest('button');if(!b)return;select(state.rows.find(x=>x.id===b.dataset.id));document.querySelectorAll('.row').forEach(el=>el.setAttribute('aria-pressed',el===b));$('.work').scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
$('#q').oninput=()=>{limit=10;draw()};$('#more').onclick=()=>{limit+=10;draw()}
$('#refresh').onclick=async()=>{
 const b=$('#refresh');b.disabled=true;b.classList.add('spin')
 try{if(!state.demo){let r=await fetch(location.pathname,{headers:{Accept:'application/json'},cache:'no-store'});if(!r.ok)throw Error();state=await r.json()}draw(true);msg('فهرست به‌روز شد')}catch{msg('ورود به حساب را بررسی کنید.')}finally{setTimeout(()=>{b.disabled=false;b.classList.remove('spin')},650)}
}
function open(k){
 op=k;chosen=state.rows.find(x=>x.id===id)
 if(k==='approve'&&$('.space26').dataset.ready!=='yes')return msg('ابتدا منتظر بارگذاری کامل تصویر بمانید.')
 $('#heading').textContent=actions[k]||'راهنمای تور مجازی';$('#error').textContent=''
 $('#submit').hidden=k==='help';$('#submit').textContent=actions[k]||''
 let html=''
 if(k==='help')html='<p>با لمس و کشیدن تصویر یا کلیدهای جهت، نمای ۳۶۰ درجه را بررسی کنید. دکمه‌های مثبت و منفی برای بزرگ‌نمایی و کوچک‌نمایی هستند.</p><p>'+(admin?'هر فضا جداگانه بررسی می‌شود. قبل از انتشار، کیفیت اتصال لبه‌ها و حریم خصوصی افراد را بررسی کنید. توقف نمایش بلافاصله دسترسی عمومی را می‌بندد.':'برای هر کسب‌وکار تا پنج فضای مستقل می‌توانید ارسال کنید. برای اصلاح تصویر، آن را حذف و دوباره ارسال کنید. تورهای محلی مرورگر به‌صورت خودکار منتقل نمی‌شوند.')+'</p>'
 else if(k==='add'){
 if(!state.shops.length)return msg('ابتدا یک کسب‌وکار ثبت کنید.')
 html='<label for="listing">کسب‌وکار</label><select id="listing">'+state.shops.map(s=>'<option value="'+s.id+'">'+esc(s.name)+'</option>').join('')+'</select><label for="title">عنوان فضا</label><input id="title" required maxlength="80" placeholder="مثلاً سالن اصلی"><label for="pic">تصویر پانوراما</label><input id="pic" type="file" accept="image/jpeg,image/png,image/webp" required><p>نسبت دقیق ۲ به ۱، عرض ۱۰۰۰ تا ۸۱۹۲ پیکسل و حداکثر ۲۵ مگابایت. تصویر پیش از ارسال به WebP تبدیل می‌شود.</p>'
 }else html='<p>'+esc(shop(chosen).name)+' • '+esc(chosen.title)+'</p>'+(k==='approve'?'<p>این تصویر برای همهٔ بازدیدکنندگان صفحه کسب‌وکار نمایش داده شود؟</p>':k==='delete'?'<p>با حذف فضا، تصویر از سرور هم پاک می‌شود. ادامه می‌دهید؟</p>':'<label for="reason">توضیح برای صاحب کسب‌وکار</label><textarea id="reason" required maxlength="400" rows="4"></textarea>')+(state.demo?'<p>این تصمیم فقط در پیش‌نمایش اعمال می‌شود.</p>':'')
 $('#fields').innerHTML=html;modal.showModal()
}
$('#help').onclick=()=>open('help');$('#upload').onclick=()=>open('add');$('#meta').onclick=e=>{const k=e.target.closest('[data-op]')?.dataset.op;if(k)open(k)}
$('#close').onclick=()=>modal.close();modal.oncancel=e=>{if(busy)e.preventDefault()}
async function convert(file){
 if(!['image/jpeg','image/webp','image/png'].includes(file.type)||file.size>25*1024*1024)throw Error('فرمت یا حجم فایل معتبر نیست.')
 const img=await createImageBitmap(file)
 try{
 if(img.width!==img.height*2||img.width<1000||img.width>8192)throw Error('نسبت و ابعاد عکس را بررسی کنید.')
 const c=document.createElement('canvas');c.width=Math.min(img.width,4096);c.height=c.width/2;c.getContext('2d').drawImage(img,0,0,c.width,c.height)
 for(const q of [.87,.75,.6]){let blob=await new Promise(r=>c.toBlob(r,'image/webp',q));if(blob?.type==='image/webp'&&blob.size<1900000)return blob}
 throw Error('عکس را با حجم کمتری انتخاب کنید.')
 }finally{img.close()}
}
$('form').onsubmit=async e=>{
 e.preventDefault();if(busy||op==='help')return
 busy=true;$('#close').disabled=$('#submit').disabled=true;$('#submit').textContent='در حال پردازش…'
 try{
 const data=new FormData();data.append('op',op)
 if(op==='add'){data.append('title',$('#title').value.trim());data.append('listing',$('#listing').value);data.append('image',await convert($('#pic').files[0]),'scene.webp')}
 else{data.append('id',chosen.id);data.append('rev',chosen.rev);if($('#reason')){if(!$('#reason').value.trim())throw Error('دلیل را وارد کنید.');data.append('reason',$('#reason').value.trim())}}
 if(state.demo){chosen.state={approve:'approved',reject:'rejected',pause:'paused'}[op];chosen.reason=data.get('reason');chosen.stamp=Date.now()/1000}
 else{
 const r=await fetch(location.pathname,{method:'POST',headers:{Accept:'application/json','X-CSRF-TOKEN':state.csrf},body:data})
 if(!r.ok)throw Error(({401:'دوباره وارد شوید.',403:'دسترسی ندارید.',409:'ظرفیت پنج فضا تکمیل شده یا اطلاعات تغییر کرده است. فهرست را تازه کنید.',413:'حجم فایل از حد مجاز سرور بیشتر است.',419:'صفحه را تازه کنید.',422:'وضعیت کسب‌وکار یا اطلاعات ارسالی معتبر نیست.'})[r.status]||'درخواست انجام نشد. صفحه را تازه کنید.')
 state=await r.json()
 }
 modal.close();if(op==='add'){id=null;filter='pending';$('#q').value=''}
 draw(true);msg(op==='add'?'فضا برای بررسی ارسال شد.':'تغییرات ثبت شد.')
 }catch(err){$('#error').textContent=err.message}finally{busy=false;$('#close').disabled=$('#submit').disabled=false;$('#submit').textContent=actions[op]}
}
draw(true)
