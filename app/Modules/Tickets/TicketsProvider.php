<?php
namespace App\Modules\Tickets;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class TicketsProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   foreach(['admin','account','owner'] as $side){
    $p='/'.$side.'/tickets';
    Route::get($p,[Desk::class,'index'])->name($side==='admin'?'kaavina.tickets':"kaavina.$side.tickets");
    Route::post($p,[Desk::class,'action'])->middleware('throttle:50,1');
    Route::get("$p/thread/{ticket}",[Desk::class,'thread'])->whereNumber('ticket');
    Route::get("$p/image/{message}",[Desk::class,'image'])->whereNumber('message');
   }
  });
 }
}
