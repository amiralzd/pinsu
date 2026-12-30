<?php
namespace App\Modules\People;
use Illuminate\Support\Facades\{DB,Cache};
use Illuminate\Http\Request;
final class Member{
 public static function user($lock=false){
  if(!$id=session('kp09'))return null;
  $q=DB::table('kv_people');if($lock)$q->lockForUpdate();
  $x=$q->find($id);
  if(!$x||$x->epoch!==session('ke09')||$x->status!=='active'){session()->forget(['kp09','ke09']);return null;}
  return $x;
 }
 public function action(Request $r){
  $op=$r->input('op');$session=$r->session();$cache=Cache::store('file');
  if($op==='logout'){$session->invalidate();$session->regenerateToken();return response()->json(['ok'=>true]);}
  if($op==='start'){
   $v=$r->validate(['phone'=>['required','string','regex:/^09[0-9]{9}$/D'],'mode'=>'required|in:register,login,recover','city'=>'nullable|string|max:20']);
   if($v['mode']==='register'){
    $v+=$r->validate(['name'=>People::NAME,'agree'=>'accepted']);
    if(!isset(People::cities()[$v['city']??'']))$v['city']=null;
   }
   if(!$cache->add('kv09cool:'.$v['phone'],true,30))People::fail('برای درخواست مجدد ۳۰ ثانیه صبر کنید.');
   if($prior=$session->get('challenge09.key'))$cache->forget('kv09otp:'.$prior);
   $key=bin2hex(random_bytes(8));$cache->put('kv09otp:'.$key,(string)random_int(1000,9999),120);
   $session->put('challenge09',['key'=>$key,'info'=>$v]);
   return response()->json(['key'=>$key]);
  }
  if($op==='verify'){
   $v=$r->validate(['code'=>['required','string','regex:/^[0-9]{4}$/D']]);
   $ch=$session->get('challenge09');if(!$ch)People::fail('دوباره درخواست کد بدهید.');
   $k='kv09otp:'.$ch['key'];
   return $cache->lock($k.'.mutex',10)->block(3,function()use($k,$cache,$v,$ch,$session){
    $code=$cache->get($k);
    if(!$code)People::fail('کد منقضی شده است.');
    $cache->add($k.'.tries',0,150);
    if($cache->increment($k.'.tries')>5){$cache->forget($k);People::fail('تعداد تلاش بیش از حد است. کد جدید بگیرید.');}
    if(!hash_equals($code,$v['code']))People::fail('کد صحیح نیست.');
    $cache->forget($k);$session->forget('challenge09');
    $x=DB::transaction(function()use($ch){
     $info=$ch['info'];$x=DB::table('kv_people')->where('phone',$info['phone'])->lockForUpdate()->first();
     if($info['mode']==='register'){
      if($x)People::fail('این شماره حساب دارد. وارد شوید.');
      $id=DB::table('kv_people')->insertGetId(['name'=>$info['name'],'phone'=>$info['phone'],'city'=>$info['city']??null,'joined'=>time()]);
      $x=DB::table('kv_people')->find($id);
     }
     if(!$x||$x->status!=='active')People::fail('حساب فعال پیدا نشد.');
     if($info['mode']==='recover')$x->epoch++;
     DB::table('kv_people')->where('id',$x->id)->update(['seen'=>time(),'epoch'=>$x->epoch]);
     People::record($x->id,'کاربر',['login'=>'ورود','register'=>'ثبت‌نام','recover'=>'بازیابی حساب'][$info['mode']]);
     return $x;
    });
    $session->regenerate(true);$session->put(['kp09'=>$x->id,'ke09'=>$x->epoch]);
    return response()->json(['ok'=>true]);
   });
  }
  return DB::transaction(function()use($r,$op){
   $x=self::user(true);abort_unless($x,401);
   if($x->version!==$r->integer('version'))People::fail('صفحه را تازه کنید.');
   if($op==='request'){
    if(!in_array($x->role,['member','rejected'],true))People::fail('درخواست قبلی ثبت شده است.');
    $v=$r->validate(['business'=>People::BIZ]);
    if(blank($v['business']??null))People::fail('نام کسب‌وکار لازم است.');
    $v+=['role'=>'pending','reason'=>null];$event='درخواست مالکیت';
   }elseif($op==='profile'){
    $v=$r->validate(['name'=>People::NAME,'city'=>'required|string|max:20']);
    if(!isset(People::cities()[$v['city']]))People::fail('شهر معتبر نیست.');
    $event='ویرایش پروفایل';
   }else abort(422);
   DB::table('kv_people')->where('id',$x->id)->update($v+['version'=>$x->version+1]);
   People::record($x->id,'کاربر',$event);
   return response()->json(['ok'=>true]);
  });
 }
}
