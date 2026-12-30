const $=q=>document.querySelector(q), body=document.body, modal=$('dialog'), content=$('#content'), range=$('#range');
const n=v=>Number(v).toLocaleString('fa-IR'), icon=i=>'<i data-lucide="'+i+'"></i>', icons=()=>lucide.createIcons(), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const get=k=>{try{return localStorage.getItem('kv02'+k)}catch{}},save=(k,v)=>{try{localStorage.setItem('kv02'+k,v)}catch{}};
const menus=[
['home','layout-dashboard','پیشخوان'],['reports','chart-no-axes-combined','گزارش عملکرد'],
'مدیریت سایت',['business','store','کسب‌وکارها',[['list','list','همه کسب‌وکارها'],['pending','clock','در انتظار بررسی']]],['users','users','کاربران'],['book','calendar-days','رزروها'],
'امور مالی',['plans','layers','اشتراک‌ها'],['income','wallet','درآمد'],
'سیستم',['alerts','bell','مرکز اعلان‌ها'],['core','settings','تنظیمات هسته'],['view','palette','ظاهر پنل']];
const opt=([a,i,t,s])=>'<button class="option '+(s?'group ':'')+(a==='home'?'active':'')+'" title="'+t+'" data-a="'+a+'" '+(s?'aria-expanded="false"':'')+'>'+icon(i)+'<span>'+t+'</span>'+(s?icon('chevron-down'):'')+'</button>'+(s?'<div class="sub" hidden>'+s.map(opt).join('')+'</div>':'');
$('#nav').innerHTML=menus.map(x=>typeof x==='string'?'<small>'+x+'</small>':opt(x)).join('');
const businesses=[['کافه رُستا','کافه','گرگان',1],['باشگاه اوج','ورزشی','آزادشهر',3],['سالن آوینا','زیبایی','گرگان',2],['داروخانه مهر','سلامت','ساری',4],['اقامتگاه بلوط','گردشگری','رامسر',5],['کارواش الماس','خودرو','گرگان',7],['اسپا آرام','سلامت','تهران',8],['دفتر عدالت','حقوقی','بابل',6]];
const types=['طلایی','نقره‌ای','پایه'], colors=['#6656ed','#18b9a7','#ffb54d'], pending=i=>[0,3,6].includes(i), status=i=>pending(i)?'در انتظار بررسی':'فعال';
function entry(i,short=true){
let [a,b,c,p]=businesses[i];
return '<button class="entry" data-a="item'+i+'"><b><img alt="" src="/assets/p'+p+'.webp">'+a+'</b>'+(short?'':'<span class="extra">'+b+'</span><span class="extra">'+c+'</span><span class="extra">'+types[i%3]+'</span>')+'<span class="tag '+(pending(i)?'wait':'')+'">'+status(i)+'</span>'+icon('chevron-left')+'</button>'}
$('#latest').innerHTML='<div class="entry head"><span>کسب‌وکار</span><span>دسته‌بندی</span><span>شهر</span><span>اشتراک</span><span>وضعیت</span></div>'+[0,1,2,3,4].map(i=>entry(i,false)).join('');
const metrics=[['بازدید سایت','eye','#6954ee','visits'],['کاربران جدید','users','#12ac97','users'],['رزروهای موفق','calendar-check','#f39632','book'],['درآمد','wallet','#4588ed','income']];
const day=(d,full=false)=>new Intl.DateTimeFormat('fa-IR',{timeZone:'Asia/Tehran',...(full?{weekday:'long',day:'numeric',month:'long',year:'numeric'}:{day:'numeric',month:'short'})}).format(Date.now()-86400000*d);
$('time').textContent=day(0,true);
function path(pts){return pts.map(([x,y],i)=>{if(!i)return 'M'+x+','+y;const [px,py]=pts[i-1],m=(px+x)/2;return 'C'+m+','+py+' '+m+','+y+' '+x+','+y}).join(' ')}
let data,old,totals,shares,bars=false,labels;
const sum=arr=>arr.reduce((a,b)=>a+b,0);
function render(){
let days=+range.value,k=days===7?1:days===30?3:9,count=days/k;
labels=Array.from({length:count},(_,i)=>day(days-(i+1)*k));
data=metrics.map((m,j)=>Array.from({length:count},(_,i)=>Math.round(k*[6700,160,91,8900000][j]*(.8+.28*Math.sin(i*1.67+j*2)+i*.065+.08*Math.sin(i*4+days)))));
old=data.map((a,j)=>a.map((v,i)=>Math.round(v*(.78+.17*Math.sin(i*2+j)))));
totals=data.map(sum);shares=days===7?[518,350,212]:days===30?[1604,1240,756]:[4321,3920,2019];
$('#metrics').innerHTML=metrics.map(([t,ic,c,a],i)=>{
let arr=data[i],max=Math.max(...arr),min=Math.min(...arr),line=path(arr.map((v,x)=>[x*100/(count-1),29-25*(v-min)/(max-min)]));
return '<button class="metric" data-a="'+a+'" style="--n:'+i+';--c:'+c+'"><div class="row"><span class="tile">'+icon(ic)+'</span>'+t+'</div><strong>'+n(i===3?Math.round(totals[i]/100000)/10:totals[i])+(i===3?'<small>میلیون تومان</small>':'')+'</strong><div class="row"><em>'+icon('trending-up')+n(Math.round((totals[i]/sum(old[i])-1)*1000)/10)+'٪</em><div class="spark"><svg viewBox="0 0 100 32" preserveAspectRatio="none"><path d="'+line+' L100 32 H0Z" fill="'+c+'" opacity=".09"/><path class="draw" pathLength="1" d="'+line+'" fill="none" stroke="'+c+'" stroke-width="2.5"/></svg></div></div></button>'}).join('');
let total=sum(shares),offset=0;
$('#plans').innerHTML='<div class="ring"><svg viewBox="0 0 120 120">'+shares.map((v,i)=>{let r=v/total*100,s='<circle cx="60" cy="60" r="51" fill="none" stroke="'+colors[i]+'" stroke-width="14" pathLength="100" stroke-dasharray="'+(r-1)+' 100" stroke-dashoffset="'+(-offset)+'" transform="rotate(-90 60 60)"/>';offset+=r;return s}).join('')+'</svg><div><b>'+n(total)+'</b><small>کل اشتراک‌ها</small></div></div>'+types.map((t,i)=>'<div class="row"><span class="key" style="--c:'+colors[i]+'">'+t+'</span><b>'+n(shares[i])+'</b><small>'+n(Math.round(shares[i]/total*100))+'٪</small></div>').join('');
plot();icons()
}
function plot(){
let el=$('#chart'),w=el.clientWidth,h=el.clientHeight-32,max=Math.ceil(Math.max(...data[0])/4000)*4000,step=(w-66)/(labels.length-1),x=i=>46+step*i,y=v=>h-(h-12)*v/max;
let svg='<svg aria-label="بازدید در دو دوره" viewBox="0 0 '+w+' '+(h+32)+'"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#6853ef" stop-opacity=".24"/><stop offset="1" stop-color="#6853ef" stop-opacity="0"/></linearGradient></defs>';
for(let i=0;i<5;i++){let v=i*max/4;svg+='<path stroke="var(--line)" stroke-dasharray="4 5" d="M37 '+y(v)+' H'+w+'"/><text x="0" y="'+(y(v)+4)+'">'+(v?n(v/1000)+'k':'۰')+'</text>'}
labels.forEach((v,i)=>{if(w>530||i%2===0&&i!==labels.length-2||i===labels.length-1)svg+='<text text-anchor="middle" x="'+x(i)+'" y="'+(h+24)+'">'+v+'</text>'});
[old[0],data[0]].forEach((a,j)=>{
let pts=a.map((v,i)=>[x(i),y(v)]),d=path(pts),c=colors[1-j];
if(bars)svg+=pts.map(([xx,yy])=>'<rect class="bar" x="'+(xx+(j?1:-step*.28))+'" y="'+yy+'" width="'+step*.25+'" height="'+(h-yy)+'" rx="3" fill="'+c+'"/>').join('');
else svg+=(j?'<path class="fill" fill="url(#wash)" d="'+d+' V'+h+' H46Z"/>':'')+'<path class="draw" pathLength="1" d="'+d+'" stroke="'+c+'" stroke-width="3" fill="none"/>'});
el.innerHTML=svg+'</svg><div hidden id="tip"></div>'+data[0].map((v,i)=>'<button class="dot" aria-label="'+labels[i]+'، '+n(v)+' بازدید" style="left:'+x(i)+'px;top:'+y(v)+'px;'+(bars?'opacity:0;animation:none;width:'+step+'px;height:85%;top:45%':'')+'"></button>').join('');
el.querySelectorAll('.dot').forEach((d,i)=>{let tip=$('#tip');d.onpointerenter=d.onfocus=d.onclick=()=>{tip.hidden=false;tip.innerHTML='تا '+labels[i]+'<br>جاری '+n(data[0][i])+' • قبل '+n(old[0][i]);tip.style.left=Math.max(0,Math.min(w-tip.offsetWidth,x(i)-80))+'px';tip.style.top=Math.max(0,y(data[0][i])-70)+'px'};d.onpointerleave=d.onblur=()=>tip.hidden=true})
}
new ResizeObserver(plot).observe($('#chart'));range.onchange=render;
const line=(a,b)=>'<div class="row"><span>'+a+'</span><b>'+b+'</b></div>';
function openBox(title,html){$('#modalTitle').textContent=title;content.innerHTML=html;icons();if(!modal.open)modal.showModal();content.querySelector('input')?.focus();modal.scrollTop=0}
const note=()=>'<p>دادهٔ نمونه • '+range.selectedOptions[0].text+'</p>';
function filterList(search){
openBox(search?'جست‌وجو در پنل':'کسب‌وکارها','<input type="search" aria-label="عبارت جست‌وجو" placeholder="نام، دسته‌بندی یا شهر…"><div id="results"></div>');
let field=content.querySelector('input'),norm=s=>s.replace(/[ً-ٟ]/g,"").replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\s‌]/g,'');
(field.oninput=()=>{let q=norm(field.value),out=search?menus.filter(m=>Array.isArray(m)&&!m[3]&&norm(m[2]).includes(q)).map(opt).join(''):'';
out+=businesses.map((b,i)=>norm(b.join('')).includes(q)?entry(i):'').join('');$('#results').innerHTML=out||'<p>نتیجه‌ای پیدا نشد. نام شهر یا کسب‌وکار دیگری را امتحان کنید.</p>';icons()})()
}
function theme(){body.classList.toggle('dark',get('theme')==='dark');$('[data-a=theme]').innerHTML=icon(body.classList.contains('dark')?'sun':'moon');icons()}
function act(a){
if(a==='rail'){if(innerWidth<=1000){body.classList.toggle('show');$('aside').inert=!body.classList.contains('show')}else{body.classList.toggle('compact');save('compact',+body.classList.contains('compact'))}return}
if(a==='business'){let b=$('[data-a=business]');b.nextElementSibling.hidden=!b.nextElementSibling.hidden;b.classList.toggle('open',!b.nextElementSibling.hidden);b.setAttribute('aria-expanded',!b.nextElementSibling.hidden);return}
body.classList.remove('show');$('aside').inert=innerWidth<=1000;
if(a==='close'||a==='home'){modal.close();if(a==='home')scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return}
if(a==='theme'){save('theme',body.classList.contains('dark')?'light':'dark');theme();return}
if(a==='chart'){bars=!bars;$('[data-a=chart]').innerHTML=icon(bars?'chart-line':'chart-column');plot();icons();return}
if(a==='search'||a==='list')return filterList(a==='search');
if(a==='pending')return openBox('در انتظار بررسی','<p>فهرست نمونه</p>'+businesses.map((_,i)=>pending(i)?entry(i):'').join(''));
if(a.startsWith('item')){let i=+a.slice(4),[name,cat,city,p]=businesses[i];return openBox(name,'<img alt="" class="cover" src="/assets/p'+p+'.webp"><p>پرونده نمونه</p>'+line('حوزه فعالیت',cat)+line('شهر',city)+line('طرح',types[i%3])+line('وضعیت',status(i))+opt(['list','arrow-right','همه کسب‌وکارها']))}
if(a==='alerts'||a==='read'){if(a==='read'){save('read',1);$('#bell').classList.remove('unread')}return openBox('مرکز اعلان‌ها','<p>اعلان‌های نمونه</p>'+opt(['pending','clock','۳ درخواست در انتظار بررسی'])+opt(['item1','badge-check','باشگاه اوج فعال شد'])+(get('read')?'<p>همه اعلان‌ها خوانده شده‌اند.</p>':opt(['read','check-check','علامت‌گذاری همه به‌عنوان خوانده‌شده'])))}
if(a==='plans')return openBox('اشتراک‌ها',note()+types.map((t,i)=>line(t,n(shares[i]))).join('')+line('مجموع',n(sum(shares))));
if(a==='profile')return openBox('مدیر پینسو','<p>پروفایل نمایشی مدیر کل • نسخه محلی B02</p>'+opt(['view','palette','ظاهر پنل'])+opt(['core','settings','تنظیمات هسته']));
if(a==='view')return openBox('ظاهر پنل',opt(['theme','sun-moon','تغییر حالت روشن و تاریک'])+'<p>انتخاب شما در همین مرورگر ذخیره می‌شود.</p>');
if(a==='core')return openBox('تنظیمات هسته','<p>'+(preview?'پیش‌نمایش آفلاین':'خوانده‌شده از هسته B01 در زمان بارگذاری')+'</p>'+line('نام سایت',core.settings.brand)+line('منطقه زمانی',core.settings.timezone)+line('ارز',core.settings.currency)+line('تقویم',core.settings.calendar)+Object.keys(core.modules).map(k=>line(core.labels[k],core.modules[k]?'فعال':'غیرفعال')).join(''));
if(a==='reports')return openBox('گزارش عملکرد',note()+metrics.map(([t,ic,c,key])=>opt([key,ic,t+' • '+n(totals[metrics.findIndex(m=>m[3]===key)])+(key==='income'?' تومان':'')])).join('')+opt(['export','download','دانلود CSV']));
if(a==='export'){let link=document.createElement('a'),csv=['پایان بازه (نمونه),بازدید,بازدید دوره قبل,کاربران جدید,رزرو موفق,درآمد تومان',...labels.map((v,i)=>[v,data[0][i],old[0][i],data[1][i],data[2][i],data[3][i]].join(','))].join('\r\n');link.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));link.download='Pinsu-demo-'+range.value+'.csv';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);return}
let j=metrics.findIndex(m=>m[3]===a);if(j>=0)openBox(metrics[j][0],note()+line('مجموع',n(totals[j])+(j===3?' تومان':''))+line('دوره قبلی',n(sum(old[j])))+labels.map((v,i)=>line('تا '+v,n(data[j][i]))).join('')+opt(['reports','chart-column','همه گزارش‌ها']))
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-a]');if(b)act(b.dataset.a);else if(e.target===$('#shade'))act('rail');else if(e.target===modal&& !modal.matches(':hover'))modal.close()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();act('search')}if(e.key==='Escape'&&body.classList.contains('show'))act('rail')});
function adapt(){body.classList.remove('show');$('aside').inert=innerWidth<=1000}
matchMedia('(max-width:1000px)').onchange=adapt;adapt();
body.classList.toggle('compact',get('compact')==='1');$('#bell').classList.toggle('unread',!get('read'));
$('#health').textContent=(preview?'پیش‌نمایش':'هسته')+' • '+n(Object.values(core.modules).filter(Boolean).length)+' ماژول فعال';
theme();render()
