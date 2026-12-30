<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 function up():void{
 Schema::create('kv_reviews',function(Blueprint $t){
 $t->id();$t->unsignedBigInteger('listing');$t->unsignedBigInteger('person')->index();$t->unique(['listing','person']);
 $t->string('author',60);$t->integer('stars');$t->text('body');$t->boolean('verified');
 $t->string('status',20)->index();$t->text('reason')->nullable();$t->text('reply')->nullable();$t->string('answer',20)->nullable();$t->text('why')->nullable();
 $t->integer('rev');$t->unsignedBigInteger('stamp');$t->unsignedBigInteger('answered')->nullable();
 });
 }
 function down():void{Schema::dropIfExists('kv_reviews');}
};
