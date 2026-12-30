<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

final class KaavinaCoreSeeder extends Seeder
{
    public function run(): void
    {
        $dates=['created_at'=>now(),'updated_at'=>now()];
        foreach (config('kaavina.modules') as $code => $_) {
            DB::table('kv_modules')->insertOrIgnore(['code'=>$code,'enabled'=>true]+$dates);
        }
        foreach (['brand'=>config('app.name'),'timezone'=>'Asia/Tehran','currency'=>'IRT','calendar'=>'persian'] as $code=>$value) {
            DB::table('kv_settings')->insertOrIgnore(compact('code','value')+$dates);
        }
    }
}
