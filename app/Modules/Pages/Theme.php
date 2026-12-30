<?php
namespace App\Modules\Pages;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->attributes->get('show09')||$r->is('admin/journal')){
 $link='<a title="صفحات سایت" aria-label="صفحات سایت" href="/admin/pages" style="color:inherit;display:flex;padding:7px"><i data-lucide="panels-top-left"></i></a>';
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/pages\'"><i data-lucide="panels-top-left"></i><span>صفحات</span></button>',$h);
 $h=$r->is('admin/journal')?str_replace('<button id="back">',$link.'<button id="back">',$h):str_replace('</header>',$link.'</header>',$h);
 }elseif(str_contains($h,'assets/app-b16.js')){
 $h=str_replace('assets/app-b16.js','assets/app-b17.js',$h);
 if(!$r->is('about','help','contact'))return $res->setContent($h);
 $k=$r->path();$data=Desk::pages(false,$k==='help'?['help','faq']:[$k]);
 $data['csrf']=csrf_token();
 $h=str_replace('</head>','<script>window.kv17='.json_encode($data,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE).';</script><style>.s9hero p,.s9story p,#s9faq p,.s9features p{white-space:pre-line}.s9 h1,.s9 p,.s9 summary,.s9 h2{overflow-wrap:anywhere}.s9 details[open] p{animation:s17in .3s ease}@keyframes s17in{from{opacity:0;transform:translateY(-5px)}}@media(prefers-reduced-motion:reduce){.s9 details[open] p{animation:none}}</style></head>',$h);
 $h=preg_replace_callback('~<title>.*?</title>~s',fn()=>'<title>'.e($data[$k]['title']).' | پینسو</title>',$h,1);
 $res->headers->set('Cache-Control','private,no-store');
 }else return $res;
 return $res->setContent($h);
 }
}
