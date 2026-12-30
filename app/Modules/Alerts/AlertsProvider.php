<?php
namespace App\Modules\Alerts;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class AlertsProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
 foreach(['admin','account','owner'] as $side){
 Route::get("/$side/alerts",[Inbox::class,'index'])->name($side==='admin'?'kaavina.alerts':"kaavina.$side.alerts");
 Route::post("/$side/alerts",[Inbox::class,'save'])->middleware('throttle:90,1');
 }
 });
 }
}
