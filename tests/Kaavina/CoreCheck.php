<?php

use App\Modules\Core\Console\Setup;
use App\Modules\Core\Registry;
use Illuminate\Contracts\Console\Kernel;
use Illuminate\Support\Facades\Schema;

if (PHP_SAPI!=='cli') exit(1);
$root=dirname(__DIR__,2);
require $root.'/vendor/autoload.php';
$app=require $root.'/bootstrap/app.php';
$app->make(Kernel::class)->bootstrap();
Setup::guard();
function verifyB01(bool $ok, string $test): void {
    if (!$ok) throw new RuntimeException("B01 failed: ".$test);
    echo "[OK] $test\n";
}
foreach (['kv_modules'=>['code','enabled'],'kv_settings'=>['code','value'],'kv_events'=>['subject','before_value','after_value','created_at']] as $table=>$columns) {
    verifyB01(Schema::hasColumns($table,$columns),$table);
}
$state=app(Registry::class)->snapshot();
verifyB01(count($state['settings'])===4 && count($state['modules'])===6,'Registry');
verifyB01($state['modules']['directory'] && $state['modules']['account'],'Protected modules');
verifyB01(count(array_diff(array_keys($state['settings']),['timezone','currency','calendar','brand']))===0,'Public fields');
foreach (['kaavina.config','kaavina.status','home','account','categories','journal'] as $name) {
    verifyB01(app('router')->getRoutes()->hasNamedRoute($name),$name);
}
foreach (config('kaavina.disks') as $key=>$disk) verifyB01(is_writable($disk['root']),$key);
echo "B01 verification passed.\n";
