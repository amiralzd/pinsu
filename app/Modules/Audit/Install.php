<?php
namespace App\Modules\Audit;
final class Install extends \Illuminate\Console\Command{
 protected $signature='kaavina:audit {--init}';
 protected $description='Initialize local Kaavina activity log';
 public function handle():int{
  \App\Modules\Core\Console\Setup::guard();
  foreach(['kv_admin_log','kv_team_history','kv_admin_access','kv_admin_devices'] as $t)
   if(!\Illuminate\Support\Facades\Schema::hasTable($t))throw new \RuntimeException("Missing admin table: ".$t);
  return $this->call('migrate',['--path'=>'database/kaavina25','--force'=>true,'--no-interaction'=>true]);
 }
}
