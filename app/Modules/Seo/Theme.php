<?php
namespace App\Modules\Seo;
final class Theme{
 function handle($r,$next){
 $res=$next($r);
 if(!in_array($r->method(),['GET','HEAD'])||$res->getStatusCode()!==200||!str_contains((string)$res->headers->get('Content-Type'),'text/html'))return $res;
 $h=$res->getContent();
 if($r->is('admin')){
 $h=str_replace('<nav id="nav"></nav>','<nav id="nav"></nav><button onclick="location.href=\'/admin/seo\'"><i data-lucide="search"></i><span>مدیریت سئو</span></button>',$h);
 return $res->setContent($h);
 }
 if(!str_contains($h,'assets/app-b19.js')||!$r->is('/','about','help','terms','contact','journal','article','listing/*','directory/*','categories'))return $res;
 $key=$r->attributes->get('alias20')?:match(true){
 $r->is('/')=>'home',$r->is('article')=>'post'.((int)$r->query('id',0)+1),$r->is('directory/*')=>'cat'.$r->attributes->get('kv07'),$r->is('listing/*')=>'biz'.$r->segment(2),default=>$r->path()};
 $d=Desk::data($key);$opt=$d['opt'];$x=$d['rows'][$key]??null;if(!$x)return $res;
 $title=$x['title']?:$x['auto'];$desc=$x['desc']?:$x['summary'];$url=$d['base'].$x['url'];$img=$x['image']?:$x['photo'];
 $index=$opt['enabled']&&$x['index']&&$r->query('view')!=='saved';
 $robots=($index?'index':'noindex').','.($opt['enabled']&&$x['follow']?'follow':'nofollow').',max-image-preview:'.$opt['preview'].($x['snippet']?'':',nosnippet');
 $head='<title>'.e($title).'</title><link rel="canonical" href="'.e($url).'">';
 $tags=['robots'=>$robots,'description'=>$desc,'og:title'=>$title,'og:description'=>$desc,'og:site_name'=>$d['brand'],'og:url'=>$url,'og:type'=>$x['type']==='post'?'article':'website','og:locale'=>'fa_IR','twitter:card'=>$img?'summary_large_image':'summary','twitter:title'=>$title,'twitter:description'=>$desc];
 if($key==='home')$tags['google-site-verification']=$opt['verify'];
 if($img)$tags['og:image']=$tags['twitter:image']=str_starts_with($img,'/')?$d['base'].$img:$img;
 foreach($tags as $k=>$v)if($v!=='')$head.='<meta '.(str_starts_with($k,'og:')?'property':'name').'="'.$k.'" content="'.e($v).'">';
 $json=JSON_HEX_TAG|JSON_HEX_AMP|JSON_UNESCAPED_UNICODE;
 $head.='<script type="application/ld+json">'.json_encode(['@context'=>'https://schema.org','@type'=>$x['type']==='post'?'Article':($key==='home'?'WebSite':'WebPage'),'name'=>$title,'url'=>$url,'inLanguage'=>'fa','description'=>$desc],$json).'</script>';
 $head.='<script>if(window.kv07)window.kv07.title='.json_encode($title,$json).';'.($x['type']==='post'?'window.kv20search='.json_encode('?'.$r->getQueryString(),$json).';':'').'</script>';
 [$top,$rest]=explode('</head>',$h,2);
 $h=preg_replace('~<title>.*?</title>|<meta\s+name="(?:robots|description)"[^>]*>|<link\s+rel="canonical"[^>]*>~is','',$top).'</head>'.$rest;
 $h=str_replace(['assets/app-b19.js','</head>'],['assets/app-b20.js',$head.'</head>'],$h);
 return $res->setContent($h);
 }
}
