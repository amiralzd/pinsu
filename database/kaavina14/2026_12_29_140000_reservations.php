<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 public function up():void{
  Schema::create('kv_calendars',function(Blueprint $t){
   $t->unsignedBigInteger('listing')->primary();$t->integer('rev');$t->text('settings');$t->unsignedBigInteger('stamp');
  });
  Schema::create('kv_reservations',function(Blueprint $t){
   $t->id();$t->string('code',28)->unique();$t->integer('rev')->default(1);$t->unsignedBigInteger('listing');
   $t->unsignedBigInteger('person')->nullable()->index();$t->string('customer',80);$t->string('phone',20);$t->string('service',60);
   $t->integer('minutes');$t->integer('price');$t->unsignedBigInteger('starts');$t->unsignedBigInteger('ends');
   $t->string('state',16);$t->string('note',250)->nullable();$t->longText('history');$t->unsignedBigInteger('stamp');
   $t->index(['listing','starts']);$t->index(['state','ends']);
  });
 }
 public function down():void{Schema::dropIfExists('kv_reservations');Schema::dropIfExists('kv_calendars');}
};
