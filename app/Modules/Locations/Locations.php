<?php
namespace App\Modules\Locations;
use App\Modules\Identity\Identity;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
final class Locations {
 public static function seed():void{
  $t=DB::table('kv_locations');if($t->exists())return;
  $s=file_get_contents(base_path('tools/kaavina08/seed.json'));
  json_decode($s,true,512,JSON_THROW_ON_ERROR);
  $t->insert(['id'=>1,'revision'=>1,'payload'=>$s]);
 }
 public static function data($lock=false):array{
  $q=DB::table('kv_locations');if($lock)$q->lockForUpdate();
  $r=$q->find(1);return json_decode($r->payload,true,512,JSON_THROW_ON_ERROR)+['version'=>$r->revision];
 }
 public function page(){
  $a=Identity::actor();if($a===null)return redirect('/admin/login');abort_unless($a,403);
  return response()->view('locations08.index',['state'=>self::data()+['edit'=>$a->id==1,'csrf'=>csrf_token(),'demo'=>false]])->header('Cache-Control','private, no-store');
 }
 private function fail($msg):never{throw ValidationException::withMessages(['place'=>$msg]);}
 public function save(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $a=Identity::actor();abort_unless($a&&$a->id==1,403);
   $s=self::data(true);$ver=$s['version'];unset($s['version']);
   if($ver!==$r->integer('version'))return response()->json(['error'=>'فهرست تغییر کرده است. صفحه را تازه کنید.'],409);
   $rows=array_column($s['rows'],null,'id');
   $v=$r->validate(['op'=>'required|in:save,delete','id'=>'nullable|string|max:20','kind'=>'required|in:p,c,d']);
   $id=$v['id']??'';$kind=$v['kind'];$old=$rows[$id]??null;
   if(($id&&(!$old||$id[0]!==$kind))||($v['op']==='delete'&&!$old))$this->fail('مورد پیدا نشد.');
   if($v['op']==='delete'){
    foreach($rows as $item)if($item['p']===$id)$this->fail('ابتدا زیرمجموعه‌ها را منتقل یا حذف کنید.');
    $name=$old['n'];unset($rows[$id]);$id=$old['p'];$event='حذف موقعیت';
   }else{
    $d=$r->validate(['n'=>['required','string','max:70','regex:/^[\pL\pN\pM \x{200C}،.()_-]+$/uD'],'p'=>'nullable|string|max:20','on'=>'required|boolean','star'=>'required|boolean','primary'=>'required|boolean','o'=>'required|integer|min:0|max:9999','x'=>'nullable|numeric|between:43,64','y'=>'nullable|numeric|between:24,41']);
    $name=trim($d['n']);$p=$d['p']??'';$x=$d['x']??null;$y=$d['y']??null;
    if(($x===null)!==($y===null)||($kind!=='d'&&$x===null))$this->fail('طول و عرض جغرافیایی را با هم وارد کنید.');
    if($kind==='p'?$p!=='':(!isset($rows[$p])||$p[0]!==($kind==='c'?'p':'c')))$this->fail('والد معتبر نیست.');
    $norm=fn($n)=>preg_replace('/[\s\x{200C}]+/u','',strtr($n,['ك'=>'ک','ي'=>'ی']));
    if(!$norm($name))$this->fail('نام را کامل کنید.');
    foreach($rows as $k=>$item)if($id!==$k&&$item['p']===$p&&$norm($item['n'])===$norm($name))$this->fail('این نام در همین محدوده ثبت شده است.');
    if(!$old){
     if($s['next']>=9999)$this->fail('ظرفیت شناسه‌های نسخه فعلی تکمیل شده است.');
     $id=$kind.($s['next']++);
    }
    $rows[$id]=['id'=>$id,'p'=>$p,'n'=>$name,'org'=>$old['org']??'','x'=>$x===null?null:(float)$x,'y'=>$y===null?null:(float)$y,'on'=>(bool)$d['on'],'star'=>(bool)$d['star'],'o'=>(int)$d['o']];
    if($kind==='c'&&$d['primary'])$s['default']=$id;
    $event=$old?'ویرایش موقعیت':'افزودن موقعیت';
   }
   $city=$rows[$s['default']]??null;
   if(!$city||!$city['on']||!$rows[$city['p']]['on'])$this->fail('ابتدا شهر فعال دیگری را پیش‌فرض کنید.');
   $s['rows']=array_values($rows);
   DB::table('kv_locations')->where('id',1)->update(['revision'=>$ver+1,'payload'=>json_encode($s,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)]);
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>$event,'target'=>$name,'stamp'=>time()]);
   return response()->json($s+['version'=>$ver+1,'selected'=>$id]);
  });
 }
}
