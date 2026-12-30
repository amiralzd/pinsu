<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>تحریریه مجله شهرها | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb">تحریریه مجله شهرها</span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1>مجله شهرها</h1><small id="desc"></small></div><div class="flex"><button id="topics"><i data-lucide="layers"></i>دسته‌بندی‌ها</button><button class="primary" id="new"><i data-lucide="plus"></i>مقاله جدید</button></div></div>
<section id="top"></section>
<div class="title bar"><h2>مطالب مجله <span id="qty"></span></h2><div class="flex"><label class="search"><i data-lucide="search"></i><input placeholder="جست‌وجوی عنوان، شهر یا نویسنده…" aria-label="جستجو" id="q"></label><select id="topic" aria-label="دسته"></select><select id="sort" aria-label="ترتیب"><option value="pick">ترتیب مجله</option><option value="new">آخرین ویرایش</option><option value="az">الفبایی</option></select></div></div>
<div id="list"></div><footer></footer></main>
<dialog id="pop"><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog>
<dialog id="reader"><button id="return"><i data-lucide="arrow-right"></i>بازگشت</button><article></article></dialog>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
