<?php
namespace App\Modules\Access;
final class Otp {
 public static function base32(string $bytes):string {
  $out='';$bits='';
  foreach(str_split($bytes) as $byte)$bits.=sprintf('%08b',ord($byte));
  foreach(str_split($bits,5) as $part)$out.='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[bindec(str_pad($part,5,'0'))];
  return $out;
 }
 public static function code(string $secret,int $step):string {
  $mac=hash_hmac('sha1',pack('N2',0,$step),$secret,true);
  $num=unpack('N',substr($mac,ord($mac[19])&15,4))[1]&0x7fffffff;
  return sprintf('%06d',$num%1000000);
 }
 public static function check(string $key,string $input,int $last):int {
  $now=intdiv(time(),30);
  foreach([$now,$now-1,$now+1] as $i)if($i>$last && hash_equals(self::code($key,$i),$input))return $i;
  return 0;
 }
}
