<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>تیم مدیریت | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body>
<div id="mask"></div>
<aside><strong><img src="/assets/brand.png" alt="">پینسو<button data-a="menu" aria-label="بستن منو"><i data-lucide="x"></i></button></strong><div id="nav"></div><div id="profile"></div></aside>
<div class="shell">
<header><button data-a="menu" aria-label="منو"><i data-lucide="menu"></i></button><b>مرکز مدیریت</b><i data-lucide="chevron-left"></i><span id="crumb"></span><small id="preview"></small><button data-a="theme" title="روشن و تاریک" aria-label="تغییر پوسته"></button><button data-a="security" title="امنیت حساب" aria-label="امنیت حساب"><i data-lucide="shield-check"></i></button></header>
<main><div class="heading"><div><h1></h1><p id="subtitle"></p></div><div id="action"></div></div><div id="stats"></div><div id="tabs"></div><div id="content"></div></main></div>
<nav id="mobile"></nav>
<dialog aria-labelledby="modal"><div class="bar"><h2 id="modal"></h2><button data-a="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div></dialog>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let data=<?= json_encode($data,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
