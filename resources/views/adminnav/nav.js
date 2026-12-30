const host=document.querySelector('kv-admin-nav'),shadow=host.attachShadow({mode:'open'}),$=s=>shadow.querySelector(s),doc=s=>document.querySelector(s),mobile=matchMedia('(max-width:975px)')
const groups=[
 ['پیشخوان و آمار','LayoutDashboard',[['home','پیشخوان'],['analytics','آمار و تحلیل'],['bridge','اتصال صفحات'],['live','داده‌های سایت'],['release','آمادگی انتشار']]],
 ['کسب‌وکارها','Store',[['directory','مدیریت کسب‌وکارها'],['taxonomy','دسته‌بندی‌ها'],['locations','استان، شهر و محله'],['reservations','رزرو و نوبت‌دهی'],['reviews','نظرات و امتیازها'],['tours','تورهای مجازی'],['hours','ساعات کاری']]],
 ['محتوا و سایت','PanelsTopLeft',[['builder','صفحه‌ساز'],['pages','صفحات و راهنما'],['journal','مجله شهرها'],['media','کتابخانه رسانه'],['seo','مدیریت سئو'],['menus','منوها و لینک‌ها']]],
 ['مالی و بازاریابی','Wallet',[['billing','پلن‌ها و اشتراک‌ها'],['payments','پرداخت‌ها و تراکنش‌ها'],['ads','تبلیغات و بنرها'],['campaigns','کمپین‌ها و تخفیف‌ها']]],
 ['کاربران و پشتیبانی','UsersRound',[['people','کاربران و مالکان'],['tickets','تیکت‌ها'],['reports','گزارش‌ها و اصلاحات'],['alerts','مرکز اعلان‌ها'],['sms','مرکز پیامک']]],
 ['تنظیمات و دسترسی','Settings',[['identity','هویت بصری سایت'],['team','مدیران و نقش‌ها'],['credentials','مشخصات حساب من'],['security','امنیت و خروج'],['audit','تاریخچه فعالیت'],['health','سلامت سایت'],['backups','پشتیبان‌گیری']]]
]
const allowed=k=>(['home','credentials'].includes(k)||config.pages.includes(k))&&(config.root||['team','security','credentials','tickets','alerts'].includes(k)||(config.grants.includes('settings.view')&&['identity','builder','locations','taxonomy'].includes(k)))
const menu=groups.map(([t,i,links])=>[t,i,links.filter(([k])=>allowed(k))]).filter(g=>g[2].length)
const href=k=>k==='home'?'/admin':k==='credentials'?'/admin/team?credentials=me':'/admin/'+k
const icon=k=>'<i data-kicon="'+k+'"></i>',expand=(b,v)=>{b.classList.toggle('expanded',v);b.querySelector('.toggle').setAttribute('aria-expanded',v)}
let active=config.page==='team'&&location.search.includes('credentials=me')?'credentials':config.page
const norm=s=>s.toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s\u200c]/g,'')
shadow.innerHTML='<style>'+skin+'</style><div class="top"><button id="open" aria-label="باز کردن منوی مدیریت" aria-controls="drawer" aria-expanded="false">'+icon('Menu')+'</button><div class="path"><span></span>'+icon('ChevronLeft')+'<b></b></div><div class="context"></div></div><div class="overlay"></div><div id="drawer" role="navigation" aria-label="منوی مدیریت"><div class="brand"><a href="'+href(config.root?'home':'team')+'"><img alt="" src="/assets/brand18.webp"><b>پینسو</b></a><small>مدیریت</small><button aria-label="بستن منو" id="close">'+icon('X')+'</button></div><label class="find">'+icon('Search')+'<input autocomplete="off" type="search" aria-label="جست‌وجو در منو" placeholder="جست‌وجو در منو"></label><div id="sections"></div><div id="none" hidden>بخشی پیدا نشد</div><div class="bottom"><div class="tools"></div><a class="account" href="/admin/security"><span class="avatar">'+icon('UserRound')+'</span><div><b></b><small>امنیت حساب و خروج</small></div>'+icon('ChevronLeft')+'</a></div></div>'
$('.account b').textContent=config.name
function icons(){
 shadow.querySelectorAll('i[data-kicon]').forEach(el=>{
 const shape=window.lucide?.icons?.[el.dataset.kicon]||window.lucide?.icons?.Circle
 if(shape)el.replaceWith(lucide.createElement(shape))
 })
}
function draw(){
 const g=menu.find(x=>x[2].some(y=>y[0]===active))
 $('.path span').textContent=g?.[0]||'مدیریت پینسو'
 $('.path b').textContent=g?.[2].find(x=>x[0]===active)?.[1]||'پنل پینسو'
 $('#sections').innerHTML=menu.map(([title,img,links],i)=>{
 const current=menu[i]===g
 return '<div class="group '+(current?'current expanded':'')+'"><button class="toggle" aria-expanded="'+current+'" aria-controls="kn'+i+'">'+icon(img)+title+icon('ChevronLeft')+'</button><div class="sub" id="kn'+i+'"><div><div class="links">'+links.map(([k,t])=>'<a data-route="'+k+'" href="'+href(k)+'" '+(active===k?'aria-current="page"':'')+'>'+t+(k==='directory'&&config.pending?'<span class="count" title="در انتظار بررسی">'+Number(config.pending).toLocaleString('fa-IR')+'</span>':'')+'</a>').join('')+'</div></div></div></div>'
 }).join('')
 $('.tools').innerHTML='<a href="/" target="_blank" rel="noopener">'+icon('ExternalLink')+'مشاهده سایت</a>'
 $('.context').innerHTML=''
 const source=config.demo?doc('iframe')?.contentDocument:document
 const proxy=(place,selector,label,shape,primary=false)=>{
 const orig=source?.querySelector(selector)
 if(!orig)return
 const b=document.createElement('button')
 b.innerHTML=(shape?icon(shape):'')+label;b.title=label
 if(primary)b.className='primary'
 if(place==='.context'){
 const sync=()=>{b.disabled=orig.disabled;b.hidden=orig.hidden}
 sync();new MutationObserver(sync).observe(orig,{attributes:true,attributeFilter:['disabled','hidden']})
 }
 b.onclick=()=>{close();orig.click()}
 $(place).append(b)
 }
 proxy('.tools','header #theme,header [data-a=theme],header [data-a=dark],header [data-act=dark]','پوسته','Moon')
 proxy('.tools','header #info,header #help,header [data-a=help],body>aside [data-a=help]','راهنما','CircleHelp')
 proxy('.tools','header [data-a=history],header [data-act=history]','تاریخچه','History')
 if(active==='home')proxy('.tools','#nav [data-a=core]','هسته سایت','Settings2')
 if(active==='team'){
 for(const [k,t] of [['finance','گزارش مالی'],['settings','تنظیمات سایت']])proxy('.current .links','#nav [data-a='+k+']',t)
 }
 if(active==='builder'){
 const status=source?.querySelector('header #status')
 if(status){const s=document.createElement('small');$('.context').append(s);const sync=()=>s.textContent=status.textContent;sync();new MutationObserver(sync).observe(status,{subtree:true,childList:true,characterData:true})}
 proxy('.context','header [data-a=draft]','ذخیره پیش‌نویس');proxy('.context','header [data-a=publish]','انتشار',null,true)
 }
 if(active==='analytics')proxy('.context','header #export','خروجی CSV','Download',true)
 if(active==='seo')proxy('.context','header #options','تنظیمات گوگل','SlidersHorizontal',true)
 if(active==='alerts')proxy('.context','header #refresh','به‌روزرسانی','RefreshCw')
 icons()
}
function visible(){return host.hasAttribute('opened')}
function close(focus=false){
 if(!visible())return
 host.removeAttribute('opened');$('#open').setAttribute('aria-expanded','false')
 document.documentElement.style.overflow=host.dataset.lastOverflow||''
 if(focus)$('#open').focus()
}
function open(){
 if(!mobile.matches||visible())return
 host.dataset.lastOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden'
 host.setAttribute('opened','');$('#open').setAttribute('aria-expanded','true')
 $('#close').focus({preventScroll:true})
}
$('#open').onclick=open;$('#close').onclick=$('.overlay').onclick=()=>close(true)
mobile.addEventListener('change',()=>close())
addEventListener('pageshow',()=>close())
$('#sections').onclick=e=>{
 const b=e.target.closest('.toggle');if(!b)return
 const box=b.closest('.group'),toggle=!box.classList.contains('expanded')
 shadow.querySelectorAll('.group').forEach(el=>expand(el,el===box?toggle:$('.find input').value.trim()!==''&&el.classList.contains('expanded')))
 if(toggle)setTimeout(()=>{if(b.isConnected)box.scrollIntoView({block:'nearest'})},300)
}
const filter=()=>{
 const q=norm($('.find input').value)
 let found=false
 shadow.querySelectorAll('.group').forEach(g=>{
 const all=norm(g.querySelector('.toggle').textContent).includes(q)
 let any=false
 g.querySelectorAll('.links>*').forEach(a=>{a.hidden=!(all||norm(a.textContent).includes(q));if(!a.hidden)any=true})
 g.hidden=!any;if(any)found=true
 expand(g,q?any:g.classList.contains('current'))
 })
 $('#none').hidden=found
}
$('.find input').oninput=filter
shadow.addEventListener('keydown',e=>{
 e.stopPropagation()
 if(e.key==='Escape'){e.preventDefault();if($('.find input').value){$('.find input').value='';filter()}else close(true)}
 if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();$('.group:not([hidden]) .links>a:not([hidden])')?.click()}
 if(e.key==='Tab'&&visible()){
 const focus=[...$('#drawer').querySelectorAll('button,a,input')].filter(el=>el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden'&&!el.disabled)
 if(e.shiftKey&&e.target===focus[0]){e.preventDefault();focus.at(-1)?.focus()}
 if(!e.shiftKey&&e.target===focus.at(-1)){e.preventDefault();focus[0]?.focus()}
 }
})
shadow.addEventListener('click',e=>{
 e.stopPropagation()
 const a=e.target.closest('a');if(!a)return
 if(config.demo){
 e.preventDefault()
 const k=a.dataset.route||(a.classList.contains('account')?'security':'home')
 active=k;$('.find input').value='';$('#none').hidden=true
 window.showDemo(k,menu,draw)
 }
 close()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&visible()&&!e.composedPath().includes(host)){e.preventDefault();e.stopImmediatePropagation();close(true);return}
 if(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey)&&!document.querySelector('dialog[open]')){
 e.preventDefault();e.stopImmediatePropagation();open();$('.find input').focus()
 }
},true)
if(config.demo)window.showDemo(active,menu,draw)
draw()
if(!config.demo){
 const syncSticky=()=>document.querySelectorAll('main .side,main .preview,main #summary,main #detail,main .card,main .tabs').forEach(el=>{const s=getComputedStyle(el);if(s.position==='sticky'&&s.top!=='auto')el.classList.add('knsticky')})
 syncSticky();window.addEventListener('resize',syncSticky)
}
