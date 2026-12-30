<?php
namespace App\Modules\Reservations;
use Illuminate\Support\Facades\DB;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')||$r->is('admin/people','admin/directory','admin/billing','admin/payments','admin/ads')){
   $link='<a title="مدیریت رزروها" href="/admin/reservations" style="color:inherit;display:flex;padding:5px"><i data-lucide="calendar-days"></i></a>';
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/reservations\'"><i data-lucide="calendar-days"></i><span>نوبت‌ها</span></button>',$h);
   if($r->is('admin/billing','admin/payments','admin/ads'))$h=str_replace('<button id="back">',$link.'<button id="back">',$h);
   else $h=str_replace('</header>',$link.'</header>',$h);
   $h=str_replace('</head>','<style>@media(max-width:680px){header>a[title="مدیریت تبلیغات"]{display:none!important}}</style></head>',$h);
  }elseif(str_contains($h,'assets/app-b13.js')){
   $h=str_replace('assets/app-b13.js','assets/app-b14.js',$h);
   if($r->is('listing/*')&&($id=(int)$r->route('id'))&&Calendar::read($id)['enabled']){
    $h=str_replace('<section class="l10hero"><div>','<section class="l10hero"><div><a href="/reserve/'.$id.'" style="display:block;width:fit-content;padding:11px 22px;background:#68efdb;color:#122743;border-radius:12px;font-weight:bold;margin:0 0 16px">رزرو نوبت</a>',$h);
   }
   if($r->is('account')&&($member=$r->attributes->get('kv09')['user']??null)&&$member['role']==='owner'){
    $counts=DB::table('kv_reservations as a')->join('kv_listings as l','a.listing','=','l.id')->where('l.person',$member['id'])->where('a.state','pending')->groupBy('a.listing')->selectRaw('a.listing, count(*) as total')->pluck('total','listing');
    $h=str_replace('</head>','<script>window.kv14counts='.$counts->toJson().';</script></head>',$h);
   }
  }else return $res;
  return $res->setContent($h);
 }
}
