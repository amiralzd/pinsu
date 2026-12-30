<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>سلامت سایت | پینسو</title><style><?php readfile(__DIR__.'/style.css');?></style></head>
<body><main><nav id="switch27"></nav><div id="healthView">
<div class="intro row"><div><h1>سلامت سایت</h1><p id="subtitle"></p></div><div class="row btns"><button id="export27"><i data-lucide="download"></i>دریافت گزارش</button><button class="run" id="scan"><i data-lucide="refresh-cw"></i><span>بررسی مجدد</span></button></div></div>
<section class="hero row">
<div class="dial"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle id="progress" cx="60" cy="60" r="52" pathLength="100"/></svg><strong id="percent"></strong><small>بررسی موفق</small></div>
<div class="copy"><div class="stamp"><em></em><span id="stamp"></span></div><h2 id="headline"></h2><p id="summary27"></p></div>
<svg class="pulse" viewBox="0 0 320 120" aria-hidden="true"><path d="M0 65H62L73 50 88 78 100 65H127L145 9 166 109 183 48 195 65H233L246 54 259 65H320"/></svg>
</section>
<div id="filters"></div>
<section class="box">
<div class="bar row"><h2>جزئیات بررسی‌ها</h2><label><i data-lucide="search"></i><input id="query" type="search" aria-label="جست‌وجو در بررسی‌ها" placeholder="جست‌وجو در بررسی‌ها"></label></div>
<div id="rows"></div></section>
<p class="foot">زمان‌ها به وقت تهران است. درصد موفقیت فقط بر اساس بررسی‌های همین صفحه محاسبه می‌شود.</p>
</div><div id="other"></div><dialog></dialog><div id="notice" role="status"></div>
</main><script src="/assets/lucide.js"></script><script>window.kv27=<?=json_encode($state,JSON_HEX_TAG|JSON_UNESCAPED_UNICODE)?>;</script><script><?php readfile(__DIR__.'/ui.js');?></script></body></html>
