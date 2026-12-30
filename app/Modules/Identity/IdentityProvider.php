<?php
namespace App\Modules\Identity;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class IdentityProvider extends ServiceProvider{
 public function boot():void{
  $this->app['router']->pushMiddlewareToGroup('web',Theme::class);
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  if(!app()->routesAreCached()){
   Route::middleware([LocalOnly::class,'web'])->group(function(){
    Route::get('/admin/identity',[Identity::class,'page'])->name('kaavina.identity');
    Route::post('/admin/identity',[Identity::class,'save']);
   });
  }
 }
}
