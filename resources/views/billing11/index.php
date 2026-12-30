<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>اشتراک‌ها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb"></span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1></h1><small id="desc"></small></div><div class="seg" id="period"><button data-m="1">ماهانه</button><button data-m="12">سالانه</button></div></div>
<section id="cards"></section>
<section class="box"><div id="tabs"></div><div id="bar"><label class="search"><i data-lucide="search"></i><input id="q" placeholder="نام کسب‌وکار، مالک یا رسید" aria-label="جستجو"></label>
<select id="tier" aria-label="طرح"><option value="">همه طرح‌ها</option><option value="0">سیلور</option><option value="1">گلد</option><option value="2">الماس</option></select><select id="filter" aria-label="وضعیت"></select></div>
<div id="list"></div><footer></footer></section></main>
<dialog><form><div id="inside"></div><p role="alert"></p><div class="actions"><button type="button" data-close>انصراف</button><button class="primary" id="ok">ذخیره</button></div></form></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
