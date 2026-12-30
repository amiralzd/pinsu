<?php
namespace App\Modules\Reservations;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Advertising\Studio;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\DB;
final class Desk{
 private function role(Request $r){
  if($r->is('admin/*')){$a=Identity::actor();abort_unless($a&&$a->id==1,403);return ['admin',$a];}
  $u=Member::user();
  if($r->is('owner/*')){abort_unless($u&&$u->role==='owner',403);return ['owner',$u];}
  if($r->is('account/*'))abort_unless($u,401);
  return [$r->is('reserve/*')?'book':'mine',$u];
 }
 public function index(Request $r){
  if($r->is('admin/*')&&!Identity::actor())return redirect('/admin/login');
  if($r->is('owner/*','account/*')&&!Member::user())return redirect('/login');
  [$role,$user]=$this->role($r);$book=$role==='book';
  $shops=Studio::shops($role==='owner'?$user->id:null,$book?(int)$r->route('listing'):null);
  if($book)abort_unless($shops->count()===1&&$shops->first()->active&&$shops->first()->id==(int)$r->route('listing'),404);
  $rows=$book?collect():DB::table('kv_reservations')->when($role==='mine',fn($q)=>$q->where('person',$user->id))->whereIn('listing',$shops->keys())->orderBy('starts')->get();
  if($role==='mine')$shops=$shops->only($rows->pluck('listing')->all());
  foreach($rows as $x)$x->history=json_decode($x->history,true);
  $configs=DB::table('kv_calendars')->whereIn('listing',$shops->keys())->get()->keyBy('listing');
  foreach($shops as $s){
   $c=$configs[$s->id]??null;
   $s->schedule=$c?json_decode($c->settings,true)+['rev'=>$c->rev]:Calendar::read($s->id);
  }
  $state=['role'=>$role,'demo'=>false,'user'=>$book&&$user?['name'=>$user->name,'phone'=>$user->phone]:null,'shops'=>$shops->values(),'rows'=>$rows,'now'=>time(),'csrf'=>csrf_token()];
  return response()->view('reservations14.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 public function action(Request $r){
  [$role,$u]=$this->role($r);$staff=in_array($role,['admin','owner']);
  $r->validate(['op'=>'required|in:settings,slots,create,move,cancel,confirm,reject,done,absent','listing'=>'required|integer|min:1','id'=>'nullable|integer|min:1','reason'=>'nullable|string|max:250']);
  $op=$r->op;$id=$r->integer('listing');
  if($role==='book')abort_unless($id==(int)$r->route('listing')&&in_array($op,['slots','create'])&&!$r->filled('id'),403);
  if($role==='mine')abort_unless(in_array($op,['slots','move','cancel'])&&$r->filled('id'),403);
  if(!$u&&$op!=='slots')abort(401);
  return DB::transaction(function()use($r,$role,$u,$staff,$op,$id){
   if($op!=='slots'&&DB::getDriverName()==='sqlite')DB::table('kv_listings')->where('id',$id)->update(['stamp'=>DB::raw('stamp')]);
   if($op!=='slots')DB::table('kv_listings')->where('id',$id)->lockForUpdate()->first(['id']);
   $shop=Studio::shops($role==='owner'?$u->id:null,$id)[$id]??null;
   abort_unless($shop,403);
   $actor=['admin'=>'مدیر','owner'=>'صاحب کسب‌وکار','mine'=>'مشتری','book'=>'مشتری'][$role];
   if($op==='settings'){
    abort_unless($staff,403);Calendar::update($r,$id);
    if($role==='admin')$this->audit($u,'تنظیم تقویم',$id);
    return response()->json(['ok'=>true]);
   }
   $s=Calendar::read($id);$now=time();$x=null;
   if(!in_array($op,['create','slots'])||($op==='slots'&&$r->filled('id'))){
    $x=DB::table('kv_reservations')->where('listing',$id)->where('id',$r->integer('id'))->first();
    abort_unless($x&&($staff||$x->person==$u->id),403);
    if($op!=='slots'&&$r->integer('rev')!==$x->rev)abort(409);
    $active=in_array($x->state,['pending','confirmed']);
    if(!$active)People::fail('این نوبت بسته شده است.');
    if(!$staff&&$x->starts<=$now+$s['cutoff']*60)People::fail('مهلت تغییر یا لغو به پایان رسیده است.');
    if(in_array($op,['done','absent'])&&($x->state!=='confirmed'||$x->starts>$now))People::fail('زمان نوبت تأییدشده هنوز نرسیده است.');
    if(in_array($op,['confirm','reject'])&&$x->state!=='pending')abort(409);
    if($op==='confirm'&&(!$shop->active||$x->ends<=$now))People::fail('نوبت گذشته یا کسب‌وکار غیرفعال است.');
    if($op==='move'&&$x->starts<=$now)People::fail('نوبت گذشته قابل جابه‌جایی نیست.');
   }
   $set=['stamp'=>$now,'rev'=>($x->rev??0)+1];
   if(in_array($op,['slots','create','move'])){
    $r->validate(['day'=>'required|date_format:Y-m-d','schedule'=>'required|integer']);
    abort_unless($r->integer('schedule')==$s['rev'],409);
    if(!$x){
     $r->validate(['service'=>'required|integer|min:0']);
     $service=$s['services'][$r->integer('service')]??null;
     if(!$service)People::fail('خدمت معتبر نیست.');
    }
    $minutes=(int)($x->minutes??$service['minutes']);
    $slots=Calendar::slots($shop,$s,$r->day,$minutes,$x->id??0);
    if($op==='slots')return response()->json(['slots'=>$slots]);
    $r->validate(['starts'=>'required|integer|min:1']);$start=$r->integer('starts');$end=$start+$minutes*60;
    if(!in_array($start,array_column($slots,0),true))People::fail('این زمان دیگر آزاد نیست. ساعت دیگری انتخاب کنید.');
    if($x&&$start===$x->starts)People::fail('زمان جدید را انتخاب کنید.');
    if(!$x){
     $r->validate(['note'=>'nullable|string|max:250']+($staff?['customer'=>'required|string|max:80','phone'=>['required','string','regex:/^09[0-9]{9}$/D']]:[]));
     $set+=['listing'=>$id,'person'=>$staff?null:$u->id,'customer'=>$staff?$r->customer:$u->name,'phone'=>$staff?$r->phone:$u->phone,'service'=>$service['name'],'minutes'=>$minutes,'price'=>$service['price'],'note'=>$r->input('note'),'code'=>'K-'.strtoupper(bin2hex(random_bytes(6)))];
    }
    $phone=$x->phone??$set['phone'];
    if(DB::table('kv_reservations')->where('listing',$id)->where('phone',$phone)->where('id','!=',$x->id??0)->whereIn('state',['pending','confirmed'])->where('starts','<',$end)->where('ends','>',$start)->exists())People::fail('برای این شماره در همین بازه نوبت ثبت شده است.');
    $set+=['starts'=>$start,'ends'=>$end,'state'=>($staff||$s['auto'])?'confirmed':'pending'];
   }else{
    if(in_array($op,['cancel','reject'])&&blank($r->input('reason')))People::fail('دلیل را وارد کنید.');
    $set['state']=['cancel'=>'cancelled','confirm'=>'confirmed','reject'=>'rejected','done'=>'done','absent'=>'absent'][$op];
   }
   $h=$x?json_decode($x->history,true):[];
   $h[]=['op'=>$op,'actor'=>$actor,'at'=>$now,'from'=>$x->starts??null,'to'=>$set['starts']??null,'reason'=>in_array($op,['cancel','reject'])?$r->input('reason'):null];
   $set['history']=json_encode($h,JSON_THROW_ON_ERROR);
   if($x)DB::table('kv_reservations')->where('id',$x->id)->update($set);
   else DB::table('kv_reservations')->insert($set);
   $code=$x->code??$set['code'];
   if($role==='admin')$this->audit($u,'رزرو '.$op,$code);
   return response()->json(['code'=>$code,'state'=>$set['state']]);
  },4);
 }
 private function audit($a,$label,$target){
  DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>$label,'target'=>(string)$target,'stamp'=>time()]);
 }
}
