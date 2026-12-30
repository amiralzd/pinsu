<?php
namespace App\Modules\Release;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Modules\People\Member;
use App\Modules\Payments\Gateway;
use App\Modules\Health\Vault;
final class Portal{
 static function checks(){
  $mode=Gateway::mode();
  $on=DB::table('kv_payment_switch')->where('id',1)->value('enabled');
  try{$sms=\App\Modules\Sms\Engine::get();}catch(\Throwable){$sms=[];}
  $last=Vault::state()['items'][0]??null;
  $backup=false;
  if($last&&!isset($last['bad'])&&$last['time']>time()-86400){
   try{Vault::check($last['id']);$backup=true;}catch(\Throwable){}
  }
  $routes=collect(app('router')->getRoutes()->getRoutes())->map(fn($r)=>$r->uri())->all();
  $access=DB::table('kv_admin_access')->where('id',1)->where('active',true)->first();
  $rows=[
   ['B30','مسیرهای حساب و مالک',!array_diff(['account','owner/reservations','account/tours','owner/tickets','account/payments','account/subscriptions'],$routes),'دسترسی به پنل شخصی، رزروها، تور و تمدید','people'],
   ['B31','موقعیت کسب‌وکارها',false,'','live'],
   ['B32','درگاه اشتراک',$on&&$mode==='live'&&Gateway::ready($mode),'حالت تنظیم‌شده‌ٔ درگاه  •  '.$mode.'  •  '.($on?'فعال':'متوقف').'  •  تراکنش بانکی بررسی نشده','payments'],
   ['B32','ارسال پیامک',!empty($sms['live'])&&!empty($sms['otpOn'])&&!empty($sms['key'])&&!empty($sms['sender']),'تنظیمات سرویس و کد ورود، بدون ارسال آزمایشی','sms'],
   ['B32','پرداخت‌های بلاتکلیف',true,'','payments'],
   ['B33','شاخص‌های پایگاه داده',true,'ایندکس‌های جست‌وجو، حساب و رزرو','analytics'],
   ['B34','مدیر اصلی',!empty($access->password)&&!empty($access->username),'حساب مدیر اصلی و وجود رمز ورود • قدرت رمز جداگانه بررسی شود','security'],
   ['B34','نسخهٔ پشتیبان محتوا',$backup,'اعتبار فایل‌ها و سازگاری جدول‌های آخرین نسخه در ۲۴ ساعت گذشته','backups'],
   ['B35','محیط انتشار',app()->environment('production')&&!config('app.debug')&&str_starts_with(config('app.url'),'https://'),'محیط فعلی  •  '.app()->environment().'  •  تأیید نهایی با آزمون مقصد','health']
  ];
  $shops=\App\Modules\Directory\Listings::rows('public');$missing=0;
  foreach($shops as $x){
   $a=$x['info']['lat']??null;$b=$x['info']['lng']??null;
   if(!is_numeric($a)||!is_numeric($b)||abs($a)>85||abs($b)>180||(!$a&&!$b))$missing++;
  }
  $rows[1][2]=count($shops)>0&&!$missing;
  $rows[1][3]=count($shops).' مجموعهٔ عمومی، '.$missing.' مورد بدون مختصات قابل نمایش';
  $n=DB::table('kv_payments')->whereIn('state',['starting','pending','unknown','verifying','uncertain','review'])->where('updated','<',time()-1800)->count();
  $rows[4][2]=!$n;$rows[4][3]=$n.' پرداخت باز با عمر بیشتر از ۳۰ دقیقه';
  foreach(['listings'=>['state','expires'],'reservations'=>['person','state','starts'],'payments'=>['person','updated'],'tickets'=>['person','stamp'],'reviews'=>['listing','status']] as $t=>$cols)if(!\Illuminate\Support\Facades\Schema::hasIndex('kv_'.$t,$cols))$rows[5][2]=false;
  return $rows;
 }
 function panel(Request $r){
  $a=(new \App\Modules\Tickets\Desk)->actor($r);
  if(!$a)return redirect('/admin/login');
  abort_unless($a->id==1,403);
  $state=['demo'=>false,'tab'=>'release','checks'=>self::checks(),'now'=>time()];
  return response()->view('release35.index',compact('state'));
 }
 private function account($u,$owner){
  $scope=DB::table('kv_reservations as r')->join('kv_listings as l','l.id','=','r.listing')->where($owner?'l.person':'r.person',$u->id);
  $future=$scope->whereIn('r.state',['pending','confirmed'])->where('r.ends','>',time());
  return [
   'upcoming'=>(clone $future)->count(),
   'waiting'=>(clone $future)->where('r.state','pending')->count(),
   'next'=>$future->orderBy('r.starts')->limit(4)->get(['r.service','l.name','r.starts','r.state','r.price']),
   'payments'=>DB::table('kv_payments')->where('person',$u->id)->orderByDesc('updated')->limit(4)->get(['name','state','amount','mode','updated']),
   'tickets'=>DB::table('kv_tickets')->where('person',$u->id)->where('status','!=','closed')->count(),
   'reason'=>$u->reason];
 }
 public function handle($r,$next){
  if($r->isMethod('post')&&$r->is('member/action')&&$r->input('op')==='start'){
   $key='start35:'.$r->ip();
   if(\Illuminate\Support\Facades\RateLimiter::tooManyAttempts($key,25))abort(429);
   \Illuminate\Support\Facades\RateLimiter::hit($key,300);
  }
  if($r->isMethod('post')&&$r->is('admin/access')&&$r->input('action')==='login'){
   $key='admin35:'.$r->ip();
   if(\Illuminate\Support\Facades\RateLimiter::tooManyAttempts($key,12))abort(429);
   \Illuminate\Support\Facades\RateLimiter::hit($key,60);
  }
  $res=$next($r);
  if(!$res->headers->has('Content-Security-Policy'))$res->headers->set('Content-Security-Policy',"frame-ancestors 'none'; base-uri 'self'; object-src 'none'");
  if($r->is('account','account/*','owner/*','member/*','cart','checkout','login','reserve/*'))$res->headers->set('X-Robots-Tag','noindex, nofollow');
  foreach(['X-Content-Type-Options'=>'nosniff','X-Frame-Options'=>'DENY','Referrer-Policy'=>'strict-origin-when-cross-origin','Permissions-Policy'=>'camera=(), microphone=(), geolocation=(self)'] as $k=>$value)if(!$res->headers->has($k))$res->headers->set($k,$value);
  if($r->is('admin','admin/*','member/*','account','account/*','owner/*','cart','checkout','login','reserve/*'))$res->headers->set('Cache-Control','private, no-store');
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->is('reserve/*')&&str_contains($h,'const a={...req,op:x?')){
   $h=str_replace("find('#order button').disabled=!t","find('#order button').disabled=!t;if(find('#add35'))find('#add35').disabled=!t",$h);
   $h=str_replace(' f.onsubmit=e=>{',file_get_contents(resource_path('views/release35/add.js'))."\n f.onsubmit=e=>{",$h);
   $res->setContent($h);
  }
  if($r->is('admin/bridge'))return $res->setContent(str_replace("script==='app-b29.js'","script==='app-b35.js'",$h));
  if(!str_contains($h,'assets/app-b29.js'))return $res;
  $data=['count'=>0];

  if($r->is('login')&&app()->environment('local')){
   try{$cfg=\App\Modules\Sms\Engine::get();$data['testOTP']=empty($cfg['live'])||empty($cfg['otpOn']);}catch(\Throwable){}
  }
  if(!$res->headers->has('Link'))$res->headers->set('Link','</assets/Vazir.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin');
  if($u=Member::user()){
   $data['count']=DB::table('kv_cart35')->where('person',$u->id)->count();
   if($r->is('cart','checkout'))$data['basket']=Basket::rows($u->id);
   if($r->is('account'))$data+=$this->account($u,$u->role==='owner'&&$r->query('panel')==='owner');
  }
  $h=str_replace('assets/app-b29.js','assets/app-b35.js',$h);
  $h=str_replace('</head>','<link rel="stylesheet" href="/assets/portal35.css"><script>window.p35='.json_encode($data,JSON_THROW_ON_ERROR|JSON_HEX_TAG|JSON_UNESCAPED_UNICODE).';</script></head>',$h);
  return $res->setContent($h);
 }
}
