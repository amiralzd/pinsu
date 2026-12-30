<?php
namespace App\Modules\Release;
use Illuminate\Support\Facades\File;
final class Stage{
 // Build a private acceptance environment. Does not read .env or copy runtime data.
 static function make(){
  foreach(['composer.json','composer.lock','artisan','bootstrap/app.php','bootstrap/providers.php','public/index.php'] as $file)if(!is_file(base_path($file)))throw new \RuntimeException('Missing build source '.$file);
  $path=storage_path('app/private/releases/'.date('Ymd-His').'-'.bin2hex(random_bytes(3)));
  File::ensureDirectoryExists($path,0700);
  $list=['composer.json','composer.lock','artisan','bootstrap/app.php','bootstrap/providers.php','public/index.php'];
  try{
   foreach(['app','config','routes','resources/views','public/assets'] as $dir){
    foreach(File::allFiles(base_path($dir)) as $file){
     $f=$dir.'/'.str_replace('\\','/',$file->getRelativePathname());
     if($file->isLink()||!str_starts_with($file->getRealPath(),realpath(base_path($dir)).DIRECTORY_SEPARATOR))throw new \RuntimeException('Linked build source');
     if(str_starts_with($f,'public/')&&!preg_match('~^public/assets/(?:LICENSE[^/]*|[a-zA-Z0-9._/-]+\.(?:js|css|woff2?|ttf|webp|gif|png|svg|jpe?g|ico|json))$~iD',$f))continue;
     if(!str_starts_with($f,'public/')&&!preg_match('~\.(php|css|js|json|svg)$~iD',$f))continue;
     if(preg_match('~^public/assets/(?:data|app(?:-b\d+)?)\.js$~',$f)&&$f!=='public/assets/app-b35.js')continue;
     $list[]=$f;
    }
   }
   foreach(['storage/framework/cache/data','storage/framework/sessions','storage/framework/views','storage/logs','storage/app/private','bootstrap/cache','database'] as $dir)File::ensureDirectoryExists($path.'/'.$dir,0700);
   foreach($list as $f){
    $from=base_path($f);if(is_link($from))throw new \RuntimeException('Invalid source');
    $v=file_get_contents($from);$to=$path.'/'.$f;
    if($v===false)throw new \RuntimeException('Read error');
    if(str_ends_with($f,'Provider.php')||$f==='app/Modules/Identity/Identity.php'){
      $v=str_replace("app()->environment('local')","app()->environment('staging')",$v);
      if($f==='app/Modules/People/PeopleProvider.php')$v=str_replace('[Install::class,Code::class]','[Install::class]',$v);
    }
    if(in_array($f,['app/Modules/Access/LocalOnly.php','app/Modules/Admin/Dashboard.php'])){
     $v=preg_replace("~abort_unless\\(app\\(\\)->environment\\('local'\\).*?,404\\);~s","abort_unless(app()->environment('staging') && request()->attributes->get('accepted35')===true,404);",$v,1,$n);
     if(!$n)throw new \RuntimeException('Unsupported access middleware');
    }
    if($f==='bootstrap/app.php'){
     $v=str_replace('->withMiddleware(function (Middleware $middleware): void {','->withMiddleware(function (Middleware $middleware): void { $middleware->prepend(\App\Modules\Release\StageGate::class);',$v,$n);
     if($n!==1)throw new \RuntimeException('Stage entry point not recognized');
    }
    
    if($f==='config/kaavina12.php')$v=str_replace("env('KAAVINA_PAYMENT_MODE','local')","'sandbox'",$v);
    File::ensureDirectoryExists(dirname($to),0700);
    if(file_put_contents($to,$v)!==strlen($v))throw new \RuntimeException('Build write failed');
    $manifest[$f]=hash('sha256',$v);
    if(str_starts_with($f,'public/assets/')&&preg_match('~\.(css|js)$~',$f)&&strlen($v)>1500&&function_exists('gzencode')){
     $gz=gzencode($v,8);if($gz===false||file_put_contents($to.'.gz',$gz)!==strlen($gz))throw new \Exception('Compression failed');
     $manifest[$f.'.gz']=hash('sha256',$gz);
    }
   }
   file_put_contents($path.'/config/release35.php',"<?php return ['peers'=>env('KAAVINA_STAGE_IPS','')];");
   file_put_contents($path.'/.env.example',"APP_ENV=staging\nAPP_DEBUG=false\nAPP_URL=https://replace.invalid\nAPP_KEY=\nKAAVINA_STAGE_IPS=\nDB_CONNECTION=mysql\nDB_HOST=127.0.0.1\nDB_DATABASE=\nDB_USERNAME=\nDB_PASSWORD=\nCACHE_STORE=file\nSESSION_DRIVER=file\nQUEUE_CONNECTION=sync\nKAAVINA_ZARINPAL_MERCHANT=\nKAAVINA_PAYMENT_ORIGIN=\n");
   foreach(['config/release35.php','.env.example'] as $z){
    if(!is_file($path.'/'.$z)||filesize($path.'/'.$z)<20)throw new \RuntimeException('Stage configuration missing');
    $manifest[$z]=hash_file('sha256',$path.'/'.$z);
   }
   $raw=json_encode($manifest,JSON_THROW_ON_ERROR|JSON_PRETTY_PRINT);
   if(file_put_contents($path.'/manifest35.json',$raw)!==strlen($raw))throw new \RuntimeException('Manifest not written');
   foreach($manifest as $k=>$h)if(hash_file('sha256',$path.'/'.$k)!==$h)throw new \RuntimeException('Manifest mismatch');
   return $path;
  }catch(\Throwable $e){File::deleteDirectory($path);throw $e;}
 }
}
