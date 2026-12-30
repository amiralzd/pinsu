<?php
namespace App\Modules\Analytics;
use Illuminate\Support\Facades\DB;
use App\Modules\Identity\Identity;
final class Desk{
 function index(){
 $a=Identity::actor();if(!$a)return redirect('/admin/login');abort_unless($a->id==1,403);
 $today=now('Asia/Tehran')->startOfDay();$start=$today->copy()->subDays(179);
 $days=[];$payments=[];$ids=[];
 for($d=$start->copy();$d<=$today;$d->addDay())$days[]=$d->toDateString();
 $rows=DB::table('kv_daily22')->whereBetween('day',[$days[0],end($days)])->get(['day','kind','item','hits']);
 foreach($rows as $x)if(preg_match('~^/listing/(\d+)$~',$x->item,$m))$ids[(int)$m[1]]=true;
 $shops=DB::table('kv_listings')->whereIntegerInRaw('id',array_keys($ids))->pluck('name','id');
 foreach(DB::table('kv_payments')->where('state','paid')->whereBetween('updated',[$start->timestamp,time()])->select('updated','mode','amount','kind')->cursor() as $x){
 $day=\Illuminate\Support\Carbon::createFromTimestamp($x->updated,'Asia/Tehran')->toDateString();
 $mode=$x->mode==='live'?'live':'test';$kind=$x->kind==='renew'?'renew':'sale';$k=$day.$mode.$kind;
 if(!isset($payments[$k]))$payments[$k]=['day'=>$day,'mode'=>$mode,'kind'=>$kind,'amount'=>0,'count'=>0];
 $payments[$k]['amount']+=(int)$x->amount;$payments[$k]['count']++;
 }
 $state=['days'=>$days,'rows'=>$rows,'shops'=>$shops,'payments'=>array_values($payments),'first'=>DB::table('kv_daily22')->min('day'),'now'=>now('Asia/Tehran')->format('H:i')];
 return response()->view('analytics22.index',compact('state'));
 }
}
