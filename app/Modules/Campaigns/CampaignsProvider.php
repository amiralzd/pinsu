<?php
namespace App\Modules\Campaigns;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class CampaignsProvider extends \Illuminate\Support\ServiceProvider{
 function register():void{
 if(app()->environment('local'))$this->app->bind(\App\Modules\Billing\Bridge::class,Checkout::class);
 }
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole())$this->commands([Install::class]);
 $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
 if(app()->routesAreCached())return;
 Route::middleware([LocalOnly::class,'web'])->group(function(){
 Route::get('/admin/campaigns',[Desk::class,'index'])->name('kaavina.campaigns');
 Route::post('/admin/campaigns',[Desk::class,'save'])->middleware('throttle:50,1');
 Route::post('/account/offer',[Desk::class,'price'])->middleware('throttle:30,1');
 });
 }
}
