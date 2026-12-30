<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 if(!Schema::hasTable('kv_campaigns23'))Schema::create('kv_campaigns23',function($t){
 $t->id();$t->string('name',90);$t->string('coupon',32)->nullable()->unique();$t->string('scope',8);$t->integer('tier');$t->integer('months');$t->string('kind',8);
 foreach(['value','cap','minimum','quota','personal','rev'] as $k)$t->integer($k);
 $t->bigInteger('starts');$t->bigInteger('ends');$t->boolean('enabled');
 });
 if(!Schema::hasTable('kv_discounts23'))Schema::create('kv_discounts23',function($t){
 $t->unsignedBigInteger('payment')->primary();$t->unsignedBigInteger('campaign')->index();$t->integer('saved');$t->integer('base');$t->integer('rev');
 });
 }
 function down():void{Schema::dropIfExists('kv_discounts23');Schema::dropIfExists('kv_campaigns23');}
};
