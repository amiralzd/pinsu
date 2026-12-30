<?php
namespace App\Modules\Team;
use App\Modules\Access\{LocalOnly,Otp};
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Ticket extends \Illuminate\Console\Command {
 protected $signature='kaavina:admin {--recover} {--install} {--backup=}';
 protected $description='Create a single-use local enrollment or recovery code';
 public function handle():int {
  Setup::guard();
  if(!config('app.key') || !is_writable(storage_path('framework/sessions'))) throw new \RuntimeException('Check APP_KEY and session directory');
  decrypt(encrypt('test'));
  if($this->option('install')){
    if(!DB::table('kv_admin_access')->where('id',1)->exists())throw new \RuntimeException('B03 required.');
    app(\App\Modules\Core\Registry::class)->snapshot();
    $route=app('router')->getRoutes()->match(\Illuminate\Http\Request::create('/admin'));
    if($route->getActionName()!==Access::class.'@panel') throw new \RuntimeException('Route conflict');
    if(config('database.default')==='sqlite' && $this->option('backup')){
     $folder=realpath($this->option('backup'));
     if(!$folder||dirname($folder)!==realpath(base_path())||!str_starts_with(basename($folder),'_kaavina_b04_'))throw new \RuntimeException('Invalid backup folder.');
     $pdo=DB::connection()->getPdo();
     $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
    }
    if($this->call('migrate',['--path'=>'database/kaavina04','--force'=>true,'--no-interaction'=>true])!==0)return 1;
    if(DB::table('kv_admin_access')->where('id',1)->value('username'))return 0;
  }
  return DB::transaction(function(){
    $q=DB::table('kv_admin_access')->where('id',1);
    $row=(clone $q)->lockForUpdate()->first() ?? throw new \RuntimeException("Missing admin setup");
    if($row->username && !$this->option('recover')){$this->info('Administrator already configured.');return 0;}
    $ticket=strtoupper(bin2hex(random_bytes(12)));
    $q->update(['ticket'=>hash('sha256',$ticket),'expires'=>time()+600]);
    $this->info('Single-use '.($row->username?'recovery':'setup').' code (10 minutes): '.$ticket);
    return 0;
  });
 }
}
