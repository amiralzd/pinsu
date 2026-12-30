<?php
namespace App\Modules\Directory;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')||$r->is('admin/people')){
   $count=\Illuminate\Support\Facades\DB::table('kv_listings')->where('state','pending')->count();
   $badge=$count?'<b style="background:#e44860;border-radius:20px;padding:1px 5px;color:white;font-size:11px;line-height:17px">'.strtr((string)$count,['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹']).'</b>':'';
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="بررسی کسب‌وکارها" onclick="location.href=\'/admin/directory\'"><i data-lucide="store"></i><span>کسب‌وکارها</span>'.$badge.'</button>',$h);
   $h=str_replace('</header>','<a aria-label="بررسی کسب‌وکارها" title="بررسی کسب‌وکارها" href="/admin/directory" style="color:inherit;display:flex;padding:5px"><i data-lucide="store"></i>'.$badge.'</a></header>',$h);
   $h=str_replace('</head>','<style>@media(max-width:600px){header>a[title="هویت بصری"],header>a[title="دسته‌بندی‌ها"]{display:none!important}}</style></head>',$h);
   return $res->setContent($h);
  }
  if(!str_contains($h,'assets/app-b09.js'))return $res;
  $u=$r->attributes->get('kv09')['user']??null;
  if(!$u&&$r->is('submit'))return redirect('/login?next=submit');
  $data=['public'=>Listings::rows('public'),'mine'=>$u&&$r->is('account','submit')?Listings::rows('mine',$u['id']):[]];
  $json=json_encode($data,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR);
  $h=str_replace('assets/app-b09.js','assets/app-b10.js',$h);
  return $res->setContent(str_replace('</head>','<script>window.kv10='.$json.';</script></head>',$h));
 }
}
