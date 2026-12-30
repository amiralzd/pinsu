<?php
namespace App\Modules\Health;
use Illuminate\Support\Facades\{DB,Schema,File};
use Illuminate\Support\Str;
final class Vault{
 const folders=['media21','tours26','menu27'];
 static function dir(){
  $p=storage_path('app/private/b27');
  if(!is_dir($p))File::ensureDirectoryExists($p,0700);
  return $p;
 }
 static function live(){return storage_path('app/private/kaavina');}
 static function schema(){
  $tables=[];
  foreach(Schema::getTables() as $t){
   $n=$t['name'];
   if(!preg_match('/^kv_[a-z0-9_]+$/D',$n)||preg_match('/^kv_(admin_|audit|roles$|team_history|events$|people_log|sms_config|sms_events|payment_switch)/',$n))continue;
   $tables[$n]=array_map(fn($c)=>[$c['name'],$c['type'],$c['nullable']],Schema::getColumns($n));
  }
  ksort($tables);abort_unless(isset($tables['kv_settings'],$tables['kv_listings']),409);
  return $tables;
 }
 static function sign($p){
  $key=config('app.key');if(!$key)throw new \Exception('Key missing');
  return hash_hmac('sha256',$p,$key);
 }
 static function manifest($p){
  $raw=file_get_contents($p.'/meta.json');
  abort_unless(hash_equals(self::sign($raw),file_get_contents($p.'/signature')),409);
  return json_decode($raw,true,512,JSON_THROW_ON_ERROR);
 }
 static function state(){
  $items=[];
  foreach(glob(self::dir().'/*/signature') as $f){
   $p=dirname($f);
   if(!Str::isUuid(basename($p)))continue;
   try{$items[]=self::manifest($p)['info'];}catch(\Throwable){$items[]=['id'=>basename($p),'bad'=>true,'time'=>filemtime($f)];}
  }
  usort($items,fn($a,$b)=>$b['time']<=>$a['time']);
  return ['items'=>$items];
 }
 static function inventory($root,$copy=null){
  $out=[];
  foreach(self::folders as $name){
   $src="$root/$name";
   if(!is_dir($src))continue;
   if(is_link($src))throw new \Exception('Symlink');
   $it=new \RecursiveIteratorIterator(new \RecursiveDirectoryIterator($src,\FilesystemIterator::SKIP_DOTS),\RecursiveIteratorIterator::SELF_FIRST);
   foreach($it as $file){
    if($file->isLink())throw new \Exception('Linked file');
    if(!$file->isFile())continue;
    $path=$file->getPathname();$rel=str_replace('\\','/',substr($path,strlen($root)+1));
    if($copy){
     $dst="$copy/$rel";File::ensureDirectoryExists(dirname($dst),0700);
     if(!copy($path,$dst))throw new \Exception('Copy failed');
     $path=$dst;
    }
    $out[$rel]=hash_file('sha256',$path);
   }
  }
  ksort($out);return $out;
 }
 static function make($label){
  $id=(string)Str::uuid();$p=self::dir().'/'.$id;
  mkdir($p,0700);
  try{
   $schema=self::schema();$rows=0;$hash=[];
   foreach($schema as $table=>$cols){
    $file="$p/$table.data";$h=fopen($file,'xb');
    try{
     foreach(DB::table($table)->cursor() as $row){
      $s=json_encode(array_map(fn($v)=>$v===null?null:base64_encode((string)$v),(array)$row),JSON_THROW_ON_ERROR)."\n";
      if(fwrite($h,$s)!==strlen($s))throw new \Exception('Disk full');
      $rows++;
     }
    }finally{fclose($h);}
    $hash[$table]=hash_file('sha256',$file);
   }
   $media=self::inventory(self::live(),$p);
   $info=['id'=>$id,'label'=>$label,'time'=>time(),'rows'=>$rows,'tables'=>count($hash),'files'=>count($media),'bytes'=>0];
   foreach(File::allFiles($p,true) as $f)$info['bytes']+=$f->getSize();
   $raw=json_encode(compact('info','schema','hash','media'),JSON_THROW_ON_ERROR);
   if(file_put_contents("$p/meta.json",$raw)!==strlen($raw)||file_put_contents("$p/signature",self::sign($raw))!==64)throw new \Exception('Disk full');
   return $id;
  }catch(\Throwable $e){File::deleteDirectory($p);throw $e;}
 }
 static function check($id){
  $p=self::dir().'/'.$id;abort_unless(is_file("$p/signature"),404);
  $m=self::manifest($p);
  abort_unless($m['info']['id']===$id&&$m['schema']===self::schema()&&self::inventory($p)===$m['media'],409);
  foreach($m['hash'] as $t=>$hash)abort_unless(is_file("$p/$t.data")&&hash_file('sha256',"$p/$t.data")===$hash,409);
  return $m;
 }
 static function run($r){
  $op=$r->validate(['op'=>'required|in:create,verify,restore'])['op'];
  if($op==='create'){
   $label=$r->validate(['label'=>'required|string|max:60'])['label'];
   DB::transaction(fn()=>self::make($label));return self::state();
  }
  $id=$r->validate(['id'=>'required|uuid'])['id'];
  $m=self::check($id);
  if($op==='verify'){
   $diff=[];foreach($m['hash'] as $t=>$hash){
    $ctx=hash_init('sha256');
    foreach(DB::table($t)->cursor() as $row)hash_update($ctx,json_encode(array_map(fn($v)=>$v===null?null:base64_encode((string)$v),(array)$row),JSON_THROW_ON_ERROR)."\n");
    if(hash_final($ctx)!==$hash)$diff[]=$t;
   }
   return ['diff'=>$diff,'media'=>self::inventory(self::live())!==$m['media']];
  }
  abort_unless($r->input('confirm')==='بازیابی',422);
  $root=self::live();File::ensureDirectoryExists($root,0700);
  $stage=self::dir().'/stage-'.Str::uuid();mkdir($stage,0700);
  $swaps=[];
  try{
   abort_unless(self::inventory(self::dir().'/'.$id,$stage)===$m['media'],409);
   DB::transaction(function()use($root,$id,$stage,$m,&$swaps){
    $safe=self::make('خودکار پیش از بازیابی');self::check($safe);
    foreach(array_reverse(array_keys($m['hash'])) as $t)DB::table($t)->delete();
    foreach($m['hash'] as $t=>$hash){
     $h=fopen(self::dir()."/$id/$t.data",'rb');$n=0;
     try{
      while(($line=fgets($h))!==false){
       $row=json_decode($line,true,512,JSON_THROW_ON_ERROR);
       DB::table($t)->insert(array_map(fn($v)=>$v===null?null:base64_decode($v,true),$row));$n++;
      }
     }finally{fclose($h);}
     if(DB::table($t)->count()!==$n)throw new \Exception('Row count mismatch');
    }
    foreach(self::folders as $d){
     if(is_dir("$root/$d")){
      if(!rename("$root/$d","$stage/old-$d"))throw new \Exception('Folder locked');
      $swaps[]=["$stage/old-$d","$root/$d"];
     }
     if(is_dir("$stage/$d")){
      if(!rename("$stage/$d","$root/$d"))throw new \Exception('Media failed');
      $swaps[]=["$root/$d","$stage/$d"];
     }
    }
    if(self::inventory($root)!==$m['media'])throw new \Exception('Files differ');
   });
  }catch(\Throwable $e){
   foreach(array_reverse($swaps) as [$from,$to])rename($from,$to);
   File::deleteDirectory($stage);throw $e;
  }
  File::deleteDirectory($stage);return self::state();
 }
}
