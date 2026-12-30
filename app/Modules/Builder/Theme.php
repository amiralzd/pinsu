<?php
namespace App\Modules\Builder;
use Illuminate\Support\Facades\DB;
use App\Modules\Identity\Identity;
final class Theme {
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $html=$res->getContent();
  if($r->is('admin','admin/team','admin/identity')&&Identity::actor()){
   $html=str_replace('</header>','<a href="/admin/builder" title="صفحه‌ساز" aria-label="صفحه‌ساز" style="color:var(--ac);display:flex;padding:5px"><i data-lucide="panels-top-left"></i></a></header>',$html);
   $html=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="صفحه‌ساز" onclick="location.href=\'/admin/builder\'"><i data-lucide="panels-top-left"></i><span>صفحه‌ساز</span></button>',$html);
   $html=str_replace('<div class="end">','<div class="end"><button onclick="location.href=\'/admin/builder\'">صفحه‌ساز</button>',$html);
   return $res->setContent($html);
  }
  if(!$r->routeIs('home'))return $res;
  $payload=DB::table('kv_builder_versions')->where('kind','publish')->latest('id')->value('payload');
  if(!$payload&&!$r->has('builderPreview'))return $res;
  $json=json_encode($payload?json_decode($payload):null,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_SLASHES|JSON_UNESCAPED_UNICODE);
  $js=file_get_contents(resource_path('views/builder06/live.js'));
  return $res->setContent(str_replace('</body>','<script>window.kv06Live='.$json.';'.$js.'</script></body>',$html));
 }
}
