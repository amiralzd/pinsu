<!doctype html><html dir="rtl" lang="fa"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>مدیریت صفحات سایت | پینسو</title><style><?php readfile(__DIR__.'/style.css'); ?></style></head>
<body><header><div><img src="/assets/brand18.webp" alt=""><b>پینسو</b><span id="crumb">مدیریت صفحات سایت</span><button id="theme" aria-label="تغییر رنگ"><i data-lucide="moon"></i></button><button id="back"></button></div></header>
<main><div id="intro"><div><h1>صفحات و پشتیبانی</h1><small id="desc"></small></div><div class="seg" id="nav"></div></div>
<div id="screen"></div></main>
<dialog id="pop"><div class="title"><h2 id="heading"></h2><button id="close" aria-label="بستن"><i data-lucide="x"></i></button></div><div id="inside"></div><p role="alert"></p></dialog>
<dialog id="reader"><div class="title"><h2>پیش‌نمایش صفحه</h2><button id="return">بازگشت</button></div><article></article></dialog>
<template id="scene">
<svg class="s9scene" aria-hidden="true" viewBox="0 0 600 390">
<defs>
<linearGradient id="s9sky" x2="0" y2="1"><stop stop-color="#489bb0"/><stop offset=".58" stop-color="#ffcf99"/><stop offset="1" stop-color="#f38a63"/></linearGradient>
<clipPath id="s9clip"><path d="M56 360V253a244 235 0 1 1 488 0v107Z"/></clipPath>
<g id="s9tree"><path fill="#126663" d="M0 0Q-47 0 0-130Q47 0 0 0"/><path stroke="#06353f" stroke-width="4" d="M0 15V-72l-1 35 10-18"/></g>
<g id="s9window"><path fill="#12364a" d="M0 0v-48a17 17 0 0 1 34 0V0Z"/><path fill="#ffc47f" d="M4-4v-44a13 13 0 0 1 26 0v44"/><path stroke="#143649" stroke-width="3" d="M17 0v-65M0-38h34"/></g>
<g id="s9pin"><path fill="#5cf6d2" d="M0 0Q-32-31-32-49a32 32 0 0 1 64 0Q32-31 0 0"/><circle cy="-49" r="13" fill="#10334b"/></g>
</defs>
<g clip-path="url(#s9clip)"><path fill="url(#s9sky)" d="M0 0h600v380H0z"/>
<circle cx="356" cy="135" r="79" fill="#fff1ba" opacity=".22"/><circle cx="356" cy="135" r="57" fill="#fff3c9"/>
<g fill="#fff5d5" class="s9cloud"><path d="M74 115q74-29 105-13l53 13M381 90q45-14 74-7l57 7"/></g>
<path fill="#77918d" d="M0 174l150-58 119 73 42-19 41 16 109-62 139 40v202H0"/>
<path fill="#36777a" d="M0 175l119-18 140 70 206-68 135 50v165H0"/>
<path fill="#185361" d="M0 180Q270 310 600 177V360H0"/>
<path d="M216 80q9-2 14 6 2-9 13-11m7 24q9-2 14 6 2-9 13-11" fill="none" stroke="#154457" stroke-width="3"/>
</g>
<g class="s9rise">
<use href="#s9tree" transform="translate(104 323) scale(1.48)"/><use href="#s9tree" x="508" y="313"/>
<path fill="#d68759" d="M127 226h122v120H127z"/><path fill="#fff0c9" d="M130 228l60-65 57 65v120H130z"/>
<path d="M106 231l83-84 88 84h-24l-64-62-61 62" fill="#b74d3e"/>
<use href="#s9window" x="145" y="301"/><use href="#s9window" x="191" y="301"/>
<path fill="#ed9764" d="M383 216h103v129H383z"/><path fill="#883e39" d="M368 216l32-41h60l41 41"/>
<use href="#s9window" x="433" y="299"/>
<path d="M230 191h184v154H230z" fill="#f8c283"/><path d="M220 192l25-42h154l25 42" fill="#14535b"/>
<path d="M244 253h156v92H244z" fill="#10384b"/><path fill="#f6af65" d="M253 254h76v69h-76zM346 254h45v82h-45z"/>
<path d="M291 252v73m-40-45h80m35-28v47" stroke="#18455a" stroke-width="5"/>
${Array.from({length:10},(_,i)=>'<path fill="'+(i%2?'#fff2ce':'#eb6545')+'" d="M'+(232+i*18)+' 208h18l'+(i-4)+' 34q-11 20-23 0z"/>').join('')}
<use href="#s9tree" x="72" y="334"/><use href="#s9tree" transform="translate(476 336) scale(.7)"/>
<path d="M26 348h538" stroke-linecap="round" stroke="#83e9ce" stroke-width="6"/>
<path d="M109 365h94m24 0h33m43 0h156" stroke-linecap="round" stroke="#408889" stroke-width="4"/>
</g><g class="s9float"><use href="#s9pin" x="318" y="141"/></g></svg></template>
<div id="toast" role="status" hidden></div>
<script src="/assets/lucide.js"></script><script>
let state=<?= json_encode($state,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE) ?>;
<?php readfile(__DIR__.'/ui.js'); ?>
</script></body></html>
