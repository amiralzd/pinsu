<?php
namespace App\Modules\Advertising;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class AdvertisingProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   foreach(['admin','account'] as $side){
    Route::get('/'.$side.'/ads',[Studio::class,'page'])->name($side==='admin'?'kaavina.ads':'kaavina.myads');
    Route::post('/'.$side.'/ads',[Studio::class,'save']);
    Route::get('/'.$side.'/ads/image/{id}',[Studio::class,'image'])->whereNumber('id');
   }
   Route::get('/promotions/{city}',[Delivery::class,'feed'])->where('city','c[0-9]+')->middleware('throttle:90,1');
   Route::post('/promotions/event',[Delivery::class,'event'])->middleware('throttle:120,1');
   Route::get('/promotions/image/{id}',[Delivery::class,'image'])->whereNumber('id');
  });
 }
}
