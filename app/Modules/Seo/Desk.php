<?php
namespace App\Modules\Seo;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Identity\Identity;
use App\Modules\Core\Registry;
use App\Modules\Taxonomy\Taxonomy;
use App\Modules\Directory\Listings;
final class Desk{
 static function base(){
 $origin=request()->getSchemeAndHttpHost();
 return in_array(request()->getHost(),['localhost','127.0.0.1','[::1]'],true)?$origin:rtrim(config('app.url'),'/');
 }
 static function data($only=null){
 $cache='catalog20'.($only??'');if(request()->attributes->has($cache))return request()->attributes->get($cache);
 $cfg=app(Registry::class)->snapshot();$brand=$cfg['settings']['brand']??'پینسو';
 $saved=DB::table('kv_seo')->when($only,fn($q)=>$q->whereIn('code',['global',$only]))->get()->keyBy('code');
 $opt=json_decode($saved['global']->payload,true)+['enabled'=>false,'verify'=>'','preview'=>'large','rev'=>$saved['global']->rev];
 $rows=[];
 $add=function($code,$path,$name,$type,$summary='',$image='',$seo='')use(&$rows,$brand,$saved){
 $item=$saved[$code]??null;
 $v=json_decode($item->payload??'{}',true)+['title'=>'','desc'=>'','slug'=>'','index'=>true,'follow'=>true,'map'=>true,'snippet'=>true,'image'=>''];
 $url=$v['slug']?'/p/'.rawurlencode($v['slug']):$path;
 $rows[$code]=$v+['code'=>$code,'path'=>$path,'url'=>$url,'name'=>$name,'type'=>$type,'auto'=>$seo?:$name.' | '.$brand,'summary'=>mb_substr(strip_tags((string)$summary),0,240),'photo'=>$image,'rev'=>$item->rev??0];
 };
 $info=\App\Modules\Pages\Desk::pages(false,['about','help','contact']);
 foreach(['home'=>'خانه','categories'=>'همه خدمات','journal'=>'مجله شهرها','about'=>'درباره ما','help'=>'راهنما','contact'=>'تماس با ما','terms'=>'قوانین'] as $k=>$label){
 if($k==='journal'&&!$cfg['modules']['journal'])continue;
 $add($k,$k==='home'?'/':'/'.$k,$info[$k]['title']??$label,'page',$k==='home'?'کسب‌وکارهای شهرتان را پیدا کنید، نظر کاربران را بخوانید و نوبت بگیرید.':'','',$k==='home'?$brand.' | راهنمای کسب‌وکارهای محلی':'');
 }
 if($cfg['modules']['journal']&&(!$only||str_starts_with($only,'post')))foreach(\App\Modules\Journal\Desk::posts(false,$only?(int)substr($only,4):null) as $x)$add('post'.$x->id,'/article?id='.($x->id-1),$x->title,'post',$x->content['lead']??'',$x->src);
 if(!$only||str_starts_with($only,'biz'))foreach(Listings::rows('public',$only?(int)substr($only,3):null) as $x)$add('biz'.$x['id'],'/listing/'.$x['id'],$x['name'],'biz',$x['type'].' در '.$x['region'],$x['pics'][0]??'');
 $cats=!$only||str_starts_with($only,'cat')&&$only!=='categories'?Taxonomy::rows():[];$on=[];
 foreach($cats as $x)if(!$x['parent']&&$x['enabled'])$on[$x['key']]=true;
 foreach($cats as $x)if($x['enabled']&&(!$x['parent']||isset($on[$x['parent']])))$add('cat'.$x['key'],'/directory/'.rawurlencode($x['slug']),$x['name'],'cat',$x['description']??'','',$x['seo']??'');
 $d=['rows'=>$rows,'opt'=>$opt,'base'=>self::base(),'brand'=>$brand];
 request()->attributes->set($cache,$d);return $d;
 }
 function index(){
 $a=Identity::actor();if(!$a)return redirect('/admin/login');abort_unless($a->id==1,403);
 $state=self::data()+['csrf'=>csrf_token()];
 return response()->view('seo20.index',compact('state'))->header('Cache-Control','private,no-store');
 }
 function save(Request $r){
 $a=Identity::actor();abort_unless($a&&$a->id==1,403);
 $r->validate(['code'=>'required|string|max:64','rev'=>'required|integer|min:0']);
 $key=$r->input('code');$global=$key==='global';
 if(!$global)abort_unless(isset(self::data($key)['rows'][$key]),404);
 $v=$r->validate($global?['enabled'=>'required|boolean','verify'=>'nullable|string|max:200|regex:/^[A-Za-z0-9_-]+$/D','preview'=>'required|in:none,standard,large']:['title'=>'nullable|string|max:150','desc'=>'nullable|string|max:400','slug'=>['nullable','string','max:80','regex:/^[a-z0-9\x{0621}-\x{063A}\x{0641}-\x{064A}پچژگکی۰-۹]+(?:-[a-z0-9\x{0621}-\x{063A}\x{0641}-\x{064A}پچژگکی۰-۹]+)*$/uD'],'image'=>'nullable|url:https|max:800','index'=>'required|boolean','follow'=>'required|boolean','map'=>'required|boolean','snippet'=>'required|boolean']);
 foreach($v as $k=>$s)if($s===null)$v[$k]='';
 if(!$global)abort_if(($key==='home'&&$v['slug']!=='')||$v['slug']==='0',422);
 return DB::transaction(function()use($key,$v,$r,$a){
 $q=DB::table('kv_seo');(clone $q)->where('code','global')->lockForUpdate()->first();
 $rev=(int)(clone $q)->where('code',$key)->value('rev');
 abort_if($rev!==$r->integer('rev'),409);
 if(!empty($v['slug'])){
 $path=DB::table('kv_seo_paths')->where('slug',$v['slug'])->first();abort_if($path&&$path->code!==$key,409);
 if(!$path)DB::table('kv_seo_paths')->insert(['slug'=>$v['slug'],'code'=>$key]);
 }
 $q->updateOrInsert(['code'=>$key],['rev'=>$rev+1,'payload'=>json_encode($v,JSON_UNESCAPED_UNICODE|JSON_THROW_ON_ERROR)]);
 DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>'seo.save','target'=>$key,'stamp'=>time()]);
 return response()->json(['rev'=>$rev+1]);
 });
 }
 function map(){
 $d=self::data();$xml='<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
 foreach($d['rows'] as $x)if($d['opt']['enabled']&&$x['index']&&$x['map'])$xml.='<url><loc>'.htmlspecialchars($d['base'].$x['url'],ENT_XML1|ENT_QUOTES,'UTF-8').'</loc></url>';
 return response($xml.'</urlset>',200,['Content-Type'=>'application/xml; charset=UTF-8']);
 }
}
