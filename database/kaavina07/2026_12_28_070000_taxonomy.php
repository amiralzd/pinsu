<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 public function up():void{
  Schema::create('kv_categories',function(Blueprint $t){
   $t->id();$t->string('code',24)->unique();$t->string('parent',24)->nullable()->index();
   $t->integer('position');$t->string('slug',90)->unique();$t->string('name',90);
   $t->text('options');$t->longText('image')->nullable();$t->integer('version')->default(1);$t->boolean('removed')->default(false);
  });
 }
 public function down():void{Schema::dropIfExists('kv_categories');}
};
