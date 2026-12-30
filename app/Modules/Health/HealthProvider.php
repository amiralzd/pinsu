<?php
namespace App\Modules\Health;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class HealthProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  app('router')->prependMiddlewareToGroup('web',Menu::class);
  if(app()->routesAreCached())return;
  foreach(['health','backups','menus'] as $page){
   Route::get('/admin/'.$page,[Desk::class,'index'])->middleware([LocalOnly::class,'web','throttle:50,1'])->name('kaavina.b27.'.$page);
   if($page!=='health')Route::post('/admin/'.$page,[Desk::class,'write'])->middleware([LocalOnly::class,'web','throttle:12,1']);
  }
 }
}
