<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 public function up():void{
  Schema::create('kv_audit25',function($t){
   $t->id();$t->unsignedBigInteger('stamp')->index();$t->unsignedBigInteger('admin')->index();$t->string('actor',160);
   $t->string('area',48);$t->string('action',36);$t->unsignedSmallInteger('status');$t->unsignedInteger('duration');
  });
 }
};
