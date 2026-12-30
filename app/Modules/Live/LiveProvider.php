<?php
namespace App\Modules\Live;
use Illuminate\Support\Facades\Route;
final class LiveProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  app('router')->prependMiddlewareToGroup('web',Desk::class);
  if(app()->routesAreCached())return;
  Route::middleware([\App\Modules\Access\LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/live',[Desk::class,'index'])->name('kaavina.live');
   Route::post('/member/library29',[Desk::class,'save'])->middleware('throttle:90,1');
  });
 }
}
