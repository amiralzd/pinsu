<?php
namespace App\Modules\Live;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\People\Member;
use App\Modules\Directory\Listings;
final class Desk{
 function index(Request $r){
  $u=(new \App\Modules\Tickets\Desk)->actor($r);
  if(!$u)return redirect('/admin/login');
  abort_unless($u->id==1,403);
  $rows=[];
  foreach(Listings::rows() as $x){
   $a=$x['info']['lat']??null;$b=$x['info']['lng']??null;
   $rows[]=array_intersect_key($x,array_flip(['id','name','region','type','live','state']))+[
    'geo'=>is_numeric($a)&&is_numeric($b)&&abs($a)<=90&&abs($b)<=180&&($a!=0||$b!=0),
    'image'=>(bool)array_diff($x['media'],['certificates'])];
  }
  $state=compact('rows')+['demo'=>false];
  return response()->view('live29.index',compact('state'))->header('Cache-Control','private, no-store');
 }
 function handle($r,$next){
  $res=$next($r);
  if($r->isMethod('get')&&$res->getStatusCode()===200&&str_contains((string)$res->headers->get('Content-Type'),'text/html')){
   if($r->is('admin/bridge')){
    $h=str_replace("if(!token)return {...base,status:","if(!token&&script==='app-b29.js'&&text.includes('window.reserve29=')){const n=JSON.parse(text.split('window.reserve29=')[1].split(';')[0]).length;return {...base,n,status:n?'ok':'empty',sign:'تقویم‌های فعال برای رزرو آنلاین'}}\n if(!token)return {...base,status:",$res->getContent());
    return $res->setContent($h);
   }
   if($r->is('admin')&&str_contains($h=$res->getContent(),'دادهٔ نمونه')&&str_contains($h,'id="kv-dashboard"')&&($pos=strpos($h,'<kv-admin-nav '))!==false){
    $root=(\App\Modules\Identity\Identity::actor()->id??null)==1;
    $counts=[];$latest=null;
    if($root){
     $counts=['live'=>['منتشرشده',count(Listings::rows('public'))],'directory'=>['در انتظار بررسی',DB::table('kv_listings')->where('state','pending')->count()],'people'=>['حساب‌های فعال',DB::table('kv_people')->where('status','active')->count()],'reservations'=>['کل نوبت‌ها',DB::table('kv_reservations')->count()]];
     $latest=DB::table('kv_listings')->orderByDesc('stamp')->limit(6)->get(['name','state']);
    }
    $body=view('live29.home',compact('root','counts','latest'))->render();
    $style=file_get_contents(resource_path('views/live29/style.css')).file_get_contents(resource_path('views/adminnav/layout.css'));
    return $res->setContent('<!doctype html><html dir="rtl" lang="fa"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>پیشخوان مدیریت</title><style>'.$style.'</style><body data-kvnav="home">'.$body.'<script src="/assets/lucide.js"></script>'.substr($h,$pos));
   }
  }
  if(!$r->isMethod('get')||$r->is('admin','admin/*')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if(!preg_match('~assets/app-b(19|20|23)\.js~',$h))return $res;
  $h=preg_replace('~<small>نسخه نمایشی [^<]*رزرو، پرداخت و ارسال اطلاعات واقعی انجام نمی‌شود.</small>~u','<small>راهنمای محلی کسب‌وکارها</small>',$h);
  if($r->is('account'))$h=str_replace('حساب آزمایشی','حساب کاربری',$h);
  if($r->is('terms')){
   $h=str_replace('شرایط نسخه نمایشی','شرایط استفاده',$h);
   $h=preg_replace('~<p>برای آزمون از اطلاعات ساختگی استفاده کنید[^<]*</p>~u','<p>اطلاعات حساب و درخواست‌ها در سامانه ثبت می‌شوند.</p>',$h);
  }
  if($r->is('login'))$h=preg_replace('~<p>فرم آزمایشی است[^<]*</p><form[^>]*id="demoForm"[^>]*>.*?</form>~su','<p role="status">در حال بارگذاری فرم ورود…</p>',$h);
  $lib=[];$enabled=[];
  if(preg_match('~<script>window\.kv10=(.*?);</script>~s',$h,$m)){
   $ids=array_column(json_decode($m[1],true)['public']??[],'id');
   foreach(DB::table('kv_calendars')->whereIntegerInRaw('listing',$ids)->pluck('settings','listing') as $id=>$json)
    if(json_decode($json,true)['enabled']??false)$enabled[]=(int)$id;
  }
  if($u=Member::user())foreach(DB::table('kv_library29')->where('person',$u->id)->get() as $row)
   $lib[$row->scope]=['rev'=>$row->rev,'ids'=>json_decode($row->items,true)];
  $h=str_replace(['assets/app-b19.js','assets/app-b20.js','assets/app-b23.js'],'assets/app-b29.js',$h);
  $h=preg_replace('~<script[^>]*src="[^"]*assets/data\.js[^"]*"[^>]*></script>~i',"",$h);
  $res->setContent(str_replace('</head>','<script>window.reserve29='.json_encode($enabled).';window.lib29='.json_encode((object)$lib,JSON_HEX_TAG).';</script></head>',$h));
  $res->headers->set('Cache-Control','private, no-store');
  return $res;
 }
 function save(Request $r){
  $v=$r->validate(['scope'=>['required','regex:/^(fav|compare-[0-9]{1,9})$/D'],'rev'=>'required|integer|min:0','ids'=>'present|array|max:1000','ids.*'=>'integer|distinct|min:1']);
  return DB::transaction(function()use($v){
   $u=Member::user(true);abort_unless($u,401);
   $key=['person'=>$u->id,'scope'=>$v['scope']];
   $old=DB::table('kv_library29')->where($key)->first();
   abort_if(($old->rev??0)!=(int)$v['rev'],409);
   $ids=array_values(array_map('intval',$v['ids']));
   $cmp=$v['scope']!=='fav';
   abort_if($cmp&&count($ids)>3,422);
   $valid=[];
   foreach(Listings::rows('public') as $x)if(!$cmp||$x['city']==='c'.substr($v['scope'],8))$valid[]=$x['id'];
   abort_if(array_diff($ids,$valid),422);
   $rev=$v['rev']+1;
   DB::table('kv_library29')->updateOrInsert($key,['items'=>json_encode($ids),'rev'=>$rev]);
   return response()->json(compact('rev'));
  });
 }
}
