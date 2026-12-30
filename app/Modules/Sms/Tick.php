<?php
namespace App\Modules\Sms;
final class Tick extends \Illuminate\Console\Command{
 protected $signature='kaavina:sms {--init}';
 protected $description='Process local Pinsu SMS reminders';
 function handle():int{
 \App\Modules\Core\Console\Setup::guard();
 if($this->option('init')){
 if(!app('router')->getRoutes()->getByName('kaavina.sms'))throw new \RuntimeException('SMS route not found');
 return $this->call('migrate',['--path'=>'database/kaavina24','--force'=>true,'--no-interaction'=>true]);
 }
 $this->info('Processed: '.Engine::run());return 0;
 }
}
