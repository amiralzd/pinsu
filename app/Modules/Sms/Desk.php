<?php
namespace App\Modules\Sms;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\{DB,Crypt};
final class Desk{
 function index(Request $r){
 $u=(new \App\Modules\Tickets\Desk)->actor($r);
 if(!$u)return $r->expectsJson()?abort(401):redirect('/admin/login');
 abort_unless($u->id==1,403);
 $cfg=Engine::get();$cfg['linked']=$cfg['key']!=='';unset($cfg['key']);
 $rows=DB::table('kv_sms_events')->orderByDesc('id')->limit(500)->get(['kind','recipient','state','result','stamp']);
 $state=compact('cfg','rows')+['csrf'=>csrf_token(),'demo'=>false];
 return ($r->expectsJson()?response()->json($state):response()->view('sms24.index',compact('state')))->header('Cache-Control','private,no-store');
 }
 function save(Request $r){
 abort_unless((new \App\Modules\Tickets\Desk)->actor($r)?->id==1,403);
 $op=$r->input('op');$cfg=Engine::get();
 if($op==='save'){
 $v=$r->validate(['sender'=>['nullable','string','regex:/^[0-9]{3,20}$/D'],'key'=>['nullable','string','regex:/^[A-Za-z0-9_-]{16,180}$/D'],'live'=>'required|boolean','otpOn'=>'required|boolean','expiryOn'=>'required|boolean','bookingOn'=>'required|boolean','otp'=>'required|string|max:350','booking'=>'required|string|max:350','expiry'=>'required|string|max:350','hours'=>'required|integer|min:1|max:72','days'=>'required|integer|min:1|max:30']);
 $v['key']=$v['key']??$cfg['key'];$v['sender']=$v['sender']??'';
 if($v['live']&&(!$v['key']||!$v['sender']))return response()->json(['message'=>'کلید و خط ارسال را وارد کنید.'],422);
 foreach(['otp'=>['{code}'],'booking'=>['{name}','{time}'],'expiry'=>['{name}','{time}']] as $k=>$tokens){
 foreach($tokens as $t)if(!str_contains($v[$k],$t))return response()->json(['message'=>'متغیرهای ضروری قالب را حفظ کنید.'],422);
 if(strpbrk(str_replace($tokens,'',$v[$k]),'{}')!==false)return response()->json(['message'=>'متغیر ناشناخته در قالب.'],422);
 }
 DB::table('kv_sms_config')->updateOrInsert(['id'=>1],['payload'=>Crypt::encryptString(json_encode($v,JSON_THROW_ON_ERROR))]);
 }elseif($op==='test'||$op==='run'){
 abort_unless($cfg['live']===$r->input('live'),409);
 if($op==='test'){
 $r->validate(['phone'=>['required','string','regex:/^09[0-9]{9}$/D']]);
 Engine::send($cfg,'test',$r->input('phone'),[],bin2hex(random_bytes(12)));
 }else Engine::run();
 }else abort(422);
 return $this->index($r);
 }
}
