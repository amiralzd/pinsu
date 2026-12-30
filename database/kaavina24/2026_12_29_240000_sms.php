<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 if(!Schema::hasTable('kv_sms_config'))Schema::create('kv_sms_config',function($t){$t->integer('id')->primary();$t->text('payload');});
 if(!Schema::hasTable('kv_sms_events'))Schema::create('kv_sms_events',function($t){
 $t->id();$t->string('ref',128)->unique();$t->string('kind',16);$t->string('recipient',20);$t->string('state',20);$t->string('result',50)->nullable();$t->unsignedBigInteger('stamp')->index();
 });
 }
};
