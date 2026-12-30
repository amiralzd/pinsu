<?php
namespace App\Modules\Directory;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Taxonomy\Taxonomy;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
final class Listings{
 private static function categories(){
  $all=Taxonomy::rows();$on=[];$cat=[];
  foreach($all as $x)if(!$x['parent']&&$x['enabled'])$on[$x['key']]=true;
  foreach($all as $x)if($x['enabled']&&isset($on[$x['parent']]))$cat[$x['key']]=$x['name'];
  return $cat;
 }
 private static function query(){
  return DB::table('kv_listings as l')->join('kv_people as u','l.person','=','u.id')
   ->select('l.id','l.version','l.name','l.city','l.person','l.category','l.stamp','l.state','l.tier','l.months','l.amount','l.receipt','l.payload','l.manifest','l.reason','l.note','l.history','l.published','l.expires','u.name as applicant','u.status as account','u.role','u.phone');
 }
 public static function rows($mode='admin',$id=null){
  $q=self::query();$list=[];
  if($mode==='public')$q->where('l.state','published')->where('u.status','active')->where('u.role','owner')->where('l.expires','>',time());
  if($mode==='mine')$q->where('l.person',$id);
  elseif($id)$q->where('l.id',$id);
  $items=$q->orderByDesc('l.stamp')->orderByDesc('l.id')->get();
  if(!$items->count())return [];
  $cats=self::categories();$cities=People::cities();
  foreach($items as $r){
   $data=json_decode($r->payload,true);$types=json_decode($r->manifest,true);
   $data['category']=$cats[$r->category]??$data['category'];$data['pos']=(int)substr($r->city,1);
   $region=$cities[$r->city]??null;
   $valid=$region&&isset($cats[$r->category])&&$r->account==='active';
   $live=$valid&&$r->state==='published'&&$r->role==='owner'&&$r->expires>time();
   if($mode==='public'&&!$live)continue;
   $row=['id'=>$r->id,'name'=>$r->name,'city'=>$r->city,'region'=>$region?implode('، ',$region):'شهر غیرفعال','category'=>$r->category,'type'=>$data['category'],'tier'=>$r->tier,'live'=>$live];
   $imgs=[];
   foreach($types as $i=>$type)if($type!=='certificates')$imgs[]='/listing/'.$r->id.'/image/'.$i.'?v='.$r->version;
   if($mode==='public'){
    $row+=['pics'=>$imgs,'info'=>array_intersect_key($data,array_flip(['summary','description','address','district','publicPhone','landline','services','specialty','website','instagram','openDays','lat','lng']))];
    $row['hours']=[];
    foreach(['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'] as $i=>$day){
     if(!in_array($day,$data['openDays']??[],true))continue;
     $a=$data["hours_{$i}_from"]??'';$b=$data["hours_{$i}_to"]??'';
     if(preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D',$a)&&preg_match('/^([01]\d|2[0-3]):[0-5]\d$/D',$b))$row['hours'][]=[$i,$a,$b];
    }
    if(!$id)$row['info']=array_intersect_key($row['info'],array_flip(['address','district','publicPhone','lat','lng']));
   }else{
    $row+=['version'=>$r->version,'state'=>$r->state,'reason'=>$r->reason,'stamp'=>$r->stamp,'published'=>$r->published,'expires'=>$r->expires,'amount'=>$r->amount,'months'=>$r->months,'receipt'=>$r->receipt,'info'=>$data,'media'=>$types];
    if($mode==='admin')$row+=['person'=>$r->person,'applicant'=>$r->applicant,'phone'=>$r->phone,'role'=>$r->role,'account'=>$r->account,'valid'=>(bool)$valid,'note'=>$r->note,'history'=>json_decode($r->history,true)];
   }
   $list[]=$row;
  }
  return $list;
 }
 private static function admin(){
  $a=Identity::actor();abort_unless($a&&$a->id==1,403);return $a;
 }
 public function page(){
  if(Identity::actor()===null)return redirect('/admin/login');
  self::admin();
  return response()->view('directory10.index',['state'=>['rows'=>self::rows(),'demo'=>false,'csrf'=>csrf_token()]])->header('Cache-Control','private, no-store');
 }
 public function detail($id){
  $biz=self::rows('public',$id)[0]??null;abort_unless($biz,404);
  return view('layout',['page'=>'directory10.public','title'=>$biz['name'],'biz'=>$biz]);
 }
 private function image($id,$slot,$private){
  if($private)self::admin();else abort_unless(self::rows('public',$id),404);
  $x=DB::table('kv_listings')->find($id);abort_unless($x,404);
  $item=json_decode($x->media,true)[$slot]??null;
  abort_unless($item&&($private||$item['type']!=='certificates'),404);
  return response(base64_decode($item['data']),200,['Content-Type'=>'image/jpeg','X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private,no-store']);
 }
 public function photo($id,$slot){return $this->image($id,$slot,false);}
 public function privatePhoto($id,$slot){return $this->image($id,$slot,true);}
 private static function media($set){
  $all=[];
  foreach($set as $m){
   $b=base64_decode($m['data'],true);
   if(!$b||!($sz=@getimagesizefromstring($b))||$sz[2]!==IMAGETYPE_JPEG||max($sz[0],$sz[1])>1600)People::fail('تصویر معتبر نیست.');
   $all[]=['type'=>$m['type'],'data'=>$m['data']];
  }
  return $all;
 }
 private function log($x,$text,$actor,$reason=''){
  $h=$x?json_decode($x->history,true):[];
  $h[]=['text'=>$text,'actor'=>$actor,'reason'=>$reason,'time'=>time()];
  return json_encode($h,JSON_THROW_ON_ERROR);
 }
 public function apply(Request $r){
  return DB::transaction(function()use($r){
   $u=Member::user(true);abort_unless($u,401);
   $v=$r->validate(['ticket'=>'required|string|alpha_num:ascii|min:16|max:48','id'=>'nullable|integer|min:1','data'=>'required|array|max:140','category'=>'required|string|max:24','city'=>'required|string|max:20','tier'=>'required|integer|between:0,2','months'=>'required|integer|in:1,12','images'=>'array|list|max:16','images.*.type'=>'required|in:logo,cover,gallery,portfolio,certificates','images.*.data'=>'required|string|max:350000','agree'=>'accepted']);
   $id=$r->integer('id');$q=DB::table('kv_listings')->where('person',$u->id);
   if($done=(clone $q)->where('ticket',$v['ticket'])->first())return response()->json(['id'=>$done->id,'receipt'=>$done->receipt]);
   $x=$id?(clone $q)->where('id',$id)->lockForUpdate()->first():null;
   if($id&&(!$x||$x->state!=='changes'||$x->version!==$r->integer('version')))People::fail('درخواست برای اصلاح در دسترس نیست.');
   $data=$v['data'];$cats=self::categories();
   if(!isset($cats[$v['category']],People::cities()[$v['city']]))People::fail('دسته یا شهر غیرفعال است.');
   foreach($data as $k=>$val){
    if(in_array($k,['openDays','promotionOptions'],true))continue;
    if((in_array($k,['district','address'],true)&&is_string($val)&&strpbrk($val,'<>')!==false)||!preg_match('/^[a-zA-Z][a-zA-Z0-9_]{0,59}$/D',$k)||($val!==null&&!is_string($val))||mb_strlen((string)$val)>4000)People::fail('مشخصات نامعتبر است.');
   }
   validator($data,['name'=>['required','string','max:90','regex:/^[^<>]+$/uD'],'manager'=>'required|string|max:70','mobile'=>['required','regex:/^09[0-9]{9}$/D'],'summary'=>'required|string|max:260','description'=>'required|string|max:2200','address'=>'required|string|max:500','district'=>'nullable|string|max:100','publicPhone'=>['nullable','regex:/^[+0-9 ()-]{5,22}$/D'],'openDays'=>'array|max:7','openDays.*'=>'string|max:15','promotionOptions'=>'array|max:30','promotionOptions.*'=>'string|max:100','lat'=>'nullable|numeric|between:24,41|required_with:lng','lng'=>'nullable|numeric|between:43,64|required_with:lat'])->validate();
   $data['category']=$cats[$v['category']];
   $pics=self::media($v['images']??[]);
   if($x){
    $keys=array_column($pics,'type');
    foreach(json_decode($x->media,true) as $m)if(!in_array($m['type'],$keys,true))$pics[]=$m;
   }
   if(count($pics)>16)People::fail('حداکثر ۱۶ تصویر مجاز است.');
   $now=time();$tier=(int)$v['tier'];$months=(int)$v['months'];
   $values=['state'=>'pending','category'=>$v['category'],'city'=>$v['city'],'name'=>$data['name'],'stamp'=>$now,'version'=>($x->version??0)+1,'reason'=>null,'history'=>$this->log($x,$x?'ارسال اصلاحات':'ثبت درخواست و پرداخت آزمایشی','متقاضی'),'payload'=>json_encode($data,JSON_THROW_ON_ERROR),'media'=>json_encode($pics,JSON_THROW_ON_ERROR),'manifest'=>json_encode(array_column($pics,'type'))];
   if(!$x){
    if((clone $q)->where('city',$v['city'])->where('name',$data['name'])->whereNotIn('state',['rejected','archived'])->exists())People::fail('این نام را قبلاً در همین شهر ثبت کرده‌اید.');
    $values+=['ticket'=>$v['ticket'],'tier'=>$tier,'months'=>$months,'amount'=>[390000,790000,1290000][$tier]*($months===12?10:1),'receipt'=>'KV-'.strtoupper(bin2hex(random_bytes(6))),'person'=>$u->id];
    $id=DB::table('kv_listings')->insertGetId($values);
   }else $q->where('id',$id)->update($values);
   People::record($u->id,'کاربر','ارسال درخواست کسب‌وکار #'.$id);
   return response()->json(['id'=>$id,'receipt'=>$x->receipt??$values['receipt']]);
  });
 }
 public function review(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();$a=self::admin();
   $v=$r->validate(['id'=>'required|integer|min:1','version'=>'required|integer','op'=>'required|in:approve,changes,reject,pause,archive,reopen,note,edit','reason'=>'nullable|string|max:500','note'=>'nullable|string|max:1000','name'=>'nullable|string|max:90','summary'=>'nullable|string|max:260','address'=>'nullable|string|max:500','publicPhone'=>['nullable','regex:/^[+0-9 ()-]{5,22}$/D']]);
   $id=$v['id'];$op=$v['op'];$reason=$v['reason']??'';
   $pid=DB::table('kv_listings')->where('id',$id)->value('person');
   $u=DB::table('kv_people')->where('id',$pid)->lockForUpdate()->first();abort_unless($u,404);
   $x=DB::table('kv_listings')->where('id',$id)->lockForUpdate()->first();abort_unless($x,404);
   if($x->version!==(int)$v['version'])return response()->json(['error'=>'اطلاعات تغییر کرده است. صفحه را تازه کنید.'],409);
   $allowed=['pending'=>['approve','changes','reject'],'published'=>['pause','changes'],'paused'=>['approve','archive','changes'],'changes'=>['reject','reopen'],'rejected'=>['reopen','archive'],'archived'=>['reopen']];
   $labels=['approve'=>'تأیید و انتشار','changes'=>'درخواست اصلاح','reject'=>'رد درخواست','pause'=>'توقف انتشار','archive'=>'بایگانی','reopen'=>'بازگشت به بررسی','note'=>'یادداشت داخلی','edit'=>'ویرایش مشخصات'];
   if(!in_array($op,array_merge($allowed[$x->state],['note','edit']),true))People::fail('این عملیات در وضعیت فعلی مجاز نیست.');
   if(in_array($op,['changes','reject','pause','archive'])&&blank($reason))People::fail('دلیل تصمیم را وارد کنید.');
   $set=['version'=>$x->version+1,'stamp'=>time()];
   if($op==='note')$set['note']=$v['note']??null;
   elseif($op==='edit'){
    $info=json_decode($x->payload,true);
    foreach(['name','summary','address'] as $key){if(blank($v[$key]??null))People::fail('مشخصات را کامل کنید.');$info[$key]=$v[$key];}
    if(strpbrk($info['name'].$info['address'],'<>')!==false)People::fail('نام یا نشانی نامعتبر است.');
    $info['publicPhone']=$v['publicPhone']??null;
    $set+=['name'=>$info['name'],'payload'=>json_encode($info,JSON_THROW_ON_ERROR)];
   }else $set+=['state'=>['approve'=>'published','reopen'=>'pending','pause'=>'paused','reject'=>'rejected','archive'=>'archived','changes'=>'changes'][$op],'reason'=>$reason];
   if($op==='approve'){
    if(!$r->boolean('checked')||$u->status!=='active'||!isset(self::categories()[$x->category],People::cities()[$x->city]))People::fail('حساب، دسته، شهر و تأیید بررسی را کنترل کنید.');
    if($u->role!=='owner'){
     if(!$r->boolean('grant'))People::fail('مالکیت حساب باید جداگانه تأیید شود.');
     DB::table('kv_people')->where('id',$pid)->update(['role'=>'owner','business'=>$x->name,'reason'=>null,'version'=>$u->version+1]);
     People::record($pid,$a->username,'تأیید مالکیت کسب‌وکار #'.$id);
    }
    if($x->expires&&$x->expires<=time())People::fail('اعتبار طرح پایان یافته است.');
    $set+=['published'=>$x->published??time(),'expires'=>$x->expires??Carbon::now()->addMonthsNoOverflow($x->months)->timestamp];
   }
   $set['history']=$this->log($x,$labels[$op],$a->username,$reason);
   DB::table('kv_listings')->where('id',$id)->update($set);
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>$labels[$op],'target'=>'#'.$id,'stamp'=>time()]);
   return response()->json(['rows'=>self::rows()]);
  });
 }
}
