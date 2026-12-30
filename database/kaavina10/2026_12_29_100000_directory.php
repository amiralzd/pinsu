<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 public function up():void{
  Schema::create('kv_listings',function(Blueprint $t){
   $t->id();$t->unsignedBigInteger('person')->index();$t->string('ticket',48)->unique();
   $t->string('state',14)->index();$t->string('city',20)->index();$t->string('category',24);
   $t->string('name',100);$t->unsignedInteger('version')->default(1);$t->unsignedBigInteger('stamp');
   $t->unsignedBigInteger('published')->nullable();$t->unsignedBigInteger('expires')->nullable();
   $t->integer('tier');$t->integer('months');$t->integer('amount');$t->string('receipt',32)->unique();
   $t->longText('payload');$t->longText('media');$t->text('manifest');$t->longText('history');
   $t->text('reason')->nullable();$t->text('note')->nullable();
  });
 }
 public function down():void{Schema::dropIfExists('kv_listings');}
};
