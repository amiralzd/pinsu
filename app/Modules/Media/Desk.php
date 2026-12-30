<?php
namespace App\Modules\Media;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
use App\Modules\Identity\Identity;
use App\Modules\Directory\Listings;
final class Desk{
 private function admin(){
 $a=Identity::actor();abort_unless($a&&$a->id==1,403);return $a;
 }
 private function disk(){return \Illuminate\Support\Facades\Storage::build(['driver'=>'local','root'=>storage_path('app/private/kaavina/media21'),'throw'=>true]);}
 private function table(){return DB::table('kv_media21');}
 function index(){
 if(!Identity::actor())return redirect('/admin/login');
 $this->admin();
 $state=['rows'=>$this->table()->orderByDesc('stamp')->get(),'shops'=>array_map(fn($x)=>['id'=>$x['id'],'name'=>$x['name'],'region'=>$x['region']],Listings::rows('public')),'csrf'=>csrf_token()];
 return response()->view('media21.index',compact('state'));
 }
 private function output($id,$public){
 $x=$this->table()->find($id);abort_unless($x,404);
 if($public)abort_unless($x->listing&&Listings::rows('public',$x->listing),404);
 $file=$this->disk()->path($id.'.webp');abort_unless(is_file($file),404);
 return response()->file($file,['Content-Type'=>'image/webp','X-Content-Type-Options'=>'nosniff','Content-Security-Policy'=>"default-src 'none'",'Cache-Control'=>'private,no-store']);
 }
 function privateFile($id){$this->admin();return $this->output($id,false);}
 function published($id){return $this->output($id,true);}
 private function check($data){
 $n=strlen($data);$info=@getimagesizefromstring($data);
 abort_unless($info&&$info[2]===IMAGETYPE_WEBP&&$info[0]<=8192&&$info[1]<=8192&&$info[0]*$info[1]<=33554432&&substr($data,0,4)==='RIFF'&&substr($data,8,4)==='WEBP'&&unpack('V',substr($data,4,4))[1]+8===$n,422);
 $found=0;
 for($p=12;$p<$n;){
 abort_if($p+8>$n,422);
 $tag=substr($data,$p,4);$len=unpack('V',substr($data,$p+4,4))[1];
 abort_unless($len>0&&in_array($tag,['VP8 ','VP8L','VP8X','ALPH','ICCP'],true),422);
 if(in_array($tag,['VP8 ','VP8L'],true))$found++;
 $p+=8+$len+($len%2);
 }
 abort_unless($p===$n&&$found===1,422);return $info;
 }
 function save(Request $r){
 $a=$this->admin();
 $v=$r->validate(['op'=>'required|in:add,edit,delete']);$op=$v['op'];
 $new=null;$disk=$this->disk();
 try{
 $result=DB::transaction(function()use($a,$op,$r,$disk,&$new){
 if($op!=='add'){
 $r->validate(['id'=>'required|uuid','rev'=>'required|integer']);
 $id=$r->input('id');$x=$this->table()->lockForUpdate()->find($id);abort_unless($x,404);
 abort_if($x->rev!==$r->integer('rev'),409);
 }
 if($op==='delete'){
 abort_if($x->listing,409);$this->table()->where('id',$id)->delete();
 }else{
 $v=$r->validate(['name'=>'required|string|max:120','alt'=>'nullable|string|max:240','folder'=>'nullable|string|max:60','pano'=>'required|boolean']);
 $v['alt']=$v['alt']??'';$v['folder']=$v['folder']??'';
 if($op==='add'){
 $r->validate(['photo'=>'required|file|max:1850','original'=>'required|integer|between:1,41943040']);
 $data=file_get_contents($r->file('photo')->getRealPath());[$w,$h]=$this->check($data);
 abort_if($v['pano']&&$w!==$h*2,422);
 $id=(string)\Illuminate\Support\Str::uuid();
 $new=$id.'.webp';$disk->put($new,$data);
 $this->table()->insert($v+['id'=>$id,'w'=>$w,'h'=>$h,'bytes'=>strlen($data),'original'=>$r->integer('original'),'stamp'=>time()]);
 }else{
 $r->validate(['listing'=>'present|nullable|integer|min:1']);
 $lid=$r->integer('listing')?:null;
 if($lid)abort_unless(Listings::rows('public',$lid),422);
 abort_if($v['pano']&&$x->w!==$x->h*2,422);
 $this->table()->where('id',$id)->update($v+['listing'=>$lid,'rev'=>$x->rev+1]);
 }
 }
 DB::table('kv_team_history')->insert(['actor'=>$a->username,'operation'=>'media.'.$op,'target'=>$id,'stamp'=>time()]);
 return ['id'=>$id,'row'=>$this->table()->find($id)];
 });
 }catch(\Throwable $e){if($new)$disk->delete($new);throw $e;}
 if($op==='delete')$disk->delete($result['id'].'.webp');
 return response()->json($result);
 }
}
