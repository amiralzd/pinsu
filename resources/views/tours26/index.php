<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تورهای مجازی | پینسو</title><style><?php readfile(__DIR__.'/style.css');readfile(__DIR__.'/view.css');?></style></head>
<body><main>
<div class="between intro"><div><small id="mode"></small><h1>تورهای مجازی</h1></div><div class="line"><button id="refresh" aria-label="بازخوانی"><i data-lucide="refresh-cw"></i></button><button id="help"><i data-lucide="circle-help"></i>راهنما</button><button class="primary" id="upload" hidden><i data-lucide="plus"></i>فضای جدید</button></div></div>
<div class="work"><div class="view"><?php include __DIR__.'/view.php';?></div><section id="meta"></section></div>
<section class="panel"><div class="between"><h2 id="queue"></h2><label class="search"><i data-lucide="search"></i><input id="q" type="search" aria-label="جست‌وجو" placeholder="نام کسب‌وکار یا فضا"></label></div>
<div id="tabs"></div><div id="rows"></div><button id="more" hidden>نمایش بیشتر</button></section>
</main><dialog><form><div class="between"><h2 id="heading"></h2><button type="button" id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="fields"></div><p role="alert" id="error"></p><button class="primary" id="submit"></button></form></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
;((state)=>{
<?php readfile(__DIR__.'/viewer.js');readfile(__DIR__.'/ui.js');?>
})(<?=json_encode($state,JSON_HEX_TAG|JSON_UNESCAPED_UNICODE|JSON_INVALID_UTF8_SUBSTITUTE)?>)
</script></body></html>
