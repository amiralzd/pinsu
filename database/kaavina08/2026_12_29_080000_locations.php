<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 public function up():void{
  Schema::create('kv_locations',function(Blueprint $t){
   $t->integer('id')->primary();$t->integer('revision');$t->longText('payload');
  });
 }
 public function down():void{Schema::dropIfExists('kv_locations');}
};
