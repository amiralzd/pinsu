<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 Schema::create('kv_daily22',function($t){
 $t->date('day');$t->string('kind',16);$t->string('item',140);$t->unsignedBigInteger('hits');
 $t->primary(['day','kind','item']);
 });
 }
 function down():void{Schema::dropIfExists('kv_daily22');}
};
