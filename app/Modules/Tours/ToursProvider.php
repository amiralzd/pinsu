<?php
namespace App\Modules\Tours;
use Illuminate\Support\Facades\Route;
use App\Modules\Access\LocalOnly;
final class ToursProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole())$this->commands([Install::class]);
 app('router')->prependMiddlewareToGroup('web',Theme::class);
 if(app()->routesAreCached())return;
 Route::middleware([LocalOnly::class,'web'])->group(function(){
 foreach(['admin','account'] as $side){
 Route::get('/'.$side.'/tours',[Desk::class,'index'])->name('kaavina.tours.'.$side);
 Route::post('/'.$side.'/tours',[Desk::class,'save'])->middleware('throttle:40,1');
 Route::get('/'.$side.'/tours/{id}',[Desk::class,'file'])->whereUuid('id');
 }
 Route::get('/tour26/{id}',[Desk::class,'file'])->whereUuid('id');
 });
 }
}
