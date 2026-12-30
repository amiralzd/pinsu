<?php
namespace App\Modules\Advertising;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Directory\Listings;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
final class Studio{
 private function actor(Request $r){
  if($r->is('admin/*')){
   $u=Identity::actor();abort_unless($u&&$u->id==1,403);return [null,$u->username];
  }
  $u=Member::user();abort_unless($u&&$u->role==='owner',403);return [$u->id,'مالک'];
 }
 public static function slots(){return DB::table('kv_ad_slots')->orderBy('slot')->get()->keyBy('slot');}
 public static function shops($owner=null,$id=null){
  $live=collect(Listings::rows('public',$id))->keyBy('id');
  return DB::table('kv_listings')->when($owner,fn($q)=>$q->where('person',$owner))->when($id,fn($q)=>$q->where('id',$id))
    ->whereNotNull('published')->get(['id','city','name','tier','expires'])->map(function($s)use($live){
     $x=$live[$s->id]??null;$s->active=(bool)$x;$s->region=$x['region']??'غیرفعال';$s->cover=$x['pics'][0]??null;return $s;
    })->keyBy('id');
 }
 public static function query(){
  return DB::table('kv_campaigns')->select('id','listing','slot','title','copy','cta','tone','starts','ends','state','reason','views','clicks','stamp','rev','history')->selectRaw('case when image is null then 0 else 1 end as custom');
 }
 public function page(Request $r){
  if($r->is('admin/*')&&!Identity::actor())return redirect('/admin/login');
  if($r->is('account/*')&&!Member::user())return redirect('/login');
  [$owner]=$this->actor($r);$shops=self::shops($owner);
  $rows=self::query()->whereIn('listing',$shops->keys())->orderByDesc('stamp')->orderByDesc('id')->get();
  foreach($rows as $x){
   $x->history=json_decode($x->history,true);
   if($owner)foreach($x->history as &$entry)$entry[2]=$entry[2]==='مالک'?'مالک':'مدیر';
   $x->src=$x->custom?'/'.($owner?'account':'admin').'/ads/image/'.$x->id.'?v='.$x->rev:null;
  }
  $state=['demo'=>false,'admin'=>!$owner,'rows'=>$rows,'shops'=>$shops->values(),'slots'=>self::slots()->values(),'now'=>time(),'csrf'=>csrf_token()];
  return response()->view('ads13.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 public function image(Request $r,$id){
  [$owner]=$this->actor($r);
  $x=DB::table('kv_campaigns as a')->join('kv_listings as l','l.id','=','a.listing')->where('a.id',$id)->when($owner,fn($q)=>$q->where('l.person',$owner))->value('a.image');
  return self::jpeg($x);
 }
 public static function jpeg($x){
  abort_unless($x,404);return response(base64_decode($x),200,['Content-Type'=>'image/jpeg','X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private,no-store']);
 }
 public function save(Request $r){
  [$owner,$actor]=$this->actor($r);
  $v=$r->validate(['op'=>'required|in:create,edit,approve,reject,pause,resume,archive,slot','id'=>'nullable|integer|min:1','rev'=>'nullable|integer|min:1','reason'=>'nullable|string|max:400']);
  return DB::transaction(function()use($r,$owner,$actor,$v){
   $op=$v['op'];$now=time();$reason=$v['reason']??'';
   if($op==='slot'){
    abort_if($owner,403);$p=$r->validate(['slot'=>'required|integer|between:0,4','enabled'=>'required|boolean']);
    $q=DB::table('kv_ad_slots')->where('slot',$p['slot'])->where('rev',$r->integer('rev'));
    abort_unless($q->update(['enabled'=>$p['enabled'],'rev'=>DB::raw('rev+1')]),409);
    $this->audit($actor,$p['enabled']?'فعال‌سازی جایگاه':'توقف جایگاه','slot-'.$p['slot']);
    return response()->json(['ok'=>true]);
   }
   $new=$op==='create';$id=$r->integer('id');$x=$new?null:DB::table('kv_campaigns')->lockForUpdate()->find($id);
   if(!$new){abort_unless($x,404);abort_unless($x->rev==$r->integer('rev'),409);}
   $listing=$new?$r->integer('listing'):$x->listing;
   $shop=self::shops($owner,$listing)[$listing]??null;abort_unless($shop,403);
   $edit=in_array($op,['edit','create']);
   $allowed=['pending'=>['approve','reject','edit','archive'],'approved'=>['pause','edit','archive'],'paused'=>['resume','edit','archive'],'held'=>['resume','edit','archive'],'rejected'=>['edit','archive'],'archived'=>[]];
   if(!$new&&!in_array($op,$allowed[$x->state]))People::fail('وضعیت کمپین تغییر کرده است.');
   if($owner&&(in_array($op,['approve','reject'])||($op==='resume'&&$x->state==='held')))abort(403);
   if($op==='reject'&&blank($reason))People::fail('دلیل رد را بنویسید.');
   $set=['rev'=>($x->rev??0)+1,'stamp'=>$now,'reason'=>$op==='reject'?$reason:null];
   if($edit){
    $p=$r->validate(['slot'=>'required|integer|between:0,4','title'=>'required|string|max:65','copy'=>'required|string|max:160','cta'=>'required|string|max:28','tone'=>'required|integer|between:0,3','starts'=>'required|integer|min:1','ends'=>'required|integer|gt:starts','art'=>'nullable|string|max:650000','reset'=>'nullable|boolean']);
    if($r->filled('art')){
     $b=base64_decode($p['art'],true);$sz=$b?@getimagesizefromstring($b):false;
     if(!$sz||$sz[2]!==IMAGETYPE_JPEG||max($sz[0],$sz[1])>1800||min($sz[0],$sz[1])<120)People::fail('تصویر معتبر نیست.');
     $set['image']=$p['art'];
    }elseif($r->boolean('reset'))$set['image']=null;
    unset($p['art'],$p['reset']);$set+=$p+['listing'=>$listing,'state'=>'pending'];
   }else $set['state']=['approve'=>'approved','resume'=>'approved','reject'=>'rejected','pause'=>($owner?'paused':'held'),'archive'=>'archived'][$op];
   if($edit||in_array($op,['approve','resume'])){
    $slot=self::slots()[$set['slot']??$x->slot];
    if(!$slot->enabled||$slot->minimum>$shop->tier||!$shop->active)People::fail('طرح، وضعیت کسب‌وکار یا جایگاه اجازه انتشار نمی‌دهد.');
    $end=$set['ends']??$x->ends;
    if($end<=$now||$end>$shop->expires)People::fail('پایان نمایش باید بعد از اکنون و در محدوده اعتبار اشتراک باشد.');
   }
   $events=$new?[]:json_decode($x->history,true);
   $label=['create'=>'ارسال برای بررسی','edit'=>'ویرایش و ارسال دوباره','approve'=>'تأیید انتشار','pause'=>'توقف','resume'=>'ادامه نمایش','reject'=>'رد درخواست','archive'=>'بایگانی'][$op];
   $events[]=[$now,$label,$actor,$set['reason']];$set['history']=json_encode($events,JSON_THROW_ON_ERROR);
   if($new)$id=DB::table('kv_campaigns')->insertGetId($set);
   else DB::table('kv_campaigns')->where('id',$id)->update($set);
   if(!$owner)$this->audit($actor,$label,'ad-'.$id);
   return response()->json(['id'=>$id]);
  });
 }
 private function audit($actor,$op,$target){
  DB::table('kv_team_history')->insert(['actor'=>$actor,'operation'=>$op,'target'=>$target,'stamp'=>time()]);
 }
}
