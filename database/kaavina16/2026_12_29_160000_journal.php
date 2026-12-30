<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;
return new class extends Migration{
 function up():void{
 $seed=json_decode(file_get_contents(base_path('tools/kaavina16/seed.json')),true,512,JSON_THROW_ON_ERROR);
 Schema::create('kv_topics',function(Blueprint $t){
 $t->id();$t->string('name',60)->unique();$t->boolean('enabled')->default(true);$t->integer('rev')->default(1);
 });
 Schema::create('kv_articles',function(Blueprint $t){
 $t->id();$t->unsignedBigInteger('topic')->index();$t->string('city',25)->nullable();$t->string('title',145);
 $t->string('author',80);$t->string('img',20);$t->longText('photo')->nullable();$t->longText('content');
 $t->string('status',15);$t->unsignedBigInteger('starts')->index();$t->unsignedBigInteger('stamp');$t->integer('rev')->default(1);
 $t->boolean('featured');$t->boolean('home');
 });
 DB::transaction(function()use($seed){
 $topics=[];$now=time();
 $cities=array_column(\App\Modules\Locations\Locations::data()['rows'],'id','n');
 foreach($seed as $i=>$x){
 $topic=$topics[$x['topic']]??=DB::table('kv_topics')->insertGetId(['name'=>$x['topic']]);
 $title=$x['title'];$img=$x['img'];unset($x['title'],$x['img'],$x['topic']);
 $town=[3=>'گرگان',4=>'رشت',6=>'شیراز',8=>'تهران'][$i]??'';
 DB::table('kv_articles')->insert(['topic'=>$topic,'title'=>$title,'img'=>$img,'author'=>'تحریریه کاوینا','content'=>json_encode($x,JSON_THROW_ON_ERROR|JSON_UNESCAPED_UNICODE),'city'=>$cities[$town]??null,'featured'=>in_array($i,[3,0,10]),'home'=>true,'status'=>'published','starts'=>$now-array_search($i,[3,0,10,4,1,2,6,9,8,5,7,11]),'stamp'=>$now]);
 }
 });
 }
 function down():void{Schema::dropIfExists('kv_articles');Schema::dropIfExists('kv_topics');}
};
