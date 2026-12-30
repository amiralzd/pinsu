<?php
namespace App\Modules\Alerts;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->is('admin/tickets','owner/tickets','account/tickets')){
 $h=str_replace('<button id="theme"', '<button title="اعلان‌ها" aria-label="اعلان‌ها" onclick="location.href=\'/'.$r->segment(1).'/alerts\'"><i data-lucide="bell"></i></button><button id="theme"',$h);
 }elseif($r->is('admin','admin/team')){
 $link='<a title="اعلان‌ها" aria-label="اعلان‌ها" href="/admin/alerts" style="color:inherit;display:flex;padding:7px"><i data-lucide="bell"></i></a>';
 $h=str_replace('</header>',$link.'</header>',$h);
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/alerts\'"><i data-lucide="bell"></i><span>اعلان‌ها</span></button>',$h);
 }elseif(str_contains($h,'assets/app-b18.js'))$h=str_replace('assets/app-b18.js','assets/app-b19.js',$h);
 else return $res;
 return $res->setContent($h);
 }
}
