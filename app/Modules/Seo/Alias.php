<?php
namespace App\Modules\Seo;
use Illuminate\Support\Facades\DB;
final class Alias{
 function handle($r,$next){
 if(!$r->is('p/*')||!in_array($r->method(),['GET','HEAD']))return $next($r);
 $slug=$r->segment(2);abort_unless(count($r->segments())===2,404);
 $code=DB::table('kv_seo_paths')->where('slug',$slug)->value('code');abort_unless($code,404);
 $x=Desk::data($code)['rows'][$code]??null;abort_unless($x,404);
 if($x['slug']!==$slug)return redirect($x['url'],301);
 $path=$x['path'];$params=[];parse_str(parse_url($path,PHP_URL_QUERY)??'',$params);
 $params+=$r->query();$server=$r->server->all();$server['QUERY_STRING']=http_build_query($params);$server['REQUEST_URI']=explode('?',$path)[0].($params?'?'.$server['QUERY_STRING']:'');
 $r->initialize($params,[],$r->attributes->all(),$r->cookies->all(),[],$server);
 $r->attributes->set('alias20',$code);
 return $next($r);
 }
}
