<?php
namespace App\Modules\Media;
use Illuminate\Support\Facades\DB;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->is('admin')){
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/media\'"><i data-lucide="images"></i><span>کتابخانه رسانه</span></button>',$h);
 }elseif($r->is('listing/*')&&str_contains($h,'id="listing10"')){
 $files=DB::table('kv_media21')->where('listing',$r->segment(2))->orderByDesc('stamp')->get();
 if($files->isEmpty())return $res;
 $h=str_replace('<div class="gallery10">',view('media21.gallery',compact('files'))->render().'<div class="gallery10">',$h);
 }else return $res;
 return $res->setContent($h);
 }
}
