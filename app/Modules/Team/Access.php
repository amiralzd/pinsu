<?php
namespace App\Modules\Team;


use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Hash};
use App\Modules\Admin\Dashboard;
use App\Modules\Core\Registry;

final class Access {
 use Management;
 private int $uid=1;
 private function fp():string {return hash('sha256',session()->getId());}
 private function live(){
  return DB::table('kv_admin_devices')->where('seen','>',time()-1800)->where('started','>',time()-28800);
 }
 private function current(){
  if(!session('kv04'))return null;
  $q=$this->live()->where('fingerprint',$this->fp());
  $row=$q->first();
  if($row){
   $this->uid=(int)$row->admin_id;
   if(!DB::table('kv_admin_access')->where('id',$this->uid)->where('active',true)->exists())return null;
  }
  if($row)$q->update(['seen'=>time()]);
  return $row;
 }
 private function browser():string {
  $ua=request()->userAgent()??'';
  foreach(['Edg'=>'Edge','Firefox'=>'Firefox','Chrome'=>'Chrome','Safari'=>'Safari'] as $s=>$b)if(str_contains($ua,$s))return $b;
  return 'Browser';
 }
 private function log(string $event):void {
  DB::table('kv_admin_log')->insert(['admin_id'=>$this->uid,'browser'=>$this->browser(),'stamp'=>time(),'event'=>$event]);
 }
 private function page($mode,$info=[]){
  return response()->view('team04.auth',['info'=>['mode'=>$mode,'csrf'=>csrf_token(),'demo'=>false]+$info]);
 }
 public function panel(Request $r,Registry $registry){
  if(!$this->current())return redirect('/admin/login');
  if($this->uid!==1)return redirect('/admin/team');
  $response=(new Dashboard)->dashboard($r,$registry);
  $html=$response->getContent();
  $html=str_replace("if(a==='profile')return openBox","if(a==='profile'){location.href='/admin/security';return}if(false)return openBox",$html);
  $html=str_replace('<time></time>','<time></time><a href="/admin/team" title="مدیران و نقش‌ها" aria-label="مدیران و نقش‌ها" style="color:var(--ac);display:flex"><i data-lucide="users-round"></i></a><a href="/admin/security" aria-label="امنیت و خروج" title="امنیت و خروج" style="color:var(--ac);display:flex"><i data-lucide="shield-check"></i></a>',$html);
  $html=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="مدیران و نقش‌ها" onclick="location.href=\'/admin/team\'"><i data-lucide="users-round"></i><span>مدیران و نقش‌ها</span></button>',$html);
  return $response->setContent($html);
 }
 public function security(){
  if(!($me=$this->current()))return redirect('/admin/login');
  return $this->page('security',['user'=>DB::table('kv_admin_access')->where('id',$this->uid)->value('username'),
    'current'=>$me->id,'sessions'=>$this->live()->where('admin_id',$this->uid)->orderByDesc('seen')->get(['id','browser','seen']),
    'logs'=>DB::table('kv_admin_log')->where('admin_id',$this->uid)->orderByDesc('id')->limit(20)->get(['browser','stamp','event'])]);
 }
 public function join(){return redirect('/admin/login');}
 public function login(){
  return $this->current()?redirect('/admin'):$this->page('login');
 }
 private function fail(){
  $this->log('failed');
  return response()->json(['error'=>'نام کاربری یا رمز عبور صحیح نیست.'],422);
 }
 public function submit(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $action=$r->input('action');
   $devices=DB::table('kv_admin_devices');
   $s=$r->session();
   if($me=$this->current()){
    if($action==='logout'){
     $devices->where('id',$me->id)->delete();$this->log('logout');
     $s->invalidate();$s->regenerateToken();
     return response()->json(['url'=>'/admin/login']);
    }
    if($action==='revoke'){
     $devices->where('admin_id',$this->uid)->where('id','<>',$me->id)->where('id',$r->integer('id'))->delete();$this->log('revoke');
     return response()->json(['url'=>'/admin/security']);
    }
    return response()->json(['url'=>'/admin']);
   }

   $val=fn($key)=>is_string($r->input($key))?$r->input($key):'';
   $user=trim($val('username'));$pass=$val('password');
   abort_unless($action==='login',422);
   $id=(int)DB::table('kv_admin_access')->where('username',$user)->value('id');
   $recent=DB::table('kv_admin_log')->where('stamp','>',time()-300)->where('event','failed');
   if((clone $recent)->where('admin_id',$id)->count()>=8||$recent->count()>=40)
    return response()->json(['error'=>'تعداد تلاش‌ها زیاد است. پنج دقیقه بعد دوباره امتحان کنید.'],429);
   $this->uid=$id;
   $admin=DB::table('kv_admin_access')->where('id',$id);
   $row=(clone $admin)->lockForUpdate()->first();
   if(!$row||!$row->active||!$row->password||!$user||strlen($pass)>72||str_contains($pass,"\0")||!Hash::check($pass,$row->password)||!hash_equals($row->username,$user))return $this->fail();
   $admin->update(['last_login'=>time()]);
   $s->invalidate();$s->regenerateToken();$s->put('kv04',true);
   DB::table('kv_admin_devices')->where('seen','<=',time()-1800)->orWhere('started','<=',time()-28800)->delete();
   DB::table('kv_admin_devices')->insert(['admin_id'=>$id,'fingerprint'=>$this->fp(),'started'=>time(),'seen'=>time(),'browser'=>$this->browser()]);
   $this->log('login');
   return response()->json(['url'=>'/admin']);
  });
 }
}