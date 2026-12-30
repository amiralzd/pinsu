<?php
namespace App\Modules\Payments;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')||$r->is('admin/people','admin/directory','admin/billing','account/subscriptions')){
   $prefix=$r->is('account/subscriptions')?'account':'admin';
   $link='<a title="تراکنش‌ها" href="/'.$prefix.'/payments" style="color:inherit;display:flex;padding:5px"><i data-lucide="credit-card"></i></a>';
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/payments\'"><i data-lucide="credit-card"></i><span>تراکنش‌ها</span></button>',$h);
   if($r->is('admin/billing','account/subscriptions')){
    $h=str_replace('<button id="back">',$link.'<button id="back">',$h);
    $h=str_replace(['تمدید آزمایشی','پرداخت آزمایشی است و پولی کسر نمی‌شود.','پرداخت آزمایشی','JSON.stringify(v)','try{sessionStorage.setItem(\'kb11notice\''],
      ['تمدید',Gateway::mode()==='live'?'پرداخت از طریق زرین‌پال':'پرداخت آزمایشی است و پولی کسر نمی‌شود.','ادامه پرداخت','JSON.stringify({...v,gateway12:window.kv12})','if(j.redirect){location.assign(j.redirect);return}try{sessionStorage.setItem(\'kb11notice\''],$h);
   }else $h=str_replace('</header>',$link.'</header>',$h);
   if($r->is('admin/directory'))$h=str_replace(['پرداخت آزمایشی است و وجه واقعی دریافت نشده است.','پرداخت آزمایشی','رسید آزمایشی'],['نوع و وضعیت پرداخت را در تراکنش‌ها بررسی کنید.','پرداخت','رسید'],$h);
  }elseif(str_contains($h,'assets/app-b11.js'))$h=str_replace('assets/app-b11.js','assets/app-b12.js',$h);
  else return $res;
  return $res->setContent(str_replace('</head>','<script>window.kv12='.json_encode(Gateway::mode(),JSON_HEX_TAG).';</script></head>',$h));
 }
}
