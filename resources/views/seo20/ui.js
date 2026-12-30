const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],f=$('#edit'),g=$('#global'),icons=()=>lucide.createIcons(),num=n=>Number(n).toLocaleString('fa-IR'),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),rows=Object.values(state.rows),groups={all:'همه',page:'اصلی',biz:'کسب‌وکار',post:'مقاله',cat:'دسته‌بندی'},art={page:'panels-top-left',biz:'store',post:'book-open',cat:'layers'},mobile=matchMedia('(max-width:850px)')
let limit=32,item=rows[0],tab='all',timer,busy=false,dirty=false
const url=x=>x.slug?'/p/'+x.slug:decodeURI(x.path),mapped=()=>rows.filter(x=>state.opt.enabled&&x.index&&x.map)
function say(s){clearTimeout(timer);$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').textContent='',3500)}
function render(){
 $('#stats').innerHTML=[[rows.length,'صفحه'],[mapped().length,'در نقشه'],[rows.filter(x=>x.title||x.desc).length,'ویرایش متا']].map(([n,s])=>'<span><b>'+num(n)+'</b>'+s+'</span>').join('')
 $('#tabs').innerHTML=Object.entries(groups).map(([k,v])=>'<button data-tab="'+k+'" class="'+(tab===k?'on':'')+'">'+v+'</button>').join('')
 const list=rows.filter(x=>(tab==='all'||x.type===tab)&&[x.name,x.title,url(x),decodeURI(x.path)].join(' ').toLowerCase().includes($('#q').value.trim().toLowerCase()))
 $('#count').textContent=num(list.length)+' صفحه'
 $('#rows').innerHTML=list.slice(0,limit).map(x=>'<button class="row '+(item===x?'active':'')+'" data-key="'+x.code+'"><span class="tile '+(x.type==='biz'||x.type==='post'?'green':'')+'"><i data-lucide="'+art[x.type]+'"></i></span><div class="txt"><b>'+esc(x.name)+'</b><span>'+esc(url(x))+'</span></div><i class="dot '+(x.index&&state.opt.enabled?'':'off')+'" title="'+(x.index&&state.opt.enabled?'اجازه ایندکس':'ایندکس خاموش')+'"></i></button>').join('')||'<div class="empty">صفحه‌ای پیدا نشد.</div>'
 if(list.length>limit)$('#rows').insertAdjacentHTML('beforeend','<button id="more" style="width:100%">نمایش موارد بیشتر</button>')
 icons()
}
function fill(form,x){for(const el of form.elements)if(el.name){if(el.type==='checkbox')el.checked=x[el.name];else el.value=x[el.name]||''}}
function read(form){const obj={};for(const el of form.elements)if(el.name)obj[el.name]=el.type==='checkbox'?el.checked:el.value.trim();return obj}
function preview(){
 const v=read(f),t=v.title||item.auto,d=v.desc||item.summary,link=state.base+url({...item,...v})
 $('#title').textContent=t;$('#desc').textContent=v.snippet?d||'توضیحات سفارشی برای صفحه ثبت نشده است.':'نمایش توضیحات غیرفعال است.'
 $('#link').textContent=$('#canon').textContent=link;$('#brand').textContent=state.brand
 $('#tc').textContent=num([...t].length)+' نویسه';$('#dc').textContent=num([...d].length)+' نویسه'
 $('#badge').classList.toggle('yes',state.opt.enabled&&v.index);$('#badge').textContent=state.opt.enabled?(v.index?'مجاز به ایندکس':'بدون ایندکس'):'ایندکس کلی خاموش'
}
function pane(i){$$('.pane').forEach((el,j)=>el.hidden=j!==i);$$('[data-m]').forEach((el,j)=>el.classList.toggle('on',j===i))}
function load(){
 fill(f,item);$('#heading').textContent=item.name;$('#open').href=state.demo?'#':item.url
 f.elements.title.placeholder=item.auto;f.elements.desc.placeholder=item.summary||'خلاصه‌ای دقیق از محتوای صفحه بنویسید.'
 f.elements.slug.disabled=item.code==='home';$('#slugHelp').textContent=item.code==='home'?'آدرس صفحهٔ اصلی ثابت است.':'حروف فارسی، حروف کوچک انگلیسی، عدد و خط تیره مجازند. فیلد خالی مسیر پیش‌فرض را فعال می‌کند.'
 dirty=false;preview();render()
}
function leave(){return !busy&&(!dirty||confirm('تغییرات ذخیره نشده است. از ویرایش این صفحه خارج می‌شوید؟'))}
$('#rows').onclick=e=>{if(e.target.id==='more'){limit+=32;render();return}const b=e.target.closest('[data-key]');if(!b||!leave())return;item=state.rows[b.dataset.key];pane(0);load();$('.grid').classList.add('open');if(mobile.matches)$('#detail').scrollIntoView()}
$('#return').onclick=()=>{if(leave()){$('.grid').classList.remove('open');load();$('article').scrollIntoView()}}
$('#q').oninput=()=>{limit=32;render()};$('#tabs').onclick=e=>{if(e.target.dataset.tab){limit=32;tab=e.target.dataset.tab;render()}}
$('#reset').onclick=load;$$('[data-m]').forEach(b=>b.onclick=()=>pane(+b.dataset.m))
f.oninput=()=>{dirty=true;preview()};f.addEventListener('invalid',e=>pane($$('.pane').indexOf(e.target.closest('.pane'))),true)
window.onbeforeunload=e=>{if(dirty){e.preventDefault();e.returnValue=''}}
$('#options').onclick=()=>{if(busy)return;fill(g,state.opt);$('[role=alert]').textContent='';$('#settings').showModal()}
$$('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
$('#new').onclick=()=>{
 const list=mapped();$('#summary').textContent=state.opt.enabled?num(list.length)+' صفحه در نقشه سایت قرار دارد.':'ایندکس عمومی خاموش است و نقشه سایت خالی است.'
 $('#urls').textContent=list.map(x=>state.base+url(x)).join('\n')||state.base+'/sitemap.xml'
 $('#map').showModal()
}
$('#xml').onclick=()=>{
 if(!state.demo)return window.open('/sitemap.xml','_blank','noopener')
 $('#urls').textContent='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+mapped().map(x=>'<url><loc>'+esc(state.base+encodeURI(url(x)))+'</loc></url>').join('\n')+'\n</urlset>'
}
const history20=new Map()
async function save(e){
 e.preventDefault();if(busy)return
 const global=e.target===g,x=global?state.opt:item,v=read(e.target),button=e.target.querySelector('.primary')
 busy=true;button.disabled=true
 try{
 if(v.slug&&(!/^[a-z0-9ء-غف-يپچژگکی۰-۹]+(?:-[a-z0-9ء-غف-يپچژگکی۰-۹]+)*$/u.test(v.slug)||v.slug==='0')){pane(1);throw Error('نامک معتبر نیست. فاصله را با خط تیره جایگزین کنید.')}
 let rev=x.rev+1
 if(state.demo){
 if(v.slug&&history20.has(v.slug)&&history20.get(v.slug)!==item.code)throw Error('این آدرس قبلاً استفاده شده است.')
 if(v.slug)history20.set(v.slug,item.code)
 }else{
 const res=await fetch('/admin/seo',{method:'POST',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({...v,code:global?'global':x.code,rev:x.rev})})
 if(!res.ok)throw Error(res.status===409?'آدرس تکراری است یا نسخهٔ صفحه تغییر کرده است.':res.status===422?'مقدار فیلدها را بررسی کنید.':'ذخیره انجام نشد. وضعیت ورود را بررسی کنید.')
 rev=(await res.json()).rev
 }
 Object.assign(x,v,{rev})
 if(global){$('#settings').close();preview();render()}else{x.url=x.slug?'/p/'+encodeURIComponent(x.slug):x.path;load()}
 say(state.demo?'تغییرات فقط در این پیش‌نمایش اعمال شد.':'تغییرات ذخیره شد.')
 }catch(err){if(global)$('[role=alert]').textContent=err.message;else say(err.message)}finally{busy=false;button.disabled=false}
}
g.onsubmit=f.onsubmit=save
if(state.demo){$('#back').onclick=$('#open').onclick=e=>{e.preventDefault();say('این پیوند پس از نصب فعال است.')};$('nav span').textContent='پیش‌نمایش آزمایشی'}
load()
