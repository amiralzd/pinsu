<div class="pub28" style="grid-column:1/-1;background:white;padding:18px;border:1px solid #e4e9f2;border-radius:20px;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap">
<?php if($c['rev']):
$open=false;$time=$now->format('H:i');
$off=in_array($date,$c['closed'],true);
foreach(array_chunk($c['week'][$day],2) as [$a,$b])if(!$off&&$a&&$time>=$a&&$time<$b)$open=true;
?>
<details style="flex:1;min-width:190px"><summary style="cursor:pointer;color:<?=$open?'#037655':'#923936'?>"><b><?=$open?'اکنون باز است':($off?'امروز تعطیل است':'اکنون بسته است')?></b> · ساعت کاری</summary>
<?php foreach(['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'] as $i=>$name):
$times=[];foreach(array_chunk($c['week'][$i],2) as [$a,$b])if($a)$times[]=$a.' – '.$b;?>
<div class="hour10"><span><?=$name?></span><bdi><?=e($i===$day&&$off?'تعطیل ویژه':(implode(' / ',$times)?:'تعطیل'))?></bdi></div>
<?php endforeach;?>
<small>به وقت تهران</small></details>
<?php endif;?>
<?php if(!$member):?><a href="/login">ورود برای گزارش تخلف یا اصلاح اطلاعات</a>
<?php else:?>
<details style="flex:1;min-width:190px"><summary style="cursor:pointer">گزارش تخلف یا اصلاح اطلاعات</summary>
<form id="rep28" style="display:grid;gap:10px;margin-top:12px">
<select name="kind" aria-label="نوع درخواست"><option value="edit">درخواست اصلاح اطلاعات</option><option value="issue">گزارش تخلف</option></select>
<select name="topic" aria-label="موضوع"><option value="address">نشانی</option><option value="hours">ساعت کاری</option><option value="phone">شماره تماس</option><option value="closed">تعطیلی</option><option value="abuse">تخلف</option><option value="other">سایر</option></select>
<textarea name="body" required minlength="8" maxlength="1200" aria-label="شرح درخواست" placeholder="شرح موضوع و اطلاعات صحیح را بنویسید"></textarea><button class="primary">ارسال برای بررسی</button><output role="status"></output></form></details>
<script>(()=>{const f=document.querySelector('#rep28');f.onsubmit=async e=>{e.preventDefault();const o=f.querySelector('output'),b=f.querySelector('button');b.disabled=true;try{const r=await fetch('/member/report28',{method:'POST',headers:{Accept:'application/json','X-CSRF-TOKEN':<?=json_encode($csrf)?>,'Content-Type':'application/json'},body:JSON.stringify({...Object.fromEntries(new FormData(f)),listing:<?=(int)$id?>})});if(r.ok){o.textContent='ثبت شد. شماره پیگیری '+(await r.json()).id;f.reset()}else o.textContent=r.status===409?'گزارش مشابه شما در حال بررسی است.':'ارسال نشد. اطلاعات و ورود به حساب را بررسی کنید.'}catch{o.textContent='اتصال برقرار نشد'}finally{b.disabled=false}}})()</script>
<?php endif;?></div>
