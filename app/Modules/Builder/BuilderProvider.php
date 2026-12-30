<?php
namespace App\Modules\Builder;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class BuilderProvider extends ServiceProvider{
 public function boot():void{
  $this->app['router']->pushMiddlewareToGroup('web',Theme::class);
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  if(!app()->routesAreCached()){
   Route::middleware([LocalOnly::class,'web'])->group(function(){
    Route::get('/admin/builder',[Builder::class,'page'])->name('kaavina.builder');
    Route::post('/admin/builder',[Builder::class,'save']);
   });
  }
 }
}
