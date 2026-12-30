<?php
namespace App\Modules\Payments;
use App\Modules\People\{People,Member};
use App\Modules\Directory\Listings;
use App\Modules\Billing\Billing;
use Illuminate\Support\Facades\{DB,Crypt};
final class Checkout{
 public function handle($r,$next){
  if(!$r->isMethod('post')||!$r->is('member/listings','account/subscriptions'))return $next($r);
  $sale=$r->is('member/listings');
  if($sale&&$r->filled('id')){
   $r->validate(['id'=>'required|integer|min:1']);
   return $next($r);
  }
  $mode=Gateway::mode();
  if(!Gateway::ready($mode)||!Desk::enabled())People::fail('درگاه فعلاً در دسترس نیست.');
  if($r->input('gateway12')!==$mode)People::fail('حالت پرداخت عوض شده است. صفحه را تازه کنید.');
  $x=DB::transaction(function()use($r,$mode,$sale){
   $u=Member::user(true);abort_unless($u,401);
   $v=$r->validate(['months'=>'required|integer|in:1,12']+($sale?['tier'=>'required|integer|between:0,2','priceRev'=>'required|integer','ticket'=>'required|string|alpha_num:ascii|min:16|max:48']:['id'=>'required|integer|min:1','version'=>'required|integer','rev'=>'required|integer','confirm'=>'accepted']));
   $kind=$sale?'sale':'renew';$months=(int)$v['months'];$person=$u->id;
   $dedup=$person.'-'.$kind.'-'.($sale?$v['ticket']:(int)$v['id']);
   $q=DB::table('kv_payments');
   foreach((clone $q)->where('person',$person)->where('state','starting')->where('stamp','<',time()-180)->lockForUpdate()->get() as $stuck)
     Ledger::change($stuck,'failed','مهلت دریافت شناسه به پایان رسید');
   if($old=(clone $q)->where('dedup',$dedup)->first())return $old;
   $listing=null;$draft=null;
   if($sale)$tier=(int)$v['tier'];
   else{
    $listing=(int)$v['id'];$l=DB::table('kv_listings')->lockForUpdate()->find($listing);
    abort_unless($l&&$l->person==$person,403);abort_unless($l->version==$v['version'],409);
    $row=Listings::rows('admin',$listing)[0]??null;
    if(!$row||!$row['valid']||!$l->published||$l->state!=='published'||$u->role!=='owner')People::fail('این اشتراک قابل تمدید نیست.');
    $tier=$l->tier;$name=$l->name;
   }
   $amount=Billing::quote($tier,$months,$v['priceRev']??$v['rev'],$kind);
   if($sale){
    $data=(new Draft)->make($r,$amount);$name=$data['name'];
    foreach((clone $q)->where('person',$person)->where('kind','sale')->where('name',$name)->whereNotNull('dedup')->get() as $dup){
     if(json_decode(Crypt::decryptString($dup->draft),true)['city']===$data['city'])return $dup;
    }
    $draft=Crypt::encryptString(json_encode($data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE));
   }
   $code='KP-'.strtoupper(bin2hex(random_bytes(16)));$stamp=$updated=time();
   $state=$mode==='local'?'pending':'starting';$log=json_encode([[$stamp,'ثبت سفارش']]);
   $id=$q->insertGetId(compact('code','person','name','kind','mode','tier','months','amount','stamp','updated','state','dedup','draft','listing','log'));
   $x=$q->find($id);$x->fresh12=true;return $x;
  });
  if($x->state==='starting'&&isset($x->fresh12)){
   try{$auth=Gateway::begin($x);}
   catch(\Throwable){$auth=null;}
   $x=DB::transaction(function()use($x,$auth){
    $row=DB::table('kv_payments')->lockForUpdate()->find($x->id);
    if($row->state==='starting')Ledger::change($row,$auth?'pending':'failed',$auth?'شناسه درگاه دریافت شد':'دریافت شناسه درگاه ناموفق بود',['authority'=>$auth]);
    return $row;
   });
  }
  $link='/account/payments?order='.$x->code;
  if($x->state==='pending'&&$x->authority&&isset($auth))$link=Gateway::url($x);
  return response()->json(['redirect'=>$link]);
 }
}
