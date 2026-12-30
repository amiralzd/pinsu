<?php

namespace App\Modules\Core\Console;

use App\Modules\Core\Registry;
use Database\Seeders\KaavinaCoreSeeder;
use Illuminate\Console\Command;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use RuntimeException;

final class Setup extends Command
{
    protected $signature='kaavina:setup {--backup=}';
    protected $description='Install only the Pinsu B01 local migrations and defaults';

    public static function guard(): void
    {
        if (!app()->environment('local','testing') || app()->configurationIsCached() || app()->routesAreCached())
            throw new RuntimeException('Local environment without stale route/config caches required.');
        $driver=config('database.default');
        $cfg=config('database.connections.'.$driver);
        if (!in_array($driver,['sqlite','mysql','mariadb'],true) || !empty($cfg['url']) || isset($cfg['read']) || isset($cfg['write']))
            throw new RuntimeException('Only direct local SQLite, MySQL or MariaDB is supported.');
        if ($driver==='sqlite') {
            $path=$cfg['database'];
            if (!is_string($path) || !is_dir(database_path()) || is_link(database_path()) || is_link($path) || realpath(dirname($path))!==realpath(database_path()) || !preg_match('/^[a-zA-Z0-9_-]+\.(sqlite3?|db)$/D',basename($path)))
                throw new RuntimeException('SQLite must be a local file in the project database directory.');
        } elseif (!in_array($cfg['host']??null,['localhost','127.0.0.1','::1'],true) || !empty($cfg['unix_socket'])) {
            throw new RuntimeException('Only loopback database connections allowed.');
        }
    }

    public function handle(): int
    {
        self::guard();
        $driver=config('database.default');
        if (!extension_loaded($driver==='sqlite'?'pdo_sqlite':'pdo_mysql')) {
            $this->error('Enable '.($driver==='sqlite'?'pdo_sqlite':'pdo_mysql').' in the CLI php.ini.');
            return self::FAILURE;
        }
        if ($driver==='sqlite') {
            $path=config('database.connections.sqlite.database');
            if (!file_exists($path)) {
                if (basename($path)!=='database.sqlite') throw new RuntimeException('Configured SQLite database does not exist.');
                fclose(fopen($path,'xb'));
            } elseif (filesize($path)>0 && $this->option('backup')) {
                $folder=realpath($this->option('backup'));
                if (!$folder || dirname($folder)!==realpath(base_path()) || !str_starts_with(basename($folder),'_kaavina_b01_')) throw new RuntimeException('Invalid backup folder.');
                $pdo=DB::connection()->getPdo();
                $pdo->exec('VACUUM INTO '.$pdo->quote($folder.DIRECTORY_SEPARATOR.'before.sqlite'));
            }
        }
        $paths=[];
        $known=Schema::hasTable('migrations')?DB::table('migrations')->pluck('migration')->all():[];
        foreach (['modules','settings','events'] as $i=>$what) {
            $migration='2026_12_28_01000'.($i+1).'_create_kv_'.$what;
            $paths[]='database/migrations/'.$migration.'.php';
            if (Schema::hasTable('kv_'.$what)!==in_array($migration,$known,true)) {
                throw new RuntimeException('Conflicting table or migration history for kv_'.$what.'. No existing table will be overwritten.');
            }
        }
        $run=function() use($paths) {
            $migrator=app('migrator');
            if (!$migrator->repositoryExists()) $migrator->getRepository()->createRepository();
            $migrator->setOutput($this->output)->run(array_map(fn($path)=>base_path($path),$paths));
            DB::transaction(function(){
                app(KaavinaCoreSeeder::class)->run();
                $s=app(Registry::class)->snapshot();
                if (count($s['settings'])!==4 || DB::table('kv_modules')->whereIn('code',array_keys(config('kaavina.modules')))->count()!==6) throw new RuntimeException('B01 verification failed.');
            });
        };
        if ($driver==='sqlite') DB::transaction($run);
        else $run();
        foreach (['kv_documents','kv_media'] as $disk) {
            $folder=config("filesystems.disks.$disk.root");
            if (!is_dir($folder)) \Illuminate\Support\Facades\File::ensureDirectoryExists($folder,0750);
        }
        $this->info('PINSU B01 READY | '.$driver);
        return self::SUCCESS;
    }
}
