<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\{DB,Schema};
return new class extends Migration{
 public function up():void{
  Schema::create('kv_ad_slots',function(Blueprint $t){
   $t->integer('slot')->primary();$t->boolean('enabled');$t->integer('minimum');$t->integer('rev')->default(1);
  });
  foreach([0,1,1,2,2] as $i=>$tier)DB::table('kv_ad_slots')->insert(['slot'=>$i,'enabled'=>true,'minimum'=>$tier]);
  Schema::create('kv_campaigns',function(Blueprint $t){
   $t->id();$t->unsignedBigInteger('listing')->index();$t->integer('slot');$t->integer('rev')->default(1);
   $t->string('title',65);$t->string('copy',160);$t->string('cta',28);$t->integer('tone');
   $t->unsignedBigInteger('starts');$t->unsignedBigInteger('ends');$t->string('state',16)->index();
   $t->string('reason',400)->nullable();$t->longText('image')->nullable();$t->longText('history');
   $t->unsignedBigInteger('stamp');$t->unsignedBigInteger('views')->default(0);$t->unsignedBigInteger('clicks')->default(0);
  });
 }
 public function down():void{Schema::dropIfExists('kv_campaigns');Schema::dropIfExists('kv_ad_slots');}
};
