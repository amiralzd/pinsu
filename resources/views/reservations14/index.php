<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>تقویم نوبت‌ها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb"></span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1></h1><small id="desc"></small></div><div class="flex"><button id="setup"><i data-lucide="sliders-horizontal"></i>تنظیم نوبت‌دهی</button><button id="add" class="primary"><i data-lucide="plus"></i>نوبت جدید</button></div></div>
<section id="stats"></section><div id="board">
<section class="box agenda"><div id="bar"><select id="shops" aria-label="کسب‌وکار"></select><label class="search"><i data-lucide="search"></i><input id="q" placeholder="نام، شماره یا کد پیگیری" aria-label="جستجو"></label></div>
<div class="title tools"><div class="seg"><button data-mode="day">روزانه</button><button data-mode="all">همه نوبت‌ها</button></div><select id="filter" aria-label="وضعیت"></select></div>
<div id="list"></div><footer></footer></section>
<aside><section id="calendar" class="box"></section><section id="summary" class="box"></section></aside>
</div><div id="booking"></div></main>
<dialog><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
