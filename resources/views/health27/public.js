function render(node,list){
 if(!node)return;
 node.querySelectorAll(':scope > a').forEach(x=>x.remove())
 for(const [title,url,on,blank] of list){
  if(!on)continue
  const a=document.createElement('a');a.textContent=title;a.href=url
  if(blank){a.target='_blank';a.rel='noopener noreferrer'}
  node.insertBefore(a,node.querySelector(':scope > .bale'))
 }
}
render(document.querySelector('header nav.wrap'),m.head)
render(document.querySelector('template#menu')?.content.querySelector('.links'),m.mobile)
function footer(){['explore','owner','help'].forEach((k,i)=>render(document.getElementById('fPart'+i),m[k]))}
window.addEventListener('DOMContentLoaded',footer)
const style=document.createElement('style');style.textContent='body>header:not(.btCompact) nav.wrap{flex-wrap:wrap;height:auto;min-height:54px}body>header nav.wrap>a{overflow-wrap:anywhere;max-width:100%}';document.head.append(style)
