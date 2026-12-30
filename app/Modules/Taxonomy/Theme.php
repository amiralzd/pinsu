<?php
namespace App\Modules\Taxonomy;
use App\Modules\Identity\Identity;
final class Theme {
 public function handle($r,$next){
  $res=$next($r);
  if(!$r->isMethod('get')||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
  $html=$res->getContent();
  if($r->is('admin','admin/*')){
   if($r->is('admin','admin/team','admin/builder','admin/identity')&&Identity::actor()){
    $html=str_replace('</header>','<a class="kv07go" title="دسته‌بندی‌ها" aria-label="دسته‌بندی‌ها" href="/admin/taxonomy" style="color:inherit;display:flex;padding:5px"><i data-lucide="folders"></i></a></header>',$html);
    $html=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button title="دسته‌بندی‌ها" onclick="location.href=\'/admin/taxonomy\'"><i data-lucide="folders"></i><span>دسته‌بندی‌ها</span></button>',$html);
    $html=str_replace('</head>','<style>@media(max-width:480px){body header{gap:1px!important;padding-inline:5px!important}body header>button,body header>a{padding-inline:4px!important}body header em{display:none}} </style></head>',$html);
   }
   return $res->setContent($html);
  }
  if(!str_contains($html,'data-page=')||!str_contains($html,'assets/app.js'))return $res;
  $all=Taxonomy::rows();$on=[];$rows=[];$code=$r->attributes->get('kv07');
  foreach($all as $row)if(!$row['parent']&&$row['enabled'])$on[$row['key']]=true;
  foreach($all as $row){
   if(!$row['enabled']||($row['parent']&&!isset($on[$row['parent']])))continue;
   if($code===$row['key']){
    $title=$row['seo']?:$row['name'].' | '.config('app.name');
    $meta='<title>'.e($title).'</title><meta name="description" content="'.e($row['description']).'"><link rel="canonical" href="'.e(url('/directory/'.$row['slug'])).'">';
    $html=preg_replace_callback('~<title>.*?</title>~s',fn()=>$meta,$html,1);
   }
   unset($row['description'],$row['seo'],$row['enabled']);
   if(!$r->routeIs('submit'))unset($row['fields']);
   $rows[]=$row;
  }
  $json=json_encode(['rows'=>$rows,'current'=>$code,'title'=>$title??null],JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);
  $html=str_replace('assets/app.js','assets/app-b07.js',$html);
  $style='<style>.kv7ico{display:inline-grid;place-items:center;flex:none;color:var(--kv7);background:color-mix(in srgb,var(--kv7) 11%,white);border-radius:11px;width:34px;height:34px;overflow:hidden}.kv7ico img{width:100%;height:100%;object-fit:cover}body .kv7ico svg:first-child{width:20px!important;height:20px!important;padding:0!important;background:none!important;color:var(--kv7)!important}.kv7flag{font-size:10px;color:#007869;padding:2px 6px;border-radius:6px;background:#dff8ef}.kv7fields{grid-column:1/-1;display:grid;gap:12px}.kv7fields:empty{display:none}.kv7fields input{width:100%}.kv7dot{width:7px;height:7px;display:inline-block;background:var(--kv7);border-radius:50%;margin-left:6px}</style>';
  return $res->setContent(str_replace('</head>',$style.'<script>window.kv07='.$json.';</script></head>',$html));
 }
}
