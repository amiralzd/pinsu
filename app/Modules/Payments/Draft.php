<?php
namespace App\Modules\Payments;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Taxonomy\Taxonomy;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
final class Draft{
 private static function categories(){
  $all=Taxonomy::rows();$on=[];$cat=[];
  foreach($all as $x)if(!$x['parent']&&$x['enabled'])$on[$x['key']]=true;
  foreach($all as $x)if($x['enabled']&&isset($on[$x['parent']]))$cat[$x['key']]=$x['name'];
  return $cat;
 }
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
 public function make(Request $r,$amount){
  return DB::transaction(function()use($r,$amount){
   $u=Member::user(true);abort_unless($u,401);
   $v=$r->validate(['ticket'=>'required|string|alpha_num:ascii|min:16|max:48','id'=>'nullable|integer|min:1','data'=>'required|array|max:140','category'=>'required|string|max:24','city'=>'required|string|max:20','tier'=>'required|integer|between:0,2','months'=>'required|integer|in:1,12','images'=>'array|list|max:16','images.*.type'=>'required|in:logo,cover,gallery,portfolio,certificates','images.*.data'=>'required|string|max:350000','agree'=>'accepted']);
   $id=$r->integer('id');$q=DB::table('kv_listings')->where('person',$u->id);
   if($id||(clone $q)->where('ticket',$v['ticket'])->exists())People::fail('این درخواست قبلاً ثبت شده است.');
   $x=null;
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
   $values=['state'=>'pending','category'=>$v['category'],'city'=>$v['city'],'name'=>$data['name'],'stamp'=>$now,'version'=>($x->version??0)+1,'reason'=>null,'history'=>$this->log($x,$x?'ارسال اصلاحات':'ثبت درخواست پس از تأیید پرداخت','متقاضی'),'payload'=>json_encode($data,JSON_THROW_ON_ERROR),'media'=>json_encode($pics,JSON_THROW_ON_ERROR),'manifest'=>json_encode(array_column($pics,'type'))];
   if(!$x){
    if((clone $q)->where('city',$v['city'])->where('name',$data['name'])->whereNotIn('state',['rejected','archived'])->exists())People::fail('این نام را قبلاً در همین شهر ثبت کرده‌اید.');
    $values+=['ticket'=>$v['ticket'],'tier'=>$tier,'months'=>$months,'amount'=>$amount,'receipt'=>'KV-'.strtoupper(bin2hex(random_bytes(6))),'person'=>$u->id];
   }
   return $values;
  });
 }
}
