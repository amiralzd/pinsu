<?php
namespace App\Modules\Tours;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Directory\Listings;
final class Desk{
 private function user($r){
 $admin=$r->is('admin/*');$u=(new \App\Modules\Tickets\Desk)->actor($r);
 if($u)abort_unless($admin?$u->id==1:$u->role==='owner',403);
 return $u;
 }
 static function table(){return DB::table('kv_tours26');}
 static function path($id){return storage_path('app/private/kaavina/tours26/'.$id.'.webp');}
 function index(Request $r){
 $admin=$r->is('admin/*');$u=$this->user($r);
 if(!$u){if($r->expectsJson())abort(401);return redirect($admin?'/admin/login':'/login');}
 $shops=collect($admin?Listings::rows():Listings::rows('mine',$u->id))->map(fn($x)=>['id'=>$x['id'],'name'=>$x['name'],'live'=>$x['live'],'region'=>$x['region']])->values();
 $q=self::table()->whereIn('listing',$shops->pluck('id'));
 if(!$admin)$q->where('owner',$u->id);
 $rows=$q->orderByDesc('stamp')->get();
 $state=compact('admin','shops','rows')+['demo'=>false,'csrf'=>csrf_token()];
 return ($r->expectsJson()?response()->json($state):response()->view('tours26.index',compact('state')))->header('Cache-Control','private,no-store');
 }
 function file(Request $r,$id){
 $x=self::table()->find($id);abort_unless($x,404);
 if($r->is('tour26/*'))abort_unless($x->state==='approved'&&Listings::rows('public',$x->listing)&&DB::table('kv_listings')->where('id',$x->listing)->where('person',$x->owner)->exists(),404);
 else{
 $u=$this->user($r);abort_unless($u,401);
 if(!$r->is('admin/*'))abort_unless($x->owner==$u->id&&DB::table('kv_listings')->where('id',$x->listing)->where('person',$u->id)->exists(),403);
 }
 $p=self::path($id);abort_unless(is_file($p),404);
 return response()->file($p,['Content-Type'=>'image/webp','X-Content-Type-Options'=>'nosniff','Cache-Control'=>'private,no-store','Content-Security-Policy'=>"default-src 'none'"]);
 }
 private function check($data){
 $n=strlen($data);$info=@getimagesizefromstring($data);
 abort_unless($info&&$info[2]===IMAGETYPE_WEBP&&$info[0]<=8192&&$info[1]<=8192&&$info[0]*$info[1]<=33554432&&substr($data,0,4)==='RIFF'&&substr($data,8,4)==='WEBP'&&unpack('V',substr($data,4,4))[1]+8===$n,422);
 $found=0;
 for($p=12;$p<$n;){
 abort_if($p+8>$n,422);
 $tag=substr($data,$p,4);$len=unpack('V',substr($data,$p+4,4))[1];
 abort_unless($len>0&&in_array($tag,['VP8 ','VP8L','VP8X','ALPH','ICCP'],true),422);
 if(in_array($tag,['VP8 ','VP8L'],true))$found++;
 $p+=8+$len+($len%2);
 }
 abort_unless($p===$n&&$found===1,422);return $info;
 }
 function save(Request $r){
 $admin=$r->is('admin/*');$u=$this->user($r);abort_unless($u,401);
 $op=$r->input('op');abort_unless(in_array($op,$admin?['approve','reject','pause']:['add','delete'],true),403);
 if($op==='add'){
 $v=$r->validate(['listing'=>'required|integer|min:1','title'=>'required|string|max:80','image'=>'required|file|max:4096']);
 $data=file_get_contents($r->file('image')->getRealPath());[$w,$h]=$this->check($data);
 abort_unless($w===2*$h&&$w>=1000&&$w<=4096,422);
 $id=(string)\Illuminate\Support\Str::uuid();$p=self::path($id);
 try{
 DB::transaction(function()use($u,$v,$id,$p,$data,$w){
 $shop=DB::table('kv_listings')->where('person',$u->id)->lockForUpdate()->find($v['listing']);abort_unless($shop,403);
 abort_if(self::table()->where('listing',$shop->id)->count()>=5,409);
 if(!is_dir(dirname($p)))\Illuminate\Support\Facades\File::ensureDirectoryExists(dirname($p),0700);
 if(file_put_contents($p,$data,LOCK_EX)!==strlen($data))throw new \RuntimeException('Storage error');
 self::table()->insert(['id'=>$id,'listing'=>$shop->id,'owner'=>$u->id,'title'=>$v['title'],'state'=>'pending','width'=>$w,'bytes'=>strlen($data),'stamp'=>time()]);
 });
 }catch(\Throwable $e){if(is_file($p))unlink($p);throw $e;}
 }else{
 $v=$r->validate(['id'=>'required|uuid','rev'=>'required|integer','reason'=>'nullable|required_if:op,reject,pause|string|max:400']);
 DB::transaction(function()use($u,$v,$op,$admin){
 $x=self::table()->lockForUpdate()->find($v['id']);abort_unless($x,404);abort_if($x->rev!=$v['rev'],409);
 $l=DB::table('kv_listings')->find($x->listing);abort_unless($l&&$l->person==$x->owner,409);
 $q=self::table()->where('id',$x->id);
 if(!$admin){
 abort_unless($x->owner==$u->id,403);$q->delete();return;
 }
 abort_unless(in_array($x->state,['approve'=>['pending','paused'],'reject'=>['pending'],'pause'=>['approved']][$op],true),409);
 if($op==='approve')abort_unless(is_file(self::path($x->id))&&Listings::rows('public',$x->listing),422);
 $q->update(['state'=>['approve'=>'approved','reject'=>'rejected','pause'=>'paused'][$op],'reason'=>$op==='approve'?null:$v['reason'],'rev'=>$x->rev+1,'stamp'=>time()]);
 DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>['approve'=>'انتشار تور','pause'=>'توقف تور','reject'=>'رد تور'][$op],'target'=>$x->id,'stamp'=>time()]);
 });
 if(!$admin&&is_file(self::path($v['id'])))unlink(self::path($v['id']));
 }
 return $this->index($r);
 }
}
