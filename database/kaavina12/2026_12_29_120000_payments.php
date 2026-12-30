<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\{DB,Schema};
return new class extends Migration{
 public function up():void{
  Schema::create('kv_payments',function(Blueprint $t){
   $t->id();$t->string('code',40)->unique();$t->unsignedBigInteger('person')->index();$t->string('kind',16);$t->string('mode',12);
   $t->string('dedup',110)->nullable()->unique();$t->string('name',100);$t->unsignedBigInteger('listing')->nullable();
   $t->integer('tier');$t->integer('months');$t->integer('amount');$t->string('state',16)->index();$t->string('authority',90)->nullable()->unique();
   $t->string('reference',80)->nullable();$t->unique(['mode','reference']);$t->unsignedBigInteger('stamp')->index();$t->unsignedBigInteger('updated');
   $t->longText('draft')->nullable();$t->text('log');$t->string('receipt',64)->nullable()->unique();
  });
  Schema::create('kv_payment_switch',function(Blueprint $t){$t->integer('id')->primary();$t->boolean('enabled');});
  DB::table('kv_payment_switch')->insert(['id'=>1,'enabled'=>true]);
  DB::table('kv_billing_events as e')->join('kv_listings as l','l.id','=','e.listing')->whereIn('e.kind',['sale','renew'])
   ->select('e.id as eid','l.id','l.name','l.person','e.kind','e.tier','e.months','e.amount','e.stamp','e.receipt')->chunkById(100,function($rows){
    foreach($rows as $x)DB::table('kv_payments')->insert(['code'=>'OLD-'.$x->eid,'receipt'=>$x->receipt,'kind'=>$x->kind,'person'=>$x->person,'name'=>$x->name,'tier'=>$x->tier,'months'=>$x->months,'amount'=>$x->amount,'listing'=>$x->id,'mode'=>'legacy','state'=>'paid','stamp'=>$x->stamp,'updated'=>$x->stamp,'log'=>json_encode([[$x->stamp,'رسید آزمایشی پیش از B12']])]);
   },'e.id','eid');
 }
 public function down():void{Schema::dropIfExists('kv_payment_switch');Schema::dropIfExists('kv_payments');}
};
