<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>مرکز پشتیبانی | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb">مرکز پشتیبانی</span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main>
<div id="intro"><div><h1>مرکز پشتیبانی</h1><small id="desc"></small></div><div class="flex"><button id="refresh" title="به‌روزرسانی" aria-label="به‌روزرسانی"><i data-lucide="refresh-cw"></i></button><button class="primary" id="new"><i data-lucide="plus"></i>تیکت جدید</button></div></div>
<section id="counts"></section>
<div id="desk">
<aside><div class="tools"><label class="search"><i data-lucide="search"></i><input id="q" type="search" placeholder="جست‌وجو در تیکت‌ها…" aria-label="جستجو"></label><button id="filter" aria-label="فیلترها"><i data-lucide="sliders-horizontal"></i></button></div><div id="options" hidden></div><div id="list"></div></aside>
<section id="chat"></section>
</div></main>
<dialog id="pop"><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
