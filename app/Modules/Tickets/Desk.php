<?php
namespace App\Modules\Tickets;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Modules\People\Member;
use App\Modules\Advertising\Studio;
final class Desk{
 function actor(Request $r){
 if(!$r->is('admin/*')){
 $u=Member::user();
 if($r->is('owner/*')&&$u)abort_unless($u->role==='owner',403);
 return $u;
 }
 if(!session('kv04'))return null;
 $d=DB::table('kv_admin_devices')->where('fingerprint',hash('sha256',session()->getId()))->where('seen','>',time()-1800)->where('started','>',time()-28800)->first();
 if(!$d)return null;
 $a=DB::table('kv_admin_access')->where('active',true)->find($d->admin_id);
 if($a&&!$r->has('sync'))DB::table('kv_admin_devices')->where('id',$d->id)->update(['seen'=>time()]);
 return $a;
 }
 function scope(Request $r,$u){
 $q=DB::table('kv_tickets as t');
 if(!$r->is('admin/*'))$q->where('t.person',$u->id);
 elseif($u->id!=1)$q->where('t.agent',$u->id);
 return $q;
 }
 function index(Request $r){
 $admin=$r->is('admin/*');$u=$this->actor($r);
 if(!$u){if($r->expectsJson())abort(401);return redirect($admin?'/admin/login':'/login?next=tickets');}
 $root=$admin&&$u->id==1;
 $shops=!$admin&&$u->role==='owner'?DB::table('kv_listings')->where('person',$u->id)->get(['id','name']):[];
 $agents=$root?DB::table('kv_admin_access')->where('active',1)->orderBy('id')->get(['id','display','username']):[];
 $q=$this->scope($r,$u)->orderByDesc('t.stamp')->orderByDesc('t.id');
 $cols=['t.id','t.code','t.subject','t.category','t.priority','t.status','t.stamp','t.created','t.rev','t.snippet','t.business'];
 if($admin){$q->leftJoin('kv_people as p','p.id','=','t.person');$cols=array_merge($cols,['t.agent','p.name','p.phone']);}
 $state=['role'=>$admin?'admin':($r->is('owner/*')?'owner':'account'),'root'=>$root,'shops'=>$shops,'agents'=>$agents,'rows'=>$q->get($cols),'demo'=>false,'csrf'=>csrf_token()];
 if($r->has('sync'))return response()->json($state);
 return response()->view('tickets18.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 function thread(Request $r,$ticket){
 $u=$this->actor($r);abort_unless($u,401);
 $x=$this->scope($r,$u)->where('t.id',$ticket)->first();abort_unless($x,404);
 $q=DB::table('kv_ticket_messages')->where('ticket',$ticket);
 if(!$r->is('admin/*'))$q->whereNotIn('kind',['note','assignment']);
 return response()->json(['rev'=>$x->rev,'messages'=>$q->orderBy('id')->select('id','body','kind','stamp')->selectRaw('case when image is null then 0 else 1 end as photo')->get()]);
 }
 function image(Request $r,$message){
 $u=$this->actor($r);abort_unless($u,401);
 $q=$this->scope($r,$u)->join('kv_ticket_messages as m','t.id','=','m.ticket')->where('m.id',$message);
 if(!$r->is('admin/*'))$q->whereNotIn('m.kind',['note','assignment']);
 return Studio::jpeg($q->value('m.image'));
 }
 function action(Request $r){
 $u=$this->actor($r);abort_unless($u,401);$admin=$r->is('admin/*');
 $r->validate(['op'=>'required|in:create,reply,note,manage,close,reopen','body'=>'nullable|string|max:3500','photo'=>'nullable|string|max:1150000']);
 $op=$r->op;
 if(!$admin)abort_unless(in_array($op,['create','reply','close','reopen']),403);
 if($admin)abort_if($op==='create'||($op==='manage'&&$u->id!=1),403);
 $image=null;$body=trim((string)$r->input('body'));
 if(in_array($op,['reply','create','note'])){
 $r->validate(['body'=>'required|string|max:3500']);
 if($r->filled('photo')){
 $image=$r->photo;$bin=base64_decode($image,true);$info=$bin?@getimagesizefromstring($bin):null;
 abort_unless($info&&$info[2]===IMAGETYPE_JPEG&&max($info[0],$info[1])<=2000,422);
 }
 }
 return DB::transaction(function()use($r,$u,$admin,$op,$body,$image){
 $now=time();$kind=$admin?'staff':'customer';
 if($op==='create'){
 $r->validate(['subject'=>'required|string|min:3|max:140','category'=>'required|in:account,booking,billing,listing,ads,technical,other','priority'=>'required|in:normal,high,urgent','listing'=>'nullable|integer|min:1','token'=>'required|string|regex:/^[a-f0-9]{32}$/D']);
 $nonce=hash('sha256',$u->id.':'.$r->token);
 $existing=DB::table('kv_tickets')->where('nonce',$nonce)->value('id');
 if($existing)return response()->json(['id'=>$existing]);
 $listing=null;
 if($r->filled('listing')){
 abort_unless($u->role==='owner',403);
 $listing=DB::table('kv_listings')->where('person',$u->id)->find($r->integer('listing'));abort_unless($listing,403);
 }
 $id=DB::table('kv_tickets')->insertGetId(['person'=>$u->id,'nonce'=>$nonce,'code'=>'TK-'.strtoupper(bin2hex(random_bytes(5))),'subject'=>$r->subject,'priority'=>$r->priority,'category'=>$r->category,'listing'=>$listing->id??null,'business'=>$listing->name??null,'stamp'=>$now,'created'=>$now,'snippet'=>mb_substr($body,0,95),'status'=>'open']);
 }else{
 $r->validate(['id'=>'required|integer|min:1','rev'=>'required|integer|min:1']);
 $id=$r->integer('id');$q=$this->scope($r,$u)->where('t.id',$id);$x=$q->first();abort_unless($x,404);
 abort_unless($x->rev==$r->integer('rev'),409);
 $set=['rev'=>$x->rev+1];
 if($op==='manage'){
 $r->validate(['agent'=>'nullable|integer|min:1','priority'=>'required|in:normal,high,urgent']);
 $agent=$r->integer('agent')?:null;
 if($agent)abort_unless(DB::table('kv_admin_access')->where('active',1)->find($agent),422);
 $set+=['agent'=>$agent,'priority'=>$r->priority];$kind='assignment';$body='تغییر مسئول و اولویت · '.($agent?'مدیر شماره '.$agent:'بدون مسئول').' · '.(['normal'=>'عادی','high'=>'بالا','urgent'=>'فوری'][$r->priority]);
 }elseif($op==='note')$kind='note';
 else{
 abort_if(($op==='reopen')!==($x->status==='closed'),409);
 if($op==='reply')$set['status']=$admin?'answered':'open';
 else{$set['status']=$op==='close'?'closed':'open';$kind='event';$body=($admin?'پشتیبانی':'درخواست‌کننده').($op==='close'?' تیکت را بست.':' تیکت را بازگشایی کرد.');}
 $set+=['stamp'=>$now,'snippet'=>mb_substr($body,0,95)];
 }
 abort_unless(DB::table('kv_tickets')->where('id',$id)->where('rev',$x->rev)->update($set),409);
 }
 DB::table('kv_ticket_messages')->insert(['ticket'=>$id,'actor'=>$u->id,'kind'=>$kind,'stamp'=>$now,'body'=>$body,'image'=>$image]);
 if($admin)DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>'ticket.'.$op,'target'=>(string)$id,'stamp'=>$now]);
 return response()->json(['id'=>$id]);
 },4);
 }
}
