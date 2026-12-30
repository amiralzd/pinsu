<?php
namespace App\Modules\Admin;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Core\Registry;
use Illuminate\Http\Request;

final class AdminServiceProvider extends ServiceProvider
{
    public function boot(): void
    {
        if ($this->app->environment('local') && !$this->app->routesAreCached()) {
            Route::get('/admin', [Dashboard::class,'dashboard'])->name('kaavina.admin');
        }
    }

}
