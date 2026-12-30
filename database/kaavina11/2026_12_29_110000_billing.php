<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\{Schema,DB};
return new class extends Migration {
 public function up():void{
  Schema::create('kv_rates',function(Blueprint $t){
   $t->integer('tier')->primary();$t->integer('monthly');$t->integer('annual');$t->boolean('sale');$t->boolean('renew');$t->integer('rev');
  });
  foreach([390000,790000,1290000] as $i=>$m)DB::table('kv_rates')->insert(['tier'=>$i,'monthly'=>$m,'annual'=>$m*10,'sale'=>1,'renew'=>1,'rev'=>1]);
  Schema::create('kv_billing_events',function(Blueprint $t){
   $t->id();$t->unsignedBigInteger('listing')->nullable()->index();$t->string('kind',16);$t->integer('tier');$t->integer('months');$t->integer('amount');
   $t->string('receipt',64)->unique();$t->string('actor');$t->text('detail');$t->unsignedBigInteger('stamp');$t->unsignedBigInteger('until')->nullable();
  });
  DB::table('kv_listings')->select('id','tier','months','amount','receipt','history','stamp')->chunkById(100,function($items){
   foreach($items as $x)DB::table('kv_billing_events')->insert(['kind'=>'sale','listing'=>$x->id,'tier'=>$x->tier,'months'=>$x->months,'amount'=>$x->amount,'receipt'=>$x->receipt,'actor'=>'مالک','detail'=>'ثبت آزمایشی پیش از B11','stamp'=>json_decode($x->history,true)[0]['time']??$x->stamp]);
  });
 }
 public function down():void{Schema::dropIfExists('kv_billing_events');Schema::dropIfExists('kv_rates');}
};
