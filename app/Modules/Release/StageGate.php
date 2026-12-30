<?php
namespace App\Modules\Release;
final class StageGate{
 public function handle($r,$next){
  $origin=rtrim((string)config('app.url'),'/');
  $peers=array_filter(array_map('trim',explode(',',(string)config('release35.peers'))),fn($ip)=>filter_var($ip,FILTER_VALIDATE_IP));
  abort_unless(app()->environment('staging')&&!config('app.debug')&&$r->isSecure()&&$r->getSchemeAndHttpHost()===$origin&&in_array($r->server('REMOTE_ADDR'),$peers,true),404);
  $r->attributes->set('accepted35',true);
  $res=$next($r);
  $res->headers->set('X-Robots-Tag','noindex, nofollow');
  return $res;
 }
}
