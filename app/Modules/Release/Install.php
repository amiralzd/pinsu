<?php
namespace App\Modules\Release;
use Illuminate\Support\Facades\{DB,Schema};
final class Install extends \Illuminate\Console\Command{
 protected $signature='kaavina:release {--install} {--backup} {--audit} {--stage}';
 public function handle():int{
  \App\Modules\Core\Console\Setup::guard();
  foreach(['kv_library29','kv_listings','kv_people','kv_payments','kv_calendars','kv_reservations','kv_sms_config','kv_tickets','kv_reviews','kv_daily22','kv_payment_switch'] as $t)if(!Schema::hasTable($t))throw new \Exception("Missing $t");
  if($this->option('install')){
   if(!Schema::hasTable('kv_cart35'))Schema::create('kv_cart35',function($t){
    $t->id();$t->unsignedBigInteger('person');$t->unsignedBigInteger('listing');$t->bigInteger('starts');$t->bigInteger('ends');$t->string('day',10);$t->integer('service');$t->integer('schedule');$t->string('title');$t->integer('minutes');$t->bigInteger('price');$t->string('note',250)->nullable();$t->unique(['person','starts']);
   });
   foreach(['listings'=>['state','expires'],'reservations'=>['person','state','starts'],'payments'=>['person','updated'],'tickets'=>['person','stamp'],'reviews'=>['listing','status']] as $table=>$cols){
    $name='kv_'.$table;
    if(!Schema::hasIndex($name,$cols))Schema::table($name,fn($t)=>$t->index($cols,'idx35_'.$table));
   }
  }
  if(!Schema::hasColumns('kv_cart35',['id','person','listing','starts','ends','day','service','schedule','title','minutes','price','note']))throw new \Exception('Cart schema unavailable');
  if($this->option('backup')){
   $id=DB::transaction(fn()=>\App\Modules\Health\Vault::make('پس از نصب B35'));
   \App\Modules\Health\Vault::check($id);$this->info('Verified content backup: '.$id);
  }
  if($this->option('stage'))$this->info('Private staging build: '.Stage::make());
  if($this->option('audit'))$this->line(json_encode(Portal::checks(),JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE));
  $this->info('B30-B35 local schema verified.');
  return 0;
 }
}
