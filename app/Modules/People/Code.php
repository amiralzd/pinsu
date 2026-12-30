<?php
namespace App\Modules\People;
use Illuminate\Support\Facades\Cache;
final class Code extends \Illuminate\Console\Command{
 protected $signature='kaavina:otp {challenge}';
 protected $description='Read one pending local B09 test code';
 public function handle():int{
  $k=$this->argument('challenge');
  $code=preg_match('/^[a-f0-9]{16}$/D',$k)?Cache::store('file')->get('kv09otp:'.$k):null;
  if(!$code){$this->error('Expired or unknown challenge.');return 1;}
  $this->line("Local test OTP: ".$code);return 0;
 }
}
