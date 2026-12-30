<?php
namespace App\Modules\Billing;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Directory\Listings;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
final class Billing{
 public static function rates(){return DB::table('kv_rates')->orderBy('tier')->get();}
 private function manager(){
  $a=Identity::actor();abort_unless($a&&$a->id==1,403);return $a;
 }
 public function admin(){
  if(!Identity::actor())return redirect('/admin/login');
  $this->manager();return $this->page(null);
 }
 public function mine(){
  if(!$u=Member::user())return redirect('/login');
  return $this->page($u->id);
 }
 private function page($person){
  $rows=DB::table('kv_listings as l')->join('kv_people as p','l.person','=','p.id')
    ->when($person,fn($q)=>$q->where('l.person',$person))->whereNotNull('l.published')
    ->select('l.id','l.version','l.name','l.tier','l.expires','l.state','l.months','l.amount','l.receipt','l.published','p.name as owner','p.status','p.role')
    ->orderBy('l.expires')->get();
  $ev=DB::table('kv_billing_events')->when($person,fn($q)=>$q->whereIn('listing',$rows->pluck('id')))->orderByDesc('stamp')->orderByDesc('id')->get();
  $labels=DB::table('kv_listings')->whereIn('id',$ev->pluck('listing')->filter()->unique())->pluck('name','id');
  foreach($ev as $e)$e->business=$labels[$e->listing]??null;
  if($person)foreach($ev as $e)unset($e->actor,$e->detail);
  $state=['plans'=>self::rates(),'rows'=>$rows,'events'=>$ev,'member'=>(bool)$person,'demo'=>false,'csrf'=>csrf_token(),'now'=>time()];
  return response()->view('billing11.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 public static function quote($tier,$months,$rev,$kind){
  $p=DB::table('kv_rates')->where('tier',$tier)->lockForUpdate()->first();
  if(!$p||!$p->$kind||$p->rev!=(int)$rev)People::fail('تعرفه یا وضعیت طرح تغییر کرده است. صفحه را تازه کنید.');
  return $months==12?$p->annual:$p->monthly;
 }
 public static function log($kind,$listing,$tier,$months,$amount,$actor,$detail,$until=null,$receipt=null){
  $receipt??='KB-'.strtoupper(bin2hex(random_bytes(6)));$stamp=time();
  DB::table('kv_billing_events')->insert(compact('kind','listing','tier','months','amount','actor','detail','stamp','until','receipt'));
  return $receipt;
 }
 public function save(Request $r){
  $actor=$this->manager()->username;
  if($r->input('op')==='extend')return $this->extend($r,$actor);
  $v=$r->validate(['tier'=>'required|integer|between:0,2','monthly'=>'required|integer|between:1000,100000000','annual'=>'required|integer|gte:monthly|max:1200000000','sale'=>'required|boolean','renew'=>'required|boolean','rev'=>'required|integer']);
  if($v['annual']>12*$v['monthly'])People::fail('قیمت سالانه نباید از مجموع دوازده ماه بیشتر باشد.');
  return DB::transaction(function()use($v,$actor){
   $t=$v['tier'];$q=DB::table('kv_rates')->where('tier',$t);$old=$q->lockForUpdate()->first();
   abort_unless($old->rev==$v['rev'],409);
   $v['rev']++;$q->update($v);
   $desc=fn($p)=>$p['monthly'].' / '.$p['annual'].' · فروش '.($p['sale']?'باز':'بسته').' · تمدید '.($p['renew']?'باز':'بسته');
   self::log('rate',null,$t,0,0,$actor,$desc((array)$old).' ← '.$desc($v));
   return response()->json(['ok'=>true]);
  });
 }
 public function renew(Request $r){return $this->extend($r,null);}
 private function extend(Request $r,$actor){
  $v=$r->validate(['id'=>'required|integer|min:1','version'=>'required|integer','months'=>'required|integer|in:1,12','rev'=>'required|integer','confirm'=>'accepted','note'=>$actor!==null?'required|string|max:200':'nullable|string|max:200']);
  return DB::transaction(function()use($actor,$v){
   $id=$v['id'];$m=(int)$v['months'];
   if($actor===null){$u=Member::user(true);abort_unless($u,401);}
   $x=DB::table('kv_listings')->lockForUpdate()->find($id);
   abort_unless($x&&($actor!==null||$x->person==$u->id),403);
   abort_unless($x->version==$v['version'],409);
   $row=Listings::rows('admin',$id)[0]??null;
   if(!$row||!$row['valid']||$row['role']!=='owner'||!$x->published||$x->state!=='published')People::fail('وضعیت انتشار، مالکیت، دسته یا شهر اجازه تمدید نمی‌دهد.');
   $price=self::quote($x->tier,$m,$v['rev'],'renew');
   $until=Carbon::createFromTimestamp(max(time(),$x->expires),'Asia/Tehran')->addMonthsNoOverflow($m)->timestamp;
   $by=$actor??'مالک';$amount=$actor===null?$price:0;
   $code=self::log($actor===null?'renew':'grant',$id,$x->tier,$m,$amount,$by,$actor===null?'پرداخت آزمایشی':$v['note'],$until);
   $h=json_decode($x->history,true);
   $h[]=['text'=>'تمدید '.$m.' ماه · '.$code,'actor'=>$by,'reason'=>$actor===null?'پرداخت آزمایشی':$v['note'],'time'=>time()];
   DB::table('kv_listings')->where('id',$id)->update(['expires'=>$until,'version'=>$x->version+1,'history'=>json_encode($h,JSON_THROW_ON_ERROR),'stamp'=>time()]);
   return response()->json(compact('code','until'));
  },3);
 }
}
