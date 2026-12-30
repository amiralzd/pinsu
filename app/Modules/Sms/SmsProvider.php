<?php
namespace App\Modules\Sms;
use Illuminate\Support\Facades\Route;
use Illuminate\Console\Scheduling\Schedule;
final class SmsProvider extends \Illuminate\Support\ServiceProvider{
 function boot():void{
 if(!app()->environment('local'))return;
 if(app()->runningInConsole()){
 $this->commands([Tick::class]);
 $this->callAfterResolving(Schedule::class,fn($s)=>$s->command('kaavina:sms')->everyFiveMinutes()->withoutOverlapping(15));
 }
 app('router')->pushMiddlewareToGroup('web',Hook::class);
 if(!app()->routesAreCached())Route::middleware([\App\Modules\Access\LocalOnly::class,'web'])->group(function(){
 Route::get('/admin/sms',[Desk::class,'index'])->name('kaavina.sms');
 Route::post('/admin/sms',[Desk::class,'save'])->middleware('throttle:30,1');
 });
 }
}
