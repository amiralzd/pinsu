<?php
use Illuminate\Support\Facades\Schema;
return new class extends Illuminate\Database\Migrations\Migration{
 function up():void{
 if(!Schema::hasTable('kv_seo'))Schema::create('kv_seo',function($t){
 $t->string('code',64)->primary();$t->text('payload');$t->integer('rev');
 });
 if(!Schema::hasTable('kv_seo_paths'))Schema::create('kv_seo_paths',function($t){
 $t->string('slug',90)->primary();$t->string('code',64)->index();
 });
 Illuminate\Support\Facades\DB::table('kv_seo')->insertOrIgnore(['code'=>'global','payload'=>'{}','rev'=>0]);
 }
 function down():void{Schema::dropIfExists('kv_seo_paths');Schema::dropIfExists('kv_seo');}
};
