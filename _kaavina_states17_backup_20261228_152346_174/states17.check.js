;(()=>{
'use strict'
const doc=document,host=doc.body,base=host.dataset.root||'/',demo=host.hasAttribute('data-k17-demo')
const mark=demo?doc.querySelector('.k17brand img').src:base+'assets/brand.png'
const paths={
heart:'M81 75 63 58C49 43 68 29 81 44 94 29 113 43 99 58Z',
cart:'M65 45H97L101 75H61ZM73 49V42a8 8 0 0 1 16 0V49',
compare:'M61 40H76V73H61ZM86 40H101V73H86Z',
search:'M91 64 103 76M95 53a17 17 0 1 1-34 0 17 17 0 1 1 34 0',
journal:'M67 37H95V76L81 66 67 76Z',
calendar:'M61 41H101V75H61ZM61 52H101M71 35V46M91 35V46M74 63 79 68 89 58',
inbox:'M61 37H101V74H61ZM62 56H73L77 62H85L89 56H100'
}
function illustration(type){
 return `<svg viewBox="0 0 162 104" aria-hidden="true" class="k17illustration" fill="none">
 <ellipse cx="81" cy="94" rx="45" ry="5" fill="#d2e6ee"/>
 <circle cx="81" cy="52" r="48" fill="#d5f4ed"/>
 <path d="M17 51H145M81 3V94" stroke="#abdcd5" stroke-dasharray="3 5"/>
 <g class="k17float">
 <rect x="47" y="23" width="70" height="66" rx="16" fill="#1eaa9b" transform="rotate(-12 81 56)"/>
 <rect x="46" y="21" width="70" height="66" rx="16" fill="#fff" stroke="#153c57" stroke-width="2.7"/>
 <path d="${paths[type]||paths.inbox}" fill="${type==='heart'?'#ff8b89':'#8de6da'}" stroke="#153c57" stroke-linecap="round" stroke-linejoin="round" stroke-width="3"/>
 <path d="m126 12 3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#ffb24f"/>
 <circle cx="27" cy="71" r="6" fill="#74d2cc"/><circle cx="35" cy="31" r="3" fill="#ff997e"/></g></svg>`
}
function loading(kind='logo'){
 if(kind==='logo')return `<div class="k17stage"><div class="k17wheel"><img src="${mark}" alt=""></div><strong>در حال آماده‌سازی کاوینا</strong><span class="k17line"></span></div>`
 const labels={story:'در حال بارگذاری مجله',profile:'در حال آماده‌سازی اطلاعات',list:'در حال بارگذاری کسب‌وکارها'}
 return `<div class="k17sk" data-kind="${kind}"><strong>${labels[kind]}</strong><i></i>${'<div aria-hidden="true"><b></b><span><em></em><em></em><em></em></span><i></i></div>'.repeat(5)}</div>`
}
function offline(){
 return '<b>اتصال اینترنت قطع است</b><button data-recheck>بررسی دوباره</button><button data-dismiss aria-label="بستن">×</button>'
}
if(demo){window.K17={illustration,loading,offline};return}
const page=host.dataset.page
const kind=['favorites','categories','category','search'].includes(page)?'list':['journal','article'].includes(page)?'story':['business','account','cart','booking','checkout'].includes(page)?'profile':'logo'
const loader=doc.createElement('div')
loader.id='k17load';loader.setAttribute('role','status');loader.innerHTML=loading(kind)
host.append(loader)
let failure=false,done=false
function failed(){
 if(done||failure)return
 failure=true
 loader.classList.remove('k17gone')
 loader.style.pointerEvents='auto'
 loader.innerHTML='<div class="k17stage"><strong>صفحه کامل بارگذاری نشد</strong><div class="k17actions"><button type="button">تلاش دوباره</button><a href="'+base+'">صفحهٔ اصلی</a></div></div>'
 loader.querySelector('button').onclick=()=>location.reload()
}
const timeout=setTimeout(()=>{if(!done&&!failure)loader.remove()},12000)
function ready(){
 clearTimeout(timeout)
 if(failure)return
 done=true;loader.remove()
}
function badAsset(e){
 if(e.target instanceof HTMLScriptElement&&/\/assets\/(app|lucide|data|geo|swiper)\.js(?:\?|$)/.test(e.target.src))failed()
}
window.addEventListener('error',badAsset,true)
const selector='.qBlank,.r6-empty,.j8-empty,.me-blank,.ow-empty,.kh-empty,.paper.zero'
function polish(el){
 if(el.classList.contains('k17empty')&&el.querySelector('.k17illustration'))return
 const icon=el.querySelector('svg[data-lucide],i[data-lucide]')?.getAttribute('data-lucide')
 const type=el.matches('.r6-empty')?'cart':el.matches('.j8-empty')?'journal':icon==='heart'?'heart':icon==='columns-2'?'compare':icon?.includes('search')?'search':page==='booking'?'calendar':'inbox'
 el.classList.add('k17empty')
 el.insertAdjacentHTML('afterbegin',illustration(type))
}
function notice(){
 if(doc.getElementById('k17notice'))return
 const box=doc.createElement('div')
 box.id='k17notice';box.className='k17offline';box.setAttribute('role','status');box.innerHTML=offline()
 box.querySelector('[data-dismiss]').onclick=()=>box.remove()
 box.querySelector('[data-recheck]').onclick=()=>{if(navigator.onLine)box.remove();else box.querySelector('b').textContent='هنوز به اینترنت وصل نیستید'}
 host.append(box)
}
doc.addEventListener('DOMContentLoaded',()=>{
 window.removeEventListener('error',badAsset,true)
 doc.querySelectorAll(selector).forEach(polish)
 const obs=new MutationObserver(records=>{
  for(const record of records)for(const el of record.addedNodes){
    if(el.nodeType!==1||el.namespaceURI!=='http://www.w3.org/1999/xhtml')continue
    if(el.matches(selector))polish(el)
    if(el.childElementCount)el.querySelectorAll(selector).forEach(polish)
  }
 })
 obs.observe(host,{childList:true,subtree:true})
 if(!navigator.onLine)notice()
 window.addEventListener('offline',notice)
 window.addEventListener('online',()=>doc.getElementById('k17notice')?.remove())
 requestAnimationFrame(ready)
},{once:true})
window.addEventListener('pageshow',e=>{if(e.persisted)ready()})
})()