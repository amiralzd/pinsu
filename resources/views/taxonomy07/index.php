<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>دسته‌بندی خدمات | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<aside><img src="/assets/brand18.webp" alt="پینسو"><button data-a="home" title="پیشخوان"><i data-lucide="layout-dashboard"></i></button><button data-a="tree" class="selected" title="دسته‌بندی‌ها"><i data-lucide="folders"></i></button><button data-a="builder" title="صفحه‌ساز"><i data-lucide="panels-top-left"></i></button><button data-a="identity" title="هویت بصری"><i data-lucide="palette"></i></button><button data-a="team" title="مدیران"><i data-lucide="users-round"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button data-a="security" title="حساب مدیر">م</button></aside>
<div class="shell">
<header><button class="mob" data-a="home" aria-label="بازگشت"><i data-lucide="arrow-right"></i></button><b>مرکز مدیریت</b><i data-lucide="chevron-left"></i><span>دسته‌بندی‌ها</span><em></em><button data-a="dark" title="تغییر پوسته"><i data-lucide="moon"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button class="outline" data-a="site"><i data-lucide="external-link"></i>مشاهده سایت</button></header>
<main><div class="top"><div><h1>دسته‌بندی خدمات</h1><p id="count"></p></div><button class="primary" data-a="new"><i data-lucide="plus"></i>دسته جدید</button></div>
<div class="grid"><section id="tree"><div class="row"><h2><i data-lucide="network"></i>ساختار دسته‌ها</h2><button data-a="collapse" title="بستن شاخه‌ها"><i data-lucide="list-collapse"></i></button></div>
<div class="search"><i data-lucide="search"></i><input id="q" placeholder="جست‌وجوی دسته یا زیردسته…" autocomplete="off" type="search" aria-label="جست‌وجو"></div>
<div id="filter"></div><div id="rows"></div><small class="tip">برای تغییر ترتیب، دستگیره کنار هر مورد را بکشید.</small></section>
<section id="editor"><div class="summary"></div><div id="tabs"></div><form><fieldset></fieldset><div class="warn" role="alert"></div><div class="actions"><button type="button" class="danger" data-a="delete"><i data-lucide="trash-2"></i>حذف</button><button type="button" data-a="cancel">انصراف</button><button class="primary" id="save"><i data-lucide="check"></i>ذخیره تغییرات</button></div></form></section></div></main></div>
<dialog aria-labelledby="modal"><div class="row"><h2 id="modal"></h2><button data-a="close" title="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div></dialog><div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
