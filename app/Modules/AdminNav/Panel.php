<?php
namespace App\Modules\AdminNav;
use Illuminate\Support\Facades\DB;
final class Panel{
 function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||!$r->is('admin','admin/*')||$r->is('admin/login','admin/join')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html')||!session('kv04'))return $res;
  $me=DB::table('kv_admin_devices as d')->join('kv_admin_access as a','a.id','=','d.admin_id')->where('d.fingerprint',hash('sha256',session()->getId()))->where('a.active',true)->where('d.started','>',time()-28800)->where('d.seen','>',time()-1800)->first(['a.id','a.role_id','a.username','a.display']);
  if(!$me)return $res;
  $root=$me->id==1;
  $grants=$root?[]:json_decode(DB::table('kv_roles')->where('id',$me->role_id)->value('abilities')??'[]',true);
  $pages=[];
  foreach(app('router')->getRoutes() as $route){
   if(in_array('GET',$route->methods(),true)&&str_starts_with($route->uri(),'admin/'))$pages[]=substr($route->uri(),6);
  }
  $config=['pages'=>$pages,'root'=>$root,'grants'=>$grants,'name'=>$me->display?:$me->username,'page'=>$r->segment(2)?:'home','pending'=>$root&&\Illuminate\Support\Facades\Schema::hasTable('kv_listings')?DB::table('kv_listings')->where('state','pending')->count():0];
  $h=$res->getContent();
  if(!str_contains($h,'</body>')||str_contains($h,'<kv-admin-nav'))return $res;
  $h=preg_replace_callback('~<style[^>]*>.*?</style>~is',function($block){
   return preg_replace_callback('~@media\s*\(\s*max-width\s*:\s*(\d+)px\s*\)~i',function($m){
    $w=(int)$m[1];return $w>=760?'@media(max-width:'.max($w,$w+($w>=1020?254:222)).'px)':$m[0];
   },$block[0]);
  },$h);
  $h=preg_replace_callback('~<body\b[^>]*>~i',fn($m)=>substr($m[0],0,-1).' data-kvnav="'.e($config['page']).'"><style>'.file_get_contents(resource_path('views/adminnav/layout.css')).'</style>',$h,1);
  $bar=view('adminnav.panel',compact('config'))->render();
  $i=strripos($h,'</body>');
  return $res->setContent(substr($h,0,$i).$bar.substr($h,$i));
 }
}
