<?php
namespace App\Modules\Payments;
use Illuminate\Support\Facades\Http;
final class Gateway{
 public static function mode(){return (string)config('kaavina12.mode');}
 public static function ready($mode){
  if($mode==='local')return true;
  $origin=(string)config('kaavina12.callback');
  return in_array($mode,['sandbox','live'],true)&&preg_match('/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/iD',(string)config('kaavina12.merchant'))
   &&($mode==='sandbox'&&!$origin||preg_match('~^https://[a-z0-9.-]+\.[a-z]{2,}/?$~iD',$origin));
 }
 private static function call($x,$op,$params){
  if(!self::ready($x->mode)||$x->mode!==self::mode()||$x->mode==='local')throw new \RuntimeException('Check payment configuration');
  $base=$x->mode==='sandbox'?'https://sandbox.zarinpal.com':'https://api.zarinpal.com';
  $r=Http::acceptJson()->withoutRedirecting()->connectTimeout(5)->timeout(14)->post($base.'/pg/v4/payment/'.$op.'.json',
    ['merchant_id'=>config('kaavina12.merchant'),'amount'=>$x->amount*10]+$params);
  if($op==='verify'&&(string)$r->json('errors.code')==='-51')return ['unpaid'=>true];
  if(!$r->successful()||!is_array($r->json('data')))throw new \RuntimeException('Provider response unavailable');
  return $r->json('data');
 }
 public static function begin($x){
  $origin=rtrim(config('kaavina12.callback')?:request()->getSchemeAndHttpHost(),'/');
  $v=self::call($x,'request',['currency'=>'IRR','description'=>'Pinsu '.$x->code,'callback_url'=>$origin.'/payments/return/'.$x->code]);
  if(($v['code']??0)!=100||!preg_match('/^[A-Za-z0-9_-]{20,80}$/D',$v['authority']??''))throw new \RuntimeException('Missing authority');
  return $v['authority'];
 }
 public static function url($x){
  return ($x->mode==='sandbox'?'https://sandbox.zarinpal.com':'https://www.zarinpal.com').'/pg/StartPay/'.$x->authority;
 }
 public static function check($x){
  $v=self::call($x,'verify',['authority'=>$x->authority]);
  if(isset($v['unpaid']))return false;
  if(!in_array((string)($v['code']??''),['100','101'],true)||!preg_match('/^[1-9][0-9]{0,39}$/D',(string)($v['ref_id']??'')))return null;
  if(isset($v['amount'])&&(string)$v['amount']!==(string)($x->amount*10))return null;
  return (string)$v['ref_id'];
 }
}
