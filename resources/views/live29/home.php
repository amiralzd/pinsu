<main><div class="top"><h1>نمای کلی پینسو</h1><small>پیشخوان مدیریت</small></div>
<div class="hero"><div><span>وضعیت امروز</span><h2>مدیریت کسب‌وکارهای شهر</h2><p><?= $root?'برای مشاهدهٔ آمار بازدید و درآمد، گزارش تحلیلی را باز کنید.':'از منوی مدیریت به بخش‌های مجاز حساب خود دسترسی دارید.'?></p></div><?php if($root):?><a href="/admin/analytics" style="color:white;min-width:76px">گزارش تحلیلی ←</a><?php endif?></div>
<?php if($root):?>
<div class="cards"><?php foreach($counts as $url=>[$name,$n]):?>
<button onclick="location.href='/admin/<?= $url ?>'"><b><?= number_format($n) ?></b><br><?= $name ?></button>
<?php endforeach?></div>
<section><div class="line"><h2>آخرین درخواست‌ها</h2><a href="/admin/live">وضعیت انتشار</a></div>
<?php foreach($latest as $x):?><div class="line" style="padding:16px 0;border-bottom:1px solid #eee"><b style="overflow-wrap:anywhere"><?= e($x->name) ?></b><span><?= e(['pending'=>'در انتظار بررسی','changes'=>'نیازمند اصلاح','published'=>'تأییدشده','paused'=>'متوقف','archived'=>'بایگانی','rejected'=>'رد شده'][$x->state]??'بررسی وضعیت') ?></span></div><?php endforeach?>
<?php if(!$latest->count()):?><p>درخواستی ثبت نشده است.</p><?php endif?></section>
<?php endif?></main>
