<?php
namespace App\Modules\Bridge;
use Illuminate\Support\Facades\Schema;
final class Install extends \Illuminate\Console\Command{
 protected $signature='kaavina:bridge';
 public function handle():int{
  \App\Modules\Core\Console\Setup::guard();
  foreach(['kv_listings','kv_people','kv_calendars','kv_team_history','kv_reservations','kv_tours26'] as $t)if(!Schema::hasTable($t))throw new \Exception("Missing $t");
  if(!Schema::hasTable('kv_reports28'))Schema::create('kv_reports28',function($t){
   $t->id();$t->unsignedBigInteger('listing')->index();$t->unsignedBigInteger('person')->index();
   $t->string('kind',16);$t->string('topic',24);$t->text('body');$t->string('state',16)->index();$t->text('note');$t->integer('rev');$t->bigInteger('stamp');$t->bigInteger('updated');
  });
  if(!Schema::hasColumns('kv_reports28',['id','listing','person','kind','topic','body','state','note','rev','stamp','updated']))throw new \Exception('Incompatible table');
  return 0;
 }
}
