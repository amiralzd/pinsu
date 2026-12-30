<?php
namespace App\Modules\Access;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Hash};
use App\Modules\Admin\Dashboard;
use App\Modules\Core\Registry;

final class Access {
 private function fp():string {return hash('sha256',session()->getId());}
 private function live(){
  return DB::table('kv_admin_devices')->where('seen','>',time()-1800)->where('started','>',time()-28800);
 }
 private function current(){
  if(!session('kv03'))return null;
  $q=$this->live()->where('fingerprint',$this->fp());
  $row=$q->first();
  if($row)$q->update(['seen'=>time()]);
  return $row;
 }
 private function browser():string {
  $ua=request()->userAgent()??'';
  foreach(['Edg'=>'Edge','Firefox'=>'Firefox','Chrome'=>'Chrome','Safari'=>'Safari'] as $s=>$b)if(str_contains($ua,$s))return $b;
  return 'Browser';
 }
 private function log(string $event):void {
  DB::table('kv_admin_log')->insert(['browser'=>$this->browser(),'stamp'=>time(),'event'=>$event]);
 }
 private function page($mode,$info=[]){
  return response()->view('access03.page',['info'=>['mode'=>$mode,'csrf'=>csrf_token(),'demo'=>false]+$info]);
 }
 public function panel(Request $r,Registry $registry){
  if(!$this->current())return redirect('/admin/login');
  $response=(new Dashboard)->dashboard($r,$registry);
  $html=$response->getContent();
  $html=str_replace("if(a==='profile')return openBox","if(a==='profile'){location.href='/admin/security';return}if(false)return openBox",$html);
  $html=str_replace('<time></time>','<time></time><a href="/admin/security" aria-label="امنیت و خروج" title="امنیت و خروج" style="color:var(--ac);display:flex"><i data-lucide="shield-check"></i></a>',$html);
  return $response->setContent($html);
 }
 public function security(){
  if(!($me=$this->current()))return redirect('/admin/login');
  return $this->page('security',['user'=>DB::table('kv_admin_access')->where('id',1)->value('username'),
    'current'=>$me->id,'sessions'=>$this->live()->orderByDesc('seen')->get(['id','browser','seen']),
    'logs'=>DB::table('kv_admin_log')->orderByDesc('id')->limit(20)->get(['browser','stamp','event'])]);
 }
 public function login(){
  if($this->current())return redirect('/admin');
  return $this->page(DB::table('kv_admin_access')->where('id',1)->value('username')?'login':'setup');
 }
 private function fail(){
  $this->log('failed');
  return response()->json(['error'=>'اطلاعات معتبر نیست یا کد منقضی شده است. دوباره بررسی کنید.'],422);
 }
 public function submit(Request $r){
  return DB::transaction(function()use($r){
   $admin=DB::table('kv_admin_access')->where('id',1);
   $row=(clone $admin)->lockForUpdate()->first();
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
     $devices->where('id','<>',$me->id)->where('id',$r->integer('id'))->delete();$this->log('revoke');
     return response()->json(['url'=>'/admin/security']);
    }
    return response()->json(['url'=>'/admin']);
   }
   if(DB::table('kv_admin_log')->where('stamp','>',time()-300)->where('event','failed')->count()>=8)
    return response()->json(['error'=>'تعداد تلاش‌ها زیاد است. پنج دقیقه بعد دوباره امتحان کنید.'],429);
   $val=fn($key)=>is_string($r->input($key))?$r->input($key):'';
   $user=trim($val('username'));$pass=$val('password');
   if(in_array($action,['setup','recover','login'],true)){
    $enroll=$action!=='login';
    $pending=['until'=>time()+300,'rev'=>$row->revision,'enroll'=>$enroll];
    if($enroll){
     if((bool)$row->username!==($action==='recover') || !$row->ticket || $row->expires<=time() ||
       !hash_equals($row->ticket,hash('sha256',strtoupper(trim($val('ticket'))))))return $this->fail();
     if(!preg_match('/^[a-zA-Z0-9._-]{3,40}$/D',$user)||mb_strlen($pass)<12||strlen($pass)>72||str_contains($pass,"\0"))
      return response()->json(['error'=>'نام کاربری انگلیسی ۳ تا ۴۰ نویسه و رمز حداقل ۱۲ نویسه و حداکثر ۷۲ بایت باشد.'],422);
     $pending+=['hash'=>Hash::make($pass),'secret'=>base64_encode(random_bytes(20)),'user'=>$user,'ticket'=>$row->ticket];
     $pending['until']=min($row->expires,$pending['until']);
    }else{
     if(!$row->username||strlen($pass)>72||!Hash::check($pass,$row->password)||!hash_equals($row->username,$user))return $this->fail();
    }
    $s->regenerate(true);$s->put('challenge',$pending);
    return response()->json(['csrf'=>csrf_token(),'mode'=>'otp','key'=>$enroll?Otp::base32(base64_decode($pending['secret'])):null]);
   }
   $p=$s->get('challenge');
   if($action!=='otp'||!$p||$p['until']<=time()||$p['rev']!=$row->revision)return $this->fail();
   if($p['enroll']&&$p['ticket']!==$row->ticket)return $this->fail();
   $key=$p['enroll']?base64_decode($p['secret']):decrypt($row->secret);
   $step=Otp::check($key,$val('code'),$p['enroll']?0:$row->step);
   if(!$step)return $this->fail();
   if($p['enroll']){
    $admin->update(['username'=>$p['user'],'password'=>$p['hash'],'secret'=>encrypt($key),'ticket'=>null,'expires'=>0,'revision'=>$row->revision+1]);
    DB::table('kv_admin_devices')->delete();$this->log($row->username?'recover':'setup');
   }
   $admin->update(['step'=>$step]);
   $s->invalidate();$s->regenerateToken();$s->put('kv03',true);
   DB::table('kv_admin_devices')->where('seen','<=',time()-1800)->orWhere('started','<=',time()-28800)->delete();
   DB::table('kv_admin_devices')->insert(['fingerprint'=>$this->fp(),'started'=>time(),'seen'=>time(),'browser'=>$this->browser()]);
   $this->log('login');
   return response()->json(['url'=>'/admin']);
  });
 }
}
