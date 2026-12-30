<?php
namespace App\Modules\Release;
use Illuminate\Support\Facades\Route;
final class ReleaseProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  app('router')->prependMiddlewareToGroup('web',Portal::class);
  if(app()->routesAreCached())return;
  Route::middleware([\App\Modules\Access\LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/release',[Portal::class,'panel'])->name('kaavina.release');
   Route::post('/member/cart35',[Basket::class,'write'])->middleware('throttle:36,1');
  });
 }
}
