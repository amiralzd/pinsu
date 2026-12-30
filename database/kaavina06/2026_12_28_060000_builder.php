<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration {
 public function up():void {
  Schema::create('kv_builder_versions',function(Blueprint $t){
   $t->id();$t->string("kind",12);$t->longText('payload');$t->string('actor');$t->bigInteger('stamp');
  });
 }
 public function down():void { Schema::dropIfExists('kv_builder_versions'); }
};
