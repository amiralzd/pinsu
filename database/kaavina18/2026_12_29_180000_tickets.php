<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
return new class extends Migration{
 function up():void{
 Schema::create('kv_tickets',function(Blueprint $t){
 $t->id();$t->string('code',30)->unique();$t->unsignedBigInteger('person')->index();$t->unsignedBigInteger('listing')->nullable();$t->string('business')->nullable();$t->unsignedBigInteger('agent')->nullable()->index();
 $t->string('subject',140);$t->string('category',40);$t->string('priority',20);$t->string('status',20)->index();
 $t->integer('rev')->default(1);$t->unsignedBigInteger('stamp')->index();$t->unsignedBigInteger('created');$t->string('snippet',100);$t->string('nonce',64)->unique();
 });
 Schema::create('kv_ticket_messages',function(Blueprint $t){
 $t->id();$t->unsignedBigInteger('ticket')->index();$t->unsignedBigInteger('actor');$t->string('kind',20);$t->text('body');$t->unsignedBigInteger('stamp');$t->longText('image')->nullable();
 });
 }
 function down():void{Schema::dropIfExists('kv_ticket_messages');Schema::dropIfExists('kv_tickets');}
};
