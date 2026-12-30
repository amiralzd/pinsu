<?php
namespace App\Modules\Payments;
use App\Modules\Identity\Identity;
use App\Modules\People\Member;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
final class Desk{
 public static function enabled(){return (bool)DB::table('kv_payment_switch')->where('id',1)->value('enabled');}
 private function manager(){ $a=Identity::actor();abort_unless($a&&$a->id==1,403);return $a;}
 public function index(Request $r){
  $admin=$r->is('admin/payments');$uid=null;
  if($admin){if(!Identity::actor())return redirect('/admin/login');$this->manager();}
  else{if(!$u=Member::user())return redirect('/login');$uid=$u->id;}
  $rows=DB::table('kv_payments as p')->leftJoin('kv_people as u','u.id','=','p.person')
    ->when($uid,fn($q)=>$q->where('p.person',$uid))
    ->select('p.code','p.stamp','p.updated','p.kind','p.mode','p.name','p.state','p.amount','p.months','p.tier','p.receipt','p.reference','p.log','p.listing','u.name as owner','p.authority')
    ->orderByDesc('p.id')->get();
  $mode=Gateway::mode();$enabled=self::enabled();
  $tickets=$uid?DB::table('kv_listings')->where('person',$uid)->pluck('ticket','id'):[];
  foreach($rows as $x){
   if($uid&&$x->state==='paid'&&$x->kind==='sale')$x->ticket=$tickets[$x->listing]??null;
   $x->log=json_decode($x->log,true);
   if(!$admin&&$x->authority&&$x->state==='pending'&&$mode===$x->mode&&time()-$x->stamp<900&&$enabled)$x->resume=Gateway::url($x);
   unset($x->authority);
  }
  $state=['rows'=>$rows,'mode'=>$mode,'enabled'=>self::enabled(),'ready'=>Gateway::ready($mode),'admin'=>$admin,'uid'=>$uid,'csrf'=>csrf_token(),'demo'=>false,'now'=>time()];
  return response()->view('payments12.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 public function manage(Request $r){
  $a=$this->manager();
  if($r->input('op')==='switch'){
   $r->validate(['enabled'=>'required|boolean']);
   DB::transaction(function()use($r,$a){
    DB::table('kv_payment_switch')->where('id',1)->update(['enabled'=>$r->boolean('enabled')]);
    DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>$r->boolean('enabled')?'فعال‌سازی پرداخت':'توقف پرداخت','target'=>'B12','stamp'=>time()]);
   });
  }else{
   $r->validate(['op'=>'required|in:verify','code'=>'required|string']);
   $x=DB::table('kv_payments')->where('code',$r->code)->first();abort_unless($x&&$x->mode!=='local',403);
   Ledger::verify($x);
  }
  return response()->json(['ok'=>true]);
 }
 public function action(Request $r){
  $u=Member::user();abort_unless($u,401);
  $r->validate(['op'=>'required|in:success,failed,cancelled,unknown,verify','code'=>'required|string']);
  $x=DB::table('kv_payments')->where('person',$u->id)->where('code',$r->code)->first();abort_unless($x,404);
  if($r->op!=='verify')abort_unless($x->mode==='local'&&Gateway::mode()==='local',403);
  Ledger::verify($x,$r->op);return response()->json(['ok'=>true]);
 }
 public function callback(Request $r,$code){
  $x=DB::table('kv_payments')->where('code',$code)->first();
  abort_unless($x&&$x->authority&&$x->mode!=='local'&&$r->query('Authority')===$x->authority,404);
  if($r->query('Status')==='OK')Ledger::verify($x);
  elseif($r->query('Status')==='NOK')Ledger::verify($x,'nok');
  return redirect('/account/payments?order='.$code)->header('Referrer-Policy','no-referrer')->header('Cache-Control','no-store');
 }
}
