<?php
namespace App\Modules\Audit;
use Illuminate\Support\Facades\DB;
final class Record{
 public function handle($r,$next){
  if(!$r->is('admin','admin/*')||$r->isMethodSafe()||!session('kv04'))return $next($r);
  try{
   $u=DB::table('kv_admin_devices as d')->join('kv_admin_access as a','d.admin_id','=','a.id')->where('d.fingerprint',hash('sha256',session()->getId()))->where('a.active',true)->where('d.seen','>',time()-1800)->where('d.started','>',time()-28800)->first(['a.id','a.username']);
  }catch(\Throwable){$u=null;}
  if(!$u)return $next($r);
  $start=hrtime(true);
  try{$res=$next($r);return $res;}
  finally{
   try{
    $area=$r->segment(2)?:'home';
    $op=$r->input('op',$r->input('action'));
    $known=['save','submit','create','test','edit','update','delete','approve','publish','draft','restore','reject','confirm','cancel','run','pause','archive','switch','send','read','extend','move','revoke','logout','credentials','upload','add','allow','invite','reply','close','open','assign','block','remove','change','toggle','renew','done','enable','disable','changes','reopen','pay'];
    DB::table('kv_audit25')->insert(['stamp'=>time(),'admin'=>$u->id,'actor'=>$u->username,'area'=>array_key_exists($area,Desk::AREAS)?$area:'other','action'=>in_array($op,$known,true)?$op:$r->method(),'status'=>isset($res)?$res->getStatusCode():500,'duration'=>min(2147483647,(int)((hrtime(true)-$start)/1000000))]);
   }catch(\Throwable){logger()->warning('B25 activity record could not be written');}
  }
 }
}
