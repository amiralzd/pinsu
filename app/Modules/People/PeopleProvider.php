<?php
namespace App\Modules\People;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class PeopleProvider extends ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class,Code::class]);
  elseif(!request()->is('admin','admin/*'))config(['session.driver'=>'file','session.encrypt'=>true,'session.lifetime'=>120,'session.cookie'=>'kv_person09','session.path'=>'/','session.domain'=>null,'session.secure'=>request()->isSecure(),'session.http_only'=>true,'session.same_site'=>'lax','app.debug'=>false]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  $this->app['router']->pushMiddlewareToGroup('web',Guard::class);
  if(!app()->routesAreCached())Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/people',[People::class,'page'])->name('kaavina.people');
   Route::post('/admin/people',[People::class,'save']);
   Route::post('/member/action',[Member::class,'action']);
  });
 }
}
