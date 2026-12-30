<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
return new class extends Migration{
 function up():void{
 $data=json_decode(file_get_contents(base_path('tools/kaavina17/seed.json')),true,512,JSON_THROW_ON_ERROR);
 Schema::create('kv_info_pages',function(Blueprint $t){
 $t->string('slug',20)->primary();$t->longText('live');$t->longText('draft')->nullable();$t->longText('prev')->nullable();$t->integer('rev')->default(1);$t->unsignedBigInteger('stamp');
 });
 Schema::create('kv_inquiries',function(Blueprint $t){
 $t->id();$t->string('code',30)->unique();$t->string('token',48)->unique();
 foreach(['name','phone','province','city','subject','period','ref'] as $k)$t->string($k)->nullable();
 $t->text('body');$t->text('note')->nullable();$t->string('status',20)->default('new');$t->unsignedBigInteger('stamp');$t->integer('rev')->default(1);
 });
 foreach($data as $slug=>$x)DB::table('kv_info_pages')->insert(['slug'=>$slug,'live'=>json_encode($x,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),'stamp'=>time()]);
 }
 function down():void{Schema::dropIfExists('kv_info_pages');Schema::dropIfExists('kv_inquiries');}
};
