<?php
namespace App\Modules\Campaigns;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Install extends \Illuminate\Console\Command {
 protected $signature='kaavina:campaigns {--backup=}';
 protected $description='Initialize local campaigns';
 public function handle():int {
  Setup::guard();
  DB::table('kv_admin_access')->select('role_id')->find(1);
  if(!app('router')->getRoutes()->getByName('kaavina.campaigns'))throw new \RuntimeException('Route unavailable');
  if(config('database.default')==='sqlite' && $this->option('backup')){
   $folder=realpath($this->option('backup'));
   if(!$folder||dirname($folder)!==realpath(base_path())||!str_starts_with(basename($folder),'_kaavina_b23_'))throw new \RuntimeException('Invalid backup folder.');
   $pdo=DB::connection()->getPdo();
   $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
  }
  if($this->call('migrate',['--path'=>'database/kaavina23','--force'=>true,'--no-interaction'=>true])!==0)return 1;
  DB::table("kv_campaigns23")->select("enabled","coupon","rev")->first();DB::table("kv_discounts23")->select("payment","saved")->first();
  $this->info('Campaigns ready.');
  return 0;
 }
}
