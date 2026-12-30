<?php
namespace App\Modules\Sms;
use Illuminate\Support\Facades\Cache;
final class Hook{
 function handle($r,$next){
 $res=$next($r);
 if($r->is('member/action')&&$r->isMethod('post')&&$r->input('op')==='start'&&$res->getStatusCode()===200){
 try{
 $ch=session('challenge09');
 if($ch&&$ch['key']===(json_decode($res->getContent(),true)['key']??null)&&($otp=Cache::store('file')->get('kv09otp:'.$ch['key']))){
 $cfg=Engine::get();
 if($cfg['otpOn'])Engine::send($cfg,'otp',$ch['info']['phone'],['{code}'=>$otp],'otp-'.$ch['key']);
 }
 }catch(\Throwable){logger()->warning('B24 OTP dispatch unavailable');}
 }
 return $res;
 }
}
