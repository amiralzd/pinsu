<?php
namespace App\Modules\Team;
use App\Modules\Access\{LocalOnly,Otp};
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;

final class TeamProvider extends ServiceProvider {
 public function boot():void {
  if(!app()->environment('local')) return;
  
  if(!app()->runningInConsole() && request()->is('admin','admin/*')){
   config(['app.debug'=>false,'session.driver'=>'file','session.encrypt'=>true,'session.lifetime'=>30,
    'session.cookie'=>'kv_admin04','session.path'=>'/admin','session.domain'=>null,'session.secure'=>request()->isSecure(),
    'session.http_only'=>true,'session.same_site'=>'strict','session.expire_on_close'=>true]);
  }
  if(app()->routesAreCached()) return;
  Route::middleware([LocalOnly::class,'web'])->prefix('admin')->group(function(){
   Route::get('/',[Access::class,'panel'])->name('kaavina.admin');
   Route::get('security',[Access::class,'security']);
   Route::get('login',[Access::class,'login']);
   Route::get('team',[Access::class,'team']);
   Route::post('team',[Access::class,'save']);
   Route::get('join',[Access::class,'join']);
   Route::post('access',[Access::class,'submit']);
  });
 }
}