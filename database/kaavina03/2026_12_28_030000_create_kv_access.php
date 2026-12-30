<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
 public function up():void {
  Schema::create('kv_admin_access',function(Blueprint $t){
    $t->id();$t->string('username',40)->nullable()->unique();$t->string('password')->nullable();
    $t->text('secret')->nullable();$t->bigInteger('step')->default(0);
    $t->string('ticket')->nullable();$t->bigInteger('expires')->default(0);$t->integer('revision')->default(0);
  });
  Schema::create('kv_admin_devices',function(Blueprint $t){
    $t->id();$t->string('fingerprint',64)->unique();$t->bigInteger('started');$t->bigInteger('seen');$t->string('browser',50);
  });
  Schema::create('kv_admin_log',function(Blueprint $t){
    $t->id();$t->bigInteger('stamp')->index();$t->string('event',40);$t->string('browser',50);
  });
 }
 public function down():void {
  foreach(['kv_admin_log','kv_admin_devices','kv_admin_access'] as $name) Schema::dropIfExists($name);
 }
};
