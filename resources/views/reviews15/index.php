<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>نظرات و امتیازها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb">نظرات و امتیازها</span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1></h1><small id="desc"></small></div><select id="shop" aria-label="کسب‌وکار"></select><button id="write" class="primary">ثبت نظر</button></div>
<div class="layout"><aside id="summary"></aside><section>
<div class="card filters"><div class="title" id="tabs"></div><div class="flex"><label class="search"><i data-lucide="search"></i><input id="q" placeholder="جست‌وجو در نظرات…" aria-label="جست‌وجو"></label><select id="stars" aria-label="امتیاز"></select><select id="sort" aria-label="ترتیب"><option value="new">جدیدترین</option><option value="low">کمترین امتیاز</option><option value="high">بیشترین امتیاز</option></select></div></div>
<div id="list"></div><footer></footer></section></div></main>
<dialog><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
