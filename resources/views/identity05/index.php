<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>هویت بصری | مدیریت پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<aside><strong><img src="/assets/brand.png" alt="">پینسو</strong><small>تنظیمات سایت</small><nav></nav><div class="end"><button data-act="history"><i data-lucide="history"></i>تاریخچه تغییرات</button><button data-act="home"><i data-lucide="layout-dashboard"></i>بازگشت به پنل</button></div></aside>
<div class="body">
<header><button class="mobile" data-act="home" aria-label="بازگشت"><i data-lucide="arrow-right"></i></button><b>مدیریت پینسو</b><i data-lucide="chevron-left"></i><span>هویت بصری</span><em></em><button data-act="history" aria-label="تاریخچه"><i data-lucide="history"></i></button><button data-act="dark" aria-label="تغییر پوسته"><i data-lucide="moon"></i></button><button data-act="site" class="view"><i data-lucide="external-link"></i>مشاهده سایت</button></header>
<main><div class="title"><div><h1>تنظیمات و هویت بصری</h1><p>ظاهر و اطلاعات سایت را تنظیم کنید و نتیجه را هم‌زمان ببینید.</p></div><button class="jump" data-act="jump"><i data-lucide="eye"></i>پیش‌نمایش</button><div class="actions"><small id="status"></small><button data-act="undo" aria-label="لغو تغییرات" title="لغو تغییرات"><i data-lucide="undo-2"></i></button><button class="primary" data-act="save"><i data-lucide="check"></i>ذخیره تغییرات</button></div></div>
<div class="tabs"></div>
<div class="grid"><section id="editor"><fieldset></fieldset><div class="note" role="alert"></div><button data-act="reset" class="reset"><i data-lucide="rotate-ccw"></i>بازنشانی همین بخش</button></section>
<section class="preview"><div class="row"><h2><i></i>پیش‌نمایش زنده</h2><div class="switch"><button data-act="desktop" class="active" aria-label="دسکتاپ"><i data-lucide="monitor"></i></button><button data-act="phone" aria-label="موبایل"><i data-lucide="smartphone"></i></button><button data-act="play" aria-label="پخش حرکت"><i data-lucide="play"></i></button></div></div>
<div class="canvas"><div id="frame">
<div class="browser"><div><u></u><u></u><u></u></div><span><img id="icon" alt=""><b id="tabName"></b></span></div>
<div id="sample">
<div class="minihead"><div><img id="logo" alt=""><b id="siteName"></b></div><div class="miniquery"><i data-lucide="search"></i>جست‌وجوی کسب‌وکار…</div><i data-lucide="user-round"></i></div>
<div class="hero"><svg class="hills" viewBox="0 0 500 190" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
<defs><linearGradient id="sky" x2="0.9" y2=".6"><stop stop-color="var(--a)" stop-opacity=".42"/><stop offset="1" stop-color="var(--p)" stop-opacity="0"/></linearGradient><linearGradient id="mist" x2="0" y2="1"><stop stop-color="var(--a)" stop-opacity=".45"/><stop offset="1" stop-color="var(--a)" stop-opacity=".1"/></linearGradient><g id="tree"><path fill="currentColor" d="M0 0l-9 1 4-9h-3l5-9h-3l6-14 6 14H3l5 9H5l4 9Z"/></g></defs>
<path fill="url(#sky)" d="M0 0H500V190H0Z"/><circle cx="92" cy="69" r="43" fill="#ffdb9c"/><circle cx="92" cy="69" r="50" fill="#fff" opacity=".13"/>
<path d="M0 77L40 56L93 99L146 77L209 115L244 95L324 150V190H0Z" fill="var(--p)"/>
<path d="M0 91L41 58L93 102L146 77L209 120L244 95L324 150V190H0Z" fill="url(#mist)"/>
<path d="M0 121Q61 76 129 116T278 122L400 190H0Z" fill="var(--p)"/>
<path d="M0 155Q105 159 174 124T380 162V190H0Z" fill="var(--a)" opacity=".32"/>
<g color="var(--p)"><use href="#tree" transform="translate(24 147) scale(2.4)"/><use href="#tree" transform="translate(65 148) scale(1.7)"/><use href="#tree" transform="translate(42 145) scale(1.1)"/><use href="#tree" transform="translate(219 159) scale(1.5)"/><use href="#tree" transform="translate(241 155) scale(2.2)"/></g>
<path fill="var(--p)" d="M0 129Q83 165 186 151T500 162V190H0Z"/>
<path d="M15 190Q240 154 126 148T160 127Q80 136 153 145T90 190" fill="var(--a)" opacity=".8"/>
</svg><div class="pin"><i data-lucide="map-pin"></i></div><div class="copy"><b>کجای <span>ایران</span> هستید؟</b><div id="tagline"></div><span class="cta">کشف کسب‌وکارها <i data-lucide="arrow-left"></i></span></div></div>
<div class="minimain"><b>پیشنهادهای <span id="recommend"></span></b><div class="cards"><div><img src="/assets/p1.webp" alt=""><b>کافه رُستا</b><small>گرگان • کافه</small></div><div><img src="/assets/p3.webp" alt=""><b>باشگاه اوج</b><small>آزادشهر • ورزش</small></div><div><img src="/assets/p2.webp" alt=""><b>سالن آوینا</b><small>گرگان • زیبایی</small></div></div></div>
<div id="contact"></div></div></div></div>
<small class="explain">این نمونه، ترکیب رنگ، تایپ و اجزای سایت را نشان می‌دهد.</small></section></div></main></div>
<dialog><div class="row"><h2 id="modal"></h2><button data-act="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div></dialog><div id="toast" hidden role="status"></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
