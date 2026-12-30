<?php
namespace App\Modules\Audit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
final class Desk{
 const AREAS=['home'=>'پیشخوان','access'=>'دسترسی','team'=>'مدیران','identity'=>'هویت بصری','builder'=>'صفحه‌ساز','taxonomy'=>'دسته‌بندی','locations'=>'موقعیت‌ها','people'=>'کاربران','directory'=>'کسب‌وکارها','billing'=>'اشتراک','payments'=>'پرداخت','ads'=>'تبلیغات','reservations'=>'نوبت‌دهی','reviews'=>'نظرات','journal'=>'مجله','pages'=>'صفحات','tickets'=>'تیکت','alerts'=>'اعلان','seo'=>'سئو','media'=>'رسانه','analytics'=>'آمار','campaigns'=>'کمپین','sms'=>'پیامک','other'=>'سایر'];
 public function index(Request $r){
  $u=(new \App\Modules\Tickets\Desk)->actor($r);
  if(!$u){if($r->expectsJson())abort(401);return redirect('/admin/login');}
  abort_unless($u->id==1,403);
  $rows=[];
  foreach(DB::table('kv_team_history')->latest('id')->limit(1000)->get() as $x)
   $rows[]=['id'=>'H-'.$x->id,'kind'=>'change','actor'=>$x->actor,'stamp'=>$x->stamp,'op'=>$x->operation,'info'=>mb_substr($x->target??'',0,100)];
  foreach(DB::table('kv_admin_log as l')->leftJoin('kv_admin_access as a','l.admin_id','=','a.id')->orderByDesc('l.id')->limit(1000)->get(['l.*','a.username']) as $x)
   $rows[]=['id'=>'S-'.$x->id,'kind'=>'access','actor'=>$x->event==='failed'?'تأییدنشده':($x->username??'نامشخص'),'stamp'=>$x->stamp,'op'=>$x->event,'info'=>$x->browser];
  foreach(DB::table('kv_audit25')->latest('id')->limit(1000)->get() as $x)
   $rows[]=['id'=>'R-'.$x->id,'kind'=>'request','actor'=>$x->actor,'stamp'=>$x->stamp,'op'=>$x->action,'info'=>self::AREAS[$x->area]??'سایر','status'=>$x->status,'ms'=>$x->duration,'uid'=>$x->admin];
  if(\Illuminate\Support\Facades\Schema::hasTable('kv_identity_versions')){
   $v=DB::table('kv_identity_versions')->orderByDesc('id')->limit(101)->get();
   $keys=['brand'=>'نام برند','tag'=>'شعار','primary'=>'رنگ اصلی','accent'=>'رنگ مکمل','surface'=>'زمینه','font'=>'فونت','size'=>'اندازه','weight'=>'ضخامت','radius'=>'گردی گوشه','card'=>'گردی کارت','shadow'=>'سایه','speed'=>'سرعت موشن'];
   for($i=0;$i+1<count($v);$i++){
    $x=$v[$i];$before=json_decode($v[$i+1]->payload,true);$after=json_decode($x->payload,true);$diff=[];
    foreach($keys as $k=>$label)if(($before[$k]??null)!==($after[$k]??null))$diff[]=[$label,mb_substr((string)($before[$k]??''),0,100),mb_substr((string)($after[$k]??''),0,100)];
    if($diff)$rows[]=['id'=>'V-'.$x->id,'kind'=>'version','actor'=>$x->actor,'stamp'=>$x->stamp,'op'=>'تغییر هویت بصری','info'=>'نسخه '.$x->id,'diff'=>$diff];
   }
  }
  $state=['rows'=>$rows,'demo'=>false,'now'=>time()];
  return ($r->expectsJson()?response()->json($state):response()->view('audit25.index',compact('state')))->header('Cache-Control','private,no-store');
 }
}
