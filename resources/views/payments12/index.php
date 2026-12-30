<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>پرداخت‌ها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb">مرکز مدیریت　 /　 امور مالی</span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1>پرداخت‌ها و تراکنش‌ها</h1><small id="desc"></small></div><div class="flex"><button id="gate"></button><button id="export" class="primary"><i data-lucide="download"></i>خروجی CSV</button></div></div>
<div class="dash"><section id="balance"></section><section id="metrics"></section></div>
<section class="box"><div id="tabs"></div><div id="bar"><label class="search"><i data-lucide="search"></i><input id="q" placeholder="نام، کد سفارش یا شماره پیگیری" aria-label="جستجو"></label>
<select id="type" aria-label="نوع تراکنش"><option value="">همه عملیات</option><option value="sale">ثبت کسب‌وکار</option><option value="renew">تمدید اشتراک</option></select>
<select id="mode" aria-label="درگاه"><option value="">همه درگاه‌ها</option><option value="local">شبیه‌ساز محلی</option><option value="sandbox">زرین‌پال تست</option><option value="live">زرین‌پال واقعی</option><option value="legacy">رسیدهای قبلی</option></select>
<select id="range" aria-label="بازه زمانی"><option value="0">همه زمان‌ها</option><option value="1">۲۴ ساعت اخیر</option><option value="7">۷ روز اخیر</option><option value="30">۳۰ روز اخیر</option></select></div>
<div id="list"></div><footer></footer></section></main>
<dialog><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
