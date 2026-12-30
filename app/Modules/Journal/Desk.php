<?php
namespace App\Modules\Journal;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Identity\Identity;
use App\Modules\Locations\Locations;
use App\Modules\Advertising\Studio;
use Illuminate\Validation\ValidationException;
final class Desk{
 static function cities(){
 $rows=array_column(Locations::data()['rows'],null,'id');$cities=[];
 foreach($rows as $k=>$x)if(str_starts_with($k,'c')&&$x['on']&&($rows[$x['p']]['on']??false))$cities[$k]=$x['n'].' · '.$rows[$x['p']]['n'];
 return $cities;
 }
 static function live(){
 return DB::table('kv_articles as a')->join('kv_topics as t','t.id','=','a.topic')->where('t.enabled',1)->where('a.status','published')->where('a.starts','<=',time());
 }
 static function posts($admin=false,$only=null){
 $q=$admin?DB::table('kv_articles as a')->join('kv_topics as t','t.id','=','a.topic'):self::live();
 if($only!==null)$q->where('a.id',$only);
 return $q->select('a.id','a.title','a.topic','a.city','a.img','a.content','a.author','a.rev','a.home','a.featured','a.starts','a.status','a.stamp','t.name as category')->orderByDesc('a.featured')->orderByDesc('a.starts')->orderByDesc('a.id')->get()->map(function($x)use($admin){
 $x->src=$x->img==='custom'?($admin?'/admin':'').'/journal/image/'.$x->id.'?v='.$x->rev:'/assets/'.$x->img.'.webp';
 $x->content=json_decode($x->content,true);
 return $x;
 });
 }
 function image(Request $r,$id){
 if($r->is('admin/*')){abort_unless(Identity::actor()?->id==1,403);$v=DB::table('kv_articles')->where('id',$id)->value('photo');}
 else $v=self::live()->where('a.id',$id)->value('a.photo');
 return Studio::jpeg($v);
 }
 function index(){
 $u=Identity::actor();if(!$u)return redirect('/admin/login');abort_unless($u->id==1,403);
 $state=['topics'=>DB::table('kv_topics')->orderBy('id')->get(),'rows'=>self::posts(true),'cities'=>self::cities(),'csrf'=>csrf_token(),'demo'=>false,'now'=>time()];
 return response()->view('journal16.index',compact('state'));
 }
 function save(Request $r){
 $u=Identity::actor();abort_unless($u&&$u->id==1,403);
 $r->validate(['op'=>'required|in:topic,remove,post,archive','id'=>'nullable|integer|min:1','rev'=>'required|integer|min:0']);
 return DB::transaction(function()use($r,$u){
 $fail=fn($s)=>throw ValidationException::withMessages(['journal'=>$s]);
 if(DB::getDriverName()==='sqlite')DB::table('kv_admin_access')->where('id',1)->update(['role_id'=>DB::raw('role_id')]);
 DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
 $cat=in_array($r->op,['topic','remove']);$table=$cat?'kv_topics':'kv_articles';
 $id=$r->integer('id');$old=$id?DB::table($table)->find($id):null;
 abort_if(($id&&!$old)||($old->rev??0)!=$r->integer('rev'),409);
 $set=['rev'=>($old->rev??0)+1];
 if($r->op==='remove'){
 abort_unless($old,404);
 if(DB::table('kv_articles')->where('topic',$id)->exists())$fail('ابتدا مقاله‌های این دسته را به دسته دیگری منتقل کنید.');
 DB::table($table)->where('id',$id)->delete();
 }else{
 if($cat){
 $r->validate(['name'=>'required|string|max:60','enabled'=>'required|boolean']);
 if($r->name==='همه'||DB::table($table)->where('name',$r->name)->where('id','!=',$id)->exists())$fail('نام دسته تکراری یا رزروشده است.');
 $set+=['name'=>$r->name,'enabled'=>$r->boolean('enabled')];
 }elseif($r->op==='archive'){
 abort_unless($old,404);$set+=['status'=>'archived','stamp'=>time()];
 }else{
 $v=$r->validate(['title'=>'required|string|max:145','topic'=>'required|integer|exists:kv_topics,id','author'=>'required|string|max:80','city'=>'nullable|string|max:25','img'=>'required|in:p0,p1,p2,p3,p4,p5,p6,p7,p8,custom','status'=>'required|in:draft,published,archived','starts'=>'required|integer|min:1|max:4102444800','home'=>'required|boolean','featured'=>'required|boolean','content'=>'required|array:lead,h1,a,h2,b,detail,tips,cat','content.lead'=>'nullable|string|max:550','content.h1'=>'nullable|string|max:150','content.h2'=>'nullable|string|max:150','content.a'=>'nullable|string|max:15000','content.b'=>'nullable|string|max:15000','content.detail'=>'nullable|string|max:5000','content.tips'=>'nullable|string|max:1500','content.cat'=>'required|integer|between:0,7']);
 if(!empty($v['city'])&&!isset(self::cities()[$v['city']]))$fail('شهر انتخابی فعال نیست.');
 if($v['status']==='published'&&(blank($v['content']['lead']??null)||blank($v['content']['a']??null)))$fail('برای انتشار، چکیده و متن اصلی لازم است.');
 if($v['img']==='custom'){
 if($r->filled('photo')){
 $r->validate(['photo'=>'string|max:1100000']);$bin=base64_decode($r->photo,true);$info=$bin?@getimagesizefromstring($bin):null;
 if(!$info||$info[2]!==IMAGETYPE_JPEG||max($info[0],$info[1])>2000)$fail('تصویر معتبر نیست.');
 $set['photo']=$r->photo;
 }elseif(empty($old->photo))$fail('تصویر را انتخاب کنید.');
 }else $set['photo']=null;
 $v['content']=json_encode($v['content'],JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE);$set+=$v+['stamp'=>time()];
 }
 if($id)DB::table($table)->where('id',$id)->update($set);else $id=DB::table($table)->insertGetId($set);
 }
 DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>'journal.'.$r->op,'target'=>(string)$id,'stamp'=>time()]);
 return response()->json(['id'=>$id]);
 },4);
 }
}
