<?php
namespace App\Modules\Bridge;
use Illuminate\Support\Facades\DB;
final class PublicView{
 function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$r->is('admin','admin/*')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $html=$res->getContent();
  if(!str_contains($html,'window.kv10='))return $res;
  $id=$r->is('listing/*')&&str_contains($html,'id="listing10"')?(int)$r->segment(2):0;
  $now=now('Asia/Tehran');$date=$now->toDateString();$day=($now->dayOfWeek+1)%7;
  $html=preg_replace_callback('~<script>window\.kv10=(.*?);</script>~s',function($m)use($day,$date){
   $kv=json_decode($m[1],true,512,JSON_THROW_ON_ERROR);
   $cal=DB::table('kv_calendars')->whereIn('listing',array_column($kv['public'],'id'))->pluck('settings','listing');
   foreach($kv['public'] as &$shop){
    if(!isset($cal[$shop['id']]))continue;
    $s=json_decode($cal[$shop['id']],true);
    $shop['hours']=[];
    foreach($s['week'] as $i=>$line){
     if($i===$day&&in_array($date,$s['closed'],true))continue;
     foreach(array_chunk($line,2) as [$a,$b])if($a&&$b)$shop['hours'][]=[$i,$a,$b];
    }
   }
   return '<script>window.kv10='.json_encode($kv,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR).';</script>';
  },$html,1);
  if($id){
   $c=\App\Modules\Reservations\Calendar::read($id);
   $csrf=csrf_token();$member=(bool)\App\Modules\People\Member::user();
   $box=view('bridge28.public',compact('id','c','csrf','member','day','date','now'))->render();
   if($c['rev'])$html=preg_replace('~<h2>ساعات فعالیت</h2>(?:\s*<div class="hour10">.*?</div>)*~su','',$html,1);
   $html=str_replace('<div id="listing10">','<div id="listing10">'.$box,$html);
  }
  $res->headers->set('Cache-Control','private, no-store');return $res->setContent($html);
 }
}
