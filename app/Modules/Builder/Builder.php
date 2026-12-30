<?php
namespace App\Modules\Builder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Modules\Identity\Identity;
use Illuminate\Validation\ValidationException;

final class Builder {
 private const BASE=['atlas','groups','sponsor','picks','show','owner','mag','trust','end'];
 private function state($actor):array{
  $q=DB::table('kv_builder_versions');
  $row=(clone $q)->latest('id')->first();
  return ['value'=>$row?json_decode($row->payload,true):null,'version'=>$row?->id??0,
   'published'=>(int)(clone $q)->where('kind','publish')->max('id'),
   'history'=>$q->latest('id')->limit(15)->get(['id','actor','stamp','kind']),
   'edit'=>$actor->id==1,'demo'=>false,'csrf'=>csrf_token(),'brand'=>config('app.name')];
 }
 public function page(){
  $a=Identity::actor();
  if($a===null)return redirect('/admin/login');
  abort_unless($a,403);
  return response()->view('builder06.index',['state'=>$this->state($a)]);
 }
 private function invalid():never {throw ValidationException::withMessages(['layout'=>'ساختار یا محتوای صفحه معتبر نیست.']);}
 private function layout(Request $r):array{
  $v=$r->validate(['value'=>'required|array:desktop,mobile,items,float','value.items'=>'required|array|min:9|max:12',
   'value.items.*'=>'array:title,desc,image,link','value.items.*.title'=>'nullable|string|max:85','value.items.*.desc'=>'nullable|string|max:200',
   'value.items.*.link'=>'nullable|string|max:450','value.items.*.image'=>'nullable|string|max:230000',
   'value.float'=>'required|array:desktop,mobile','value.float.desktop'=>'required|boolean','value.float.mobile'=>'required|boolean',
   'value.desktop'=>'required|array|list','value.mobile'=>'required|array|list',
   'value.*.unused'=>'prohibited',
   'value.desktop.*'=>'array:key,on,motion,count','value.mobile.*'=>'array:key,on,motion,count'])['value'];
  $keys=array_keys($v['items']);
  if(array_diff(self::BASE,$keys)||array_diff($keys,[...self::BASE,'banner1','banner2','banner3']))$this->invalid();
  foreach(['mobile','desktop'] as $mode){
   if(count($v[$mode])!==count($keys)||!array_filter($v[$mode],fn($s)=>!empty($s['on'])))$this->invalid();
   $seen=[];
   foreach($v[$mode] as $s){
    $key=$s['key']??null;
    if(!in_array($key,$keys,true)||isset($seen[$key])||!is_bool($s['on']??null)||!in_array($s['motion']??null,['none','up','fade','zoom','slide','reveal'],true)||!in_array($s['count']??null,[1,2,3,4],true))$this->invalid();
    $seen[$key]=1;
   }
  }
  foreach($v['items'] as $key=>$item){
   $item=array_replace(['title'=>'','desc'=>'','image'=>'','link'=>''],array_filter($item,fn($x)=>$x!==null));
   $link=$item['link'];
   if($link&&!preg_match('~^/(?!/)[a-zA-Z0-9._/?=&%#-]*$~D',$link)&&!(str_starts_with($link,'https://')&&filter_var($link,FILTER_VALIDATE_URL)))$this->invalid();
   if($item['image']&&(!preg_match('~^data:image/jpeg;base64,([A-Za-z0-9+/=]+)$~D',$item['image'],$m)||!($raw=base64_decode($m[1],true))||!($sz=@getimagesizefromstring($raw))||$sz[2]!==IMAGETYPE_JPEG||max($sz[0],$sz[1])>1600))$this->invalid();
   $v['items'][$key]=$item;
  }
  return $v;
 }
 public function save(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $a=Identity::actor();abort_unless($a&&$a->id==1,403);
   $q=DB::table('kv_builder_versions');
   if((int)(clone $q)->max('id')!==$r->integer('version'))return response()->json(['error'=>'نسخه تازه‌تری ثبت شده است. صفحه را بازخوانی کنید.'],409);
   $kind=$r->input('kind');abort_unless(in_array($kind,['draft','publish','restore'],true),422);
   if($kind==='restore'){
    $row=(clone $q)->find($r->integer('restore'));abort_unless($row,404);
    $payload=$row->payload;
   }else $payload=json_encode($this->layout($r),JSON_THROW_ON_ERROR|JSON_UNESCAPED_SLASHES);
   $id=$q->insertGetId(['payload'=>$payload,'actor'=>$a->username,'stamp'=>time(),'kind'=>$kind]);
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>$kind==='publish'?'انتشار صفحه اصلی':'پیش‌نویس صفحه اصلی','target'=>'#'.$id,'stamp'=>time()]);
   return response()->json($this->state($a));
  });
 }
}
