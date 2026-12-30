<?php

namespace App\Modules\Core\Http;

use App\Modules\Core\Registry;
use Closure;
use Illuminate\Http\Request;

final class SiteOptions
{
    public function handle(Request $request, Closure $next, mixed ...$unused)
    {
        $name=$request->route()?->getName();
        if (!$name) return $next($request);
        $state=app(Registry::class)->snapshot();
        foreach (config('kaavina.modules') as $key=>[$label,$routes]) {
            if (!$state['modules'][$key] && in_array($name,$routes,true)) abort(404);
        }
        $old=config('app.name');
        config(['app.name'=>$state['settings']['brand']??$old]);
        try { return $next($request); }
        finally { config(['app.name'=>$old]); }
    }
}
