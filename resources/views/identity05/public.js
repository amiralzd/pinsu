(()=>{
const t=window.kvIdentity,b=document.body,s=document.createElement('style');
const ink=hex=>{const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04?x/12.92:((x+.055)/1.055)**2.4);return r*.2126+g*.7152+b*.0722>.179?'#071427':'#fff'};
const p=t.primary,a=t.accent,f=t.font,sh=['none','0 6px 22px #1225410c','0 15px 34px #12254124'][t.shadow];
s.textContent='body[data-page]{--midnight:color-mix(in srgb,'+p+' 82%,#071932)!important;--blue:'+p+'!important;--kaavina-brand-950:'+p+'!important;--kaavina-soft:'+t.surface+'!important;--aqua:'+a+'!important;background-color:'+t.surface+'!important;font-size:'+t.size+'px!important}'+
'body[data-page],body[data-page] :is(button,input,textarea,select,h1,h2,h3,p,a,label,small,b,span){font-family:'+f+',sans-serif!important}'+
'body[data-page] :is(h1,h2,h3){font-weight:'+t.weight+'!important}'+
'body[data-page] :is(.primary,.join,.s9go,.kh-panel>button,.kh-more,.builder-next,.heroGhost,.fCopy a,.fTools button,.query,.kh-panel select,.sectors button){border-radius:'+t.radius+'px!important}'+
'body[data-page] :is(.primary,.s9go,.builder-next,.join,.fCopy a:first-child,.kh-panel>button:first-of-type){background:'+p+'!important;color:'+ink(p)+'!important}'+
'body[data-page] :is(.kh-panel>button:first-of-type,.homeOwner .primary,.fCopy a:first-child){background:'+a+'!important;color:'+ink(a)+'!important}'+
'body[data-page] :is(.ctCard,.qCard,.homeTrust>div,.builder-card,.ownerCard,.businessHero,.homeOwner,.profileSideCard,.side-card,.me-card,.s9hero,.showcase>article,.showcase>a,.sectors button,.related-card,.cards>article,.fTools,.kh-panel){border-radius:'+t.card+'px!important;box-shadow:'+sh+'!important}'+
'body[data-page] .kh4 #atlas:before,body[data-page] #atlas:before,body[data-page] .homeOwner,body[data-page] .fHero{background:radial-gradient(ellipse at 15% 120%,'+a+'55,transparent 58%),linear-gradient(140deg,'+p+',#071932)!important}'+
'body[data-page] .bar h2:before{background:'+a+'!important}body[data-page] #khName,body[data-page] #atlas h1 em,body[data-page] .fCopy em{color:'+a+'!important}'+
'body[data-page] .brand img,body[data-page] .fLogo img{object-fit:contain!important}body[data-page] .brand{max-width:100%;overflow-wrap:anywhere}'+
'.kv05info{display:flex;gap:9px;flex-wrap:wrap;align-items:center;margin-block:14px;overflow-wrap:anywhere;font-size:'+t.size+'px}.kv05info a{border:1px solid currentColor;border-radius:'+t.radius+'px;padding:4px 10px}.kv05info p{width:100%;margin:0}'+
(!t.speed?'body[data-page] *,body[data-page] *:before,body[data-page] *:after{animation-duration:.001ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.001ms!important;scroll-behavior:auto!important}':'');
document.head.append(s);
if(t.speed&&t.speed!==100&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const rate=e=>{for(const x of e.target.getAnimations())if(x.animationName||x.transitionProperty)x.playbackRate=t.speed/100};
 document.addEventListener('animationstart',rate,true);document.addEventListener('transitionrun',rate,true);
 document.getAnimations().forEach(x=>{if(x.animationName||x.transitionProperty)x.playbackRate=t.speed/100})
}
function add(parent,footer){
 if(!parent||parent.querySelector('.kv05info'))return;
 const el=document.createElement('div');el.className='kv05info';
 for(const text of [footer?t.tag:'',t.address])if(text){const node=document.createElement('p');node.textContent=text;el.append(node)}
 for(const [key,label,prefix] of [['phone',t.phone,'tel:'],['instagram','اینستاگرام','https://instagram.com/'],['telegram','تلگرام','https://t.me/'],['whatsapp','واتساپ','https://wa.me/']])if(t[key]){const link=document.createElement('a');link.textContent=label;link.href=prefix+t[key];link.rel='noopener noreferrer';if(key==='phone')link.dir='ltr';el.append(link)}
 if(el.childNodes.length)parent.append(el)
}
function update(){
 add(document.querySelector('footer .fIntro,body>footer .columns>div'),true);add(document.querySelector('.s9contact>div:first-child'),false);
 if(t.brand!=='پینسو')for(const el of document.querySelectorAll('.s9hero,.s9split,.fLogo,.fEnd,.brand,#atlas .intro,.kh-panel,.homeOwner,.bar h2')){
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;if(n.data.includes('پینسو')&&!n.data.includes(t.brand)&&!n.parentElement.closest('.kv05info'))n.data=n.data.replaceAll('پینسو',t.brand)}
 }
}
update();window.addEventListener('load',update);document.addEventListener('DOMContentLoaded',update);
const mo=new MutationObserver(update);for(const n of document.querySelectorAll('body>footer,.f13,body[data-page=contact] #out'))mo.observe(n,{childList:true,subtree:true})
})();
