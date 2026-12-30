<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>صفحه‌ساز | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<aside><img src="/assets/brand18.webp" alt="پینسو"><button data-a="home" title="پیشخوان"><i data-lucide="layout-dashboard"></i></button><button data-a="editor" class="selected" title="صفحه‌ساز"><i data-lucide="panels-top-left"></i></button><button data-a="identity" title="هویت بصری"><i data-lucide="palette"></i></button><button data-a="team" title="مدیران"><i data-lucide="users-round"></i></button><button data-a="history" title="تاریخچه"><i data-lucide="history"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button data-a="security" title="حساب مدیر">م</button></aside>
<div class="shell">
<header><button class="mob" data-a="home" aria-label="بازگشت"><i data-lucide="arrow-right"></i></button><b>صفحه‌ساز</b><i data-lucide="chevron-left"></i><span>صفحه اصلی</span><em></em><small id="status"></small><button data-a="history" title="تاریخچه نسخه‌ها"><i data-lucide="history"></i></button>
<div class="actions"><button class="outline" data-a="draft"><i data-lucide="save"></i>ذخیره پیش‌نویس</button><button class="primary" data-a="publish"><i data-lucide="send"></i>انتشار</button></div></header>
<div class="mobileTabs"><button data-a="editor"><i data-lucide="layers"></i>بخش‌ها</button><button data-a="look"><i data-lucide="scan"></i>نمای صفحه</button></div>
<main><section class="list"><div class="row"><h1><i data-lucide="layers"></i>بخش‌های صفحه</h1><button data-a="add" class="soft"><i data-lucide="plus"></i>بنر جدید</button></div>
<p class="hint">برای جابه‌جایی، دستگیرهٔ هر بخش را بکشید.</p>
<div id="items"></div>
<div class="float row"><label for="float">تبلیغ شناور</label><input id="float" type="checkbox" role="switch"></div>
<button data-a="sync" class="full"><i data-lucide="copy"></i><span></span></button></section>
<section class="stage"><div class="tools"><div class="devices"><button data-a="desktop" title="دسکتاپ"><i data-lucide="monitor"></i><span>دسکتاپ</span></button><button data-a="mobile" title="موبایل"><i data-lucide="smartphone"></i><span>موبایل</span></button></div><div class="tools2"><button data-a="undo" title="برگشت"><i data-lucide="undo-2"></i></button><button data-a="redo" title="انجام دوباره"><i data-lucide="redo-2"></i></button><button class="previewBtn" data-a="preview"><i data-lucide="eye"></i>پیش‌نمایش</button></div></div>
<div class="canvas"><div class="device"><div class="browser"><div><u></u><u></u><u></u></div><span><i data-lucide="lock-keyhole"></i> پینسو / خانه</span><i data-lucide="more-horizontal"></i></div><div id="sample"></div></div></div>
<div class="bottom"><small id="count"></small><button data-a="help"><i data-lucide="circle-help"></i>راهنما</button></div>
</section></main>

</div>
<dialog aria-labelledby="modal"><div class="row"><h2 id="modal"></h2><button data-a="close" title="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div></dialog>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
