(()=>{
'use strict';
if(window.__ps37)return;window.__ps37=true;
const base='/assets/ps37-',pins='پینسو',old=/کاوینا|كاوينا|کاوينا|كاوینا|کاوینا/g;
const brand=s=>s.replace(old,pins).replace(/\bkaavina\b/gi,'PINSU');
const rails="#drawer{overflow-x:hidden;scrollbar-gutter:stable;direction:rtl}\n#sections,.group,.sub,.sub>div,.links{min-width:0;max-width:100%}\n#drawer .group>.toggle{\n display:grid;grid-template-columns:26px minmax(0,1fr) 24px;align-items:center;justify-items:start;\n direction:rtl;gap:6px;min-height:48px;width:100%;text-align:right;padding:9px 8px;white-space:normal;\n line-height:1.7;overflow-wrap:break-word;transition:background-color .2s,color .2s,box-shadow .2s;\n}\n#drawer .toggle>svg,#drawer .toggle>i{\n position:static;inset:auto;display:block;justify-self:center;align-self:center;flex:none;margin:0;\n width:20px;height:20px;overflow:visible;transform:none;translate:none;transform-origin:center;transform-box:view-box;\n}\n#drawer .toggle>svg:first-child{grid-column:1;grid-row:1}\n#drawer .toggle>svg:last-child{grid-column:3;grid-row:1;width:17px;height:17px;transition:color .2s;transform:none}\n#drawer .toggle[aria-expanded=true]>svg:last-child{transform:rotate(-90deg);color:#89ffdf}\n#drawer .group.expanded:not(.current)>.toggle{background:#67e7d714;color:#b5fff2}\n#drawer .group .toggle:hover,#drawer .links a:hover,#drawer .links button:hover{box-shadow:inset 0 0 0 1px #91e9de45;color:white}\n#drawer .links{margin:6px 9px 7px 0;padding:0 6px 0 0}\n#drawer .links :is(a,button){padding:9px 12px;min-height:39px;min-width:0;gap:6px;text-align:right}\n#drawer .links [aria-current=page]{padding-right:25px}\n#drawer .links [aria-current=page]::before{right:10px;top:50%;width:7px;height:7px;transform:translateY(-50%);box-shadow:0 0 0 3px #63d2b718}\n#drawer .brand a{gap:0}#drawer .brand a b{display:none}\n#drawer .brand a img{width:101px;height:43px;object-fit:contain;background:none;border:0;padding:0;border-radius:0}\n#drawer .brand{gap:8px;padding-inline:5px}\n#drawer #close,.top #open{justify-content:center;align-items:center;min-height:36px;min-width:36px;flex-shrink:0}\n@media(min-width:976px) and (max-width:1259px){#drawer .toggle{font-size:12px;padding-inline:4px;gap:3px}}\n";
const shadowed=new WeakSet();
/* Pinsu Soft 41 */
const ps41css="/* Pinsu Soft 41 */\n@media (hover:hover) and (pointer:fine) and (forced-colors:none){\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *),:is(article,.card,.cards>li,.kv-place,.biz,.qCard,.ctCard,.homeTrust>div,.me-card,.j8-tile,.paid,.service,.r6-place,.qMini a,.stories a,.mag a,.tile,.stat,.metric,.probe,.kpi,.stat-card,.kpi-card,.b35box,.b35item,.ow-kpis>*,.me-numbers a,.sectors button,.groupGrid a,.gallery-item,.builder-upload,.ow-upload,.ow-tour-drop,.profileGalleryItem,.mock,.item[data-id],.plan,.plan-card,.report-card,.widget,.builder-step,.summary-card,.panel:not(.modal,.shade,.drawer,[role=dialog]),.j8-card,.j8-post,.qImage,.j8-feature,.r6-card,.statCard,.kpiCard,.box-card,.service-card,[class$=\"-card\" i],#dGrid a):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]){\n   transition-property:background-color,border-color,color,box-shadow,outline-color,opacity!important;\n   transition-duration:170ms!important;transition-timing-function:ease-out!important;\n }\n :where(:is(article,.card,.cards>li,.kv-place,.biz,.qCard,.ctCard,.homeTrust>div,.me-card,.j8-tile,.paid,.service,.r6-place,.qMini a,.stories a,.mag a,.tile,.stat,.metric,.probe,.kpi,.stat-card,.kpi-card,.b35box,.b35item,.ow-kpis>*,.me-numbers a,.sectors button,.groupGrid a,.gallery-item,.builder-upload,.ow-upload,.ow-tour-drop,.profileGalleryItem,.mock,.item[data-id],.plan,.plan-card,.report-card,.widget,.builder-step,.summary-card,.panel:not(.modal,.shade,.drawer,[role=dialog]),.j8-card,.j8-post,.qImage,.j8-feature,.r6-card,.statCard,.kpiCard,.box-card,.service-card,[class$=\"-card\" i],#dGrid a):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]):hover{\n   box-shadow:inset 0 0 0 1px rgba(67,137,132,.26),0 3px 12px rgba(22,51,70,.055)!important;\n   border-color:rgba(72,137,131,.32)!important;\n }\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]):hover{\n   box-shadow:inset 0 0 0 1px rgba(67,134,129,.22),inset 0 0 0 100vmax rgba(78,150,144,.085)!important;\n }\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):is(.danger,.delete,.remove,.like,[data-delete],[data-remove],[data-qremove],[data-id].like,[aria-label*=\"\u062d\u0630\u0641\"],[title*=\"\u062d\u0630\u0641\"]):not([data-ps41-off]):hover{\n   box-shadow:inset 0 0 0 1px #bc545629,inset 0 0 0 100vmax #b94a5511!important\n }\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):is(.primary,.cta,.dark,.b35go,.builder-next,.r6-main,[aria-pressed=true],[aria-current=page],.active,.is-active):not([data-ps41-off]):hover{\n   box-shadow:inset 0 0 0 1px #528b8826,inset 0 0 0 100vmax #809eab1a!important\n }\n :is(#drawer,.f13,.ow-nav,.me-hero,.intro,body[data-page=home]>header:not(.btCompact,.kg-lift),dialog header) :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]):hover{\n   box-shadow:inset 0 0 0 1px #b5dfd837,inset 0 0 0 100vmax #c1e6e511!important\n }\n :where(a[href]):not([data-ps41-off],.brand,.fLogo,.btList a,.btTitle a,.btAcc a,.k6hits a,.btn,.primary,.card,.cta,.logo,[role=button],nav a,header a,footer a,#drawer a,article a,.kv-place a,.leaflet-container a):not(:has(svg,img,div,span)):hover{\n   text-decoration:underline!important;text-decoration-color:#6a999ea6!important;text-underline-offset:.32em\n }\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]):focus-visible{\n   outline:2px solid #46968d!important;outline-offset:2px!important\n }\n}\n@media(prefers-reduced-motion:reduce){\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *),:is(article,.card,.cards>li,.kv-place,.biz,.qCard,.ctCard,.homeTrust>div,.me-card,.j8-tile,.paid,.service,.r6-place,.qMini a,.stories a,.mag a,.tile,.stat,.metric,.probe,.kpi,.stat-card,.kpi-card,.b35box,.b35item,.ow-kpis>*,.me-numbers a,.sectors button,.groupGrid a,.gallery-item,.builder-upload,.ow-upload,.ow-tour-drop,.profileGalleryItem,.mock,.item[data-id],.plan,.plan-card,.report-card,.widget,.builder-step,.summary-card,.panel:not(.modal,.shade,.drawer,[role=dialog]),.j8-card,.j8-post,.qImage,.j8-feature,.r6-card,.statCard,.kpiCard,.box-card,.service-card,[class$=\"-card\" i],#dGrid a):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]){transition-duration:0s!important}\n}\n@media (hover:none) and (forced-colors:none){\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):not([data-ps41-off]):active,\n :where(:is(article,.card,.cards>li,.kv-place,.biz,.qCard,.ctCard,.homeTrust>div,.me-card,.j8-tile,.paid,.service,.r6-place,.qMini a,.stories a,.mag a,.tile,.stat,.metric,.probe,.kpi,.stat-card,.kpi-card,.b35box,.b35item,.ow-kpis>*,.me-numbers a,.sectors button,.groupGrid a,.gallery-item,.builder-upload,.ow-upload,.ow-tour-drop,.profileGalleryItem,.mock,.item[data-id],.plan,.plan-card,.report-card,.widget,.builder-step,.summary-card,.panel:not(.modal,.shade,.drawer,[role=dialog]),.j8-card,.j8-post,.qImage,.j8-feature,.r6-card,.statCard,.kpiCard,.box-card,.service-card,[class$=\"-card\" i],#dGrid a):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):is(a,button,[tabindex],[role=button],[onclick]):not([data-ps41-off]):active{\n  box-shadow:inset 0 0 0 1px #578e8a40,inset 0 0 0 100vmax #539d941a!important\n }\n :where(:is(button:enabled,a[href]:is(.btn,.button,.primary,.action,.cta,.b35go,.ow-btn,.me-btn,.kv-quick,.kv-place__booking,.s9go,.r6-main,.kb-action,.tour-chip,.icon,[aria-label]),a[href]:has(>svg:only-child),nav a[href],.actions a[href],.tools a[href],.links a[href],.pagination a[href],.f13 a[href],#drawer a[href],.dock a[href],.tabs a[href],[role=button],[role=tab],[data-ps37-square],input:is([type=button],[type=submit],[type=reset]):enabled,summary,.kn-hit,.query,.icon-btn,.icon-button,.clickable,.qReserve a,.profileNav a,.j8-top a,.s9tabs a,.kn-all,.ow-nav a,.ow-bottom a,.ow-top a,.me-menu a,.ow-dock a,.kv-actions a,.dPeers a,.profileNav a,.builder-step):not(:disabled,[disabled],[aria-disabled=true],[aria-busy=true],.disabled,.is-disabled,.loading,.brand,.fLogo,.logo,.overlay,.backdrop,.btMega *,#btMega *,[aria-controls=btMega],.btAcc *,.k6hits *,.leaflet-container *,.kg-business-map-marker,.swiper-pagination-bullet,[data-ps41-off] *)):is(.danger,.delete,[aria-label*=\"\u062d\u0630\u0641\"]):not([data-ps41-off]):active{\n  box-shadow:inset 0 0 0 1px #bd56562e,inset 0 0 0 100vmax #bf404012!important\n }\n}\n";
const ps41roots=new WeakSet();
function pins41(root){
 if(!root||ps41roots.has(root))return;
 ps41roots.add(root);
 const el=document.createElement('style');el.dataset.pinsu41='';el.textContent=ps41css;
 (root.head||root).append(el);
 if(root.host)for(const sheet of root.styleSheets)applySheet(sheet);
}
function soft41(rule){
 const s=rule.selectorText;
 if(!s?.includes(':hover')||s.includes('data-ps41-off')||s.includes(':hover:where(:not(*))'))return;
 if(/btMega|btSide|btList|btPane|btAcc|k6hits|leaflet|\.land\b|\.kg-|swiper|\bvideo\b|:has\(|:not\(\s*:hover/i.test(s))return;
 const props=Array.from(rule.style);
 if(!props.length||props.some(p=>!/^(?:-webkit-transform|transform|translate|scale|rotate|color|font-weight|text-shadow|text-decoration.*|background.*|border.*|box-shadow|outline.*|filter|animation.*|transition.*|offset-distance)$/.test(p)))return;
 // Keep every focus/selected branch and the original selector specificity.
 try{rule.selectorText=s.replace(/:hover\b/g,':hover:where(:not(*))')}catch{}
}

function steady(list){
 for(const rule of list){
 if(rule.style && rule.selectorText)soft41(rule);
  if(rule.selectorText?.includes(':hover')&&rule.style){
   const style=rule.style;
   for(const prop of ['transform','-webkit-transform','translate','rotate','scale','animation','animation-name','offset-distance']){
    if(style.getPropertyValue(prop))style.removeProperty(prop);
   }
   for(const prop of ['top','bottom','margin-top','margin-bottom','inset-block-start','inset-block-end']){
    if(style.getPropertyValue(prop)&&/(^|\s)-?\d+(\.\d+)?px/.test(style.getPropertyValue(prop)))style.removeProperty(prop);
   }
  }
  if(rule.cssRules?.length)steady(rule.cssRules);
 }
}
function applySheet(sheet){
 if(!sheet)return;
 try{steady(sheet.cssRules)}catch(e){/* cross-origin styles stay untouched */}
}
function logo(a){
 if(!a||a.hasAttribute('data-ps37-lockup'))return;
 const img=a.querySelector('img');if(!img)return;
 const dark=!!a.closest('.f13,#drawer');
 a.dataset.ps37Lockup=dark?'night':'auto';a.setAttribute('aria-label',pins);
 img.removeAttribute('srcset');img.removeAttribute('sizes');
 a.querySelectorAll('picture source').forEach(s=>s.removeAttribute('srcset'));
 img.src=base+(dark?'night':'day')+'.webp';img.alt=pins;
}
function rail(el){
 const root=el?.shadowRoot;if(!root||shadowed.has(root))return;
 shadowed.add(root);pins41(root);
 const st=document.createElement('style');st.textContent=rails;root.append(st);
 for(const sheet of root.styleSheets)applySheet(sheet);
 const a=root.querySelector('#drawer .brand a');logo(a);
 if(a?.querySelector('b'))a.querySelector('b').textContent=pins;
}
function label(n){
 const parent=n.parentElement;
 if(!parent||!n.data||!/[کك]|kaavina/i.test(n.data)||parent.closest('script,style,textarea,pre,code,[contenteditable],.kv05info,option,td,[data-user-content]'))return;
 if(!parent.closest('header,footer,.brand,.intro,.paper,.side,.hero,.bar,.homeOwner,.kh-panel,.eyebrow,.s9hero,.s9split,.a7,.kicker,nav,aside,title,h1,h2,h3,.breadcrumb,.modal-title,.builder-kicker,[role=dialog] h4,.page-title,.mHero,.path,.j8-title,.auth,.hint,.error-page'))return;
 const s=brand(n.data);if(s!==n.data)n.data=s;
}
function icon(svg){
 const b=svg.parentElement;if(!b?.matches('button,a,[role=button]')||b.childElementCount!==1||b.textContent.trim()||b.matches('.kg-business-map-marker,.swiper-button-prev,.swiper-button-next'))return;
 if(!b.hasAttribute('aria-label')&&!b.hasAttribute('title')&&!b.closest('header,.actions,.tools,.pager'))return;
 if(!b.hasAttribute('data-ps37-square'))b.setAttribute('data-ps37-square','');
}
function each(root,q,fn){
 if(root.matches?.(q))fn(root);
 root.querySelectorAll(q).forEach(fn);
}
function visit(root){
 if(root.shadowRoot?.querySelector('dialog'))pins41(root.shadowRoot);
 if(root.nodeType===3){label(root);return}
 if(root.nodeType!==1||root.matches('script,textarea,template,canvas,option,path,use'))return;
 each(root,'kv-admin-nav',el=>{rail(el);if(!el.shadowRoot)requestAnimationFrame(()=>rail(el))});
 each(root,'header .top .brand,header.kn3 .brand,footer .fLogo,footer .brand',logo);
 each(root,'img[src*="/brand18.webp"],img[src*="/brand.png"],img[src*="/pinsu-mark.webp"]',el=>{
  if(!el.closest('[data-ps37-lockup]')){el.removeAttribute('srcset');el.src=base+'mark.png';if(el.alt)el.alt=brand(el.alt)}
 });
 each(root,'select:not([multiple])',el=>{
  const c=getComputedStyle(el).color.match(/[\d.]+/g);
  if(c&&+c[0]*.299 + +c[1]*.587 + +c[2]*.114>163)el.setAttribute('data-ps37-light','');
 });
 each(root,'svg.lucide,svg[data-lucide]',icon);
 each(root,'[aria-label*="کاوینا"],[title*="کاوینا"],[placeholder*="کاوینا"]',el=>{
  for(const key of ['aria-label','title','placeholder'])if(el.hasAttribute(key))el.setAttribute(key,brand(el.getAttribute(key)));
 });
 const tree=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
 while(tree.nextNode())label(tree.currentNode);
}
function mount(){
 pins41(document);
 if(document.body.dataset.brand)document.body.dataset.brand=brand(document.body.dataset.brand);
 if(brand(document.title)!==document.title)document.title=brand(document.title);
 for(const s of document.styleSheets)applySheet(s);
 visit(document.body);
 const observer=new MutationObserver(records=>{
  for(const m of records){
   if(m.target.nodeName==='STYLE'){applySheet(m.target.sheet);continue}
   if(m.type==='characterData'){label(m.target);continue}
   for(const n of m.addedNodes){
    if(n.nodeName==='STYLE')applySheet(n.sheet);
    else if(n.nodeName==='LINK'&&n.rel==='stylesheet')n.addEventListener('load',()=>applySheet(n.sheet),{once:true});
    else if(n.isConnected)visit(n);
   }
  }
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,characterData:true});
 window.addEventListener('load',()=>{for(const s of document.styleSheets)applySheet(s);rail(document.querySelector('kv-admin-nav'))},{once:true});
}
if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount,{once:true});
})();
