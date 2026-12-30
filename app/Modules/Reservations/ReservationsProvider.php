<?php
namespace App\Modules\Reservations;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class ReservationsProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   foreach(['admin','owner','account'] as $side){
    Route::get('/'.$side.'/reservations',[Desk::class,'index'])->name($side==='admin'?'kaavina.reservations':'kaavina.'.$side.'.reservations');
    Route::post('/'.$side.'/reservations',[Desk::class,'action']);
   }
   Route::get('/reserve/{listing}',[Desk::class,'index'])->whereNumber('listing');
   Route::post('/reserve/{listing}',[Desk::class,'action'])->whereNumber('listing');
  });
 }
}
