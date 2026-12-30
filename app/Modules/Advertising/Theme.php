<?php
namespace App\Modules\Advertising;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')||$r->is('admin/people','admin/directory','admin/billing','admin/payments')){
   $link='<a title="مدیریت تبلیغات" href="/admin/ads" style="color:inherit;display:flex;padding:5px"><i data-lucide="megaphone"></i></a>';
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/ads\'"><i data-lucide="megaphone"></i><span>تبلیغات</span></button>',$h);
   if($r->is('admin/billing','admin/payments'))$h=str_replace('<button id="back">',$link.'<button id="back">',$h);
   else $h=str_replace('</header>',$link.'</header>',$h);
   $h=str_replace('</head>','<style>@media(max-width:680px){header>a[title="تراکنش‌ها"],header>a[title="پلن‌ها و اشتراک‌ها"]{display:none!important}}</style></head>',$h);
  }elseif(str_contains($h,'assets/app-b12.js')){
   $h=str_replace('assets/app-b12.js','assets/app-b13.js',$h);
   if($r->is('account')&&($member=$r->attributes->get('kv09')['user']??null)&&$member['role']==='owner'){
    $counts=\Illuminate\Support\Facades\DB::table('kv_campaigns as a')->join('kv_listings as l','a.listing','=','l.id')->where('l.person',$member['id'])->where('a.state','!=','archived')->groupBy('a.listing')->selectRaw('a.listing, count(*) as total')->pluck('total','listing');
    $h=str_replace('</head>','<script>window.kv13counts='.$counts->toJson().';</script></head>',$h);
   }
   if($r->is('/'))$h=str_replace('</head>','<style>'.file_get_contents(resource_path('views/ads13/banner.css')).'</style></head>',$h);
  }else return $res;
  return $res->setContent($h);
 }
}
