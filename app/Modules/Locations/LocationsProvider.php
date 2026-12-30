<?php
namespace App\Modules\Locations;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class LocationsProvider extends ServiceProvider{
 public function boot():void{
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(!app()->routesAreCached()){
  }
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  if(!app()->routesAreCached()){
   Route::middleware([LocalOnly::class,'web'])->group(function(){
    Route::get('/admin/locations',[Locations::class,'page'])->name('kaavina.locations');
    Route::post('/admin/locations',[Locations::class,'save']);
   });
  }
 }
}
