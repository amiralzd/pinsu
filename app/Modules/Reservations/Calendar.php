<?php
namespace App\Modules\Reservations;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Carbon;
use App\Modules\People\People;
final class Calendar{
 const ZONE='Asia/Tehran';
 static function read($id){
  $x=DB::table('kv_calendars')->where('listing',$id)->first();
  return $x?json_decode($x->settings,true)+['rev'=>$x->rev]:['rev'=>0,'enabled'=>false,'auto'=>false,'capacity'=>1,'days'=>30,'notice'=>60,'cutoff'=>120,'week'=>array_merge(array_fill(0,6,['09:00','17:00','','']),[['','','','']]),'closed'=>[],'services'=>[]];
 }
 static function update($r,$id){
  $v=$r->validate(['rev'=>'required|integer|min:0','auto'=>'required|boolean','enabled'=>'required|boolean','capacity'=>'required|integer|between:1,20','days'=>'required|integer|between:1,90','notice'=>'required|integer|between:0,10080','cutoff'=>'required|integer|between:0,10080','week'=>'required|array|list|size:7','week.*'=>'array|list|size:4','week.*.*'=>['nullable','string','regex:/^(?:[01][0-9]|2[0-3]):(?:00|15|30|45)$/D'],'closed'=>'present|array|list|max:120','closed.*'=>'date_format:Y-m-d','services'=>'present|array|list|max:25','services.*'=>'array:name,minutes,price','services.*.name'=>'required|string|max:60|distinct','services.*.minutes'=>'required|integer|between:15,360|multiple_of:15','services.*.price'=>'required|integer|between:0,1000000000']);
  $opened=false;
  foreach($v['week'] as [$a,$b,$c,$d]){
   if(!$a&&!$b&&!$c&&!$d)continue;
   if(!$a||!$b||$a>=$b||(($c||$d)&&(!$c||!$d||$c<$b||$c>=$d)))People::fail('ساعت کاری یا استراحت معتبر نیست.');
   $opened=true;
  }
  if($v['enabled']&&(!$opened||!count($v['services'])))People::fail('دست‌کم یک خدمت و یک روز کاری لازم است.');
  $rev=(int)$v['rev'];unset($v['rev']);
  if(self::read($id)['rev']!=$rev)abort(409);
  DB::table('kv_calendars')->updateOrInsert(['listing'=>$id],['settings'=>json_encode($v,JSON_THROW_ON_ERROR),'rev'=>$rev+1,'stamp'=>time()]);
 }
 static function slots($shop,$s,$day,$minutes,$except=0){
  $dt=Carbon::createFromFormat('!Y-m-d',$day,self::ZONE);
  $today=Carbon::today(self::ZONE);
  if(!$s['enabled']||!$shop->active||$dt<$today||$dt>=$today->copy()->addDays($s['days'])||in_array($day,$s['closed'],true))return [];
  $w=$s['week'][($dt->dayOfWeek+1)%7];if(!$w[0])return [];
  $rows=DB::table('kv_reservations')->where('listing',$shop->id)->where('id','!=',$except)->whereIn('state',['pending','confirmed','done','absent'])->where('starts','<',$dt->copy()->addDay()->timestamp)->where('ends','>',$dt->timestamp)->get(['starts','ends']);
  $load=[];
  foreach($rows as $x)for($i=$x->starts;$i<$x->ends;$i+=900)$load[$i]=($load[$i]??0)+1;
  $slots=[];
  foreach(array_chunk($w,2) as [$a,$b]){
   if(!$a)continue;
   $stop=min($dt->copy()->setTimeFromTimeString($b)->timestamp,$shop->expires);
   for($start=$dt->copy()->setTimeFromTimeString($a)->timestamp;$start+$minutes*60<=$stop;$start+=900){
    if($start<=time()+$s['notice']*60)continue;
    $free=(int)$s['capacity'];
    for($t=$start;$t<$start+$minutes*60;$t+=900)$free=min($free,$s['capacity']-($load[$t]??0));
    if($free>0)$slots[]=[$start,$free];
   }
  }
  return $slots;
 }
}
