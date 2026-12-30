<?php
namespace App\Modules\People;
use App\Modules\Identity\Identity;
use App\Modules\Locations\Locations;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
final class People {
 const NAME=['required','string','min:2','max:48','regex:/^[\pL\pM\pN .\x{200C}_()-]+$/uD'];
 const BIZ=['nullable','string','max:100','regex:/^[\pL\pM\pN .،+\x{200C}_()-]+$/uD'];
 public static function cities(){
  $rows=Locations::data()['rows'];$p=[];$list=[];
  foreach($rows as $x)if($x['on']&&!$x['p'])$p[$x['id']]=$x['n'];
  foreach($rows as $x)if($x['on']&&isset($p[$x['p']]))$list[$x['id']]=[$x['n'],$p[$x['p']]];
  return $list;
 }
 public static function record($id,$actor,$event){
  DB::table('kv_people_log')->insert(['person'=>$id,'actor'=>$actor,'event'=>$event,'stamp'=>time()]);
 }
 public static function fail($s):never{throw ValidationException::withMessages(['person'=>$s]);}
 private function rows(){return DB::table('kv_people')->orderByDesc('id')->get()->map(function($x){unset($x->epoch);return $x;});}
 public function page(){
  $a=Identity::actor();if($a===null)return redirect('/admin/login');abort_unless($a&&$a->id==1,403);
  return response()->view('people09.index',['state'=>['rows'=>$this->rows(),'cities'=>self::cities(),'csrf'=>csrf_token(),'demo'=>false]])->header('Cache-Control','private, no-store');
 }
 public function save(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $a=Identity::actor();abort_unless($a&&$a->id==1,403);
   $r->validate(['id'=>'nullable|integer|min:1','op'=>'required|in:save,history,revoke']);
   $id=$r->integer('id');$op=$r->input('op');
   $x=$id?DB::table('kv_people')->lockForUpdate()->find($id):null;
   if(($id||$op!=='save')&&!$x)self::fail('حساب پیدا نشد.');
   if($op==='history')return response()->json(['log'=>DB::table('kv_people_log')->where('person',$id)->orderByDesc('id')->limit(40)->get()]);
   if($x&&$x->version!==$r->integer('version'))return response()->json(['error'=>'اطلاعات تغییر کرده است. صفحه را تازه کنید.'],409);
   $event='خروج از همه دستگاه‌ها';
   if($op==='revoke')$v=['epoch'=>$x->epoch+1];
   else{
    $v=$r->validate(['name'=>self::NAME,'phone'=>['required','string','regex:/^09[0-9]{9}$/D'],'city'=>'present|nullable|string|max:20','role'=>'required|in:member,pending,owner,rejected','status'=>'required|in:active,suspended,archived','business'=>self::BIZ,'note'=>'nullable|string|max:1000','reason'=>'nullable|string|max:250']);
    if($v['city']&&$v['city']!==($x->city??null)&&!isset(self::cities()[$v['city']]))self::fail('شهر معتبر نیست.');
    if($v['role']!=='member'&&blank($v['business']??null))self::fail('نام کسب‌وکار لازم است.');
    if(($v['status']!=='active'||$v['role']==='rejected')&&blank($v['reason']??null))self::fail('دلیل تصمیم را وارد کنید.');
    if(DB::table('kv_people')->where('phone',$v['phone'])->where('id','<>',$id)->exists())self::fail('شماره موبایل قبلاً ثبت شده است.');
    if($v['role']==='member')$v['business']=null;
    $event='ایجاد حساب';
    if($x){
     $changes=[];
     foreach(['name'=>'نام','phone'=>'موبایل','city'=>'شهر','business'=>'کسب‌وکار','note'=>'یادداشت','reason'=>'دلیل'] as $k=>$label)if(($v[$k]??null)!==$x->$k)$changes[]=$label;
     if($v['role']!==$x->role)$changes[]=['member'=>'کاربر عادی','owner'=>'تأیید مالک','pending'=>'در انتظار بررسی','rejected'=>'رد مالکیت'][$v['role']];
     if($v['status']!==$x->status)$changes[]=['active'=>'فعال‌سازی','suspended'=>'تعلیق','archived'=>'بایگانی'][$v['status']];
     $event='ویرایش حساب'.($changes?' • '.implode('، ',$changes):'');
     if($v['phone']!==$x->phone||$v['status']!==$x->status)$v['epoch']=$x->epoch+1;
    }
   }
   if($x)DB::table('kv_people')->where('id',$id)->update($v+['version'=>$x->version+1]);
   else $id=DB::table('kv_people')->insertGetId($v+['joined'=>time()]);
   self::record($id,$a->username,$event);
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>'مدیریت کاربران','target'=>'#'.$id,'stamp'=>time()]);
   return response()->json(['rows'=>$this->rows(),'id'=>$id]);
  });
 }
}
