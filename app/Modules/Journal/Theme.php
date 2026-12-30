<?php
namespace App\Modules\Journal;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->attributes->get('show09')||$r->is('admin/reviews')){
 $link='<a title="مجله شهرها" aria-label="مجله شهرها" href="/admin/journal" style="color:inherit;display:flex;padding:7px"><i data-lucide="book-open"></i></a>';
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/journal\'"><i data-lucide="book-open"></i><span>مجله</span></button>',$h);
 $h=$r->is('admin/reviews')?str_replace('<button id="back">',$link.'<button id="back">',$h):str_replace('</header>',$link.'</header>',$h);
 }elseif(str_contains($h,'assets/app-b15.js')){
 $h=str_replace('assets/app-b15.js','assets/app-b16.js',$h);
 if($r->is('/','journal','article','account')){
 $posts=Desk::posts();$cities=Desk::cities();$key=$r->query('id','0');
 if($r->is('article')){
 if(!is_string($key)||!preg_match('/^(0|[1-9][0-9]{0,9})$/D',$key)||!($current=$posts->firstWhere('id',(int)$key+1)))return response('<html lang="fa" dir="rtl"><meta charset="utf-8"><h1>مقاله در دسترس نیست</h1><a href="/journal">مجله شهرها</a></html>',404);
 $h=preg_replace_callback('~<title>.*?</title>~s',fn()=>'<title>'.e($current->title).' | پینسو</title><meta name="description" content="'.e($current->content['lead']).'">',$h,1);
 }
 foreach($posts as $x){
 $x->minutes=max(1,(int)ceil(count(preg_split('/\s+/u',implode(' ',$x->content),-1,PREG_SPLIT_NO_EMPTY))/190));
 $x->town=$cities[$x->city]??'';
 if(!$r->is('article')||$x->id!=(int)$key+1)$x->content=['lead'=>$x->content['lead']??'','cat'=>$x->content['cat']??0];
 }
 $h=str_replace('</head>','<script>window.kv16='.json_encode($posts,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE).';</script></head>',$h);
 $res->headers->set('Cache-Control','private,no-store');
 }
 }else return $res;
 return $res->setContent($h);
 }
}
