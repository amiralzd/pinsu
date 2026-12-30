<?php
namespace App\Modules\AdminNav;
final class AdminNavProvider extends \Illuminate\Support\ServiceProvider{
 public function boot():void{
  if(app()->environment('local'))$this->app['router']->prependMiddlewareToGroup('web',Panel::class);
 }
}
