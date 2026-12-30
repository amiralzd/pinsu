<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تاریخچه فعالیت | پینسو</title><style><?php readfile(__DIR__.'/style.css');?></style></head>
<body><main>
<div class="between intro"><div><div class="over"><i></i><span id="mode"></span></div><h1>تاریخچه فعالیت مدیران</h1></div><div class="line"><button id="refresh" aria-label="به‌روزرسانی" title="به‌روزرسانی"><i data-lucide="refresh-cw"></i></button><button id="csv" class="primary"><i data-lucide="download"></i>خروجی CSV</button></div></div>
<section class="hero"><div><span>رویدادهای هفت روز اخیر</span><strong id="total"></strong><small id="summary"></small></div><div id="chart" aria-label="انتخاب روز برای فیلتر رویدادها"></div></section>
<section class="panel">
<div class="between"><h2>دفتر رویدادها</h2><button id="about"><i data-lucide="info"></i>راهنمای گزارش</button></div>
<div id="tabs"></div>
<div class="filters"><label><i data-lucide="search"></i><input id="q" type="search" aria-label="جست‌وجو" placeholder="جست‌وجوی مدیر، عملیات یا شناسه"></label>
<select id="actor" aria-label="مدیر"></select><select id="period" aria-label="بازه"><option value="">همه تاریخ‌ها</option><option value="1">امروز</option><option value="7">۷ روز اخیر</option><option value="30">۳۰ روز اخیر</option></select><button id="reset" title="پاک کردن فیلترها" aria-label="پاک کردن فیلترها"><i data-lucide="filter-x"></i></button></div>
<div id="events"></div><div class="between foot"><span id="counter"></span><div class="line"><button id="prev" aria-label="قبلی"><i data-lucide="chevron-right"></i></button><b id="page"></b><button id="next" aria-label="بعدی"><i data-lucide="chevron-left"></i></button></div></div></section>
<p>زمان‌ها به وقت تهران هستند. گزارش تا ۱۰۰۰ رکورد اخیر هر منبع و مقایسهٔ ۱۰۰ نسخهٔ آخر هویت بصری را پوشش می‌دهد.</p>
</main><dialog><div class="between"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="details"></div></dialog><div id="toast" hidden role="status"></div>
<script src="/assets/lucide.js"></script><script>
;((state)=>{
<?php readfile(__DIR__.'/ui.js');?>
})(<?=json_encode($state,JSON_HEX_TAG|JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE)?>)
</script></body></html>
