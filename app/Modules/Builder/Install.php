<?php
namespace App\Modules\Builder;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Install extends \Illuminate\Console\Command {
 protected $signature='kaavina:builder {--backup=}';
 protected $description='Initialize local site preferences';
 public function handle():int {
  Setup::guard();
  DB::table('kv_admin_access')->select('role_id')->find(1);
  if(!app('router')->getRoutes()->getByName('kaavina.builder'))throw new \RuntimeException('Route unavailable');
  if(config('database.default')==='sqlite' && $this->option('backup')){
   $folder=realpath($this->option('backup'));
   if(!$folder||dirname($folder)!==realpath(base_path())||!str_starts_with(basename($folder),'_kaavina_b06_'))throw new \RuntimeException('Invalid backup folder.');
   $pdo=DB::connection()->getPdo();
   $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
  }
  if($this->call('migrate',['--path'=>'database/kaavina06','--force'=>true,'--no-interaction'=>true])!==0)return 1;
  if(!DB::table('kv_identity_versions')->exists())throw new \RuntimeException("B05 required");
  $this->info('Builder settings ready.');
  return 0;
 }
}
