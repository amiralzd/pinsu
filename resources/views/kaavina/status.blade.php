<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>وضعیت هسته | پینسو</title>
<style>
@font-face{font-family:kv;src:url("{{ asset('assets/Vazir.woff2') }}");font-display:swap}
@font-face{font-family:kv;src:url("{{ asset('assets/Vazir-Bold.woff2') }}");font-weight:700;font-display:swap}
*{box-sizing:border-box}body{margin:0;background:#f4f7fb;color:#102b48;font:15px/1.8 kv,Tahoma,sans-serif}
main,header>div{width:min(1090px,93%);margin:auto}header{background:white;border-bottom:1px solid #e1e9f1}
header>div,.brand,.head,.row,.tools,.flag,.metric,button{display:flex;align-items:center;gap:12px}
header>div{height:74px;justify-content:space-between}.brand{font-size:24px;font-weight:bold;gap:8px}.brand img{width:42px}
.brand small{font-size:13px;border-right:1px solid #dfe6ee;margin-right:10px;padding-right:18px;color:#597189}
.flag{font-size:12px;color:#006658;background:#e1f7f0;border-radius:20px;padding:5px 13px;gap:7px;white-space:nowrap}
.flag:before{content:'';width:7px;height:7px;background:#14a689;border-radius:50%}.flag.off{background:#edf1f6;color:#4f6477}.off:before{background:#859aad}
.hero{background:radial-gradient(ellipse at 24% 130%,#107773,transparent 58%),linear-gradient(112deg,#12395b,#0d213f 80%);padding:29px 34px;border-radius:25px;margin:26px auto 18px;position:relative;overflow:hidden;color:white}
.hero>svg{position:absolute;height:106%;width:43%;top:-2%;left:0}.hero>div{position:relative;width:59%}
h1,h2,p{margin:0}h1{font-size:30px;margin:5px 0}.hero p{color:#d5e6f4;font-size:14px}.hero small{color:#7df1dc}.tools{margin-top:19px}
button{color:#112e4a;background:#73edd7;padding:9px 18px;justify-content:center;cursor:pointer;font:700 14px kv,Tahoma;border:none;border-radius:12px;min-height:44px;transition:transform .24s}
button:hover{transform:translateY(-2px)}button:focus-visible{outline:3px solid #edaf52;outline-offset:3px}
.tools span{font-size:12px;color:#e3f0fa}
.grid{display:grid;grid-template-columns:1.55fr 1fr;gap:18px;align-items:start}
.panel{padding:21px 24px;border:1px solid #e1e8ef;background:white;border-radius:21px;box-shadow:0 10px 24px #15345105;min-width:0}
.head{justify-content:space-between;margin-bottom:12px}h2{font-size:18px}.head small{color:#476482;font-size:12px}
.row{border-top:1px solid #edf1f6;min-height:69px}.row .flag{margin-right:auto}.row b{font-size:14px}.row small{color:#698097;display:block;font:12px/1.4 Arial;text-align:right}
.row>i{padding:10px;display:grid;place-items:center;background:hsl(var(--h) 74% 95%);color:hsl(var(--h) 58% 35%);border-radius:13px}.row svg{width:21px;height:21px}
.metric{justify-content:space-between;border-top:1px solid #edf1f6;font-size:14px;min-height:46px;color:#587087}.metric b{color:#183655;font-size:13px;overflow-wrap:anywhere;max-width:65%}
aside{display:grid;gap:16px}.note{font-size:12px;color:#576d88;margin:19px auto 28px}
pre{direction:ltr;white-space:pre-wrap;overflow-wrap:anywhere;max-height:52vh;overflow:auto;background:#102842;color:#9cf4df;line-height:1.6;border-radius:14px;padding:18px;font-size:13px}
dialog{border:none;border-radius:21px;max-width:94%;width:540px;padding:22px;color:#112e4a}dialog::backdrop{background:#071d38a8}
.float{animation:hovering 4s ease-in-out infinite}.trail{animation:move 6s linear infinite}.panel{animation:enter .48s both}
@keyframes hovering{50%{transform:translateY(-6px)}}@keyframes move{to{stroke-dashoffset:90}}@keyframes enter{from{transform:translateY(8px);opacity:0}}
@media(max-width:760px){.grid{grid-template-columns:1fr}.brand small{display:none}.hero{padding:20px 16px;margin-top:16px}.hero>svg{height:54%;width:39%;left:-1%;top:3%}.hero>div{width:100%}.hero p{font-size:13px;width:95%;margin-top:15px}h1{font-size:20px;width:68%}.tools{flex-wrap:wrap;gap:9px}.tools span{font-size:11px}.tools button{font-size:12px;padding:7px 11px}.panel{padding:15px}.row{gap:9px}.row b{font-size:13px}header>div{height:62px}.brand{font-size:20px}.brand img{width:34px}.head h2{font-size:16px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
</head>
<body>
<header><div><div class="brand"><img src="{{ asset('assets/brand.png') }}" alt="">پینسو<small>زیرساخت مدیریت</small></div><span class="flag" id="mode">محیط محلی</span></div></header>
<main>
<section class="hero">
<svg viewBox="0 0 400 240" fill="none" aria-hidden="true">
<defs><linearGradient id="top" x2="1" y2="1"><stop stop-color="#b5fff0"/><stop offset="1" stop-color="#28b8bd"/></linearGradient><linearGradient id="side"><stop stop-color="#187998"/><stop offset="1" stop-color="#264769"/></linearGradient>
<g id="layer"><path d="M110 100v22l90 50 90-50v-22" fill="url(#side)" stroke="#59e6d4"/><path d="m110 100 90-49 90 49-90 49z" fill="#215574" stroke="#81eedf"/><path d="M200 150v21" stroke="#69cebe"/><path d="m122 114 44 24" stroke="#81ffdf" stroke-width="4" stroke-linecap="round"/><g fill="#72ffe5"><circle cx="274" cy="118" r="3"/><circle cx="263" cy="124" r="3"/><circle cx="252" cy="130" r="3"/></g></g></defs>
<ellipse cx="200" cy="161" rx="151" ry="64" stroke="#61e1d8" opacity=".19"/><ellipse cx="200" cy="161" rx="182" ry="78" stroke="#61e1d8" opacity=".12"/>
<path d="M12 102l81 46-45 26m336-71-80 46 43 23M57 74l84 45m184-54-67 41" stroke="#6bfff1" stroke-dasharray="4 5" class="trail"/>
<g fill="#ffcc89"><circle cx="48" cy="174" r="5"/><circle cx="347" cy="172" r="5"/><circle cx="325" cy="65" r="5"/><circle cx="57" cy="74" r="5"/></g>
<use href="#layer" y="46"/><use href="#layer" y="13"/><g class="float"><use href="#layer" y="-22"/><path d="m110 78 90-49 90 49-90 49z" fill="url(#top)"/><path d="m165 77 35-20 35 20-35 20z" fill="#113c59"/><path d="m186 77 10 5 18-10" stroke="#80ffdc" stroke-width="5" stroke-linecap="round"/></g></svg>
<div><small>مرحلهٔ B01 · هستهٔ مرکزی</small><h1 id="heading">وضعیت پینسو</h1>
<p id="info">وضعیت ماژول‌ها، تنظیمات پایه و فضای ذخیره‌سازی پروژه</p>
<div class="tools"><button id="inspect">بررسی پاسخ API <span aria-hidden="true" style="color:inherit">←</span></button><span id="date"></span></div></div></section>
<div class="grid">
<section class="panel"><div class="head"><h2>ماژول‌های سایت</h2><small id="count"></small></div><div id="rows"></div></section>
<aside><section class="panel"><div class="head"><h2>مشخصات هسته</h2></div><div id="metrics"></div></section>
<section class="panel"><div class="head"><h2>فضای ذخیره‌سازی</h2></div><div id="storage"></div></section></aside>
</div>
<p class="note">این صفحه فقط برای بررسی وضعیت است. فعال بودن ماژول، دسترسی به صفحات آن را نشان می‌دهد. رزرو، ورود و پرداخت هنوز نمایشی هستند.</p>
</main>
<dialog id="result"><div class="head"><h2>پاسخ تنظیمات عمومی</h2><button id="dismiss">بستن ×</button></div><code dir="ltr">GET /api/v1/config</code><pre></pre></dialog>
<script>
const data={{ Illuminate\Support\Js::from($state) }},demo=location.protocol==='file:'||data.demo
const $=s=>document.querySelector(s),fa=n=>n.toLocaleString('fa-IR')
const glyphs=['M4 10V21H20V10M2 9L5 3H19L22 9Q17 14 12 9Q7 14 2 9M9 21V15H15V21','M12 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8M4 21a8 7 0 0 1 16 0','M4 4H14M4 4V20H20V12M10 15l4-1 8-8-3-3-8 8z','M3 5H21V21H3ZM7 3V8M17 3V8M3 11H21M9 16l2 2 4-4','M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21','M12 21L3 12C-2 4 7 0 12 7C17 0 26 4 21 12Z']
const active=Object.values(data.modules).filter(Boolean).length
$('#count').textContent=fa(active)+' از '+fa(Object.keys(data.modules).length)+' فعال'
if(demo){$('#mode').textContent='پیش‌نمایش آفلاین';$('#heading').textContent='نمای نمونهٔ هسته';$('#info').textContent='این اطلاعات نمونه است. نسخهٔ نصب‌شده وضعیت پروژهٔ محلی شما را می‌خواند.';$('#inspect').textContent='پاسخ نمونهٔ API'}
else $('#heading').textContent='وضعیت '+data.settings.brand
$('#date').textContent=new Intl.DateTimeFormat('fa-IR',{calendar:data.settings.calendar,timeZone:data.settings.timezone,dateStyle:'long'}).format(new Date())
Object.entries(data.modules).forEach(([key,on],i)=>{
 const row=document.createElement('div');row.className='row'
 row.innerHTML='<i style="--h:'+ [170,218,277,25,196,347][i%6]+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[i%6]+'"/></svg></i><div><b></b><small></small></div><span class="flag"></span>'
 row.querySelector('b').textContent=data.labels[key][0];row.querySelector('small').textContent=key
 const flag=row.querySelector('span');flag.textContent=on?(data.labels[key][1]?'پایه':'فعال'):'غیرفعال';flag.classList.toggle('off',!on)
 $('#rows').append(row)
})
function metric(target,label,v){
 const el=document.createElement('div');el.className='metric';el.innerHTML='<span></span><b dir="auto"></b>';el.firstChild.textContent=label;el.lastChild.textContent=v;$(target).append(el)
}
for(const [k,v] of [['فریم‌ورک','Laravel '+data.framework],['نسخهٔ PHP',data.php],['پایگاه داده',data.driver],['منطقهٔ زمانی',data.settings.timezone],['واحد پول',data.settings.currency==='IRT'?'تومان':'ریال'],['تغییرات ثبت‌شده',fa(data.events)]])metric('#metrics',k,v)
for(const [k,v] of Object.entries(data.storage))metric('#storage',k==='kv_media'?'رسانه‌های عمومی':'مدارک خصوصی',v?'قابل نوشتن':'نیازمند بررسی')
$('#dismiss').onclick=()=>$('#result').close()
$('#inspect').onclick=async()=>{
 $('#result').showModal();$('pre').textContent='در حال دریافت…'
 try{let payload={data:{settings:data.settings,modules:data.modules}}
 if(!demo){const r=await fetch("{{ url('/api/v1/config') }}",{headers:{Accept:'application/json'},cache:'no-store'});if(!r.ok)throw Error();payload=await r.json()}
 $('pre').textContent=JSON.stringify(payload,null,2)}catch{$('pre').textContent='دریافت اطلاعات ممکن نشد.'}
}
</script></body></html>
