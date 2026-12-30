<?php

use App\Providers\AppServiceProvider;

return [
    AppServiceProvider::class,
    App\Modules\Core\CoreServiceProvider::class,
    App\Modules\Access\AccessProvider::class,
];
