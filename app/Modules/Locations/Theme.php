<?php
namespace App\Modules\Locations;
use App\Modules\Identity\Identity;
final class Theme{
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $h=$res->getContent();
  if($r->is('admin','admin/taxonomy','admin/team','admin/builder','admin/identity')){
   if(Identity::actor()){
    $h=str_replace('</header>','<a aria-label="مدیریت مناطق" title="مدیریت مناطق" href="/admin/locations" style="color:inherit;display:flex;padding:5px"><i data-lucide="map-pinned"></i></a></header>',$h);
    $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="مدیریت مناطق" onclick="location.href=\'/admin/locations\'"><i data-lucide="map-pinned"></i><span>مدیریت مناطق</span></button>',$h);
    $h=str_replace('</head>','<style>@media(max-width:540px){body header{gap:2px!important;padding-inline:5px!important}body header b{font-size:13px!important}body header>em,body header>span,body header>svg{display:none!important}}</style></head>',$h);
    $res->setContent($h);
   }
   return $res;
  }
  if(!str_contains($h,'assets/app-b07.js')||!str_contains($h,'data-page='))return $res;
  $d=Locations::data();$live=[];$rows=[];
  foreach(['p','c','d'] as $k)foreach($d['rows'] as $x){
   if($x['id'][0]!==$k||!$x['on']||($x['p']&&!isset($live[$x['p']])))continue;
   $live[$x['id']]=true;
   $rows[]=[$x['id'],$x['p'],$x['n'],$x['x'],$x['y'],$x['org'],$x['star'],$x['o']];
  }
  $json=json_encode(['default'=>$d['default'],'rows'=>$rows],JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE);
  $h=str_replace('assets/app-b07.js','assets/app-b08.js',$h);
  return $res->setContent(str_replace('</head>','<script>window.kv08='.$json.';</script></head>',$h));
 }
}
