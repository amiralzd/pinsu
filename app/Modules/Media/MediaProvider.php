<?php
namespace App\Modules\Media;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class MediaProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole())$this->commands([Install::class]);
 $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
 if(app()->routesAreCached())return;
 Route::middleware([LocalOnly::class,'web'])->group(function(){
 Route::get('/admin/media',[Desk::class,'index'])->name('kaavina.media');
 Route::post('/admin/media',[Desk::class,'save'])->middleware('throttle:120,1');
 Route::get("/admin/media/{id}",[Desk::class,"privateFile"])->whereUuid("id");
 });
 Route::get("/media21/{id}.webp",[Desk::class,"published"])->whereUuid("id");
 }
}
