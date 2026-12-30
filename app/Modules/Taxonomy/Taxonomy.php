<?php
namespace App\Modules\Taxonomy;
use App\Modules\Identity\Identity;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

final class Taxonomy {
 const TABLE='kv_categories';
 const COLORS=['#df8426','#cf4d85','#148c83','#6554ce','#3976de','#0c889c','#a454cd','#b76c32'];
 public static function seed():void {
  if(DB::table(self::TABLE)->exists())return;
  $data=json_decode(file_get_contents(base_path('tools/kaavina07/seed.json')),true,512,JSON_THROW_ON_ERROR);
  DB::transaction(function()use($data){
   $counts=[];$batch=[];
   foreach($data as $row){
    $p=$row['parent'];$code=$row['key'];$pos=$counts[$p]??0;$counts[$p]=$pos+1;
    $options=['color'=>self::COLORS[((int)substr($p?:$code,1))%8],'icon'=>$row['icon'],'enabled'=>true,'menu'=>true,'home'=>true,'special'=>false,'popular'=>false,'seo'=>'','description'=>'','fields'=>[]];
    $batch[]=['code'=>$code,'name'=>$row['name'],'slug'=>($p?'service-':'group-').substr($code,1),'parent'=>$p,'position'=>$pos,'options'=>json_encode($options)];
   }
   foreach(array_chunk($batch,80) as $set)DB::table(self::TABLE)->insert($set);
  });
 }
 public static function rows():array{
  $list=DB::table(self::TABLE)->where('removed',false)->select('code','name','slug','parent','position','version')->selectRaw('case when image is null then 0 else 1 end as art')->addSelect('options')->orderBy('position')->orderBy('id')->get();
  $rows=[];
  foreach($list as $x)$rows[]=['key'=>$x->code,'parent'=>$x->parent,'name'=>$x->name,'slug'=>$x->slug,'image'=>$x->art?'/kv07/image/'.$x->code.'?v='.$x->version:'']+json_decode($x->options,true);
  return $rows;
 }
 private static function version():int{return (int)DB::table(self::TABLE)->sum('version');}
 private function state($a):array{return ['rows'=>self::rows(),'version'=>self::version(),'edit'=>$a->id==1,'demo'=>false,'csrf'=>csrf_token()];}
 public function page(){
  $a=Identity::actor();if($a===null)return redirect('/admin/login');abort_unless($a,403);
  return response()->view('taxonomy07.index',['state'=>$this->state($a)]);
 }
 public function show(string $slug){
  $x=DB::table(self::TABLE)->where('removed',false)->where('slug',$slug)->first();
  abort_unless($x&&json_decode($x->options)->enabled&&app(\App\Modules\Core\Registry::class)->snapshot()['modules']['directory'],404);
  if($x->parent){
   $parent=DB::table(self::TABLE)->where('code',$x->parent)->where('removed',false)->first();
   abort_unless($parent&&json_decode($parent->options)->enabled,404);
  }
  request()->attributes->set('kv07',$x->code);
  return view('layout',['page'=>'category','title'=>$x->name]);
 }
 public function image(string $key){
  $img=DB::table(self::TABLE)->where('code',$key)->where('removed',false)->value('image');abort_unless($img,404);
  return response(base64_decode($img),200,['Content-Type'=>'image/jpeg','X-Content-Type-Options'=>'nosniff','Cache-Control'=>'public,max-age=86400']);
 }
 private function invalid(string $message):never{throw ValidationException::withMessages(['category'=>$message]);}
 public function save(Request $r){
  return DB::transaction(function()use($r){
   DB::table('kv_admin_access')->where('id',1)->lockForUpdate()->first();
   $a=Identity::actor();abort_unless($a&&$a->id==1,403);
   if(self::version()!==$r->integer('version'))return response()->json(['error'=>'فهرست تغییر کرده است. صفحه را تازه کنید.'],409);
   $op=$r->input('op');$key=$r->input('key');
   $q=DB::table(self::TABLE)->where('removed',false);
   $row=$op!=='create'&&is_string($key)?(clone $q)->where('code',$key)->first():null;
   if($op!=='create'&&!$row)$this->invalid('دسته پیدا نشد.');
   $target=$row?->name;
   if($op==='move'){
    $dest=(clone $q)->where('code',$r->string('to')->toString())->first();
    if(!$dest||$dest->parent!==$row->parent)$this->invalid('فقط موارد هم‌سطح را جابه‌جا کنید.');
    $ids=(clone $q)->where('parent',$row->parent)->orderBy('position')->pluck('code')->all();
    $to=array_search($dest->code,$ids,true);array_splice($ids,array_search($key,$ids,true),1);array_splice($ids,$to,0,[$key]);
    foreach($ids as $i=>$code)DB::table(self::TABLE)->where('code',$code)->update(['position'=>$i]);
    $q->where('code',$key)->increment('version');
   }elseif($op==='delete'){
    if((clone $q)->where('parent',$key)->exists())$this->invalid('ابتدا زیردسته‌ها را منتقل یا حذف کنید.');
    $q->where('code',$key)->update(['removed'=>true,'image'=>null,'slug'=>'removed-'.$row->id,'version'=>$row->version+1]);
   }elseif(in_array($op,['create','edit'],true)){
    $v=$r->validate(['name'=>['required','string','max:80','regex:/^[\pL\pN\pM \x{200C}،.,+()_-]+$/uD'],'slug'=>['required','string','max:80','regex:/^[\pL\pN]+(?:-[\pL\pN]+)*$/uD'],'parent'=>'nullable|string|max:22','color'=>['required','regex:/^#[0-9a-f]{6}$/iD'],'icon'=>['required','regex:/^[a-z][a-z0-9-]{0,40}$/D'],'seo'=>'nullable|string|max:90','description'=>'nullable|string|max:220','fields'=>'present|array|list|max:10','fields.*'=>'array:label,type','fields.*.label'=>'required|string|max:45','fields.*.type'=>'required|in:text,number,date,tel','image'=>'nullable|string|max:128000','menu'=>'required|boolean','home'=>'required|boolean','enabled'=>'required|boolean','special'=>'required|boolean','popular'=>'required|boolean']);
    $p=$v['parent']??null;$target=$v['name'];
    if($row&&(!$row->parent)!==(!$p))$this->invalid('تغییر سطح مجاز نیست.');
    if($p&&!(clone $q)->where('code',$p)->whereNull('parent')->exists())$this->invalid('گروه اصلی معتبر نیست.');
    if(!$row)$key=($p?'s':'g').(1000+DB::table(self::TABLE)->max('id'));
    if(str_starts_with($v['slug'],'removed-')||(clone $q)->where('slug',$v['slug'])->where('code','<>',$key)->exists())$this->invalid('نشانی تکراری یا رزروشده است.');
    if((clone $q)->where('name',$target)->where('code','<>',$key)->when($p,fn($b)=>$b->whereNotNull('parent'),fn($b)=>$b->whereNull('parent'))->exists())$this->invalid('این نام قبلاً ثبت شده است.');
    $opts=array_intersect_key($v,array_flip(['color','icon','enabled','menu','home','popular','special','fields','seo','description']));
    foreach(['seo','description'] as $k)$opts[$k]=$opts[$k]??'';
    $values=['name'=>$target,'slug'=>$v['slug'],'parent'=>$p,'options'=>json_encode($opts,JSON_UNESCAPED_UNICODE),'version'=>($row->version??0)+1];
    if(!$row||$row->parent!==$p)$values['position']=1+(int)(clone $q)->where('parent',$p)->max('position');
    $image=$v['image']??'';
    if(!$image)$values['image']=null;
    elseif(!str_starts_with($image,'/kv07/image/')){
     if(!preg_match('~^data:image/jpeg;base64,([A-Za-z0-9+/=]+)$~D',$image,$m)||!($raw=base64_decode($m[1],true))||!($sz=@getimagesizefromstring($raw))||$sz[2]!==IMAGETYPE_JPEG||max($sz[0],$sz[1])>640)$this->invalid('تصویر معتبر نیست.');
     $values['image']=$m[1];
    }
    if($row)$q->where('code',$key)->update($values);else DB::table(self::TABLE)->insert($values+['code'=>$key]);
   }else abort(422);
   $state=$this->state($a);
   $on=array_column(array_filter($state['rows'],fn($x)=>$x['enabled']&&!$x['parent']),'key');
   if(!array_filter($state['rows'],fn($x)=>$x['enabled']&&in_array($x['parent'],$on,true)&&$x['key']!=='s2'))$this->invalid('حداقل یک زیردسته فعال برای نمایش خدمات لازم است.');
   DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>['create'=>'ایجاد دسته','edit'=>'ویرایش دسته','move'=>'مرتب‌سازی دسته','delete'=>'حذف دسته'][$op],'target'=>$target,'stamp'=>time()]);
   return response()->json($state+['selected'=>$key]);
  });
 }
}
