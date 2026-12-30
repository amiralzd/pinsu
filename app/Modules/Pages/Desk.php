<?php
namespace App\Modules\Pages;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Identity\Identity;
use Illuminate\Validation\ValidationException;
final class Desk{
 static function pages($admin=false,$only=[]){
 $q=DB::table('kv_info_pages');
 if($only)$q->whereIn('slug',$only);
 $pages=[];
 foreach($q->get($admin?['*']:['slug','live']) as $row){
 foreach($admin?['live','draft','prev']:['live'] as $k)$row->$k=json_decode($row->$k??'null',true);
 $v=$row->live;
 if(!$admin&&$row->slug==='faq'){
 $groups=[];
 foreach($v['groups'] as $g)if($g['on']){
 $g['items']=array_values(array_filter($g['items'],fn($x)=>$x['on']));
 if($g['items'])$groups[]=$g;
 }
 $v=['groups'=>$groups];
 }
 $pages[$row->slug]=$admin?$row:$v;
 }
 return $pages;
 }
 function index(){
 $u=Identity::actor();if(!$u)return redirect('/admin/login');abort_unless($u->id==1,403);
 $messages=DB::table('kv_inquiries')->orderByDesc('id')->get()->map(function($m){unset($m->token);return $m;});
 $state=['pages'=>self::pages(true),'messages'=>$messages,'demo'=>false,'csrf'=>csrf_token()];
 return response()->view('pages17.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 static function fail($s){throw ValidationException::withMessages(['pages'=>$s]);}
 function save(Request $r){
 $u=Identity::actor();abort_unless($u&&$u->id==1,403);
 $r->validate(['op'=>'required|in:publish,draft,restore,discard,message','rev'=>'required|integer|min:1']);
 return DB::transaction(function()use($r,$u){
 $rev=$r->integer('rev');$op=$r->op;
 if($op==='message'){
 $v=$r->validate(['status'=>'required|in:new,working,done','note'=>'nullable|string|max:2000']);
 $target=$r->integer('id');$q=DB::table('kv_inquiries')->where('id',$target);
 $set=$v;
 }else{
 $r->validate(['slug'=>'required|in:about,contact,help,faq']);
 $target=$r->slug;$q=DB::table('kv_info_pages')->where('slug',$target);
 $old=(clone $q)->first();abort_unless($old&&$old->rev==$rev,409);
 $set=['stamp'=>time()];
 if($op==='restore'){
 if(!$old->prev)self::fail('نسخه قبلی وجود ندارد.');
 $set['draft']=$old->prev;
 }elseif($op==='discard')$set['draft']=null;
 else{
 $rules=['about'=>['badge'=>90,'title'=>160,'lead'=>1500,'action'=>60,'storyTitle'=>150,'story'=>5000,'ownerTitle'=>150,'owner'=>3000,'mapText'=>500,'mapLabel'=>100],
 'help'=>['badge'=>90,'title'=>160,'placeholder'=>120,'cta'=>120,'lead'=>500,'action'=>60],
 'contact'=>['badge'=>90,'title'=>160,'lead'=>800,'hours'=>180,'address'=>450,'notice'=>500,'success'=>150,'subjects'=>1200],'faq'=>[]][$target];
 $v=[];
 foreach($rules as $k=>$max)$v["data.$k"]=(in_array($k,['hours','address'])?'nullable':'required')."|string|max:$max";
 if($target==='about')$v+=['data.lat'=>'required|numeric|between:-90,90','data.lng'=>'required|numeric|between:-180,180','data.cards'=>'required|array|list|size:3','data.cards.*'=>'array:title,text,label,link','data.cards.*.title'=>'required|string|max:100','data.cards.*.text'=>'required|string|max:600','data.cards.*.label'=>'required|string|max:60','data.cards.*.link'=>'required|in:home,categories,journal,submit,plans,contact,help'];
 if($target==='contact')$v+=['data.enabled'=>'required|boolean','data.phone'=>['nullable','string','regex:/^\+?[0-9]{7,15}$/D']];
 if($target==='faq')$v+=['data.groups'=>'present|array|list|max:35','data.groups.*'=>'array:name,on,items','data.groups.*.name'=>'required|string|distinct|max:90','data.groups.*.on'=>'required|boolean','data.groups.*.items'=>'present|array|list|max:60','data.groups.*.items.*'=>'array:q,a,on','data.groups.*.items.*.q'=>'required|string|max:250','data.groups.*.items.*.a'=>'required|string|max:3000','data.groups.*.items.*.on'=>'required|boolean'];
 $data=$r->validate($v)['data'];
 if($target==='contact'){
 $topics=array_values(array_unique(array_filter(array_map('trim',explode("\n",$data['subjects'])))));
 if(!$topics||count($topics)>25||max(array_map('mb_strlen',$topics))>100)self::fail('۱ تا ۲۵ موضوع، هر کدام حداکثر ۱۰۰ نویسه وارد کنید.');
 $data['subjects']=implode("\n",$topics);
 }
 $raw=json_encode($data,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);
 if(strlen($raw)>700000)self::fail('حجم محتوای صفحه زیاد است.');
 if($op==='publish')$set+=['prev'=>$old->live,'live'=>$raw,'draft'=>null];else $set['draft']=$raw;
 }
 }
 abort_unless($q->where('rev',$rev)->update($set+['rev'=>$rev+1]),409);
 DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>'pages.'.$op,'target'=>(string)$target,'stamp'=>time()]);
 return response()->json(['ok'=>true,'page'=>$op==='message'?null:self::pages(true,[$target])[$target]]);
 });
 }
 function send(Request $r){
 $c=self::pages(false,['contact'])['contact'];abort_unless($c['enabled'],403);
 $v=$r->validate(['name'=>'required|string|max:70','phone'=>['required','string','regex:/^09[0-9]{9}$/D'],'province'=>'required|string|max:100','city'=>'required|string|max:100','subject'=>'required|string|max:100','period'=>'required|in:صبح,ظهر,عصر','ref'=>'nullable|string|max:90','body'=>'required|string|max:1200','token'=>'required|string|regex:/^[a-f0-9]{32}$/D']);
 if(!in_array($v['subject'],explode("\n",$c['subjects']),true))self::fail('موضوع‌های تماس تغییر کرده‌اند. صفحه را تازه کنید.');
 $v['token']=substr(hash_hmac('sha256',$v['token'],$r->session()->getId()),0,48);
 $code='K-'.strtoupper(bin2hex(random_bytes(6)));
 try{DB::table('kv_inquiries')->insert($v+['stamp'=>time(),'code'=>$code]);}
 catch(\Illuminate\Database\UniqueConstraintViolationException $e){$code=DB::table('kv_inquiries')->where('token',$v['token'])->value('code');if(!$code)throw $e;}
 return response()->json(['code'=>$code]);
 }
}
