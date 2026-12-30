<?php
namespace App\Modules\Campaigns;
use App\Modules\Identity\Identity;
use App\Modules\People\{Member,People};
use App\Modules\Billing\Billing;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
final class Desk{
 private function admin(){
 $a=Identity::actor();abort_unless($a&&$a->id==1,403);return $a;
 }
 function index(){
 if(!Identity::actor())return redirect('/admin/login');
 $this->admin();
 $rows=DB::table('kv_campaigns23')->orderByDesc('id')->get();
 $stats=DB::table('kv_discounts23 as d')->join('kv_payments as p','p.id','=','d.payment')
 ->selectRaw('d.campaign,p.mode,p.state,p.kind,COUNT(*) AS orders,SUM(d.saved) AS saved,SUM(p.amount) AS revenue')->groupBy('d.campaign','p.mode','p.state','p.kind')->get();
 $state=compact('rows','stats')+['csrf'=>csrf_token(),'now'=>time()];
 return response()->view('campaigns23.index',compact('state'));
 }
 function save(Request $r){
 $a=$this->admin();
 $r->validate(['id'=>'required|integer|min:0','rev'=>'required|integer','op'=>'required|in:toggle,save','enabled'=>'required|boolean']);
 return DB::transaction(function()use($a,$r){
 $id=$r->integer('id');$q=DB::table('kv_campaigns23');$x=$id?(clone $q)->lockForUpdate()->find($id):null;
 if($id&&(!$x||$x->rev!==$r->integer('rev')))abort(409);
 $v=['enabled'=>$r->boolean('enabled'),'rev'=>($x->rev??0)+1];
 if($r->op==='save'){
 $v+=$r->validate(['name'=>'required|string|max:90','coupon'=>['nullable','string','regex:/^[A-Za-z0-9_-]{3,32}$/D'],'scope'=>'required|in:sale,renew,both','tier'=>'required|integer|in:-1,0,1,2','months'=>'required|integer|in:0,1,12','kind'=>'required|in:percent,fixed','value'=>'required|integer|between:1,1200000000','cap'=>'required|integer|between:0,1200000000','minimum'=>'required|integer|between:0,1200000000','quota'=>'required|integer|between:0,1000000','personal'=>'required|integer|between:0,1000000','starts'=>'required|integer|min:1','ends'=>'required|integer|gt:starts|max:4102444800']);
 $v['coupon']=filled($v['coupon']??null)?strtoupper($v['coupon']):null;
 if($v['kind']==='percent'&&$v['value']>99)People::fail('درصد تخفیف باید بین ۱ تا ۹۹ باشد.');
 if($v['kind']==='fixed')$v['cap']=0;
 if($v['coupon']&&(clone $q)->where('id','<>',$id)->where('coupon',$v['coupon'])->exists())People::fail('این کد قبلاً استفاده شده است.');
 }else abort_unless($id,422);
 if($id)(clone $q)->where('id',$id)->update($v);else $id=$q->insertGetId($v);
 DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>'campaign.'.$r->op,'target'=>(string)$id,'stamp'=>time()]);
 return response()->json($q->find($id));
 });
 }
 static function quote($r,$base,$tier,$months,$kind,$person,$mode){
 $r->validate(['coupon'=>['nullable','string','regex:/^[a-zA-Z0-9_-]{3,32}$/D']]);
 $code=strtoupper(trim((string)$r->input('coupon')));$now=time();$valid=false;
 $offers=DB::table('kv_campaigns23')->where('enabled',1)->where('starts','<=',$now)->where('ends','>',$now)->where('minimum','<=',$base)
 ->whereIn('scope',['both',$kind])->whereIn('tier',[-1,$tier])->whereIn('months',[0,$months])
 ->where(fn($q)=>$q->whereNull('coupon')->orWhere('coupon',$code))->orderBy('id')->lockForUpdate()->get();
 $out=['base'=>(int)$base,'amount'=>(int)$base,'saved'=>0,'campaign'=>0,'rev'=>0,'name'=>'','coupon'=>$code];
 foreach($offers as $o){
 $uses=DB::table('kv_discounts23 as d')->join('kv_payments as p','p.id','=','d.payment')->where('d.campaign',$o->id)->where('p.mode',$mode)->whereNotIn('p.state',['failed','cancelled'])->lockForUpdate()->pluck('p.person');
 if(($o->quota&&$uses->count()>=$o->quota)||($o->personal&&$uses->filter(fn($p)=>$p==$person)->count()>=$o->personal))continue;
 $cut=$o->kind==='fixed'?$o->value:min(intdiv($base*$o->value,100),$o->cap?:$base);
 $cut=min($cut,$base-1000);if($cut<=0)continue;
 if($o->coupon)$valid=true;
 if($cut>$out['saved']||($o->coupon&&$cut===$out['saved']))$out=array_replace($out,['amount'=>$base-$cut,'saved'=>$cut,'campaign'=>$o->id,'rev'=>$o->rev,'name'=>$o->name,'manual'=>(bool)$o->coupon]);
 }
 if($code!==''&&!$valid)People::fail('کد نامعتبر است یا شرایط و ظرفیت استفاده از آن فراهم نیست.');
 return $out;
 }
 function price(Request $r){
 $u=Member::user();abort_unless($u,401);
 $r->validate(['kind'=>'required|in:sale,renew','tier'=>'required_if:kind,sale|nullable|integer|between:0,2','months'=>'required|integer|in:1,12','rev'=>'required|integer','id'=>'required_if:kind,renew|nullable|integer|min:1']);
 return DB::transaction(function()use($u,$r){
 $tier=$r->integer('tier');
 if($r->kind==='renew'){
 $l=DB::table('kv_listings')->where('person',$u->id)->where('state','published')->find($r->integer('id'));abort_unless($l,403);$tier=$l->tier;
 }
 $base=Billing::quote($tier,$r->integer('months'),$r->rev,$r->kind);
 return response()->json(self::quote($r,$base,$tier,$r->integer('months'),$r->kind,$u->id,\App\Modules\Payments\Gateway::mode()));
 },3);
 }
}
