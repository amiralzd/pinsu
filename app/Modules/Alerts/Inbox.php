<?php
namespace App\Modules\Alerts;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Tickets\Desk;
final class Inbox{
 function rows($r,$u){
 $admin=$r->is('admin/*');
 $q=(new Desk)->scope($r,$u)->join('kv_ticket_messages as m','m.ticket','=','t.id')->where('m.kind',$admin?'customer':'staff');
 $rows=$q->get(['m.id','m.body','m.stamp','t.subject','t.code','t.priority'])->map(fn($m)=>['id'=>'t'.$m->id,'title'=>$m->subject,'body'=>$m->body,'stamp'=>$m->stamp,'urgent'=>$m->priority==='urgent','label'=>'تیکت '.$m->code,'total'=>null])->all();
 if(!$admin||$u->id==1){
 $q=DB::table('kv_alerts as a');
 if(!$admin)$q->join('kv_inbox as i','i.alert','=','a.id')->where('i.person',$u->id);
 $counts=$admin?DB::table('kv_reads')->where('item','like','a%')->groupBy('item')->selectRaw('item,count(*) as n')->pluck('n','item'):[];
 foreach($q->get(['a.*']) as $a)$rows[]=['id'=>'a'.$a->id,'title'=>$a->title,'body'=>$a->body,'stamp'=>$a->stamp,'urgent'=>(bool)$a->urgent,'label'=>$admin?$a->audience:'مدیریت پینسو','total'=>$admin?$a->total:null,'seen'=>$admin?($counts['a'.$a->id]??0):null];
 }
 $read=DB::table('kv_reads')->where('reader',($admin?'s':'p').$u->id)->pluck('item')->flip();
 foreach($rows as &$x)$x['read']=$x['total']!==null||isset($read[$x['id']]);
 return $rows;
 }
 function index(Request $r){
 $admin=$r->is('admin/*');$u=(new Desk)->actor($r);
 if(!$u){if($r->expectsJson())abort(401);return redirect($admin?'/admin/login':'/login?next=alerts');}
 $state=['root'=>$admin&&$u->id==1,'side'=>$r->segment(1),'rows'=>$this->rows($r,$u),'csrf'=>csrf_token()];
 return ($r->expectsJson()?response()->json($state):response()->view('alerts19.index',compact('state')))->header('Cache-Control','private,no-store');
 }
 function save(Request $r){
 $u=(new Desk)->actor($r);abort_unless($u,401);$admin=$r->is('admin/*');
 if($r->input('op')==='read'){
 $r->validate(['items'=>'required|array|max:500','items.*'=>'required|string|max:32']);
 $ids=array_flip($r->input('items'));$list=[];
 foreach($this->rows($r,$u) as $x)if(!$x['read']&&isset($ids[$x['id']]))$list[]=['reader'=>($admin?'s':'p').$u->id,'item'=>$x['id']];
 foreach(array_chunk($list,300) as $part)DB::table('kv_reads')->insertOrIgnore($part);
 }else{
 abort_unless($admin&&$u->id==1,403);
 $v=$r->validate(['op'=>'required|in:send','title'=>'required|string|max:100','body'=>'required|string|max:2000','group'=>'required|in:all,owner,member,one','phone'=>'required_if:group,one|nullable|regex:/^09[0-9]{9}$/','urgent'=>'required|boolean']);
 DB::transaction(function()use($v,$u){
 $g=$v['group'];$q=DB::table('kv_people')->where('status','active');
 if($g==='one')$q->where('phone',$v['phone']);
 if($g==='owner')$q->where('role','owner');
 if($g==='member')$q->where('role','<>','owner');
 $ids=$q->pluck('id');abort_if($ids->isEmpty(),422);
 $label=['all'=>'همه اعضا','owner'=>'صاحبان کسب‌وکار','member'=>'کاربران عادی','one'=>'عضو شماره '.$ids->first()][$g];
 $id=DB::table('kv_alerts')->insertGetId(['title'=>$v['title'],'body'=>$v['body'],'urgent'=>$v['urgent'],'stamp'=>time(),'audience'=>$label,'total'=>$ids->count()]);
 foreach($ids->chunk(300) as $chunk)DB::table('kv_inbox')->insert($chunk->map(fn($i)=>['alert'=>$id,'person'=>$i])->values()->all());
 DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>'alert.send','target'=>(string)$id,'stamp'=>time()]);
 });
 }
 return response()->json(['ok'=>true]);
 }
}
