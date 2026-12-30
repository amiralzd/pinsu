<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 public function up():void{
  if(!Schema::hasTable('kv_people'))Schema::create('kv_people',function(Blueprint $t){
   $t->id();$t->string('name',64);$t->string('phone',11)->unique();$t->string('city',20)->nullable();
   $t->string('role',12)->default('member')->index();$t->string('status',12)->default('active')->index();
   $t->string('business',120)->nullable();$t->text('note')->nullable();$t->string('reason',250)->nullable();
   $t->unsignedInteger('epoch')->default(1);$t->unsignedInteger('version')->default(1);
   $t->unsignedBigInteger('joined');$t->unsignedBigInteger('seen')->nullable();
  });
  Schema::create('kv_people_log',function(Blueprint $t){
   $t->id();$t->unsignedBigInteger('person')->index();$t->string('actor',100);$t->string('event',180);$t->unsignedBigInteger('stamp');
  });
 }
 public function down():void{Schema::dropIfExists('kv_people_log');Schema::dropIfExists('kv_people');}
};
