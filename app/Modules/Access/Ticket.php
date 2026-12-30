<?php
namespace App\Modules\Access;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Console\Setup;
final class Ticket extends \Illuminate\Console\Command {
 protected $signature='kaavina:admin {--recover} {--install}';
 protected $description='Create a single-use local enrollment or recovery code';
 public function handle():int {
  Setup::guard();
  if(!config('app.key') || !is_writable(storage_path('framework/sessions'))) throw new \RuntimeException('Check APP_KEY and session directory');
  decrypt(encrypt('test'));
  if($this->option('install')){
    app(\App\Modules\Core\Registry::class)->snapshot();
    $route=app('router')->getRoutes()->match(\Illuminate\Http\Request::create('/admin'));
    if($route->getActionName()!==Access::class.'@panel') throw new \RuntimeException('Route conflict');
    if($this->call('migrate',['--path'=>'database/kaavina03','--force'=>true,'--no-interaction'=>true])!==0)return 1;
    DB::table('kv_admin_access')->insertOrIgnore(['id'=>1,'revision'=>0]);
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
