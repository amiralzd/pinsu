<?php
namespace App\Modules\Release;
use App\Modules\People\Member;
use App\Modules\Reservations\{Calendar,Desk};
use App\Modules\Advertising\Studio;
use Illuminate\Support\Facades\DB;
use Illuminate\Http\Request;
final class Basket{
 static function rows($id){
  return DB::table('kv_cart35 as c')->leftJoin('kv_listings as l','l.id','=','c.listing')->where('c.person',$id)->orderBy('c.starts')->get(['c.id','c.listing','c.starts','c.title','c.minutes','c.price','l.name']);
 }
 private function check($v){
  $s=Calendar::read($v['listing']);
  $item=$s['services'][$v['service']]??null;
  $shop=Studio::shops(null,$v['listing'])[$v['listing']]??null;
  abort_unless($item&&$shop&&$shop->active&&$v['schedule']==$s['rev'],409);
  $times=Calendar::slots($shop,$s,$v['day'],$item['minutes']);
  abort_unless(in_array((int)$v['starts'],array_column($times,0),true),409);
  return $item;
 }
 function write(Request $r){
  $op=$r->validate(['op'=>'required|in:add,remove,confirm'])['op'];
  return DB::transaction(function()use($op,$r){
   $u=Member::user(true);abort_unless($u,401);
   $q=DB::table('kv_cart35')->where('person',$u->id);
   if($op==='remove'){
    $r->validate(['id'=>'required|integer|min:1']);abort_unless($q->where('id',$r->integer('id'))->delete(),404);
    return response()->json(['ok'=>true]);
   }
   if($op==='add'){
    $v=$r->validate(['listing'=>'required|integer|min:1','starts'=>'required|integer|min:1','service'=>'required|integer|min:0','schedule'=>'required|integer|min:0','day'=>'required|date_format:Y-m-d','note'=>'nullable|string|max:250']);
    $item=$this->check($v);
    abort_if((clone $q)->count()>=10||$q->where('starts','<',$v['starts']+60*$item['minutes'])->where('ends','>',$v['starts'])->exists(),409);
    DB::table('kv_cart35')->insert($v+['person'=>$u->id,'title'=>$item['name'],'minutes'=>$item['minutes'],'price'=>$item['price'],'ends'=>$v['starts']+60*$item['minutes']]);
    return response()->json(['ok'=>true]);
   }
   $r->validate(['ids'=>'required|array|min:1|max:10','ids.*'=>'integer|min:1|distinct','confirm'=>'accepted']);
   $rows=$q->orderBy('listing')->orderBy('id')->lockForUpdate()->get();
   $ids=$rows->pluck('id')->all();
   abort_unless(count($ids)===count($r->ids)&&!array_diff($ids,$r->ids),409);
   $orders=[];
   foreach($rows as $x){
    DB::table('kv_listings')->where('id',$x->listing)->lockForUpdate()->first();
    $v=(array)$x;$s=$this->check($v);
    abort_unless($s['price']==$x->price&&$s['minutes']==$x->minutes&&$s['name']===$x->title,409);
    abort_if(DB::table('kv_reservations')->where('person',$u->id)->whereIn('state',['confirmed','pending'])->where('starts','<',$x->ends)->where('ends','>',$x->starts)->exists(),409);
    $payload=array_intersect_key($v,array_flip(['listing','day','schedule','service','starts','note']))+['op'=>'create'];
    $inner=Request::create('/reserve/'.$x->listing,'POST',$payload);
    $route=new \Illuminate\Routing\Route('POST','reserve/{listing}',fn()=>null);
    $route->bind($inner);$inner->setRouteResolver(fn()=>$route);
    $orders[]=(new Desk)->action($inner)->getData(true);
   }
   DB::table('kv_cart35')->where('person',$u->id)->whereIn('id',$ids)->delete();
   return response()->json(['orders'=>$orders]);
  },3);
 }
}
