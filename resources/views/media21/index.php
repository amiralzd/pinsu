<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>کتابخانه رسانه | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style>
<body><header><nav><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="who">مدیریت سایت</span><a id="back" href="/admin">بازگشت به پنل <i data-lucide="arrow-left"></i></a></nav></header>
<main><section id="drop"><div class="intro"><small><em></em><span id="mode"> مدیریت محتوای پینسو</span></small><h1>کتابخانه رسانه</h1><div id="stats"></div></div>
<svg class="art" viewBox="0 0 360 200" fill="none" aria-hidden="true"><defs><linearGradient id="l" x2=".8" y2=".6"><stop stop-color="#fff"/><stop offset="1" stop-color="#a9acff"/></linearGradient><linearGradient id="g" x2="1" y2=".6"><stop stop-color="#9789ff"/><stop offset="1" stop-color="#4736cb"/></linearGradient></defs>
<g stroke="#c3bcff" opacity=".4" transform="rotate(-18 180 100)"><ellipse cx="180" cy="100" rx="162" ry="62"/><ellipse cx="180" cy="100" rx="145" ry="84" stroke-dasharray="4 6"/><circle cx="180" cy="100" r="115"/><circle cx="20" cy="83" r="6" fill="white"/></g>
<g id="bell"><rect x="112" y="46" width="146" height="110" rx="18" transform="rotate(15 185 101)" fill="#a69eff" stroke="#dcddff" stroke-width="2"/><g transform="rotate(-10 163 99)"><rect x="91" y="42" width="146" height="110" rx="17" fill="url(#l)"/><rect x="100" y="51" width="128" height="92" rx="10" fill="url(#g)"/><circle cx="132" cy="79" r="13" fill="#ffdf96"/><path d="M100 121l40-24 55 46h-85q-10 0-10-10" fill="#61f7db"/><path d="M125 143l62-63 41 36v17q0 10-10 10" fill="#d2cdff"/></g><circle cx="235" cy="132" r="24" fill="#61f7db" stroke="#eff" stroke-width="2"/><path d="M235 121v22m-11-11h22" stroke="#222471" stroke-width="4" stroke-linecap="round"/></g>
<path fill="white" d="M75 26l4 14 14 4-14 4-4 14-4-14-14-4 14-4zM287 106l3 11 11 3-11 3-3 11-3-11-11-3 11-3z"/><circle cx="79" cy="153" r="7" fill="#81ffe3"/></svg>
<div class="upload"><button id="new"><i data-lucide="cloud-upload"></i> بارگذاری تصاویر</button><small>یا فایل‌ها را اینجا رها کنید</small></div></section>
<div class="toolbar"><div id="tabs"></div><label class="search"><i data-lucide="search"></i><input id="q" placeholder="جست‌وجو در رسانه‌ها"></label><select id="folders" aria-label="پوشه"></select><button id="layout" aria-label="تغییر چیدمان"></button></div>
<div id="gallery"></div><button id="more">نمایش تصاویر بیشتر</button></main>
<dialog id="add"><div class="line"><h2>بارگذاری گروهی</h2><button data-close>بستن</button></div><label id="zone"><i data-lucide="image-plus"></i><b>تصاویر را انتخاب کنید یا اینجا بکشید</b><span>JPG · PNG · WebP</span><input type="file" id="pick" accept="image/jpeg,image/png,image/webp" multiple></label>
<div class="pair"><label>پوشه<input id="folder" list="suggest" maxlength="60" placeholder="بدون پوشه"></label><label>نوع تصویر<select id="type"><option value="photo">تصویر معمولی</option><option value="pano">پانورامای ۳۶۰ درجه</option><option value="auto">تشخیص با نسبت ۲ به ۱</option></select></label></div>
<label>کیفیت WebP <b id="percent">۸۲٪</b><input type="range" id="quality" min="45" max="96" value="82"></label>
<p class="muted">تا ۲۰ فایل، هرکدام حداکثر ۴۰ مگابایت. خروجی‌های بزرگ برای رسیدن به سقف ۱۸۵۰ کیلوبایت کوچک می‌شوند. پانوراما باید کروی و با نسبت ۲ به ۱ باشد.</p>
<div id="queue" role="status"></div><progress id="progress" hidden></progress><button id="start" class="primary" disabled>تبدیل و ذخیره</button></dialog>
<datalist id="suggest"></datalist>
<dialog id="edit"><form><div class="line"><h2>مشخصات رسانه</h2><button type="button" data-close>بستن</button></div>
<button type="button" id="big"></button><div id="info" dir="ltr"></div>
<label>نام تصویر<input name="name" maxlength="120" required></label><div class="pair"><label>متن جایگزین<input name="alt" maxlength="240"></label><label>پوشه<input name="folder" list="suggest" maxlength="60"></label></div>
<label><input name="pano" type="checkbox"> نمای ۳۶۰ درجه <span class="muted">فقط تصاویر ۲ به ۱</span></label>
<label>نمایش روی صفحهٔ کسب‌وکار<select name="listing"></select></label>
<p class="muted">با انتخاب کسب‌وکار و ذخیره، تصویر برای بازدیدکنندگان آن صفحه قابل مشاهده می‌شود.</p>
<div id="actions"><button type="button" id="del" aria-label="حذف"><i data-lucide="trash-2"></i></button><button type="button" id="copy">کپی لینک</button><a id="download" aria-label="دانلود"><i data-lucide="download"></i></a><button class="primary">ذخیره تغییرات</button></div><div role="alert"></div></form></dialog>
<div id="toast" role="status"></div><script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/viewer.js'); ?>
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
