<?php
namespace App\Modules\Billing;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class BillingProvider extends ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  $this->app['router']->pushMiddlewareToGroup('web',Bridge::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/billing',[Billing::class,'admin'])->name('kaavina.billing');
   Route::post('/admin/billing',[Billing::class,'save']);
   Route::get('/account/subscriptions',[Billing::class,'mine']);
   Route::post('/account/subscriptions',[Billing::class,'renew']);
  });
 }
}
