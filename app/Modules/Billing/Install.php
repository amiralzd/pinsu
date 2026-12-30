<?php
namespace App\Modules\Billing;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Install extends \Illuminate\Console\Command {
 protected $signature='kaavina:billing {--backup=}';
 protected $description='Initialize local billing';
 public function handle():int {
  Setup::guard();
  DB::table('kv_admin_access')->select('role_id')->find(1);
  if(!app('router')->getRoutes()->getByName('kaavina.billing'))throw new \RuntimeException('Route unavailable');
  if(config('database.default')==='sqlite' && $this->option('backup')){
   $folder=realpath($this->option('backup'));
   if(!$folder||dirname($folder)!==realpath(base_path())||!str_starts_with(basename($folder),'_kaavina_b11_'))throw new \RuntimeException('Invalid backup folder.');
   $pdo=DB::connection()->getPdo();
   $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
  }
  if($this->call('migrate',['--path'=>'database/kaavina11','--force'=>true,'--no-interaction'=>true])!==0)return 1;
  $this->info('Billing ready.');
  return 0;
 }
}
