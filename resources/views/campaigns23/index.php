<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>کمپین‌ها و تخفیف | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style>
<body><header><nav><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="who">مدیریت سایت</span><button id="help" aria-label="راهنما"><i data-lucide="circle-help"></i></button><a id="back" href="/admin">بازگشت به پنل <i data-lucide="arrow-left"></i></a></nav></header>
<main><section><div class="intro"><small><em></em><span id="mode">بازاریابی پینسو</span></small><h1>کمپین‌ها و تخفیف‌ها</h1><div id="stats"></div></div>
<svg class="art" viewBox="0 0 360 200" fill="none" aria-hidden="true"><defs><linearGradient id="l" x2=".8" y2=".6"><stop stop-color="#fff"/><stop offset="1" stop-color="#c1c3ff"/></linearGradient></defs>
<g stroke="#c3bcff" opacity=".38" transform="rotate(-18 180 100)"><ellipse cx="180" cy="100" rx="162" ry="62"/><ellipse cx="180" cy="100" rx="145" ry="84" stroke-dasharray="4 6"/><circle cx="180" cy="100" r="115"/><circle cx="20" cy="83" r="6" fill="white"/></g>
<g id="bell"><rect x="110" y="52" width="157" height="96" rx="16" transform="rotate(13 185 101)" fill="#54f3d9" stroke="#dcddff" stroke-width="2"/><g transform="rotate(-14 169 99)"><path d="M92 62Q92 48 106 48H242Q256 48 256 62V84A15 15 0 0 0 256 114V136Q256 150 242 150H106Q92 150 92 136V114A15 15 0 0 0 92 84Z" fill="url(#l)" stroke="white" stroke-width="2"/><path d="M210 50V150" stroke="#9187e4" stroke-width="3" stroke-dasharray="7 6"/><g stroke="#5841ce" stroke-width="8"><path d="M132 118L172 78" stroke-linecap="round"/><circle cx="136" cy="82" r="8"/><circle cx="168" cy="114" r="8"/></g></g></g>
<path fill="white" d="M75 26l4 14 14 4-14 4-4 14-4-14-14-4 14-4zM287 106l3 11 11 3-11 3-3 11-3-11-11-3 11-3z"/><circle cx="79" cy="153" r="7" fill="#81ffe3"/></svg>
<button id="new"><i data-lucide="plus"></i> ساخت کمپین</button></section>
<div class="line"><h2>عملکرد کمپین‌ها</h2><select id="paymode" aria-label="محیط پرداخت"><option value="live">پرداخت واقعی</option><option value="local">آزمایشی محلی</option><option value="sandbox">آزمایش درگاه</option></select></div>
<div id="metrics"></div>
<div class="toolbar"><div id="tabs"></div><label class="search"><i data-lucide="search"></i><input id="q" placeholder="نام کمپین یا کد تخفیف"></label><select id="filter" aria-label="وضعیت"><option value="">همه وضعیت‌ها</option><option>فعال</option><option>متوقف</option><option>زمان‌بندی</option><option>پایان‌یافته</option><option>تکمیل ظرفیت</option></select></div>
<div id="cards"></div><p class="muted" id="note"></p></main>
<dialog id="edit"><div class="line"><h2 id="caption"></h2><button data-close>بستن</button></div>
<form><label>نام کمپین<input name="name" maxlength="90" required placeholder="مثلاً جشنواره زمستانی"></label>
<div class="pair"><label>روش اعمال<select name="method"><option value="manual">کد تخفیف</option><option value="auto">پیشنهاد ویژه خودکار</option></select></label><label>کد انگلیسی<input name="coupon" dir="ltr" maxlength="32" pattern="[A-Za-z0-9_\-]{3,32}" placeholder="WINTER23"></label></div>
<div class="pair"><label>نوع تخفیف<select name="kind"><option value="percent">درصدی</option><option value="fixed">مبلغ ثابت</option></select></label><label><span id="unit">درصد</span><input type="number" min="1" name="value" required></label></div>
<div class="pair"><label>سقف تخفیف (تومان)<input name="cap" type="number" min="0" max="1200000000" required></label><label>حداقل خرید (تومان)<input type="number" min="0" max="1200000000" name="minimum" required></label></div>
<div class="pair"><label>کاربرد<select name="scope"><option value="both">خرید و تمدید</option><option value="sale">خرید اشتراک</option><option value="renew">فقط تمدید</option></select></label>
<label>پلن<select name="tier"><option value="-1">همه پلن‌ها</option><option value="0">سیلور</option><option value="1">گلد</option><option value="2">الماس</option></select></label>
<label>دوره<select name="months"><option value="0">همه دوره‌ها</option><option value="1">ماهانه</option><option value="12">سالانه</option></select></label></div>
<div class="pair"><label>سقف کل استفاده<input name="quota" type="number" min="0" max="1000000" required></label><label>سهم هر حساب<input name="personal" type="number" min="0" max="1000000" required></label></div>
<p class="muted">صفر در فیلدهای سقف و سهم یعنی بدون محدودیت. تاریخ‌ها به وقت تهران هستند.</p>
<div class="pair"><label>شروع<input type="datetime-local" name="starts" required></label><label>پایان<input type="datetime-local" name="ends" required></label></div>
<div id="sample"></div><label><input type="checkbox" name="enabled"> کمپین فعال باشد</label>
<div role="alert"></div><button class="primary">ذخیره کمپین</button></form></dialog>
<dialog id="details"><div class="line"><h2 id="head"></h2><button data-close>بستن</button></div><div id="body"></div></dialog>
<div id="toast" role="status"></div><script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
