<?php
namespace App\Modules\Identity;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Registry;
use Illuminate\Validation\ValidationException;

final class Identity {
 public static function defaults():array{
  return ['brand'=>app(Registry::class)->snapshot()['settings']['brand'],'tag'=>'کشف کن، انتخاب کن','primary'=>'#102649','accent'=>'#66edd6','surface'=>'#f5f8fb','font'=>'vaz','size'=>15,'weight'=>700,'radius'=>14,'card'=>20,'shadow'=>1,'speed'=>100,'phone'=>'','address'=>'','instagram'=>'','telegram'=>'','whatsapp'=>'','logo'=>'','favicon'=>'','custom'=>false];
 }
 public static function append(array $values,string $actor):void{
  DB::table('kv_identity_versions')->insert(['payload'=>json_encode($values,JSON_THROW_ON_ERROR),'stamp'=>time(),'actor'=>$actor]);
 }
 public static function actor(){
  if(!app()->environment('local')||!session('kv04'))return null;
  $d=DB::table('kv_admin_devices')->where('fingerprint',hash('sha256',session()->getId()))->where('seen','>',time()-1800)->where('started','>',time()-28800)->first();
  if(!$d)return null;
  $a=DB::table('kv_admin_access')->where('active',true)->find($d->admin_id);
  if(!$a)return null;
  if($a->id!=1&&!in_array('settings.view',json_decode(DB::table('kv_roles')->where('id',$a->role_id)->value('abilities')??'[]',true),true))return false;
  DB::table('kv_admin_devices')->where('id',$d->id)->update(['seen'=>time()]);
  return $a;
 }
 private function state($actor):array{
  $latest=DB::table('kv_identity_versions')->latest('id')->first();
  $defaults=self::defaults();
  $values=json_decode($latest->payload,true);
  $values['brand']=$defaults['brand'];
  return ['values'=>$values,'defaults'=>$defaults,'version'=>$latest->id,'history'=>DB::table('kv_identity_versions')->latest('id')->limit(12)->get(['id','actor','stamp']),'edit'=>$actor->id==1,'demo'=>false,'csrf'=>csrf_token()];
 }
 public function page(){
  $a=self::actor();
  if($a===null)return redirect('/admin/login');
  abort_unless($a,403);
  return response()->view('identity05.index',['state'=>$this->state($a)]);
 }
 private function validateData(Request $r):array{
  $rules=['brand'=>['required','string','max:60','regex:/^[\pL\pN\pM \x{200C}._-]+$/uD'],'tag'=>'nullable|string|max:90','address'=>'nullable|string|max:180','phone'=>['nullable','string','regex:/^\+?[0-9]{7,15}$/D'],'whatsapp'=>['nullable','string','regex:/^[1-9][0-9]{7,14}$/D'],
   'instagram'=>['nullable','string','regex:/^[a-zA-Z0-9_][a-zA-Z0-9_.]{0,29}$/D'],'telegram'=>['nullable','string','regex:/^[a-zA-Z0-9_]{5,32}$/D'],
   'font'=>'required|in:vaz,Tahoma,Arial','size'=>'required|integer|between:13,19','weight'=>'required|integer|in:400,700','radius'=>'required|integer|between:0,32','card'=>'required|integer|between:0,32','shadow'=>'required|integer|in:0,1,2','speed'=>'required|integer|in:0,60,100,150'];
  foreach(['primary','accent','surface'] as $k)$rules[$k]=['required','regex:/^#[0-9a-f]{6}$/iD'];
  foreach(['logo','favicon'] as $k)$rules[$k]='nullable|string|max:260000';
  $v=$r->validate($rules);
  foreach($rules as $k=>$rule)if(!isset($v[$k]))$v[$k]='';
  foreach(['logo','favicon'] as $k)if($v[$k]){
   if(!preg_match('~^data:image/png;base64,([A-Za-z0-9+/=]+)$~D',$v[$k],$m)||!($raw=base64_decode($m[1],true))||!($sz=@getimagesizefromstring($raw))||$sz[2]!==IMAGETYPE_PNG||max($sz[0],$sz[1])>512)throw ValidationException::withMessages([$k=>'تصویر معتبر نیست.']);
  }
  foreach(['size','weight','radius','card','shadow','speed'] as $k)$v[$k]=(int)$v[$k];
  $v['custom']=true;
  return $v;
 }
 public function save(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $a=self::actor();
   abort_unless($a&&$a->id==1,403);
   $q=DB::table('kv_identity_versions');
   if((int)(clone $q)->max('id')!==$r->integer('version'))return response()->json(['error'=>'نسخه جدیدتری ثبت شده است. صفحه را تازه کنید.'],409);
   if($r->filled('restore')){
    $old=$q->find($r->integer('restore'));abort_unless($old,404);
    $v=json_decode($old->payload,true);
   }else $v=$this->validateData($r);
   app(Registry::class)->change('brand',$v['brand']);
   self::append($v,$a->username);
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>isset($old)?'بازیابی هویت':'ذخیره هویت','target'=>$v['brand'],'stamp'=>time()]);
   return response()->json($this->state($a));
  });
 }
}
