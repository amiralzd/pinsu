<?php
namespace App\Modules\Journal;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class JournalProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/journal',[Desk::class,'index'])->name('kaavina.journal');
   Route::post('/admin/journal',[Desk::class,'save']);
   Route::get('/admin/journal/image/{id}',[Desk::class,'image'])->whereNumber('id');
   Route::get('/journal/image/{id}',[Desk::class,'image'])->whereNumber('id');
  });
 }
}
