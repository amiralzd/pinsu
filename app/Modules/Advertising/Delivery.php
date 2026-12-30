<?php
namespace App\Modules\Advertising;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Cache,Crypt};
final class Delivery{
 private function eligible($city=null,$id=null){
  $now=time();$slots=Studio::slots();
  $query=DB::table('kv_campaigns')->where('state','approved')->where('starts','<=',$now)->where('ends','>',$now)->when($id,fn($q)=>$q->where('id',$id));
  $ads=$query->select('id','slot','listing','title','copy','cta','tone','rev','ends')->selectRaw('case when image is null then 0 else 1 end as custom')->get();
  if(!$ads->count())return [];
  $shops=Studio::shops(null,$id?$ads->first()->listing:null);$result=[];
  foreach($ads as $a){
   $s=$shops[$a->listing]??null;$slot=$slots[$a->slot]??null;
   if(!$s||!$s->active||($city&&$city!==$s->city)||!$slot||!$slot->enabled||$slot->minimum>$s->tier)continue;
   $a->name=$s->name;$a->ends=min($a->ends,$s->expires);
   $a->src=$a->custom?'/promotions/image/'.$a->id.'?v='.$a->rev:$s->cover;
   $result[]=$a;
  }
  return $result;
 }
 public function feed(Request $r,$city){
  $ads=$this->eligible($city);shuffle($ads);$result=[];
  foreach($ads as $a){
   if(isset($result[$a->slot]))continue;
   $a->token=Crypt::encryptString(json_encode([$a->id,$a->rev,$r->session()->getId(),time()+3600]));
   $result[$a->slot]=$a;
  }
  return response()->json(array_values($result));
 }
 public function image($id){
  $x=$this->eligible(null,$id)[0]??null;abort_unless($x&&$x->custom,404);
  return Studio::jpeg(DB::table('kv_campaigns')->where('id',$id)->where('rev',$x->rev)->where('state','approved')->value('image'));
 }
 public function event(Request $r){
  $v=$r->validate(['event'=>'required|in:views,clicks','token'=>'required|string|max:1500']);
  try{[$id,$rev,$session,$limit]=json_decode(Crypt::decryptString($v['token']),true,512,JSON_THROW_ON_ERROR);}catch(\Throwable){abort(403);}
  abort_unless($session===$r->session()->getId()&&$limit>=time(),403);
  $x=$this->eligible(null,$id)[0]??null;abort_unless($x&&$x->rev==$rev,410);
  foreach($v['event']==='clicks'?['views','clicks']:['views'] as $field){
   if(Cache::store('file')->add("ads13.$session.$id.$field",1,1800))
    DB::table('kv_campaigns')->where('id',$id)->where('rev',$rev)->where('state','approved')->increment($field);
  }
  return response()->noContent();
 }
}
