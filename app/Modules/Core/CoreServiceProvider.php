<?php

namespace App\Modules\Core;

use Illuminate\Support\ServiceProvider;

final class CoreServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(Registry::class);
        foreach (config('kaavina.disks', []) as $name => $disk) {
            config(["filesystems.disks.$name" => $disk]);
        }
    }

    public function boot(): void
    {
        $this->app['router']->pushMiddlewareToGroup('web', Http\SiteOptions::class);
        $this->loadRoutesFrom(base_path('routes/kaavina.php'));
        if ($this->app->runningInConsole()) {
            $this->commands([Console\Setup::class, Console\Manage::class]);
        }
    }
}
