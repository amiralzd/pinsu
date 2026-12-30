<?php
namespace App\Modules\Admin;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Route;
use App\Modules\Core\Registry;
use Illuminate\Http\Request;

final class Dashboard
{
    public function dashboard(Request $request, Registry $core)
    {
        abort_unless(app()->environment('local') && in_array($request->getHost(), ['127.0.0.1','localhost','[::1]'],true)
            && in_array($request->server('REMOTE_ADDR'), ['127.0.0.1','::1'],true),404);
        $data=$core->snapshot();
        foreach(config('kaavina.modules') as $id=>$item) $data['labels'][$id]=$item[0];
        return response()->view('kaavina02.index',compact('data'))->header('Cache-Control','private, no-store')->header('X-Robots-Tag','noindex');
    }
}
