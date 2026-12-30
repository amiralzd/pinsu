<?php
namespace App\Modules\Reviews;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class ReviewsProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(!app()->environment('local'))return;
  if(app()->runningInConsole())$this->commands([Install::class]);
  $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
  if(app()->routesAreCached())return;
  Route::middleware([LocalOnly::class,'web'])->group(function(){
   foreach(['admin','owner','account'] as $side){
    Route::get('/'.$side.'/reviews',[Desk::class,'index'])->name($side==='admin'?'kaavina.reviews':'kaavina.'.$side.'.reviews');
    Route::post('/'.$side.'/reviews',[Desk::class,'action']);
   }
   Route::get('/reviews/{listing}',[Desk::class,'index'])->whereNumber('listing');
   Route::post('/reviews/{listing}',[Desk::class,'action'])->whereNumber('listing');
  });
 }
}
