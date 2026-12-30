<?php
namespace App\Modules\Analytics;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
final class Track{
 static function day(){return now('Asia/Tehran')->toDateString();}
 static function hit($kind,$item){
 $sql='INSERT INTO kv_daily22 (day,kind,item,hits) VALUES (?,?,?,1) ';
 $sql.=DB::getDriverName()==='mysql'?'ON DUPLICATE KEY UPDATE hits=hits+1':'ON CONFLICT(day,kind,item) DO UPDATE SET hits=hits+1';
 DB::statement($sql,[self::day(),$kind,$item]);
 }
 static function term($s){
 if(!is_string($s))return;
 $s=mb_strtolower(trim(preg_replace('/\s+/u',' ',strtr($s,['ي'=>'ی','ك'=>'ک']))??''));
 if($s==='')return;
 if(mb_strlen($s)>70||preg_match('/[@:\/?=]|\d.*\d.*\d.*\d|www\.|\.com|\.ir/iu',$s))$s='[عبارت حذف‌شده]';
 self::hit('search',$s);
 }
 function search(Request $r){
 $r->validate(['term'=>'required|string|max:120']);
 self::term($r->input('term'));return response()->noContent();
 }
 function handle($r,$next){
 $res=$next($r);
 if($res->getStatusCode()!==200)return $res;
 if($r->is('admin')&&$r->isMethod('get')){
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/analytics\'"><i data-lucide="chart-no-axes-combined"></i><span>آمار و تحلیل</span></button>',$res->getContent());
 return $res->setContent($h);
 }
 try{
 if($r->isMethod('post')&&$r->is('reserve/*')&&$r->input('op')==='create'&&$res instanceof \Illuminate\Http\JsonResponse&&isset($res->getData(true)['code'])){
 $id=(int)$r->segment(2);self::hit('book',(string)$id);
 if($r->session()->pull('kv22.'.$id)===self::day())self::hit('convert',(string)$id);
 }
 if(!$r->isMethod('get')||!str_contains((string)$res->headers->get('Content-Type'),'text/html')||!$r->is('/','categories','category','directory/*','listing/*','search','journal','article','about','help','contact','terms','business','reserve/*'))return $res;
 if(str_contains($r->header('Sec-Purpose','').' '.$r->header('Purpose',''),'prefetch'))return $res;
 $path='/'.ltrim($r->path(),'/');
 if($r->is('article','category','business')&&is_numeric($r->query('id')))$path.='?id='.(int)$r->query('id');
 if($r->is('listing/*')){
 $id=(int)$r->segment(2);
 if(!$id||count($r->segments())!==2)return $res;
 $path='/listing/'.$id;$r->session()->put('kv22.'.$id,self::day());
 }
 self::hit('page',mb_substr(rawurldecode($path),0,140));
 if($r->is('search'))self::term($r->query('kn')?:$r->query('q'));
 $script='<script data-kv22="'.e(csrf_token()).'">'.file_get_contents(resource_path('views/analytics22/track.js')).'</script>';
 $res->setContent(str_replace('</body>',$script.'</body>',$res->getContent()));
 }catch(\Throwable $e){report($e);}
 return $res;
 }
}
