<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ورود مدیران | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><main>
<section class="visual" aria-hidden="true">
<div class="mesh"></div>
<div class="art"><div class="orbit"><b></b><b></b></div><div class="orbit second"><b></b><b></b></div>
<div class="badge b1"><i data-lucide="key-round"></i></div><div class="badge b2"><i data-lucide="fingerprint"></i></div><div class="badge b3"><i data-lucide="lock-keyhole"></i></div>
<svg class="shield" viewBox="0 0 240 270" fill="none">
<defs>
<linearGradient id="glass" x2=".95" y2="1"><stop stop-color="#f2ffff"/><stop offset=".23" stop-color="#969aff"/><stop offset=".53" stop-color="#605eef"/><stop offset=".83" stop-color="#a9c8ff"/><stop offset="1" stop-color="#56ffe3"/></linearGradient>
<linearGradient id="inner" x2=".65" y2="1"><stop stop-color="#9d9bff"/><stop offset=".52" stop-color="#5745dc"/><stop offset="1" stop-color="#202179"/></linearGradient>
<path id="shape" d="M120 11 Q169 42 220 49 L219 124 Q217 211 120 258 Q23 211 21 124 L20 49 Q71 42 120 11Z"/></defs>
<use href="#shape" transform="translate(0 6)" fill="#30277e" stroke="#938afa" stroke-width="2"/>
<use href="#shape" fill="url(#glass)" stroke="#d3eaff" stroke-width="2"/>
<use href="#shape" transform="translate(12 13) scale(.9)" fill="url(#inner)" stroke="#e0e6ff" stroke-width="2"/>
<path d="M120 25V244 Q35 204 32 120L31 57Q77 51 120 25" fill="#effaff" opacity=".11"/>
<path class="check" d="M78 132L107 160L164 101" stroke="#fff" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
</svg></div>
<div class="caption"><h2>امنیت، در هر ورود</h2><p>با رمز شخصی و کد یک‌بارمصرف، دسترسی به پنل<br> مدیریت پینسو را در اختیار خودتان نگه دارید.</p></div>
<div class="dots"><b></b><b></b><b></b></div>
</section>
<section class="paper"><header><strong><img alt="" src="/assets/brand.png">پینسو</strong><span><i data-lucide="shield-check"></i> پنل مدیریت</span></header>
<div id="box"></div>
<footer><span>پینسو • مدیریت دسترسی</span><button type="button" id="help"><i data-lucide="circle-help"></i> راهنمای ورود</button></footer></section>
</main><nav hidden></nav>
<dialog><h2>راهنمای ورود</h2><p>برای ساخت مدیر، کد یک‌بارمصرف نصب را وارد کنید. اگر اعتبار آن تمام شد، در ترمینال پروژه دستور زیر را اجرا کنید.</p><code>php artisan kaavina:admin</code><p>در برنامه رمزساز، QR را اسکن کنید یا کلید متنی را با حالت زمان‌محور وارد کنید. هر کد فقط یک بار پذیرفته می‌شود. در صورت خطا، ساعت گوشی و رایانه را همگام کنید و منتظر کد بعدی بمانید.</p><p>برای بازیابی، در ترمینال محلی کد تازه بگیرید. آن را در اختیار دیگران قرار ندهید.</p><code>php artisan kaavina:admin --recover</code><button class="primary" onclick="this.parentNode.close()">متوجه شدم</button></dialog>
<script src="/assets/lucide.js"></script>
<script>
const state=<?= json_encode($info,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/qr.js'); ?>
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
