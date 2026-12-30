<?php
namespace App\Modules\Tickets;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->attributes->get('show09')||$r->is('admin/pages','admin/team')){
 $link='<a title="پشتیبانی" aria-label="پشتیبانی" href="/admin/tickets" style="color:inherit;display:flex;padding:7px"><i data-lucide="headset"></i></a>';
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/tickets\'"><i data-lucide="headset"></i><span>تیکت‌ها</span></button>',$h);
 $h=$r->is('admin/team')?str_replace('</body>','<a style="position:fixed;bottom:15px;left:14px;z-index:10;background:#5545d9;color:white;padding:10px;border-radius:12px" href="/admin/tickets">تیکت‌های من</a></body>',$h):($r->is('admin/pages')?str_replace('<button id="back">',$link.'<button id="back">',$h):str_replace('</header>',$link.'</header>',$h));
 }elseif(str_contains($h,'assets/app-b17.js')){
 $h=str_replace('assets/app-b17.js','assets/app-b18.js',$h);
 }else return $res;
 return $res->setContent($h);
 }
}
