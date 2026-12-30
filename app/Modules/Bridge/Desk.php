<?php
namespace App\Modules\Bridge;
use Illuminate\Support\Facades\{DB,Schema};
use Illuminate\Http\Request;
use App\Modules\People\Member;
use App\Modules\Directory\Listings;
use App\Modules\Reservations\Calendar;
final class Desk{
 function index(Request $r){
  $u=(new \App\Modules\Tickets\Desk)->actor($r);
  if(!$u){if($r->expectsJson())abort(401);return redirect('/admin/login');}
  abort_unless($u->id==1,403);
  $page=$r->segment(2);
  $state=['tab'=>$page,'demo'=>false,'csrf'=>csrf_token(),'time'=>time()]+$this->data($page);
  return $r->expectsJson()?response()->json($state):response()->view('bridge28.index',compact('state'));
 }
 private function data($p){
  if($p==='bridge'){
   $counts=[];
   foreach(['categories','locations','listings','rates','articles','info_pages','people','payments','reviews','reservations'] as $k){
    try{$counts[$k]=DB::table('kv_'.$k)->count();}catch(\Throwable){$counts[$k]=null;}
   }
   return ['counts'=>$counts];
  }
  if($p==='hours'){
   $rows=[];
   $db=DB::table('kv_calendars')->get()->keyBy('listing');
   foreach(Listings::rows() as $x){
    $id=$x['id'];$cal=$db->get($id);
    $s=$cal?json_decode($cal->settings,true):null;
    $w=$s['week']??array_fill(0,7,['','','','']);
    if(!$s)foreach(['شنبه','یکشنبه','دوشنبه','سه‌شنبه','چهارشنبه','پنجشنبه','جمعه'] as $i=>$day){
     $a=$x['info']["hours_{$i}_from"]??'';$b=$x['info']["hours_{$i}_to"]??'';
     if(in_array($day,$x['info']['openDays']??[],true)&&$a&&$b)$w[$i]=[$a,$b,'',''];
    }
    $rows[]=['id'=>$id,'name'=>$x['name'],'region'=>$x['region'],'live'=>$x['live'],'enabled'=>$s['enabled']??false,'week'=>$w,'closed'=>$s['closed']??[],'rev'=>$cal->rev??0];
   }
   return ['shops'=>$rows];
  }
  return ['reports'=>DB::table('kv_reports28 as r')->leftJoin('kv_listings as l','r.listing','=','l.id')->select('r.*','l.name')->orderByDesc('r.id')->get()];
 }
 function write(Request $r){
  $u=(new \App\Modules\Tickets\Desk)->actor($r);abort_unless($u&&$u->id==1,403);
  $page=$r->segment(2);$r->validate(['id'=>'required|integer|min:1','rev'=>'required|integer|min:0']);
  $id=$r->integer('id');
  DB::transaction(function()use($id,$u,$r,$page){
   if($page==='hours'){
    abort_unless(DB::table('kv_listings')->where('id',$id)->lockForUpdate()->first(),404);
    $v=Calendar::read($id);
    abort_unless($v['rev']==$r->integer('rev'),409);
    $r->validate(['week'=>'required|array|size:7','closed'=>'present|array|max:120','closed.*'=>'date_format:Y-m-d|distinct']);
    $v['week']=$r->input('week');$v['closed']=$r->input('closed');
    Calendar::update(Request::create('/','POST',$v),$id);
    $op='تنظیم ساعات کاری';
   }else{
    $v=$r->validate(['state'=>'required|in:review,resolved,rejected','note'=>'required|string|max:600']);
    $row=DB::table('kv_reports28')->where('id',$id)->lockForUpdate()->first();
    abort_unless($row&&$row->rev==$r->integer('rev')&&in_array($row->state,['new','review']),409);
    abort_unless(DB::table('kv_reports28')->where('id',$id)->where('rev',$row->rev)->update($v+['rev'=>$row->rev+1,'updated'=>time()]),409);
    $op='رسیدگی به گزارش '.$v['state'];
   }
   DB::table('kv_team_history')->insert(['actor'=>$u->username,'operation'=>$op,'target'=>(string)$id,'stamp'=>time()]);
  });
  return response()->json($this->data($page));
 }
 function submit(Request $r){
  $user=Member::user();abort_unless($user,401);
  $v=$r->validate(['listing'=>'required|integer|min:1','kind'=>'required|in:issue,edit','topic'=>'required|in:address,hours,phone,closed,abuse,other','body'=>'required|string|min:8|max:1200']);
  abort_unless(Listings::rows('public',$v['listing']),404);
  $id=DB::transaction(function()use($user,$v){
   DB::table('kv_people')->where('id',$user->id)->lockForUpdate()->first();
   abort_if(DB::table('kv_reports28')->where(['listing'=>$v['listing'],'person'=>$user->id,'kind'=>$v['kind'],'topic'=>$v['topic']])->whereIn('state',['new','review'])->exists(),409);
   return DB::table('kv_reports28')->insertGetId($v+['person'=>$user->id,'state'=>'new','note'=>'','rev'=>1,'stamp'=>time(),'updated'=>time()]);
  });
  return response()->json(['id'=>$id],201);
 }
}
