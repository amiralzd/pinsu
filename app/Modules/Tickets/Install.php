<?php
namespace App\Modules\Tickets;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Install extends \Illuminate\Console\Command {
 protected $signature='kaavina:tickets {--backup=}';
 protected $description='Initialize local tickets';
 public function handle():int {
  Setup::guard();
  DB::table('kv_admin_access')->select('role_id')->find(1);
  if(!app('router')->getRoutes()->getByName('kaavina.tickets'))throw new \RuntimeException('Route unavailable');
  if(config('database.default')==='sqlite' && $this->option('backup')){
   $folder=realpath($this->option('backup'));
   if(!$folder||dirname($folder)!==realpath(base_path())||!str_starts_with(basename($folder),'_kaavina_b18_'))throw new \RuntimeException('Invalid backup folder.');
   $pdo=DB::connection()->getPdo();
   $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
  }
  if($this->call('migrate',['--path'=>'database/kaavina18','--force'=>true,'--no-interaction'=>true])!==0)return 1;
  $this->info('Tickets ready.');
  return 0;
 }
}
