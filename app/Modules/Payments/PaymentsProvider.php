<?php
namespace App\Modules\Payments;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class PaymentsProvider extends \Illuminate\Support\ServiceProvider{
 public function register():void{
  if(app()->environment('local'))$this->app->bind(\App\Modules\Billing\Bridge::class,Checkout::class);
 }
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   Route::get('/admin/payments',[Desk::class,'index'])->name('kaavina.payments');
   Route::post('/admin/payments',[Desk::class,'manage']);
   Route::get('/account/payments',[Desk::class,'index']);
   Route::post('/account/payments',[Desk::class,'action']);
  });
  Route::get('/payments/return/{code}',[Desk::class,'callback'])->where('code','KP-[A-F0-9]{32}')->middleware('throttle:30,1');
 }
}
