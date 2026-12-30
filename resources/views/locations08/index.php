<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>مدیریت مناطق | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<aside><img src="/assets/brand18.webp" alt="پینسو"><button data-a="home" title="پیشخوان"><i data-lucide="layout-dashboard"></i></button><button data-a="tree" class="selected" title="مناطق"><i data-lucide="map-pinned"></i></button><button data-a="taxonomy" title="دسته‌بندی‌ها"><i data-lucide="folders"></i></button><button data-a="builder" title="صفحه‌ساز"><i data-lucide="panels-top-left"></i></button><button data-a="identity" title="هویت بصری"><i data-lucide="palette"></i></button><button data-a="team" title="مدیران"><i data-lucide="users-round"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button data-a="security" title="حساب مدیر">م</button></aside>
<div class="shell">
<header><button class="mob" data-a="home" aria-label="بازگشت"><i data-lucide="arrow-right"></i></button><b>مرکز مدیریت</b><i data-lucide="chevron-left"></i><span>مدیریت مناطق</span><em></em><button data-a="dark" title="تغییر پوسته"><i data-lucide="moon"></i></button><button data-a="help" title="راهنما"><i data-lucide="circle-help"></i></button><button class="outline" data-a="site"><i data-lucide="external-link"></i>مشاهده سایت</button></header>
<main>
<div class="row heading"><div><h1>استان‌ها، شهرها و محله‌ها</h1><small id="intro"></small></div><button class="primary" data-a="add"></button></div>
<nav id="tabs"></nav>
<div class="grid">
<section class="catalog">
<div class="row"><h2 id="scope"></h2><button title="فیلتر وضعیت" data-a="filter"><i data-lucide="list-filter"></i><span id="statusName">همه</span></button></div>
<div id="selectors"></div>
<label class="search"><i data-lucide="search"></i><input id="q" placeholder="جست‌وجو در همه مناطق…" type="search"></label>
<div id="rows"></div></section>
<section class="editPane">
<button class="mob" data-a="back"><i data-lucide="arrow-right"></i>بازگشت به فهرست</button>
<div id="cover"></div>
<form><fieldset></fieldset>
<div role="alert" id="err"></div>
<div class="actions"><button type="button" class="danger" data-a="del"><i data-lucide="trash-2"></i>حذف</button><button type="button" data-a="cancel">انصراف</button><button class="primary" id="save"><i data-lucide="check"></i>ذخیره تغییرات</button></div></form>
</section>
</div></main></div>
<dialog><h2></h2><p></p><div class="row"><button data-a="close">بستن</button><button data-a="yes" class="primary">تأیید</button></div></dialog><div role="status" id="toast" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
// Provincial outlines adapted from geoBoundaries gbOpen IRN ADM1 (OSM contributors/Wambacher), ODbL 1.0.
const borders=<?php readfile(__DIR__.'/borders.json'); ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
