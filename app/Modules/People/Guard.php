<?php
namespace App\Modules\People;
use App\Modules\Identity\Identity;
final class Guard{
 public function handle($r,$next){
  if(!$r->isMethod('get'))return $next($r);
  if($r->is('admin','admin/*')){
   if($r->is('admin','admin/team','admin/locations','admin/builder','admin/identity','admin/taxonomy')&&($a=Identity::actor())&&$a->id==1)$r->attributes->set('show09',true);
   return $next($r);
  }
  $x=Member::user();
  if($r->is('account')&&!$x)return redirect('/login'.($r->query('panel')==='owner'?'?next=owner':''));
  if($r->is('account')&&$r->query('panel')==='owner'&&$x->role!=='owner')return redirect('/account?ownership=1');
  $r->attributes->set('kv09',['csrf'=>csrf_token(),'user'=>$x?array_intersect_key((array)$x,array_flip(['id','name','phone','city','role','business','version'])):null]);
  return $next($r);
 }
}
