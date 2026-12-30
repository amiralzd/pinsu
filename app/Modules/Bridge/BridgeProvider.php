<?php
namespace App\Modules\Bridge;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class BridgeProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  app('router')->prependMiddlewareToGroup('web',PublicView::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   foreach(['bridge','hours','reports'] as $name){
    Route::get('/admin/'.$name,[Desk::class,'index'])->name('kaavina.b28.'.$name);
    if($name!=='bridge')Route::post('/admin/'.$name,[Desk::class,'write'])->middleware('throttle:30,1');
   }
   Route::post('/member/report28',[Desk::class,'submit'])->middleware('throttle:6,1');
  });
 }
}
