<?php
namespace App\Modules\Analytics;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class AnalyticsProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole())$this->commands([Install::class]);
 $this->app['router']->pushMiddlewareToGroup('web',Track::class);
 if(app()->routesAreCached())return;
 Route::middleware([LocalOnly::class,'web'])->group(function(){
 Route::get('/admin/analytics',[Desk::class,'index'])->name('kaavina.analytics');
 Route::post('/events22/search',[Track::class,'search'])->middleware('throttle:50,1');
 });
 }
}
