<?php
namespace App\Modules\Payments;
use Illuminate\Support\Facades\{Crypt,DB};
use Illuminate\Support\Carbon;
use App\Modules\Billing\Billing;
use App\Modules\People\People;
final class Ledger{
 public static function change($x,$state,$message,$extra=[]){
  $items=json_decode($x->log,true);$items[]=[time(),$message];
  if(in_array($state,['paid','failed','cancelled']))$extra+=['dedup'=>null,'draft'=>null];
  $set=$extra+['state'=>$state,'log'=>json_encode(array_slice($items,-80)),'updated'=>time()];
  DB::table('kv_payments')->where('id',$x->id)->update($set);
  foreach($set as $k=>$val)$x->$k=$val;
 }
 public static function verify($x,$local=null){
  if(!in_array($x->state,['pending','uncertain','review']))return;
  $ref=$x->reference;
  if(!$ref&&$x->mode!=='local'&&$x->authority){
   try{$ref=Gateway::check($x);}catch(\Throwable){$ref=null;}
  }elseif(!$ref&&$x->mode==='local'&&$local==='success'&&Gateway::mode()==='local')$ref='TEST-'.$x->id;
  DB::transaction(function()use($x,$ref,$local){
   $u=DB::table('kv_people')->lockForUpdate()->find($x->person);
   $p=DB::table('kv_payments')->lockForUpdate()->find($x->id);
   if(!in_array($p->state,['pending','uncertain','review']))return;
   if(!$ref){
    if($p->reference)return;
    if($ref===false&&($local==='nok'||time()-$p->stamp>86400)){
     self::change($p,$local==='nok'?'cancelled':'failed','درگاه پرداخت را انجام‌نشده اعلام کرد');return;
    }
    if($p->mode==='local'&&in_array($local,['failed','cancelled']))self::change($p,$local,$local==='failed'?'شکست آزمایشی':'انصراف کاربر');
    else self::change($p,'uncertain','تأیید قطعی دریافت نشد؛ استعلام دوباره لازم است');
    return;
   }
   if($p->mode==='local'&&Gateway::mode()!=='local')return;
   $reason=$p->mode==='live'?'تأیید زرین‌پال':'پرداخت آزمایشی';
   $now=time();$until=null;
   if(!$u||$u->status!=='active')return self::hold($p,$ref);
   if($p->kind==='sale'){
    $data=json_decode(Crypt::decryptString($p->draft),true,512,JSON_THROW_ON_ERROR);
    if(DB::table('kv_listings')->where('person',$u->id)->where('name',$p->name)->where('city',$data['city'])->whereNotIn('state',['rejected','archived'])->exists())return self::hold($p,$ref);
    $receipt=$data['receipt'];$data['stamp']=$now;
    $listing=DB::table('kv_listings')->insertGetId($data);
    People::record($u->id,'کاربر','ثبت پس از پرداخت #'.$listing);
   }else{
    $listing=$p->listing;$l=DB::table('kv_listings')->lockForUpdate()->find($listing);
    if(!$l||$l->person!=$u->id||$u->role!=='owner'||$l->state!=='published'||$l->tier!=$p->tier)return self::hold($p,$ref);
    $receipt='KB-'.strtoupper(bin2hex(random_bytes(6)));
    $until=Carbon::createFromTimestamp(max($now,$l->expires),'Asia/Tehran')->addMonthsNoOverflow($p->months)->timestamp;
    $h=json_decode($l->history,true);$h[]=['text'=>'تمدید '.$p->months.' ماه · '.$receipt,'actor'=>'مالک','reason'=>$reason,'time'=>$now];
    DB::table('kv_listings')->where('id',$listing)->update(['expires'=>$until,'version'=>$l->version+1,'history'=>json_encode($h),'stamp'=>$now]);
   }
   Billing::log($p->kind,$listing,$p->tier,$p->months,$p->amount,'مالک',$reason,$until,$receipt);
   self::change($p,'paid',$reason.' · '.($until?'تمدید انجام شد':'ارسال به صف بررسی'),['reference'=>$ref,'listing'=>$listing,'receipt'=>$receipt]);
  },3);
 }
 private static function hold($p,$ref){self::change($p,'review','پرداخت تأیید شده، نیاز به بررسی وضعیت حساب یا کسب‌وکار',['reference'=>$ref]);}
}
