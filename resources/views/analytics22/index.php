<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>آمار و تحلیل | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style>
<body><header><nav><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span>مدیریت سایت</span><button id="info" aria-label="راهنمای آمار"><i data-lucide="circle-help"></i></button><button id="export"><i data-lucide="download"></i> خروجی CSV</button><a id="back" href="/admin" aria-label="بازگشت به پنل"><i data-lucide="arrow-left"></i></a></nav></header>
<main><div class="top"><div><h1>آمار و تحلیل</h1><div id="status"></div></div><div class="flex tools"><div id="ranges"></div><button id="refresh" aria-label="به‌روزرسانی"><i data-lucide="refresh-cw"></i></button></div></div>
<div id="metrics"></div>
<div class="dashboard"><section id="chart"><div class="flex"><div><h2 id="heading"></h2><small id="range"></small></div><button id="compare" aria-pressed="true"><i data-lucide="git-compare-arrows"></i> مقایسه</button></div><div id="plot" tabindex="0" role="group" aria-label="نمودار روزانه، کلید چپ و راست برای تغییر روز"></div><div id="legend"></div></section>
<section id="money"><div class="flex"><h2>گزارش درآمد</h2><select id="mode" aria-label="نوع تراکنش"><option value="live">واقعی</option><option value="test">آزمایشی</option></select></div><div id="ring"></div><div id="split"></div></section></div>
<div class="lists" id="lists"></div><p id="note"></p></main>
<dialog id="modal"><div class="flex"><h2 id="caption"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="panel"></div></dialog>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
