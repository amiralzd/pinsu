<?php
namespace App\Modules\Reviews;
use Illuminate\Support\Facades\DB;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->attributes->get('show09')||$r->is('admin/reservations')){
 $link='<a title="مدیریت نظرات" aria-label="مدیریت نظرات" href="/admin/reviews" style="color:inherit;display:flex;padding:7px"><i data-lucide="message-square-text"></i></a>';
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/reviews\'"><i data-lucide="star"></i><span>نظرات</span></button>',$h);
 $h=$r->is('admin/reservations')?str_replace('<button id="back">',$link.'<button id="back">',$h):str_replace('</header>',$link.'</header>',$h);
 }elseif(str_contains($h,'assets/app-b14.js')){
 $ratings=DB::table('kv_reviews as v')->join('kv_listings as l','v.listing','=','l.id')->where('v.status','approved')->whereNotNull('l.published')->groupBy('v.listing')->selectRaw('v.listing, count(*) as total, round(avg(v.stars),1) as score')->get()->keyBy('listing');
 $counts=[];
 if($r->is('account')&&($member=$r->attributes->get('kv09')['user']??null)&&$member['role']==='owner'){
 $counts=DB::table('kv_reviews as v')->join('kv_listings as l','l.id','=','v.listing')->where('l.person',$member['id'])->where('v.status','approved')->whereNull('v.reply')->groupBy('v.listing')->selectRaw('v.listing,count(*) as total')->pluck('total','listing');
 }
 $h=str_replace('assets/app-b14.js','assets/app-b15.js',$h);
 $h=str_replace('</head>','<script>window.kv15='.$ratings->toJson().';window.count15='.json_encode($counts).';</script></head>',$h);
 if($r->is('listing/*')&&($id=(int)$r->route('id'))){
 $label=isset($ratings[$id])?'★ '.floatval($ratings[$id]->score).' از ۵ · '.intval($ratings[$id]->total).' نظر':'اولین نفر باشید';
 $box='<div style="margin-top:16px"><a style="color:#ffdc89" href="/reviews/'.$id.'">'.$label.'　 ·　مشاهده و ثبت نظر ←</a></div>';
 $h=preg_replace('~(class="l10hero"><div>.*?</h1>)~s','$1'.$box,$h,1);
 }
 }else return $res;
 return $res->setContent($h);
 }
}
