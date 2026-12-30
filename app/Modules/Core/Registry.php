<?php

namespace App\Modules\Core;

use Illuminate\Support\Facades\DB;
use InvalidArgumentException;
use RuntimeException;

final class Registry
{
    private ?array $state=null;

    public function snapshot(): array
    {
        if ($this->state !== null) return $this->state;
        $settings=DB::table('kv_settings')->whereIn('code',['brand','timezone','currency','calendar'])->pluck('value','code')->all();
        $flags=DB::table('kv_modules')->pluck('enabled','code');
        $modules=[];
        foreach (config('kaavina.modules') as $key=>[$label,$pages,$fixed]) {
            $modules[$key]=$fixed || (bool)$flags->get($key,false);
        }
        return $this->state=['settings'=>$settings,'modules'=>$modules];
    }

    public function change(string $key,string $value): void
    {
        $value=trim($value);
        $module=config('kaavina.modules')[$key]??null;
        $valid=match($key){
            'brand'=>mb_strlen($value)<=60 && preg_match('/^[\pL\pN\pM \x{200C}._-]+$/uD',$value),
            'currency'=>in_array($value,['IRT','IRR'],true),
            'timezone'=>in_array($value,timezone_identifiers_list(),true),
            'calendar'=>in_array($value,['persian','gregory'],true),
            default=>$module && !$module[2] && in_array($value,['on','off'],true)
        };
        if (!$valid) throw new InvalidArgumentException('Invalid value, unknown key or protected module.');
        $table=$module?'kv_modules':'kv_settings';
        $field=$module?'enabled':'value';
        $next=$module?(int)($value==='on'):$value;
        DB::transaction(function () use ($key,$table,$field,$next) {
            $query=DB::table($table)->where('code',$key);
            $row=$query->lockForUpdate()->first();
            if (!$row) throw new RuntimeException('Run kaavina:setup first.');
            if ((string)$row->$field===(string)$next) return;
            $query->update([$field=>$next,'updated_at'=>now()]);
            DB::table('kv_events')->insert(['source'=>'local-cli','subject'=>$key,'before_value'=>(string)$row->$field,'after_value'=>(string)$next,'created_at'=>now()]);
        });
        $this->state=null;
    }
}
