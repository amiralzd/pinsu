<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 if(!Schema::hasTable('kv_alerts'))Schema::create('kv_alerts',function($t){
 $t->id();$t->string('title',100);$t->text('body');$t->string('audience');$t->boolean('urgent');$t->bigInteger('stamp');$t->integer('total');
 });
 if(!Schema::hasTable('kv_inbox'))Schema::create('kv_inbox',function($t){
 $t->unsignedBigInteger('person');$t->unsignedBigInteger('alert')->index();$t->primary(['person','alert']);
 });
 if(!Schema::hasTable('kv_reads'))Schema::create('kv_reads',function($t){
 $t->string('reader',32);$t->string('item',32)->index();$t->primary(['reader','item']);
 });
 }
 function down():void{foreach(['kv_reads','kv_inbox','kv_alerts'] as $t)Schema::dropIfExists($t);}
};
