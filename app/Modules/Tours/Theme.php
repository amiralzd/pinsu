<?php
namespace App\Modules\Tours;
use Illuminate\Support\Facades\DB;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 if($r->is('account','owner','dashboard','business-panel','owner-panel')){
 $u=\App\Modules\People\Member::user();
 if(!$u||$u->role!=='owner')return $res;
 $script=<<<'HTML'
<script>(()=>{function add(){for(const el of document.querySelectorAll('.ow-tour-page,.ow-inner a[href="/account/payments"],#mePage a[href="/account/ads"],#mePage a[href="/account/payments"]')){
const parent=el.matches('.ow-tour-page')?el:el.parentNode;if(!parent||parent.querySelector('.kt26link'))continue;
const a=document.createElement('a');a.className='kt26link';a.style.cssText='display:inline-flex;margin:10px;padding:12px 18px;border-radius:14px;background:#5846e4;color:white;font-weight:bold';a.href='/account/tours';a.textContent='ارسال و پیگیری تور ۳۶۰ درجه';parent.prepend(a)}}
new MutationObserver(add).observe(document.body,{childList:true,subtree:true});add()})()</script>
HTML;
 return $res->setContent(str_replace('</body>',$script.'</body>',$res->getContent()));
 }
 if(!$r->is('listing/*')||!str_contains($res->getContent(),'id="listing10"'))return $res;
 $id=$r->segment(2);
 $scenes=Desk::table()->where('listing',$id)->where('state','approved')->where('owner',DB::table('kv_listings')->where('id',$id)->value('person'))->orderByDesc('stamp')->get(['id','title']);
 if($scenes->isEmpty())return $res;
 $view=view('tours26.public',compact('scenes'))->render();
 return $res->setContent(str_replace('<div class="gallery10">',$view.'<div class="gallery10">',$res->getContent()));
 }
}
