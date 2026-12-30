<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>کسب‌وکارها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<aside><img src="/assets/brand18.webp" alt="پینسو"><button data-a="home" title="پیشخوان"><i data-lucide="layout-dashboard"></i></button><button data-a="tree" class="selected" title="کسب‌وکارها"><i data-lucide="store"></i></button><button data-a="people" title="کاربران"><i data-lucide="contact"></i></button><button data-a="locations" title="مناطق"><i data-lucide="map-pinned"></i></button><button data-a="taxonomy" title="دسته‌بندی‌ها"><i data-lucide="folders"></i></button><button data-a="builder" title="صفحه‌ساز"><i data-lucide="panels-top-left"></i></button><button data-a="identity" title="هویت بصری"><i data-lucide="palette"></i></button><button data-a="team" title="مدیران"><i data-lucide="users-round"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button data-a="security" title="حساب مدیر">م</button></aside>
<div class="shell">
<header><button class="mob" data-a="home" aria-label="بازگشت"><i data-lucide="arrow-right"></i></button><b>مرکز مدیریت</b><i data-lucide="chevron-left"></i><span>کسب‌وکارها</span><em></em><button data-a="dark" title="تغییر پوسته"><i data-lucide="moon"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button class="outline" data-a="site"><i data-lucide="external-link"></i>مشاهده سایت</button></header>
<main>
<div class="row heading"><div><h1>مدیریت کسب‌وکارها</h1><small>بررسی درخواست‌های ثبت و مدیریت انتشار</small></div><button class="primary" data-a="refresh"><i data-lucide="refresh-cw"></i>به‌روزرسانی</button></div>
<nav id="stats"></nav>
<div class="workspace">
<section class="directory">
<div class="filters"><label><i data-lucide="search"></i><input id="q" type="search" placeholder="نام، متقاضی یا شناسه رسید" aria-label="جست‌وجو"></label>
<button data-a="filters" class="outline"><i data-lucide="sliders-horizontal"></i>فیلترها<span id="total"></span></button></div>
<div id="filters" hidden><select id="roleFilter" aria-label="طرح"></select><select id="statusFilter" aria-label="وضعیت"></select><select id="cityFilter" aria-label="شهر"></select><select id="sort" aria-label="ترتیب"><option value="stamp">جدیدترین</option><option value="old">قدیمی‌ترین</option><option value="name">نام مجموعه</option></select><button data-a="reset">پاک کردن</button></div>
<div class="line labels"><span>کسب‌وکار</span><span>طرح</span><span>شهر</span><span>وضعیت</span><span></span></div>
<div id="rows"></div><div class="row paging"><small id="range"></small><button data-a="prev" title="قبلی"><i data-lucide="chevron-right"></i></button><b id="page"></b><button data-a="next" title="بعدی"><i data-lucide="chevron-left"></i></button></div></section>
<section class="card"><button class="mob" data-a="back"><i data-lucide="arrow-right"></i>فهرست درخواست‌ها</button><div id="detail"></div></section>
</div></main></div>
<dialog><div class="row"><h2></h2><button data-a="close" title="بستن"><i data-lucide="x"></i></button></div><div id="inner"></div><p role="alert" id="err"></p></dialog>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
