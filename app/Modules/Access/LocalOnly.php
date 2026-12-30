<?php
namespace App\Modules\Access;
final class LocalOnly {
 public function handle($r,$next){
  abort_unless(app()->environment('local') && in_array($r->getHost(),['localhost','127.0.0.1','[::1]'],true)
   && in_array($r->server('REMOTE_ADDR'),['127.0.0.1','::1'],true),404);
  $response=$next($r);
  foreach(['Cache-Control'=>'private, no-store','X-Frame-Options'=>'DENY','X-Robots-Tag'=>'noindex','Referrer-Policy'=>'no-referrer',
   'Content-Security-Policy'=>"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"] as $k=>$v)$response->headers->set($k,$v);
  return $response;
 }
}
