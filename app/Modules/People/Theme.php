<?php
namespace App\Modules\People;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->attributes->get('show09')){
   $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="کاربران و مالکان" onclick="location.href=\'/admin/people\'"><i data-lucide="contact"></i><span>کاربران و مالکان</span></button>',$h);
   $h=str_replace('</header>','<a aria-label="کاربران و مالکان" title="کاربران و مالکان" href="/admin/people" style="color:inherit;display:flex;padding:5px"><i data-lucide="contact"></i></a></header>',$h);
   $h=str_replace('</head>','<style>@media(max-width:600px){body header{gap:2px!important;padding-inline:5px!important}body header>b,body header>em,body header>time,body header>span,body header>svg{display:none!important}body header>button,body header>a{padding-inline:3px!important}}</style></head>',$h);
   return $res->setContent($h);
  }
  if(!str_contains($h,'assets/app-b08.js')||!$r->attributes->has('kv09'))return $res;
  $json=json_encode($r->attributes->get('kv09'),JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE);
  $h=str_replace('assets/app-b08.js','assets/app-b09.js',$h);
  $res->headers->set('Cache-Control','private, no-store');
  return $res->setContent(str_replace('</head>','<script>window.kv09='.$json.';</script></head>',$h));
 }
}
