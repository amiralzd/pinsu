<?php
namespace App\Modules\Taxonomy;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class TaxonomyProvider extends ServiceProvider{
 public function boot():void{
  $this->app['router']->pushMiddlewareToGroup('web',Theme::class);
  if(!app()->routesAreCached()){
   Route::get("/directory/{slug}",[Taxonomy::class,"show"])->middleware("web")->name("kv07.show");
   Route::get("/kv07/image/{key}",[Taxonomy::class,"image"])->name("kv07.image");
  }
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  if(!app()->routesAreCached()){
   Route::middleware([LocalOnly::class,'web'])->group(function(){
    Route::get('/admin/taxonomy',[Taxonomy::class,'page'])->name('kaavina.taxonomy');
    Route::post('/admin/taxonomy',[Taxonomy::class,'save']);
   });
  }
 }
}
