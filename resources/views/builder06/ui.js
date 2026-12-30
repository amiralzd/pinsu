const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),fa=n=>Number(n).toLocaleString('fa-IR'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),copy=o=>JSON.parse(JSON.stringify(o)),dlg=$('dialog');
const blocks={atlas:['نقشه و انتخاب شهر','earth'],groups:['دسته‌بندی خدمات','layout-grid'],sponsor:['تبلیغ ویژه','megaphone'],picks:['پیشنهادهای پینسو','sparkles'],show:['ویترین تبلیغات','store'],owner:['معرفی کسب‌وکار','briefcase-business'],mag:['مجله شهرها','book-open'],trust:['مزایای پینسو','badge-check'],end:['تبلیغ پایانی','panel-bottom']},colors=['#6051de','#039e88','#e59332','#9952d8','#3987eb','#e65787','#008898','#4970cf','#e59332'];
const motions={up:'ورود از پایین',zoom:'بزرگ‌نمایی',slide:'از راست',fade:'ظهور نرم',reveal:'پرده‌ای',none:'بدون حرکت'};
const empty=()=>({title:'',desc:'',image:'',link:''}),preset=()=>Object.keys(blocks).map((key,i)=>({key,on:true,count:4,motion:Object.keys(motions)[i%5]}));
const defaults={items:Object.fromEntries(Object.keys(blocks).map(k=>[k,empty()])),desktop:preset(),mobile:preset(),float:{desktop:true,mobile:true}};
let page=copy(state.value||defaults),mode=innerWidth<=760?'mobile':'desktop',selected='atlas',undo=[],redo=[],saved=JSON.stringify(page),busy=false,timer,drag=null,versions=[];
const title=k=>blocks[k]?.[0]||'بنر سفارشی '+fa(k.slice(-1)),screen=()=>mode==='mobile'?'موبایل':'دسکتاپ',other=()=>mode==='desktop'?'mobile':'desktop',changed=()=>JSON.stringify(page)!==saved;
const btn=(a,t,i,k='',c='')=>'<button type="button" class="'+c+'" data-a="'+a+'" data-key="'+k+'" title="'+esc(t)+'" aria-label="'+esc(t)+'">'+ic(i)+(c?esc(t):'')+'</button>';
function notify(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3200)}
function show(t,s,wide=false){dlg.classList.toggle('wide',wide);$('#modal').textContent=t;$('#inside').innerHTML=s;icons();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function status(){
 $('#status').textContent=!state.edit?'فقط مشاهده':changed()?'ذخیره نشده':state.version&&state.version===state.published?'منتشر شده':state.version?'پیش‌نویس':'چیدمان اولیه';
 $('#status').classList.toggle('warn',changed());for(const a of ['draft','publish','add','sync'])$('[data-a='+a+']').disabled=busy||!state.edit;
 $('[data-a=undo]').disabled=busy||!undo.length;$('[data-a=redo]').disabled=busy||!redo.length;
}
function change(fn){
 if(!state.edit||busy)return;
 undo.push(page);if(undo.length>24)undo.shift();redo=[];page=copy(page);fn(page);render()
}
function effect(n,m){
 if(!n||matchMedia('(prefers-reduced-motion: reduce)').matches||m==='none')return;
 const motion={up:{transform:'translateY(22px)'},slide:{transform:'translateX(20px)'},zoom:{scale:'.92'},fade:{},reveal:{clipPath:'inset(0 0 97% 0)'}};
 n.animate([{opacity:0,...motion[m]},{opacity:1,transform:'none',scale:'1',clipPath:'inset(0)'}],{duration:540,easing:'cubic-bezier(.15,.83,.3,1)'})
}
function mock(){
 const brand=esc(state.brand);
 const names=['کافه رُستا','باشگاه اوج','سالن آوینا','داروخانه مهر'];
 const images=['/assets/p1.webp','/assets/p3.webp','/assets/p2.webp','/assets/p4.webp'];
 return '<div class="mockNav"><b><img alt="" src="/assets/brand18.webp">'+brand+'</b><span>'+ic('search')+'جست‌وجوی کسب‌وکار…</span>'+ic('user-round')+'</div>'+page[mode].filter(s=>s.on).map(s=>{
 const k=s.key,v=page.items[k],t=esc(v.title),d=esc(v.desc);
 const heading=name=>'<div class="microTitle"><span>'+(t||name)+'</span>'+ic('arrow-left')+'</div>'+(d?'<p>'+d+'</p>':'');
 const pic=(i)=>'<div><b>'+names[i]+'<small>گرگان • ★ ۴٫۸</small></b><img alt="" src="'+images[i]+'"></div>';
 let html='';
 if(k==='atlas')html='<div><small>راهنمای محلی '+brand+'</small><h3>'+(t||'<span>گرگان</span> را کشف کنید')+'</h3><p>'+(d||'شهر خود را روی نقشه یا از فهرست انتخاب کنید.')+'</p><div class="cta">مشاهده کسب‌وکارها '+ic('arrow-left')+'</div></div><div class="earth"><i></i></div>';
 else if(k==='groups'||k==='trust')html=heading(k==='groups'?'دسته‌بندی خدمات':'مزایای '+brand)+'<div class="cats">'+(k==='groups'?['کافه','سلامت','ورزش','زیبایی','خودرو','خرید']:['کشف محلی','تصاویر','انتخاب','حمایت']).map((n,i)=>'<div style="--c:'+colors[i]+'">'+ic((k==='groups'?['coffee','heart-pulse','dumbbell','scissors','car','shopping-bag']:['map-pin','image','check','heart'])[i])+n+'</div>').join('')+'</div>';
 else if(k==='picks'||k==='show')html=heading(k==='picks'?'پیشنهادهای '+brand:'ویترین گرگان')+'<div class="pics">'+(k==='picks'?[0,1,2,3].slice(0,s.count):[2,0]).map(pic).join('')+'</div>';
 else if(k==='mag')html=heading('مجله شهرها')+'<div class="pics"><div>کافه‌گردی در گرگان<img src="/assets/p1.webp" alt=""></div><div>سفر به گلستان<img alt="" src="/assets/p5.webp"></div></div>';
 else html='<div class="ad"><img alt="" src="'+(v.image||images[k==='end'?2:0])+'"><div><small>'+(k==='owner'?'برای صاحبان کسب‌وکار':'تبلیغ')+'</small><b>'+(t||(k==='owner'?'کسب‌وکارتان را معرفی کنید':k==='end'?'سالن آوینا':'کافه رُستا'))+'</b><p>'+d+'</p></div>'+ic('arrow-left')+'</div>';
 return '<div data-block="'+k+'" class="mock '+(k==='atlas'?'hero ':'')+(selected===k?'active':'')+'">'+html+'</div>'
 }).join('')
}
function render(){
 const old=new Map(all('.item').map(n=>[n.dataset.key,n.getBoundingClientRect().top]));
 $('.canvas').classList.toggle('phone',mode==='mobile');
 for(const k of ['desktop','mobile'])$('[data-a='+k+']').classList.toggle('on',mode===k);
 $('#items').innerHTML=page[mode].map(s=>{
 const k=s.key,name=title(k);
 return '<div class="item '+(selected===k?'active ':'')+(s.on?'':'off')+'" data-key="'+k+'"><span class="handle" title="جابه‌جایی">'+ic('grip-vertical')+'</span><button class="info" data-a="edit" data-key="'+k+'"><span class="tile" style="--c:'+(colors[Object.keys(blocks).indexOf(k)]||'#eb8745')+'">'+ic(blocks[k]?.[1]||'image')+'</span><span>'+esc(k.startsWith('banner')?page.items[k].title||name:name)+'</span></button>'+btn('toggle',s.on?'پنهان کردن':'نمایش',s.on?'eye':'eye-off',k)+btn('options','عملیات','ellipsis',k)+'</div>'
 }).join('');
 $('#float').checked=page.float[mode];$('#float').disabled=!state.edit;
 $('[data-a=sync] span').textContent='کپی این چیدمان برای '+(mode==='desktop'?'موبایل':'دسکتاپ');
 $('#sample').innerHTML=mock();$('#count').textContent=fa(page[mode].filter(s=>s.on).length)+' بخش فعال در '+screen();
 status();icons();
 for(const n of all('.item')){
 const y=old.get(n.dataset.key);if(y!==undefined&&!matchMedia('(prefers-reduced-motion: reduce)').matches)n.animate([{transform:'translateY('+(y-n.getBoundingClientRect().top)+'px)'},{transform:'none'}],{duration:290,easing:'ease-out'})
 }
}
function move(k,to){
 const idx=page[mode].findIndex(x=>x.key===k);
 if(to<0||to>=page[mode].length||to===idx)return;
 selected=k;change(v=>{const list=v[mode];list.splice(to,0,list.splice(idx,1)[0])})
}
$('#items').onpointerdown=e=>{
 if(!e.target.closest('.handle')||!state.edit||busy||e.button!==0)return;
 const node=e.target.closest('.item');e.preventDefault();node.setPointerCapture(e.pointerId);
 drag={node,y:e.clientY,scroll:scrollY,key:node.dataset.key};node.classList.add('drag')
};
$('#items').onpointermove=e=>{
 if(!drag)return;
 const {node,y,scroll}=drag;
 if(e.clientY<90)scrollBy(0,-12);if(e.clientY>innerHeight-90)scrollBy(0,12);
 node.style.transform='translateY('+(e.clientY-y+scrollY-scroll)+'px)';const items=all('.item');
 items.forEach(el=>el.classList.remove('drop','after'));
 const idx=items.indexOf(node);
 let to=items.filter(el=>el!==node&&el.getBoundingClientRect().top+el.offsetHeight/2<e.clientY).length;
 drag.to=to;if(to!==idx){items[to].classList.add('drop');items[to].classList.toggle('after',to>idx)}
};
function finish(e){if(!drag)return;const {node,key,to}=drag;drag=null;node.style.transform='';all('.item').forEach(x=>x.classList.remove('drop','after','drag'));if(e.type==='pointerup'&&to!=null)move(key,to)}
$('#items').onpointerup=$('#items').onpointercancel=$('#items').onlostpointercapture=finish;
$('#float').onchange=e=>change(p=>p.float[mode]=e.target.checked);
function edit(k,add=false){
 const v=add?empty():page.items[k],s=add?{motion:'up',count:4}:page[mode].find(x=>x.key===k);
 const ad=['sponsor','end'].includes(k)||k.startsWith('banner');
 let art=v.image,motion=s.motion;
 show(add?'افزودن بنر':title(k),'<form><p>متن و تصویر مشترک‌اند. حرکت و تعداد کارت برای '+screen()+' تنظیم می‌شود.</p><fieldset '+(!state.edit?'disabled':'')+'><label for="heading">عنوان بخش</label><input id="heading" maxlength="85" placeholder="عنوان پیش‌فرض" value="'+esc(v.title)+'"><label for="desc">توضیحات</label><textarea rows="2" id="desc" maxlength="200" placeholder="متن پیش‌فرض">'+esc(v.desc)+'</textarea>'+
 (ad||k==='owner'?'<label for="link">مقصد کلیک</label><input id="link" dir="ltr" maxlength="450" placeholder="/categories یا https://…" value="'+esc(v.link)+'">':'')+
 (ad?'<label for="image">تصویر بنر</label><input type="file" id="image" accept="image/png,image/jpeg,image/webp"><img id="art" alt="" '+(art?'src="'+art+'"':'hidden')+'><button type="button" id="clear" '+(!art?'hidden':'')+'>حذف تصویر</button><small>تصویر یا لینک دلخواه جای تبلیغ خودکار این جایگاه را می‌گیرد.</small>':'')+
 (k==='picks'?'<label for="amount">تعداد کارت پیش از «بیشتر»</label><select id="amount">'+[1,2,3,4].map(n=>'<option value="'+n+'" '+(n===s.count?'selected':'')+'>'+fa(n)+' کارت</option>').join('')+'</select>':'')+
 '<label>حرکت ورودی • '+screen()+'</label><div class="choices">'+Object.entries(motions).map(([m,t])=>'<button type="button" data-motion="'+m+'" class="'+(motion===m?'on':'')+'">'+t+'</button>').join('')+'</div><p class="error" role="alert"></p><button class="primary" type="submit">اعمال در ویرایشگر</button></fieldset></form>');
 all('[data-motion]').forEach(x=>x.onclick=()=>{motion=x.dataset.motion;all('[data-motion]').forEach(n=>n.classList.toggle('on',x===n));effect($('.choices'),motion)});
 if(ad){
 $('#clear').onclick=()=>{art='';$('#art').hidden=$('#clear').hidden=true;$('#image').value=''};
 $('#image').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 const submit=$('form .primary'),err=$('.error'),img=$('#art'),clear=$('#clear');submit.disabled=true;
 try{if(f.size>8000000||!/^image\/(png|jpeg|webp)$/.test(f.type))throw Error();
 const bitmap=await createImageBitmap(f),canvas=document.createElement('canvas');let max=1500;
 do{const z=Math.min(max/Math.max(bitmap.width,bitmap.height),1);canvas.width=Math.max(1,bitmap.width*z);canvas.height=Math.max(1,bitmap.height*z);
 const ctx=canvas.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);art=canvas.toDataURL('image/jpeg',.84);max*=.8}while(art.length>220000);
 bitmap.close();img.src=art;img.hidden=clear.hidden=false;err.textContent=''
 }catch{err.textContent='تصویر PNG، JPEG یا WebP تا ۸ مگابایت انتخاب کنید.'}finally{submit.disabled=false}
 }}
 $('form').onsubmit=e=>{
 e.preventDefault();let link=$('#link')?.value.trim()||'';
 if(link&&!/^\/(?!\/)[a-zA-Z0-9._/?=&%#-]*$/.test(link)&&!/^https:\/\/[^\s]+$/.test(link)){$('.error').textContent='لینک داخلی با / یا نشانی کامل با https:// وارد کنید.';return}
 const item={title:$('#heading').value.trim(),desc:$('#desc').value.trim(),link,image:art};
 const count=+($('#amount')?.value||4);selected=k;
 change(p=>{p.items[k]=item;if(add)for(const m of ['desktop','mobile'])p[m].push({key:k,on:true,count,motion});
 Object.assign(p[mode].find(x=>x.key===k),{motion,count})});
 dlg.close();focusMock(k);notify('در ویرایشگر اعمال شد.')
 }
}
function focusMock(k){
 const n=$('#sample [data-block="'+k+'"]');if(!n)return;
 const frame=$('.canvas');frame.scrollTop+=n.getBoundingClientRect().top-frame.getBoundingClientRect().top-50;
 effect(n,page[mode].find(x=>x.key===k).motion)
}
function preview(){
 show('پیش‌نمایش '+screen()+(state.demo?' • نمونه آفلاین':''),state.demo?'<div class="device '+(mode==='mobile'?'phone':'')+'"><div class="sample">'+mock()+'</div></div>':'<div class="outer"><iframe title="پیش‌نمایش صفحه اصلی"></iframe></div>',true);
 if(state.demo){all('#inside .mock').forEach(n=>effect(n,page[mode].find(x=>x.key===n.dataset.block).motion));return}
 const frame=$('iframe'),outer=$('.outer'),width=mode==='mobile'?390:1320;
 function resize(){const z=Math.min(1,$('#inside').clientWidth/width);outer.style.width=width*z+'px';outer.style.height=$('#inside').clientHeight+'px';frame.style.width=width+'px';frame.style.height=Math.ceil($('#inside').clientHeight/z)+'px';frame.style.transform='scale('+z+')'}
 resize();const observer=new ResizeObserver(resize);observer.observe($('#inside'));dlg.addEventListener('close',()=>observer.disconnect(),{once:true});
 frame.onload=()=>{if(frame.contentWindow.kv06Preview)frame.contentWindow.kv06Preview(copy(page));else outer.textContent='پیش‌نمایش بارگذاری نشد. صفحه اصلی را بررسی کنید.'};
 frame.src='/?builderPreview=1';
}
function confirmBox(title,body,ok,fn){
 show(title,'<p>'+esc(body)+'</p><button class="primary" id="yes">'+ok+'</button>');$('#yes').onclick=()=>{dlg.close();fn()}
}
async function save(kind,restore=0){
 if(!state.edit||busy)return;busy=true;status();
 try{
 if(state.demo){
 if(restore)page=copy(versions.find(v=>v.id===restore).value);
 versions.unshift({id:++state.version,kind,actor:'نمونه',stamp:Date.now()/1000,value:copy(page)});if(kind==='publish')state.published=state.version;
 }else{
 const resp=await fetch('/admin/builder',{method:'POST',headers:{'X-CSRF-TOKEN':state.csrf,'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({kind,version:state.version,restore,value:page})});
 if(resp.status===401||resp.status===419){notify('نشست منقضی شده است. دوباره وارد پنل شوید.');return}
 if(resp.status===403)throw Error('مجوز ذخیره ندارید.');
 const out=await resp.json();if(!resp.ok)throw Error(out.error||'ذخیره انجام نشد. مقادیر فرم را بررسی کنید.');
 state=out;page=copy(out.value)
 }
 saved=JSON.stringify(page);if(restore){undo=[];redo=[]}render();notify((state.demo?'نمایشی • ':'')+(kind==='publish'?'صفحه منتشر شد.':'پیش‌نویس ذخیره شد.'))
 }catch(e){notify(e.message)}finally{busy=false;status()}
}
function historyBox(){
 const rows=state.demo?versions:state.history;
 show('تاریخچه نسخه‌ها','<p>با بازگردانی، نسخه انتخابی به‌عنوان پیش‌نویس تازه ذخیره می‌شود. برای تغییر صفحه عمومی، انتشار را بزنید.</p>'+(rows.length?rows.slice(0,15).map(x=>'<div class="row log"><div><b>نسخه '+fa(x.id)+' • '+(x.id===state.published?'نسخه عمومی':x.kind==='publish'?'انتشار':'پیش‌نویس')+'</b><small>'+esc(x.actor)+' • '+new Date(x.stamp*1000).toLocaleString('fa-IR')+'</small></div>'+(state.edit?'<button data-restore="'+x.id+'">بازگردانی</button>':'')+'</div>').join(''):'<p>هنوز نسخه‌ای ذخیره نشده است.</p>')+(state.edit?btn('reset','چیدمان پیش‌فرض','rotate-ccw','','full'):''))
}
function view(look){document.body.classList.toggle('look',look);$('.mobileTabs [data-a=editor]').classList.toggle('on',!look);$('[data-a=look]').classList.toggle('on',look)}
document.onclick=e=>{
 const b=e.target.closest('button'),n=e.target.closest('#sample .mock');
 if(busy)return;
 if(n){selected=n.dataset.block;render();edit(selected);return}
 if(!b)return;
 const {a,key:k,restore}=b.dataset;
 if(restore)return confirmBox('بازگردانی نسخه '+fa(restore),'تغییرات ذخیره‌نشده جایگزین می‌شوند.','بازگردانی',()=>save('restore',+restore));
 if(!a)return;
 if(a==='close')return dlg.close();
 if(['home','team','identity','security'].includes(a)){if(state.demo)return notify('این پیوند در نسخه نصب‌شده فعال است.');location.href='/admin'+(a==='home'?'':'/'+a);return}
 if(a==='editor'||a==='look'){view(a==='look');if(innerWidth<=760)scrollTo(0,0);else $('.list').scrollIntoView();return}
 if(a==='help')return show('راهنمای صفحه‌ساز','<p>دستگیره کنار هر بخش را بکشید یا از منوی سه‌نقطه برای جابه‌جایی استفاده کنید. روی نام بخش بزنید تا متن و حرکت آن را ویرایش کنید.</p><p>در عرض ۷۶۰ پیکسل و کمتر، چیدمان موبایل نمایش داده می‌شود. ترتیب، تعداد کارت، نمایش و موشن هر نما مستقل است. محتوا و بنرها مشترک‌اند.</p><p>ذخیره پیش‌نویس برای ادامه کار است. انتشار، هر دو نما را با هم روی سایت اعمال می‌کند.</p>');
 if(a==='desktop'||a==='mobile'){mode=a;render();return}
 if(a==='preview')return preview();
 if(a==='history')return historyBox();
 if(a==='edit'){selected=k;render();focusMock(k);return edit(k)}
 if(!state.edit)return;
 let idx=page[mode].findIndex(s=>s.key===k);
 if(a==='options')return show(title(k),btn('edit','ویرایش بخش','pencil',k,'option')+(idx>0?btn('up','انتقال به بالا','arrow-up',k,'option'):'')+(idx<page[mode].length-1?btn('down','انتقال به پایین','arrow-down',k,'option'):'')+(k.startsWith('banner')?btn('delete','حذف بنر از هر دو نما','trash-2',k,'option danger'):''));
 if(a==='up'||a==='down'){dlg.close();return move(k,idx+(a==='up'?-1:1))}
 if(a==='add'){let free=['banner1','banner2','banner3'].find(x=>!page.items[x]);if(!free)return notify('هر سه بنر سفارشی در حال استفاده‌اند.');return edit(free,true)}
 if(a==='delete')return confirmBox('حذف بنر','بنر از موبایل و دسکتاپ حذف شود؟','حذف بنر',()=>change(p=>{delete p.items[k];for(const m of ['mobile','desktop'])p[m]=p[m].filter(s=>s.key!==k)}));
 if(a==='toggle'){if(page[mode][idx].on&&page[mode].filter(s=>s.on).length===1)return notify('حداقل یک بخش باید فعال باشد.');return change(p=>p[mode][idx].on=!p[mode][idx].on)}
 if(a==='sync')return confirmBox('کپی چیدمان','ترتیب، نمایش، تعداد کارت‌ها و حرکت‌های '+screen()+' جایگزین چیدمان نمای دیگر می‌شوند.','کپی چیدمان',()=>change(p=>{p[other()]=copy(p[mode]);p.float[other()]=p.float[mode]}));
 if(a==='undo'||a==='redo'){const from=a==='undo'?undo:redo,to=a==='undo'?redo:undo;if(from.length){to.push(page);page=from.pop();render()}return}
 if(a==='draft')return save('draft');
 if(a==='publish')return confirmBox('انتشار صفحه اصلی',state.demo?'انتشار فقط در همین پیش‌نمایش شبیه‌سازی می‌شود.':'چیدمان دسکتاپ و موبایل هم‌زمان برای بازدیدکنندگان اعمال می‌شود.','انتشار هر دو نما',()=>save('publish'));
 if(a==='reset')return confirmBox('بازنشانی چیدمان','همه بخش‌ها به ترتیب اولیه برمی‌گردند و بنرهای سفارشی از ویرایشگر حذف می‌شوند.','بازنشانی',()=>change(p=>Object.assign(p,copy(defaults))))
};
dlg.onclose=()=>{if(!dlg.open)$('#inside').replaceChildren()};
window.onbeforeunload=e=>{if(changed()&&!state.demo){e.preventDefault();e.returnValue=''}};
$('em').textContent=state.demo?'نمونه آفلاین':'';
view(false);render()
