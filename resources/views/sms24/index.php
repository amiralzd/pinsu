<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مرکز پیامک • پینسو</title>
<style><?php readfile(__DIR__.'/style.css');?></style></head>
<body><main>
<section class="hero"><div><small id="mode"></small><h1>مرکز پیامک</h1><p>از ورود کاربران تا تمدید اشتراک، پیام‌ها را به‌موقع بفرستید.</p>
<div class="line"><button class="white" id="settings"><i data-lucide="sliders-horizontal"></i>تنظیمات درگاه</button><button class="glass" id="test"><i data-lucide="send"></i>ارسال تست</button></div></div>
<div class="art" aria-hidden="true"><div class="orbit"></div><div class="bubble"><em></em><em></em><em></em></div><div class="plane"><i data-lucide="send"></i></div><div class="tick"><i data-lucide="check-check"></i></div></div></section>
<div class="heading"><h2>پیام‌های خودکار</h2><button id="run"><i data-lucide="play"></i>بررسی یادآوری‌ها</button></div>
<div id="cards"></div>
<section class="box"><div class="heading"><h2>گزارش ارسال‌ها</h2><button id="csv"><i data-lucide="download"></i>خروجی CSV</button></div>
<div id="metrics"></div>
<div class="line filters"><select id="type" aria-label="نوع پیام"></select><select id="status" aria-label="وضعیت"></select><span id="count"></span></div>
<div id="rows"></div><button id="more">نمایش بیشتر</button>
<p class="hint">گزارش تا ۵۰۰ درخواست اخیر را پوشش می‌دهد. پذیرش درگاه به معنی تحویل به گوشی نیست.</p></section>
</main><dialog><form><div class="heading"><h2 id="title"></h2><button type="button" id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="fields"></div><p role="alert" id="error"></p><button class="primary" id="submit"></button></form></dialog><div role="status" id="toast" hidden></div>
<script src="/assets/lucide.js"></script><script>
;((state)=>{
<?php readfile(__DIR__.'/ui.js');?>
})(<?=json_encode($state,JSON_HEX_TAG|JSON_UNESCAPED_UNICODE)?>)
</script></body></html>
