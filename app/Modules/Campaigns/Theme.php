<?php
namespace App\Modules\Campaigns;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->is('admin')){
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/campaigns\'"><i data-lucide="megaphone"></i><span>کمپین‌ها و تخفیف</span></button>',$h);
 }elseif($r->is('plans','account/subscriptions')){
 $h=str_replace(['assets/app-b20.js','assets/app-b19.js'], 'assets/app-b23.js',$h);
 if($r->is('account/subscriptions')){
 $h=str_replace('let res=await fetch(location.pathname,',"Object.assign(v,await window.offer23({kind:'renew',id:v.id,months:v.months,rev:v.rev},state.csrf));let res=await fetch(location.pathname,",$h);
 }
 $h=str_replace('</head>','<script>'.file_get_contents(resource_path('views/campaigns23/offer.js')).'</script></head>',$h);
 }else return $res;
 return $res->setContent($h);
 }
}
