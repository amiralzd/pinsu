<?php
if(PHP_SAPI!=='cli') exit(1);
$root=dirname(__DIR__,2);
require $root.'/vendor/autoload.php';
$app=require $root.'/bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
App\Modules\Core\Console\Setup::guard();
if($app->routesAreCached()) throw new RuntimeException('Run php artisan route:clear locally first.');
$request=Illuminate\Http\Request::create('http://127.0.0.1/admin');
$app->instance('request',$request);
$route=$app['router']->getRoutes()->match($request);
if($route->getName()!=='kaavina.admin'||!str_contains($route->run()->getContent(),'kv-dashboard')) throw new RuntimeException('Admin route verification failed');
echo "B02 verified\n";
