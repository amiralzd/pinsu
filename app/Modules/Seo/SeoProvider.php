<?php
namespace App\Modules\Seo;
use App\Modules\Access\LocalOnly;
use Illuminate\Support\Facades\Route;
final class SeoProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole())$this->commands([Install::class]);
 $this->app->make(\Illuminate\Contracts\Http\Kernel::class)->pushMiddleware(Alias::class);
 $this->app['router']->prependMiddlewareToGroup('web',Theme::class);
 if(app()->routesAreCached())return;
 Route::middleware([LocalOnly::class,'web'])->group(function(){
 Route::get('/admin/seo',[Desk::class,'index'])->name('kaavina.seo');
 Route::post('/admin/seo',[Desk::class,'save'])->middleware('throttle:60,1');
 });
 Route::get('/sitemap.xml',[Desk::class,'map'])->name('kv20.map');
 }
}
