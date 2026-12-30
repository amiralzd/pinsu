;(()=>{
const $=s=>document.querySelector(s),S=window.state29,R=S.rows,F=n=>n.toLocaleString('fa-IR'),E=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),I=x=>'<i data-lucide="'+x+'"></i>'
window.tab29='live'
let timer
window.demoHint=()=>{clearTimeout(timer);$('#toast').textContent='در پیش‌نمایش، داده‌ها آزمایشی‌اند و پیوندهای پنل غیرفعال‌اند.';timer=setTimeout(()=>$('#toast').textContent='',2900)}
const filters=[['همه مجموعه‌ها','store',x=>true],['منتشرشده','circle-check',x=>x.live],['بدون مختصات','map-pin-off',x=>!x.geo],['بدون تصویر','image-off',x=>!x.image],['خارج از نمایش','eye-off',x=>!x.live]]
const count=i=>R.filter(filters[i][2]).length
let mode=0,page=0
const pct=R.length?Math.round(count(1)*100/R.length):0
$('#view29').innerHTML=`<div class="top"><div><small>پیشخوان و آمار / وضعیت انتشار</small><h1>داده‌های سایت</h1></div><button id="refresh">${I('refresh-cw')} به‌روزرسانی</button></div>
<div class="hero"><div><span>● ${S.demo?'پیش‌نمایش با داده‌های نمونه':'اطلاعات پایگاه داده'}</span><div><b>${F(count(1))}</b> از ${F(R.length)} کسب‌وکار</div><p>در فهرست عمومی نمایش داده می‌شوند.</p></div>
<svg viewBox="0 0 210 140" fill="none" stroke="#afaaff"><ellipse class="orbit" cx="105" cy="70" rx="65" ry="65"/><circle class="pulse" opacity=".23" cx="105" cy="70" r="57"/><circle cx="105" cy="70" r="46" stroke="#ffffff29" stroke-width="9"/><circle cx="105" cy="70" r="46" stroke="#68f1dc" stroke-linecap="round" stroke-width="9" pathLength="100" stroke-dasharray="${pct} 100" transform="rotate(-90 105 70)"/><text x="105" y="79" fill="white" stroke="none" text-anchor="middle" font-size="24" font-weight="bold">${R.length?F(pct)+'٪':'—'}</text></svg></div>
<div class="cards">${filters.slice(0,4).map(([t,i],n)=>`<button data-mode="${n}"><span class="line">${I(i)}<b>${F(count(n))}</b></span>${t}</button>`).join('')}</div>
<section><div class="line"><h2>بررسی مجموعه‌ها</h2><small id="num29" role="status"></small></div><div class="tools"><input type="search" aria-label="جست‌وجو" placeholder="نام، شهر یا فعالیت"><select aria-label="وضعیت">${filters.map(([t],i)=>'<option value="'+i+'">'+t+'</option>').join('')}</select></div><div id="rows29"></div><div class="bottom29"></div></section>`
function render(){
 const q=$('.tools input').value.trim(),L=R.filter(filters[mode][2]).filter(x=>[x.name,x.type,x.region].join(' ').includes(q))
 $('.tools select').value=mode
 document.querySelectorAll('[data-mode]').forEach((b,i)=>{b.classList.toggle('active',i===mode);b.setAttribute('aria-pressed',i===mode)})
 $('#num29').textContent=F(L.length)+' نتیجه'
 $('#rows29').innerHTML=L.slice(page*8,page*8+8).map((x,i)=>`<div class="row29" style="--d:${35*i}ms"><span class="glyph">${I('store')}</span><div><b>${E(x.name)}</b><small>${E(x.type)}</small></div><div>${E(x.region)}<small>${x.geo?'موقعیت ثبت شده':'فاقد مختصات'} · ${x.image?'دارای تصویر':'بدون تصویر'}</small></div><span class="tag ${x.live?'yes':''}">${x.live?'منتشرشده':x.state==='pending'?'در صف بررسی':'خارج از نمایش'}</span><button aria-label="جزئیات ${E(x.name)}" data-detail="${x.id}">${I('chevron-left')}</button></div>`).join('')||'<p>مجموعه‌ای با این مشخصات پیدا نشد.</p>'
 $('.bottom29').innerHTML=L.length<=8?'':`<button data-dir="-1" ${page?'':'disabled'}>قبلی</button>${F(page+1)} از ${F(Math.ceil(L.length/8))}<button data-dir="1" ${(page+1)*8>=L.length?'disabled':''}>بعدی</button>`
 lucide.createIcons()
}
$('.tools input').oninput=()=>{page=0;render()}
$('.tools select').onchange=e=>{mode=+e.target.value;page=0;render()}
$('#refresh').onclick=()=>location.reload()
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return
 const d=b.dataset
 if(d.mode){mode=+d.mode;page=0;render()}
 if(d.dir){page+=+d.dir;render()}
 if(d.detail){
 const x=R.find(y=>y.id==d.detail),a=$('dialog')
 a.innerHTML=`<div class="line"><h2>${E(x.name)}</h2><button aria-label="بستن" onclick="this.closest('dialog').close()">×</button></div><small>${E(x.type)} · ${E(x.region)}</small><p>${x.live?'صفحه برای عموم قابل مشاهده است.':'این مجموعه در فهرست عمومی نیست. وضعیت تأیید، حساب مالک، اعتبار و دسته‌بندی را بررسی کنید.'}</p><p>${x.geo?'مختصات ثبت شده است.':'تا ثبت مختصات، نشانگر روی نقشه ندارد.'} ${x.image?'تصویر دارد.':'در کارت به‌جای عکس، آیکون فعالیت نمایش داده می‌شود.'}</p><button class="violet" id="jump29">${x.live?'مشاهده صفحه عمومی':'مدیریت کسب‌وکارها'}</button>`
 a.showModal();$('#jump29').onclick=()=>{if(S.demo){a.close();window.demoHint()}else location.href=x.live?'/listing/'+x.id:'/admin/directory'}
 }
})
render()
})()
