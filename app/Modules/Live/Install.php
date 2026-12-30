<?php
namespace App\Modules\Live;
use Illuminate\Support\Facades\Schema;
final class Install extends \Illuminate\Console\Command{
 protected $signature='kaavina:live';
 public function handle():int{
  \App\Modules\Core\Console\Setup::guard();
  foreach(['kv_listings','kv_people','kv_reports28'] as $t)if(!Schema::hasTable($t))throw new \Exception("Missing $t");
  if(!Schema::hasTable('kv_library29'))Schema::create('kv_library29',function($t){
   $t->id();$t->unsignedBigInteger('person');$t->string('scope',40);$t->text('items');$t->integer('rev');$t->unique(['person','scope']);
  });
  if(!Schema::hasColumns('kv_library29',['person','scope','items','rev']))throw new \Exception('Incompatible table');
  return 0;
 }
}
