<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 public function up():void{
 Schema::create('kv_tours26',function($t){
 $t->uuid('id')->primary();$t->unsignedBigInteger('listing')->index();$t->unsignedBigInteger('owner');$t->string('title',80);$t->string('state',16)->index();$t->string('reason',400)->nullable();$t->integer('rev')->default(1);$t->integer('width');$t->integer('bytes');$t->unsignedBigInteger('stamp')->index();
 });
 }
};
