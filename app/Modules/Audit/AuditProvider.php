<?php
namespace App\Modules\Audit;
use Illuminate\Support\Facades\Route;
final class AuditProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  app('router')->pushMiddlewareToGroup('web',Record::class);
  if(!app()->routesAreCached())Route::middleware([\App\Modules\Access\LocalOnly::class,'web'])->get('/admin/audit',[Desk::class,'index'])->name('kaavina.audit');
 }
}
