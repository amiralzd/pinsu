<?php
namespace App\Modules\Sms;
use Illuminate\Support\Facades\{DB,Crypt,Http,RateLimiter};
final class Engine{
 const DEFAULTS=['live'=>false,'sender'=>'','key'=>'','otpOn'=>true,'bookingOn'=>true,'expiryOn'=>true,'hours'=>2,'days'=>3,
 'otp'=>'پینسو | کد تأیید شما {code} است. اعتبار کد ۲ دقیقه است.',
 'booking'=>'یادآوری پینسو | نوبت شما در {name} برای {time} ثبت شده است.',
 'expiry'=>'اشتراک {name} در تاریخ {time} به پایان می‌رسد. برای تمدید وارد پنل پینسو شوید.'];
 static function get(){
 $s=DB::table('kv_sms_config')->where('id',1)->value('payload');
 return $s?json_decode(Crypt::decryptString($s),true,512,JSON_THROW_ON_ERROR)+self::DEFAULTS:self::DEFAULTS;
 }
 static function send($c,$kind,$to,$vars,$ref){
 if(!preg_match('/^09[0-9]{9}$/D',$to))return false;
 $live=$c['live'];$ref=($live?'real-':'demo-').$ref;
 $q=DB::table('kv_sms_events');
 if(!$q->insertOrIgnore(['ref'=>$ref,'kind'=>$kind,'recipient'=>substr($to,0,4).'***'.substr($to,-4),'state'=>$live?'pending':'demo','stamp'=>time()]))return false;
 if(!$live)return true;
 $state='unknown';$result=null;
 try{
 if($kind==='otp'&&(RateLimiter::tooManyAttempts('sms24'.hash('sha256',$to),5)||RateLimiter::tooManyAttempts('sms24all',100))){
 $state='failed';$result='limit';
 }else{
 if($kind==='otp'){RateLimiter::hit('sms24'.hash('sha256',$to),3600);RateLimiter::hit('sms24all',3600);}
 $r=Http::asForm()->withoutRedirecting()->connectTimeout(3)->timeout(7)->post('https://api.kavenegar.com/v1/'.rawurlencode($c['key']).'/sms/send.json',['receptor'=>$to,'sender'=>$c['sender'],'message'=>strtr($kind==='test'?'پیام آزمایشی پینسو':$c[$kind],$vars)]);
 $id=$r->json('entries.0.messageid');
 if($r->successful()&&(int)$r->json('return.status')===200&&is_numeric($id)&&$id>0){$state='accepted';$result=(string)$id;}
 elseif(is_numeric($r->json('return.status'))&&(int)$r->json('return.status')!==200){$state='failed';$result='API '.(int)$r->json('return.status');}
 }
 }catch(\Throwable){}
 $q->where('ref',$ref)->update(compact('state','result'));return true;
 }
 static function run(){
 $c=self::get();$now=time();$n=0;
 foreach(['booking','expiry'] as $k){
 if(!$c[$k.'On'])continue;
 $q=$k==='booking'?DB::table('kv_reservations as r')->join('kv_listings as l','l.id','=','r.listing')->where('r.state','confirmed')->select('r.id','r.phone','l.name','r.starts as due'):DB::table('kv_listings as l')->join('kv_people as p','p.id','=','l.person')->where('p.status','active')->select('l.id','p.phone','l.name','l.expires as due');
 $col=$k==='booking'?'r.starts':'l.expires';
 $rows=$q->where('l.state','published')->whereBetween($col,[$now+1,$now+($k==='booking'?$c['hours']*3600:$c['days']*86400)])->orderBy($col)->get();
 foreach($rows as $row){
 if($row->due<=time())continue;
 $dt=\Carbon\Carbon::createFromTimestamp($row->due,'Asia/Tehran');
 $date=class_exists(\IntlDateFormatter::class)?(new \IntlDateFormatter('fa_IR@calendar=persian',0,0,'Asia/Tehran',0,'yyyy/MM/dd HH:mm'))->format($dt):$dt->format('Y/m/d H:i');
 if(self::send($c,$k,$row->phone,['{name}'=>$row->name,'{time}'=>$date],$k.'-'.$row->id.'-'.$row->due))$n++;
 if($n>=30)return $n;
 }
 }
 return $n;
 }
}
