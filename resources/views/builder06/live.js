(()=>{
function ready(){
 const $=q=>document.querySelector(q),root=$('main.landing');
 if(!root||!$('.kh-tabs')||!$('.kh-groups'))return;
 const hero=$('#atlas'),tabs=$('.kh-tabs'),ad=$('#adRow'),deck=$('#picks'),more=$('.kh-more'),mag=$('#editorial');
 const groups={atlas:[hero],groups:[$('.kh-groups')],sponsor:[$('#sponsor')],picks:[tabs.previousElementSibling,tabs,$('.kv-local'),deck,more],show:[ad.previousElementSibling?.matches('.bar')?ad.previousElementSibling:null,ad],owner:[$('.homeOwner')],mag:[mag],trust:[$('.homeTrust')],end:[$('#endAd')]};
 const css=document.createElement('style');document.head.append(css);
 css.textContent='.landing [data-kvhide],body .floatAd[data-kvhide],.landing #picks>[data-cut]{display:none!important}.landing .kv6info{margin:20px 0 10px;overflow-wrap:anywhere}.kv6info p,.kv6desc{color:#67748c;margin:8px 0 16px}.landing .kv6banner{position:relative;display:flex;align-items:center;justify-content:space-between;gap:14px;color:#fff;background:linear-gradient(120deg,#135969,#142348);border-radius:20px;overflow:hidden;padding:32px 5%;min-height:145px;margin:20px 0;isolation:isolate;overflow-wrap:anywhere}.kv6banner img,.kv6banner:after{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}.kv6banner:after{content:"";background:linear-gradient(90deg,transparent,#081532ca);z-index:-1}.kv6banner b{font-size:clamp(18px,2vw,28px)}.kv6banner small{display:block;color:#9af7df}.kv6banner span{background:white;color:#142348;padding:8px 14px;white-space:nowrap;border-radius:12px}.landing .kv6spaced{margin-top:24px!important}.landing .kv6title{overflow-wrap:anywhere}@media(max-width:600px){.landing .kv6banner{align-items:start;flex-direction:column}}';
 let built=false;
 function setup(v){
  if(!v||built)return;built=true;
  const make=(tag,txt='',cls='')=>{let n=document.createElement(tag);n.textContent=txt;n.className=cls;return n};
  const text=(node,value)=>{if(node&&value){node.textContent=value;node.classList.add('kv6title')}};
  for(const [k,item] of Object.entries(v.items)){
   const {title,desc,image,link}=item;
   if(k.startsWith('banner')||(['sponsor','end'].includes(k)&&(image||link))){
    const box=make(link?'a':'section','','kv6banner');
    if(link)box.href=link;
    if(image){let img=make('img');img.alt='';img.src=image;box.append(img)}
    const col=make('div');col.append(make('small','تبلیغ'),make('b',title||'پیشنهاد ویژه'),make('p',desc));box.append(col);
    if(link)box.append(make('span','مشاهده ←'));
    groups[k]?.forEach(n=>n.remove());groups[k]=[box];
   }else if(k==='atlas'){
    if(title){const h=$('#atlas .intro h1');h.hidden=true;h.style.setProperty('display','none','important');h.after(make('h1',title,'kv6title'))}
    text($('#atlas .intro>p'),desc)
   }else if(k==='owner'){
    text($('.homeOwner h2'),title);text($('.homeOwner p'),desc);
    if(link&&$('.homeOwner .primary'))$('.homeOwner .primary').href=link
   }else if(['trust','sponsor','end'].includes(k)){
    if(title||desc){const wrap=make('div','','kv6info');if(title)wrap.append(make('h2',title));if(desc)wrap.append(make('p',desc));groups[k].unshift(wrap)}
   }else{
    const n=groups[k].find(Boolean),head=n.matches('.bar')?n:n.querySelector('.bar');
    if(!head)continue;text(head.querySelector('h2'),title);
    if(desc){let el=make('p',desc,'kv6desc');if(n===head)groups[k].splice(1,0,el);else head.after(el)}
   }
  }
  let limit=4;
  function cut(){[...deck.children].forEach((el,i)=>el.toggleAttribute('data-cut',i>=limit&&more.getAttribute('aria-expanded')!=='true'))}
  new MutationObserver(cut).observe(deck,{childList:true});
  const mq=matchMedia('(max-width:760px)');
  const effects={up:{transform:'translateY(25px)'},slide:{transform:'translateX(26px)'},zoom:{scale:'.95'},fade:{},reveal:{clipPath:'inset(0 0 95% 0)'}};
  let io;
  function apply(){
   const mode=mq.matches?'mobile':'desktop';
   io?.disconnect();
   const speed=window.kvIdentity?.speed??100;
   if(speed&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&window.IntersectionObserver)io=new IntersectionObserver(entries=>{
    for(const entry of entries)if(entry.isIntersecting){
     const n=entry.target;io.unobserve(n);const e=effects[n.dataset.motion];
     if(e&&n.animate)n.animate([{opacity:0,...e},{opacity:1,transform:'none',scale:'1',clipPath:'inset(0)'}],{duration:57000/speed,easing:'cubic-bezier(.18,.8,.25,1)'})
    }
   });
   let previous='';
   for(const s of v[mode]){
    const nodes=groups[s.key].filter(Boolean);
    for(const n of nodes){
     n.dataset.kvsection=s.key;n.dataset.motion=s.motion;n.toggleAttribute('data-kvhide',!s.on);
     if(n.parentNode!==root||n!==root.lastElementChild)root.append(n);
     if(s.on&&s.motion!=='none'&&n!==more)io?.observe(n);
    }
    if(s.key==='picks')limit=s.count;
    if(s.key==='groups')nodes[0].classList.toggle('kv6spaced',previous!=='atlas');
    if(s.on)previous=s.key
   }
   $('.floatAd')?.toggleAttribute('data-kvhide',!v.float[mode]);cut();
   requestAnimationFrame(()=>{$('.mag')?.swiper?.update();window.dispatchEvent(new Event('resize'))})
  }
  mq.addEventListener('change',apply);apply()
 }
 if(window.parent!==window&&new URLSearchParams(location.search).has('builderPreview')){
  window.kv06Preview=setup;document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()},true);document.addEventListener('submit',e=>e.preventDefault(),true)
 }else setup(window.kv06Live)
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready()
})();
