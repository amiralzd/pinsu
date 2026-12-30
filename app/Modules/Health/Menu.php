<?php
namespace App\Modules\Health;
final class Menu{
 static function file(){return storage_path('app/private/kaavina/menu27/live.json');}
 static function defaults(){
  $a=['همه خدمات'=>'/categories','مجله شهرها'=>'/journal','راهنما'=>'/help','تماس با ما'=>'/contact','درباره ما'=>'/about'];
  $sets=['head'=>$a,'mobile'=>$a+['علاقه‌مندی‌ها'=>'/favorites','ثبت کسب‌وکار'=>'/submit'],'explore'=>['همه خدمات'=>'/categories','مجله شهرها'=>'/journal','علاقه‌مندی‌ها'=>'/favorites','نوبت‌های من'=>'/account?tab=times'],'owner'=>['ثبت کسب‌وکار'=>'/submit','طرح‌ها و تعرفه‌ها'=>'/plans','پنل کسب‌وکار'=>'/account?panel=owner','راهنمای ثبت'=>'/help'],'help'=>['درباره ما'=>'/about','تماس با ما'=>'/contact','مرکز راهنما'=>'/help','شرایط استفاده'=>'/terms']];
  foreach($sets as $k=>$set)foreach($set as $t=>$u)$out[$k][]=[$t,$u,true,false];
  return $out;
 }
 static function state(){
  $raw=is_file(self::file())?file_get_contents(self::file()):'';
  return ['menus'=>$raw?json_decode($raw,true,512,JSON_THROW_ON_ERROR):self::defaults(),'defaults'=>self::defaults(),'rev'=>hash('sha256',$raw)];
 }
 static function save($r){
  $s=self::state();abort_unless($s['rev']===$r->input('rev'),409);
  $m=$r->input('menus');abort_unless(is_array($m)&&count($m)===5,422);
  foreach($s['defaults'] as $k=>$list){
   $links=$m[$k]??null;
   abort_unless(is_array($links)&&array_is_list($links)&&count($links)<=($k==='head'?7:15),422);
   foreach($links as $v){
    abort_unless(is_array($v)&&array_is_list($v)&&count($v)===4&&is_bool($v[2])&&is_bool($v[3])&&is_string($v[0])&&is_string($v[1]),422);
    [$t,$u]=$v;
    abort_unless(trim($t)!==''&&mb_strlen($t)<=32&&strlen($u)<=600&&!preg_match('~[\x00-\x20\x7f\\\\]~',$u)&&
     (preg_match('~^/(?!/)~',$u)||(str_starts_with($u,'https://')&&filter_var($u,FILTER_VALIDATE_URL)&&!parse_url($u,PHP_URL_USER))),422);
   }
  }
  $p=self::file();if(!is_dir(dirname($p)))mkdir(dirname($p),0700,true);
  $tmp=$p.'.tmp';
  if(file_put_contents($tmp,json_encode($m,JSON_THROW_ON_ERROR))===false||!rename($tmp,$p))throw new \Exception('menu');
  clearstatcache();return self::state();
 }
 function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$r->is('admin','admin/*')||!is_file(self::file())||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();if(!str_contains($h,'data-page='))return $res;
  $js=file_get_contents(resource_path('views/health27/public.js'));
  $code='<script>(function(m){'.$js.'})('.json_encode(self::state()['menus'],JSON_HEX_TAG|JSON_HEX_AMP).')</script>';
  return $res->setContent(str_replace('</body>',$code.'</body>',$h));
 }
}
