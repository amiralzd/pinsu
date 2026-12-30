<?php
namespace App\Modules\Billing;
use Illuminate\Support\Facades\DB;
use App\Modules\People\Member;
final class Bridge{
 public function handle($r,$next){
  if(!$r->isMethod('post')||!$r->is('member/listings')||$r->filled('id'))return $next($r);
  return DB::transaction(function()use($r,$next){
   $u=Member::user(true);abort_unless($u,401);
   $v=$r->validate(['tier'=>'required|integer|between:0,2','months'=>'required|integer|in:1,12','priceRev'=>'required|integer','ticket'=>'required|string']);
   if(DB::table('kv_listings')->where('person',$u->id)->where('ticket',$v['ticket'])->exists())return $next($r);
   $amount=Billing::quote($v['tier'],$v['months'],$v['priceRev'],'sale');
   $res=$next($r);
   if($res->isSuccessful()){
    $data=$res->getData(true);
    DB::table('kv_listings')->where('id',$data['id'])->update(compact('amount'));
    Billing::log('sale',$data['id'],$v['tier'],$v['months'],$amount,'مالک','ثبت اولیه آزمایشی',null,$data['receipt']);
   }
   return $res;
  });
 }
}
