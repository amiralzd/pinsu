<?php
namespace App\Modules\Billing;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')||$r->is('admin/people','admin/directory')){
   $link='<a title="پلن‌ها و اشتراک‌ها" href="/admin/billing" style="color:inherit;display:flex;padding:5px"><i data-lucide="wallet"></i></a>';
   $h=str_replace('</header>',$link.'</header>',$h);
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/billing\'"><i data-lucide="wallet"></i><span>پلن‌ها و اشتراک‌ها</span></button>',$h);
   return $res->setContent($h);
  }
  if(!str_contains($h,'assets/app-b10.js'))return $res;
  $h=str_replace('assets/app-b10.js','assets/app-b11.js',$h);
  return $res->setContent(str_replace('</head>','<script>window.kv11='.Billing::rates()->toJson().';</script></head>',$h));
 }
}
