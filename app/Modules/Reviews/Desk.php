<?php
namespace App\Modules\Reviews;
use App\Modules\Identity\Identity;
use App\Modules\People\{People,Member};
use App\Modules\Advertising\Studio;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
final class Desk{
 function role(Request $r){
 if($r->is('admin/*')){$u=Identity::actor();abort_unless($u&&$u->id==1,403);return ['admin',$u];}
 $u=Member::user();
 if($r->is('owner/*')){abort_unless($u&&$u->role==='owner',403);return ['owner',$u];}
 if($r->is('account/*'))abort_unless($u,401);
 return [$r->is('account/*')?'mine':'public',$u];
 }
 function index(Request $r){
 if($r->is('admin/*')&&!Identity::actor())return redirect('/admin/login');
 if($r->is('owner/*','account/*')&&!Member::user())return redirect('/login');
 [$role,$u]=$this->role($r);
 $id=$role==='public'?(int)$r->route('listing'):null;
 $shops=Studio::shops($role==='owner'?$u->id:null,$id);
 if($role==='public')abort_unless($id&&($shops[$id]->active??false),404);
 $own=$id&&$u&&DB::table('kv_listings')->where('id',$id)->where('person',$u->id)->exists();
 $q=DB::table('kv_reviews')->whereIn('listing',$shops->keys());
 if($role==='mine')$q->where('person',$u->id);
 if($role==='owner')$q->where('status','approved');
 if($id)$q->where(function($b)use($u){$b->where('status','approved');if($u)$b->orWhere('person',$u->id);});
 $rows=$q->orderByDesc('stamp')->get();
 if($role==='mine')$shops=$shops->only($rows->pluck('listing')->all());
 foreach($rows as $x){
 $x->mine=in_array($role,['public','mine'])&&$u&&$u->id==$x->person;
 unset($x->person);
 if($role!=='admin'&&!$x->mine)unset($x->reason);
 if(in_array($role,['public','mine'])){
 unset($x->why);
 if($x->answer!=='approved')unset($x->reply,$x->answer,$x->answered);
 }
 }
 $state=['role'=>$role,'demo'=>false,'user'=>(bool)$u,'own'=>(bool)$own,'shops'=>$shops->map(fn($s)=>['id'=>$s->id,'name'=>$s->name,'active'=>$s->active])->values(),'rows'=>$rows,'csrf'=>csrf_token()];
 return response()->view('reviews15.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 function action(Request $r){
 [$role,$u]=$this->role($r);abort_unless($u,401);
 $r->validate(['listing'=>'required|integer|min:1','rev'=>'required|integer|min:0','op'=>'required|in:write,withdraw,reply,allow,block,publish,deny','id'=>'nullable|integer|min:1']);
 $id=$r->integer('listing');$op=$r->op;
 abort_unless(in_array($op,['public'=>['write','withdraw'],'mine'=>['withdraw'],'owner'=>['reply'],'admin'=>['allow','block','publish','deny']][$role]),403);
 if($role==='public')abort_unless($id==(int)$r->route('listing'),403);
 return DB::transaction(function()use($r,$role,$u,$id,$op){
 if(DB::getDriverName()==='sqlite')DB::table('kv_listings')->where('id',$id)->update(['stamp'=>DB::raw('stamp')]);
 $shop=DB::table('kv_listings')->where('id',$id)->lockForUpdate()->first();abort_unless($shop,404);
 $q=DB::table('kv_reviews')->where('listing',$id);
 $x=$op==='write'?$q->where('person',$u->id)->first():$q->find($r->integer('id'));
 if($op!=='write')abort_unless($x,404);
 if($role==='owner')abort_unless($shop->person==$u->id&&$x->status==='approved',403);
 if($op==='withdraw')abort_unless($x->person==$u->id,403);
 abort_unless(($x->rev??0)==$r->integer('rev'),409);
 $set=['rev'=>$r->integer('rev')+1];
 if($op==='write'){
 abort_unless($shop->person!=$u->id&&(Studio::shops(null,$id)[$id]->active??false),403);
 $r->validate(['stars'=>'required|integer|between:1,5','body'=>'required|string|min:10|max:1200']);
 $verified=DB::table('kv_reservations')->where('person',$u->id)->where('listing',$id)->where('state','done')->exists();
 $set+=['listing'=>$id,'person'=>$u->id,'author'=>mb_substr(preg_split('/\s+/u',trim($u->name??''))[0]?:'کاربر',0,50),'body'=>$r->input('body'),'stars'=>$r->integer('stars'),'verified'=>$verified,'stamp'=>time(),'status'=>'pending','reason'=>null,'answer'=>null,'reply'=>null,'why'=>null,'answered'=>null];
 }elseif($op==='withdraw'){
 $set+=['status'=>'withdrawn','reason'=>null,'answer'=>null,'reply'=>null,'why'=>null,'answered'=>null];
 }elseif($op==='reply'){
 $r->validate(['body'=>'required|string|min:3|max:900']);
 $set+=['reply'=>$r->input('body'),'answer'=>'pending','answered'=>time(),'why'=>null];
 }else{
 $reply=in_array($op,['publish','deny']);$accept=in_array($op,['allow','publish']);
 if($reply)abort_unless($x->status==='approved'&&$x->reply,409);
 $key=$reply?'answer':'status';
 abort_unless(in_array($x->$key,$accept?['pending','rejected']:['pending','approved']),409);
 if(!$accept)$r->validate(['reason'=>'required|string|min:3|max:300']);
 $set[$key]=$accept?'approved':'rejected';$set[$reply?'why':'reason']=$accept?null:$r->input('reason');
 DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>'review.'.$op,'target'=>(string)$x->id,'stamp'=>time()]);
 }
 if($x)DB::table('kv_reviews')->where('id',$x->id)->update($set);else DB::table('kv_reviews')->insert($set);
 return response()->json(['ok'=>true]);
 },4);
 }
}
