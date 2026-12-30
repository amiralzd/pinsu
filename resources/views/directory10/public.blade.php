@php($info=$biz['info'])
<style>
#listing10{margin:28px auto 110px;display:grid;grid-template-columns:1.55fr 1fr;gap:22px;align-items:start;animation:show10 .5s both}
#listing10 section{background:white;border:1px solid #e1e9f2;border-radius:24px;padding:clamp(18px,3vw,38px);overflow-wrap:anywhere}
#listing10 .l10hero{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:25px;background:radial-gradient(ellipse at 10% 100%,#166573,transparent 58%),#101e43;color:#fff}
#listing10 h1{color:white;font-size:clamp(24px,4vw,42px);margin:18px 0}
#listing10 h2{font-size:19px;margin:12px 0}
#listing10 p{white-space:pre-line;line-height:2.1;margin:10px 0}
#listing10 .l10hero a,#listing10 .l10hero small{color:#71f1dc}
#listing10 img{width:100%;height:clamp(170px,24vw,340px);object-fit:cover;border-radius:18px}
#listing10 .gallery10{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:24px}
#listing10 .gallery10 img{height:160px}#listing10 .hour10{display:flex;justify-content:space-between;border-top:1px solid #edf1f8;padding:10px 0}
@keyframes show10{from{opacity:0;translate:0 12px}}
@media(max-width:730px){#listing10,#listing10 .l10hero{grid-template-columns:1fr;gap:14px}}
@media(prefers-reduced-motion:reduce){#listing10{animation:none}}
</style>
<main id="view" class="wrap"><div id="out"><div id="listing10">
<section class="l10hero"><div><a href="/categories">همه خدمات</a>　/　{{ $biz['type'] }}<h1>{{ $biz['name'] }}</h1><small>✓ کسب‌وکار تأییدشده　 •　{{ $biz['region'] }}</small><p>{{ $info['summary'] }}</p></div>
@if(count($biz['pics']))<img src="{{ $biz['pics'][0] }}" alt="{{ $biz['name'] }}">@else<div style="text-align:center"><i style="width:118px;height:118px;color:#75efdc" data-lucide="store"></i></div>@endif</section>
<section><h2>درباره مجموعه</h2><p>{{ $info['description'] }}</p>
@if(!empty($info['services']))<h2>خدمات</h2><p>{{ $info['services'] }}</p>@endif
<div class="gallery10">@foreach(array_slice($biz['pics'],1) as $image)<a href="{{ $image }}" target="_blank" rel="noopener"><img src="{{ $image }}" loading="lazy" alt="تصویر مجموعه"></a>@endforeach</div>
</section>
<section><h2>نشانی و ارتباط</h2><p>{{ $info['address'] }}</p>
@if(!empty($info['publicPhone']))<a class="primary" href="tel:{{ $info['publicPhone'] }}">تماس　<bdi>{{ $info['publicPhone'] }}</bdi></a>@endif
<p><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query={{ rawurlencode(!empty($info['lat'])?$info['lat'].','.$info['lng']:$biz['region'].' '.$info['address']) }}">مسیریابی روی نقشه ↗</a></p>
@foreach(['website'=>'وب‌سایت','instagram'=>'اینستاگرام'] as $key=>$label)
@if(!empty($info[$key]) && preg_match('~^https?://~i',$info[$key]) && filter_var($info[$key],FILTER_VALIDATE_URL))<a target="_blank" rel="noopener nofollow" href="{{ $info[$key] }}">{{ $label }} ↗　</a>@endif
@endforeach
@if(count($biz['hours']))<h2>ساعات فعالیت</h2>
@foreach($biz['hours'] as $hour)<div class="hour10"><span>{{ ['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'][$hour[0]] }}</span><bdi>{{ $hour[1] }} – {{ $hour[2] }}</bdi></div>@endforeach
@endif</section></div></div></main>
