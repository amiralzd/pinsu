<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 Schema::create('kv_media21',function($t){
 $t->uuid('id')->primary();$t->string('name',120);$t->string('alt')->default('');$t->string('folder',60)->default('');
 $t->integer('w');$t->integer('h');$t->integer('bytes');$t->integer('original');$t->boolean('pano');$t->unsignedBigInteger('listing')->nullable()->index();
 $t->integer('rev')->default(1);$t->bigInteger('stamp')->index();
 });
 }
 function down():void{Schema::dropIfExists('kv_media21');}
};
