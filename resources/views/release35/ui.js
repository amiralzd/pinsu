;(()=>{
const $=q=>document.querySelector(q),S=window.state35,r=$('#view35'),n=v=>v.toLocaleString('fa-IR'),I=i=>'<i data-lucide="'+i+'"></i>',esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
window.tab35='release'
let mode=0,tab=0,timer
window.demoHint=()=>{clearTimeout(timer);$('#toast').textContent='پیش‌نمایش تعاملی با داده‌های نمونه · تغییرات ذخیره نمی‌شوند';timer=setTimeout(()=>$('#toast').textContent='',2400)}
function render(){
 if(S.demo){
 $('#switch35').innerHTML=['آمادگی انتشار','حساب کاربر','پنل مالک','سبد رزرو'].map((t,i)=>'<button data-tab="'+i+'" class="'+(tab===i?'on35':'')+'">'+t+'</button>').join('')
 if(tab){r.innerHTML=content35(demo35(tab));lucide.createIcons();return}
 }
 const good=S.checks.filter(x=>x[2]).length,total=S.checks.length
 r.innerHTML=`<div class="top"><div><small>پیشخوان و آمار / کنترل کیفیت</small><h1>آمادگی انتشار</h1></div><button id="refresh35">${I('refresh-cw')} بررسی مجدد</button></div>
 <div class="hero"><div><span>● ${S.demo?'پیش‌نمایش با داده‌های نمونه':'گزارش بررسی خودکار'}</span><div><b>${good===total?'کنترل‌های اولیه کامل شد':n(total-good)+' مورد نیازمند بررسی'}</b></div><p>این گزارش تنظیمات و داده‌ها را بررسی می‌کند. آزمون پرداخت بانکی و تحویل پیامک جداگانه انجام می‌شود.</p></div><svg class="r35" viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" stroke="#ffffff26" stroke-width="8" fill="none"/><circle cx="60" cy="60" r="52" stroke="#71ead9" stroke-linecap="round" stroke-width="8" pathLength="100" stroke-dasharray="${good/total*100} 100" fill="none"/><text x="60" y="67" text-anchor="middle" fill="white" font-size="18" transform="rotate(90 60 60)">${n(good)} از ${n(total)}</text></svg></div>
 <section><div class="line"><h2>کنترل‌های پیش از تحویل</h2><button id="export35">${I('download')} دریافت گزارش</button></div><div class="tools35">${['همه موارد','نیازمند بررسی','تأیید اولیه'].map((t,i)=>`<button data-filter="${i}" class="${i===mode?'sel35':''}">${t}</button>`).join('')}</div>
 ${S.checks.filter(v=>!mode||v[2]===(mode===2)).map(([step,t,ok,desc,url],i)=>`<div class="row29" style="--d:${35*i}ms"><span class="glyph">${I(({B30:'users',B31:'map-pin',B32:'wallet',B33:'gauge',B34:'shield-check',B35:'cloud'})[step])}</span><div><bdi>${step}</bdi>　<b>${esc(t)}</b><small>${esc(desc)}</small></div><span class="tag ${ok?'yes':''}">${ok?'تأیید اولیه':'نیازمند بررسی'}</span><button aria-label="بررسی ${esc(t)}" class="jump" data-jump="${url}">مشاهده ${I('chevron-left')}</button></div>`).join('')||'موردی پیدا نشد.'}</section>`
 lucide.createIcons()
}
document.addEventListener('click',ev=>{
 const a=ev.target.closest('button,a');if(!a)return
 const d=a.dataset
 if(d.tab){tab=+d.tab;render();return}
 if(d.filter){mode=+d.filter;render();return}
 if(a.id==='export35'){
 const link=document.createElement('a');link.download='Pinsu-Checks.json';link.href=URL.createObjectURL(new Blob([JSON.stringify(S,null,2)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),2000);return}
 if(a.id==='refresh35'){location.reload();return}
 if(S.demo){ev.preventDefault();if(d.remove35){demoDrop(+d.remove35);render()}else window.demoHint();return}
 if(d.jump)location.href='/admin/'+d.jump
})
render()
})()
