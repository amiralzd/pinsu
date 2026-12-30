<?php
namespace App\Modules\Directory;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class DirectoryProvider extends ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/directory',[Listings::class,'page'])->name('kaavina.directory');
   Route::post('/admin/directory',[Listings::class,'review']);
   Route::get('/admin/directory/{id}/{slot}',[Listings::class,'privatePhoto'])->whereNumber(['id','slot']);
   Route::post('/member/listings',[Listings::class,'apply']);
  });
  Route::middleware('web')->group(function(){
   Route::get('/listing/{id}',[Listings::class,'detail'])->whereNumber('id');
   Route::get('/listing/{id}/image/{slot}',[Listings::class,'photo'])->whereNumber(['id','slot']);
  });
 }
}
