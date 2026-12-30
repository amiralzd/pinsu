<?php
namespace App\Modules\Team;
use Illuminate\Support\Facades\{DB,Hash,RateLimiter};
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
use App\Modules\Core\Registry;

trait Management {
 private const ALL=['admins.view','admins.create','admins.edit','admins.delete','roles.view','roles.create','roles.edit','roles.delete','history.view','finance.view','settings.view'];
 private function permissions($account):array {
  if((int)$account->id===1)return self::ALL;
  return json_decode(DB::table('kv_roles')->where('id',$account->role_id)->value('abilities')??'[]',true);
 }
 private function invalid(string $message):never {
  throw ValidationException::withMessages(['form'=>$message]);
 }
 private function snapshot():array {
  $me=DB::table('kv_admin_access')->find($this->uid);
  $can=$this->permissions($me);
  $view=fn($p)=>in_array($p.'.view',$can,true);
  $members=DB::table('kv_admin_access')->select('id','display','username','role_id','active','last_login','expires')->selectRaw('case when password is null then 0 else 1 end as ready');
  if(!$view('admins'))$members->where('id',$this->uid);
  $roles=DB::table('kv_roles')->orderBy('id')->get()->map(fn($r)=>['id'=>$r->id,'name'=>$r->name,'abilities'=>$view('roles')?json_decode($r->abilities):[]]);
  if(!$view('admins')&&!$view('roles'))$roles=$roles->where('id',$me->role_id)->values();
  return ['uid'=>$this->uid,'can'=>$can,'members'=>$members->orderBy('id')->get(),'roles'=>$roles,
   'history'=>$view('history')?DB::table('kv_team_history')->latest('id')->limit(100)->get():[],
   'settings'=>$view('settings')?app(Registry::class)->snapshot()['settings']:null,
   'finance'=>$view('finance')?['demo'=>true,'amount'=>63500000]:null,'csrf'=>csrf_token(),'demo'=>false];
 }
 public function team(){
  if(!$this->current())return redirect('/admin/login');
  return response()->view('team04.index',['data'=>$this->snapshot()]);
 }
 public function save(Request $r){
  return DB::transaction(function()use($r){
   $users=DB::table('kv_admin_access');$roles=DB::table('kv_roles');
   (clone $users)->where('id',1)->lockForUpdate()->first();
   abort_unless($this->current(),401);
   $me=(clone $users)->find($this->uid);
   $can=$this->permissions($me);
   $op=$r->input('op');
   if($op==='credentials'||$op==='invite'){
    $current=$r->input('current_password');
    $lim='kvlocal-credentials-'.$this->uid;
    if(RateLimiter::tooManyAttempts($lim,6))$this->invalid('لطفاً پنج دقیقه بعد دوباره تلاش کنید.');
    if(!is_string($current)||strlen($current)>72||str_contains($current,"\0")||!Hash::check($current,$me->password)){
     RateLimiter::hit($lim,300);$this->invalid('رمز فعلی خودتان صحیح نیست.');
    }
    RateLimiter::clear($lim);
    $pass=$r->input('password')??'';
    $new=$r->input('username');
    if(!is_string($new)||!preg_match('/^[a-zA-Z0-9._-]{3,40}$/D',$new))$this->invalid('نام کاربری انگلیسی ۳ تا ۴۰ نویسه باشد.');
    if(!is_string($pass)||($pass!==''&&(mb_strlen($pass)<5||strlen($pass)>72||str_contains($pass,"\0"))))$this->invalid('رمز جدید حداقل ۵ نویسه و حداکثر ۷۲ بایت باشد.');
    if($pass!==($r->input('password_confirmation')??''))$this->invalid('تکرار رمز جدید یکسان نیست.');
    if($op==='invite'&&$pass==='')$this->invalid('رمز مدیر جدید را وارد کنید.');
    if($op==='credentials'){
     $id=$r->integer('id');abort_unless($this->uid===1||$this->uid===$id,403);
     $old=(clone $users)->where('id',$id)->lockForUpdate()->first();abort_unless($old,404);
     if((clone $users)->where('id','<>',$id)->whereRaw('LOWER(username)=?',[strtolower($new)])->exists())$this->invalid('نام کاربری تکراری است.');
     if(!$old->password&&$pass==='')$this->invalid('رمز عبور این مدیر را تعیین کنید.');
     if($new===$old->username&&$pass==='')$this->invalid('یک نام کاربری یا رمز جدید وارد کنید.');
     $change=['username'=>$new,'revision'=>$old->revision+1,'ticket'=>null,'expires'=>0];
     if($pass!=='')$change['password']=Hash::make($pass);
     (clone $users)->where('id',$id)->update($change);
     DB::table('kv_admin_devices')->where('admin_id',$id)->delete();
     DB::table('kv_team_history')->insert(['actor'=>$me->username,'target'=>$new,'operation'=>'credentials','stamp'=>time()]);
     if($this->uid===$id){
      $r->session()->invalidate();$r->session()->regenerateToken();
      return response()->json(['url'=>'/admin/login']);
     }
     return response()->json(['data'=>$this->snapshot()]);
    }
   }
   $map=['invite'=>'admins.create','update'=>'admins.edit','toggle'=>'admins.edit','remove'=>'admins.delete','newRole'=>'roles.create','editRole'=>'roles.edit','delRole'=>'roles.delete'];
   abort_unless(is_string($op)&&isset($map[$op])&&in_array($map[$op],$can,true),403);
   $id=$r->integer('id');$ticket=null;
   $name=trim(is_string($r->name)?$r->name:'');
   if(in_array($op,['invite','update','newRole','editRole'])&&(!preg_match('/^[\pL\pN ._\x{200c}-]{2,60}$/uD',$name)||$name==='مدیر اصلی'))$this->invalid('نام معتبر بین ۲ تا ۶۰ نویسه وارد کنید.');
   if(str_starts_with($map[$op],'roles.')){
    if($op!=='newRole'){
     $role=(clone $roles)->find($id);
     abort_unless($role&&$id!=$me->role_id&&!array_diff(json_decode($role->abilities),$can),403);
    }
    if($op==='delRole'){
     if((clone $users)->where('role_id',$id)->exists())$this->invalid('ابتدا نقش مدیران وابسته را تغییر دهید.');
     $target=$role->name;$roles->where('id',$id)->delete();
    }else{
     $rights=$r->input('abilities');
     if(!is_array($rights)||!$rights||array_filter($rights,fn($p)=>!is_string($p)||!in_array($p,$can,true)))$this->invalid('حداقل یک مجوز معتبر از سطح دسترسی خودتان انتخاب کنید.');
     foreach(['roles','admins'] as $g)if(array_intersect($rights,["$g.create","$g.edit","$g.delete"])&&!in_array("$g.view",$rights))$this->invalid('برای تغییرات، مجوز مشاهده را نیز فعال کنید.');
     if((clone $roles)->where('name',$name)->when($op==='editRole',fn($q)=>$q->where('id','<>',$id))->exists())$this->invalid('این نام نقش قبلاً ثبت شده است.');
     $row=['name'=>$name,'abilities'=>json_encode(array_values(array_unique($rights)))];$target=$name;
     if($op==='newRole')$roles->insert($row);
     else{
      $roles->where('id',$id)->update($row);
      $ids=(clone $users)->where('role_id',$id)->pluck('id');
      DB::table('kv_admin_devices')->whereIn('admin_id',$ids)->delete();
      (clone $users)->whereIn('id',$ids)->increment('revision',1,['ticket'=>null,'expires'=>0]);
     }
    }
   }else{
    if($op!=='invite'){
     $user=(clone $users)->find($id);
     abort_unless($user&&$id>1&&$id!==$this->uid&&!array_diff($this->permissions($user),$can),403);
     $target=$user->username;
    }
    if(in_array($op,['invite','update'])){
     $role=(clone $roles)->find($r->integer('role_id'));
     abort_unless($role&&!array_diff(json_decode($role->abilities),$can),403);
     $row=['display'=>$name,'role_id'=>$role->id];
    }
    if($op==='invite'){
     $target=$r->input('username');
     if(!is_string($target)||!preg_match('/^[a-zA-Z0-9._-]{3,40}$/D',$target))$this->invalid('نام کاربری انگلیسی ۳ تا ۴۰ نویسه باشد.');
     if((clone $users)->whereRaw('LOWER(username)=?',[strtolower($target)])->exists())$this->invalid('نام کاربری تکراری است.');
     $id=$users->insertGetId($row+['username'=>$target,'password'=>Hash::make($pass),'active'=>true]);
    }else{
     DB::table('kv_admin_devices')->where('admin_id',$id)->delete();
     $q=$users->where('id',$id);
     if($op==='remove')$q->delete();
     else{
      if($op==='update'&&$user->role_id!=$row['role_id'])$row+=['ticket'=>null,'expires'=>0];
      if($op==='toggle')$row=['active'=>!$user->active,'ticket'=>null,'expires'=>0];
      $q->update($row+['revision'=>$user->revision+1]);
      if($this->uid===1&&$op==='toggle'&&!$user->active&&!$user->password)$op='reactivate';
     }
    }
   }
   DB::table('kv_team_history')->insert(['actor'=>$me->username,'target'=>$target,'operation'=>$op,'stamp'=>time()]);
   return response()->json(['data'=>$this->snapshot(),'ticket'=>$ticket,'target'=>$target]);
  });
 }
}