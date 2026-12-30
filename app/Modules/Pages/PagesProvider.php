<?php
namespace App\Modules\Pages;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class PagesProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/pages',[Desk::class,'index'])->name('kaavina.pages');
   Route::post('/admin/pages',[Desk::class,'save']);
   Route::post('/contact/message',[Desk::class,'send'])->middleware('throttle:6,1');
   Route::redirect('/faq','/help#s9faq');
  });
 }
}
