<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>تبلیغات | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?><?php readfile(__DIR__.'/banner.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb"></span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1>مدیریت تبلیغات</h1><small id="desc"></small></div><div class="flex"><button id="help"><i data-lucide="circle-help"></i>راهنما</button><button id="add" class="primary"><i data-lucide="plus"></i>کمپین جدید</button></div></div>
<section id="stats"></section>
<div id="tabs"><button class="on" data-tab="list"><i data-lucide="panels-top-left"></i>کمپین‌ها</button><button data-tab="pending"><i data-lucide="clock-3"></i>صف بررسی <span id="waiting"></span></button><button data-tab="slots"><i data-lucide="layout-grid"></i>جایگاه‌ها</button></div>
<div id="bar"><label class="search"><i data-lucide="search"></i><input id="q" placeholder="جست‌وجوی عنوان، کسب‌وکار یا شهر" aria-label="جستجو"></label>
<select id="type" aria-label="جایگاه"></select><select id="filter" aria-label="وضعیت"></select><select id="sort" aria-label="ترتیب"><option value="stamp">تازه‌ترین</option><option value="views">بیشترین نمایش</option><option value="clicks">بیشترین کلیک</option><option value="ends">نزدیک‌ترین پایان</option></select></div>
<div id="list"></div><footer></footer></main>
<dialog><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
