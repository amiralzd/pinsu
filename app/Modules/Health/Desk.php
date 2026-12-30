<?php
namespace App\Modules\Health;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Schema,Cache};
final class Desk {
 public function index(Request $r){
  $user=(new \App\Modules\Tickets\Desk)->actor($r);
  if(!$user){if($r->expectsJson())abort(401);return redirect('/admin/login');}
  abort_unless((int)$user->id===1,403);
  $tab=$r->segment(2);
  $state=['tab'=>$tab,'demo'=>false,'csrf'=>csrf_token()];
  if($tab==='health')$state+=$this->health();
  if($tab==='menus')$state+=Menu::state();
  if($tab==='backups')$state+=Vault::state();
  return $r->expectsJson()?response()->json($state):response()->view('health27.index',compact('state'));
 }
 public function write(Request $r){
  $user=(new \App\Modules\Tickets\Desk)->actor($r);
  abort_unless($user&&$user->id==1,403);
  $dir=Vault::dir();
  $lock=fopen($dir.'/guard.lock','c');
  abort_unless($lock&&flock($lock,LOCK_EX|LOCK_NB),409);
  try{
   if($r->is('admin/menus'))return response()->json(Menu::save($r));
   \App\Modules\Core\Console\Setup::guard();
   return response()->json(Vault::run($r));
  }catch(\Illuminate\Validation\ValidationException|\Symfony\Component\HttpKernel\Exception\HttpExceptionInterface $e){throw $e;}
  catch(\Throwable $e){report($e);return response()->json(['message'=>'عملیات کامل نشد. فضای ذخیره‌سازی، دسترسی‌ها و گزارش لاراول را بررسی کنید.'],500);}
  finally{flock($lock,LOCK_UN);fclose($lock);}
 }
 private function health(){
  $checks=[];
  $start=hrtime(true);
  $probe=function($id,$fn)use(&$checks){
   try{[$status,$value]=$fn();}catch(\Throwable){$status='error';$value='بررسی ناموفق';}
   $checks[$id]=[$status,$value];
  };
  $probe('db',function(){
   $s=hrtime(true);DB::select('SELECT 1');$t=round((hrtime(true)-$s)/1e6,2);
   return [$t>250?'warn':'ok',$t.' ms'];
  });
  $probe('tables',function(){
   $tables=['kv_settings','kv_identity_versions','kv_admin_access','kv_listings','kv_tours26'];
   $n=count(array_filter($tables,fn($t)=>Schema::hasTable($t)));
   return [$n===count($tables)?'ok':'error',"$n / 5"];
  });
  $probe('disk',function(){
   $total=@disk_total_space(storage_path());$free=@disk_free_space(storage_path());
   if(!$total||$free===false)return ['warn','نامشخص'];
   return [$free<536870912?'error':($free/$total<0.1?'warn':'ok'),round($free/1073741824,2).' GB'];
  });
  $probe('storage',function(){
   $dirs=[storage_path(),storage_path('framework/views'),storage_path('logs'),bootstrap_path('cache')];
   $n=count(array_filter($dirs,fn($p)=>is_dir($p)&&is_writable($p)));
   return [$n===4?'ok':'error',"$n / 4"];
  });
  $probe('cache',function(){
   $key='kv27:'.bin2hex(random_bytes(12));
   try{$ok=Cache::put($key,'test',15)&&Cache::get($key)==='test';}
   finally{Cache::forget($key);}
   return [$ok?'ok':'error',config('cache.default')];
  });
  $probe('assets',function(){
   $count=0;
   foreach(['site.css','lucide.js','Vazir.woff2','Vazir-Bold.woff2','brand18.webp','app.js'] as $file){
    $p=public_path('assets/'.$file);
    if(is_file($p)&&is_readable($p)&&filesize($p)>0)$count++;
   }
   return [$count===6?'ok':'warn',"$count / 6"];
  });
  $probe('routes',function(){
   $urls=[];foreach(app('router')->getRoutes() as $route)if(in_array('GET',$route->methods()))$urls[]=$route->uri();
   $n=count(array_intersect(['admin','admin/tours','admin/audit','admin/health','admin/identity','admin/team'],$urls));
   return [$n===6?'ok':'error',"$n / 6"];
  });
  $probe('php',fn()=>[PHP_VERSION_ID>=80200?'ok':'error',PHP_VERSION]);
  $probe('media',function(){
   $ok=function_exists('imagewebp')&&function_exists('imagecreatefromwebp');
   return [$ok?'ok':'warn',$ok?'GD + WebP':'GD / WebP'];
  });
  return ['checks'=>$checks,'time'=>time(),'duration'=>round((hrtime(true)-$start)/1e6,2),'demo'=>false];
 }
}
