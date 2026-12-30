<?php

namespace App\Modules\Core\Http;

use App\Modules\Core\Registry;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

final class CoreController
{
    public function config(Registry $registry)
    {
        return response()->json(['data'=>$registry->snapshot()],200,['Cache-Control'=>'no-store'],JSON_UNESCAPED_UNICODE);
    }

    public function status(Request $request, Registry $registry)
    {
        abort_unless(app()->environment('local','testing') && in_array($request->ip(),['127.0.0.1','::1'],true)
            && in_array($request->getHost(),['localhost','127.0.0.1','[::1]'],true),404);
        $state=$registry->snapshot();
        $state['driver']=DB::connection()->getDriverName();
        $state['framework']=app()->version();
        $state['php']=PHP_VERSION;
        $state['events']=DB::table('kv_events')->count();
        $state['labels']=array_map(fn($m)=>[$m[0],$m[2]],config('kaavina.modules'));
        $state['storage']=array_map(fn($disk)=>is_writable($disk['root']),config('kaavina.disks'));
        return response()->view('kaavina.status',compact('state'),200,['Cache-Control'=>'no-store','X-Robots-Tag'=>'noindex']);
    }
}
