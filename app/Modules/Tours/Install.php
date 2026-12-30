<?php
namespace App\Modules\Tours;
final class Install extends \Illuminate\Console\Command{
 protected $signature='kaavina:tours {--init}';
 protected $description='Initialize local Kaavina tour manager';
 public function handle():int{
  \App\Modules\Core\Console\Setup::guard();
  foreach(['kv_listings','kv_team_history','kv_admin_access','kv_admin_devices'] as $t)
   if(!\Illuminate\Support\Facades\Schema::hasTable($t))throw new \RuntimeException("Missing admin table: ".$t);
  return $this->call('migrate',['--path'=>'database/kaavina26','--force'=>true,'--no-interaction'=>true]);
 }
}
