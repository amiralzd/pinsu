<?php

namespace App\Modules\Core\Console;

use App\Modules\Core\Registry;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;

final class Manage extends Command
{
    protected $signature='kaavina:core {key?} {value?}';
    protected $description='Inspect B01 or update one approved local setting or module';

    public function handle(Registry $registry): int
    {
        Setup::guard();
        if ($this->argument('key')!==null) {
            $registry->change($this->argument('key'),(string)$this->argument('value'));
        }
        $state=$registry->snapshot();
        $this->info('PINSU B01 | '.DB::connection()->getDriverName());
        foreach ($state['modules'] as $key=>$enabled) $this->line($key.' '.($enabled?'ON':'OFF'));
        foreach ($state['settings'] as $key=>$value) $this->line($key.' '.$value);
        $this->line('Changes: '.DB::table('kv_events')->count());
        return self::SUCCESS;
    }
}
