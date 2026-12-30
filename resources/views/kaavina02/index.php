<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>پیشخوان مدیریت | پینسو</title>
<style><?php readfile(__DIR__.'/admin.css'); ?></style>
<body id="kv-dashboard">
<div id="shade"></div>
<aside id="rail"><div class="brand"><img src="/assets/brand.png" alt=""> <strong>پینسو</strong><button data-a="rail" aria-label="تغییر اندازه منو"><i data-lucide="panel-right"></i></button></div><nav id="nav"></nav>
<button data-a="profile" class="user"><span class="avatar">م</span><span>مدیر پینسو<small>مدیر کل</small></span><i data-lucide="chevron-left"></i></button></aside>
<div class="shell">
<header><button class="mob" data-a="rail" aria-label="منو"><i data-lucide="menu"></i></button><b class="mob">پینسو</b>
<button class="search" data-a="search" aria-label="جست‌وجو"><i data-lucide="search"></i><span>جست‌وجو در پنل مدیریت</span><kbd dir="ltr">Ctrl K</kbd></button>
<time></time><button data-a="theme" aria-label="تغییر پوسته"><i data-lucide="moon"></i></button><button data-a="alerts" aria-label="اعلان‌ها" id="bell"><i data-lucide="bell"></i></button>
<button data-a="profile" class="avatar" aria-label="حساب مدیر">م</button></header>
<main><div class="heading"><div><h1>نمای کلی <small>دادهٔ نمونه</small></h1><p id="subtitle">خلاصه عملکرد پینسو در یک نگاه</p></div>
<div class="actions"><select id="range" aria-label="بازه گزارش"><option value="7">۷ روز اخیر</option><option value="30">۳۰ روز اخیر</option><option value="90">۹۰ روز اخیر</option></select><button class="primary" data-a="export"><i data-lucide="download"></i> دریافت گزارش</button></div></div>
<div id="metrics"></div>
<div class="panes"><section class="trend"><div class="row"><h2>روند بازدید سایت</h2><button data-a="chart" aria-label="تغییر نوع نمودار"><i data-lucide="chart-column"></i></button></div><div class="legend"><span>دوره جاری</span><span>دوره قبل</span></div><div id="chart"></div></section>
<section><div class="row"><h2>توزیع اشتراک‌ها</h2><button data-a="plans" aria-label="جزئیات اشتراک‌ها"><i data-lucide="arrow-up-left"></i></button></div><div id="plans"></div></section></div>
<section><div class="row"><h2>آخرین کسب‌وکارها</h2><button class="link" data-a="list">مشاهده همه <i data-lucide="arrow-left"></i></button></div><div id="latest"></div></section>
<footer>پینسو • نسخه B02 <button data-a="core" id="health"></button></footer></main></div>
<div class="bottom"><button data-a="home"><i data-lucide="layout-dashboard"></i>پیشخوان</button><button data-a="list"><i data-lucide="store"></i>کسب‌وکارها</button><button data-a="reports"><i data-lucide="chart-no-axes-combined"></i>گزارش‌ها</button><button data-a="core"><i data-lucide="settings"></i>تنظیمات</button></div>
<dialog aria-labelledby="modalTitle"><div class="row"><h2 id="modalTitle"></h2><button data-a="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="content"></div></dialog>
<script src="/assets/lucide.js"></script>
<script>
const core=<?= json_encode($data,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>, preview=false;
<?php readfile(__DIR__.'/admin.js'); ?>
</script></body></html>
