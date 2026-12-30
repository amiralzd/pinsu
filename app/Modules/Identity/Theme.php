<?php
namespace App\Modules\Identity;
use Illuminate\Support\Facades\DB;
use App\Modules\Core\Registry;
final class Theme {
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $html=$res->getContent();
  if($r->is('admin','admin/*')){
   if($r->is('admin','admin/team')&&Identity::actor()){
    $link='<a title="هویت بصری" aria-label="هویت بصری" href="/admin/identity" style="color:var(--ac);display:flex;align-items:center;padding:6px"><i data-lucide="palette"></i></a>';
    $html=str_replace('</header>',$link.'</header>',$html);
    $html=str_replace('<div id="profile">','<a href="/admin/identity" style="color:inherit;text-decoration:none;padding:10px">هویت بصری سایت</a><div id="profile">',$html);
    $html=str_replace('esc(ops[h.operation])','esc(ops[h.operation]||h.operation)',$html);
    $html=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="هویت بصری" onclick="location.href=\'/admin/identity\'"><i data-lucide="palette"></i><span>هویت بصری سایت</span></button>',$html);
   }
   return $res->setContent($html);
  }
  if(!str_contains($html,'data-page='))return $res;
  $row=DB::table('kv_identity_versions')->latest('id')->first();
  if(!$row)return $res;
  $v=json_decode($row->payload,true);
  if(empty($v['custom']))return $res;
  $v['brand']=app(Registry::class)->snapshot()['settings']['brand'];
  if($v['logo'])$html=preg_replace('~(<img\b[^>]*\bsrc=")[^"]*/assets/brand(?:18)?\.(?:png|webp)"~i','$1'.$v['logo'].'"',$html);
  $head=$v['favicon']?'<link rel="icon" type="image/png" href="'.$v['favicon'].'">':'';
  $v['logo']='';$v['favicon']='';
  $head.='<script>window.kvIdentity='.json_encode($v,JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE).';</script>';
  $html=str_replace('</head>',$head.'</head>',$html);
  $script=file_get_contents(resource_path('views/identity05/public.js'));
  return $res->setContent(str_replace('</body>','<script>'.$script.'</script></body>',$html));
 }
}
