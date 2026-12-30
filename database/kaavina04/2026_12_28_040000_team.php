<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\{DB,Schema};
return new class extends Migration {
 public function up():void {
  if(!Schema::hasTable('kv_roles')) Schema::create('kv_roles',function(Blueprint $t){
   $t->id();$t->string('name',60)->unique();$t->text('abilities');
  });
  if(!Schema::hasTable('kv_team_history')) Schema::create('kv_team_history',function(Blueprint $t){
   $t->id();$t->string('actor');$t->string('operation');$t->string('target');$t->bigInteger('stamp');
  });
  foreach(['kv_admin_devices','kv_admin_log'] as $name)
   if(!Schema::hasColumn($name,'admin_id')) Schema::table($name,fn(Blueprint $t)=>$t->unsignedBigInteger('admin_id')->default(1)->index());
  if(!Schema::hasColumn('kv_admin_access','display'))Schema::table('kv_admin_access',function(Blueprint $t){
   $t->string('display',60)->nullable();$t->unsignedBigInteger('role_id')->nullable();$t->boolean('active')->default(true);$t->bigInteger('last_login')->nullable();
  });
  foreach(['ناظر تیم'=>['admins.view','roles.view','history.view'],'کارشناس مالی'=>['finance.view'],'پشتیبان'=>['admins.view','settings.view']] as $name=>$abilities)
   DB::table('kv_roles')->insertOrIgnore(['name'=>$name,'abilities'=>json_encode($abilities)]);
  DB::table('kv_admin_devices')->delete();
 }
 public function down():void {
  throw new RuntimeException('Restore the pre-B04 database and provider backup together.');
 }
};
