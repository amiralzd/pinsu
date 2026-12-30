const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),fa=n=>Number(n).toLocaleString('fa-IR'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),copy=o=>JSON.parse(JSON.stringify(o)),dlg=$('dialog');
const colors=['#df8426','#cf4d85','#148c83','#6554ce','#3976de','#0c889c','#a454cd','#b76c32'];
const iconset=[...new Set([...state.rows.map(x=>x.icon),...'coffee cake pizza apple ice-cream-cone chef-hat hotel bed hospital pill stethoscope ambulance laptop bus plane school book-open headphones gamepad-2 gift gem watch sun mountain heart flower music house key-round tv globe store building folder star tags film utensils'.split(' ')])];
const tabs=[['اطلاعات','file-pen-line'],['نمایش','eye'],['فیلدها','list-checks'],['سئو','search']];
const openKeys=new Set(['g0']),find=k=>state.rows.find(x=>x.key===k),children=k=>state.rows.filter(x=>x.parent===k),roots=()=>children(null);
let current,original,tab=0,filter='all',timer,drag,busy=false,confirmNext,slugAuto=false;
const dirty=()=>JSON.stringify(current)!==original;
const mark=x=>'<span class="tile" style="--c:'+x.color+'">'+(x.image?'<img alt="" src="'+esc(x.image)+'">':ic(x.icon))+'</span>';
function btn(a,t,i,k='',cl=''){return '<button type="button" class="'+cl+'" data-a="'+a+'" data-key="'+k+'" title="'+esc(t)+'" aria-label="'+esc(t)+'">'+ic(i)+(cl?esc(t):'')+'</button>'}
function toast(t){clearTimeout(timer);$('#toast').textContent=t;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3300)}
function show(t,s){$('#modal').textContent=t;$('#inside').innerHTML=s;icons();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function confirmBox(t,s,fn){confirmNext=fn;show(t,'<p>'+esc(s)+'</p><button class="primary" data-a="yes">تأیید و ادامه</button>')}
function safe(fn){if(dirty())confirmBox('تغییرات ذخیره نشده','ویرایش فعلی کنار گذاشته شود؟',fn);else fn()}
function node(x,isOpen=false){
 const has=!x.parent;
 return '<div class="node '+(x.key===current?.key?'active ':'')+(isOpen?'open ':'')+(!x.enabled?'off':'')+'" data-key="'+x.key+'"><span class="handle" title="جابه‌جایی">'+ic('grip-vertical')+'</span>'+(has?btn('expand','زیردسته‌ها','chevron-left',x.key):'')+'<button type="button" class="title" data-a="select" data-key="'+x.key+'">'+mark(x)+'<span>'+esc(x.name)+'</span></button>'+(x.special?ic('star'):'')+(!x.enabled?ic('eye-off'):'')+(has?'<small>'+fa(children(x.key).length)+'</small>':'')+btn('more','عملیات','ellipsis',x.key)+'</div>'
}
function tree(){
 $('#count').textContent=fa(roots().length)+' دسته اصلی  •  '+fa(state.rows.length-roots().length)+' زیردسته';
 const norm=s=>s.toLowerCase().replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[ً-ٟ‌\s]/g,'');
 const q=norm($('#q').value),search=!!q||filter!=='all';
 const match=x=>norm(x.name+x.slug).includes(q)&&(filter==='all'||(filter==='off'?!x.enabled:x[filter]));
 $('#filter').innerHTML=Object.entries({all:'همه',special:'ویژه',popular:'محبوب',off:'غیرفعال'}).map(([k,n])=>'<button data-filter="'+k+'" class="'+(k===filter?'active':'')+'">'+n+'</button>').join('');
 $('#rows').innerHTML=roots().map(x=>{
 const kids=children(x.key),hits=kids.filter(match);
 if(search&&!match(x)&&!hits.length)return '';
 const open=openKeys.has(x.key)||search&&hits.length;
 return node(x,open)+(open?'<div class="branch">'+(search&&hits.length?hits:kids).map(y=>node(y)).join('')+(state.edit?btn('child','افزودن زیردسته','plus',x.key,'smallAdd'):'')+'</div>':'')
 }).join('')||'<p class="note">موردی پیدا نشد.</p>';icons()
}
function select(x,editing=true){
 current=copy(x);original=JSON.stringify(current);slugAuto=!current.key;tab=0;
 if(current.parent)openKeys.add(current.parent);
 document.body.classList.toggle('edit',editing);
 tree();render();if(innerWidth<=850&&editing)scrollTo(0,0)
}
function create(parent){select({key:null,name:'',parent,slug:'',image:'',icon:find(parent)?.icon||'folder',color:find(parent)?.color||colors[3],enabled:true,menu:true,home:true,special:false,popular:false,seo:'',description:'',fields:[]});$('#name').focus()}
const art='<svg class="art" viewBox="0 0 200 160" fill="none"><defs><linearGradient id="glass" x2="1" y2="1"><stop stop-color="#cffaff"/><stop offset="1" stop-color="#8979ff"/></linearGradient><path id="layer" d="M92 32Q100 28 108 32L166 60Q174 65 166 70L108 99Q100 103 92 99L34 70Q26 65 34 60Z"/></defs><circle cx="100" cy="80" r="85" stroke="#fff" opacity=".14"/><circle cx="100" cy="80" r="69" stroke="#fff" opacity=".2" stroke-dasharray="3 5"/><use href="#layer" y="34" fill="#5347c2" stroke="#aaa0ff"/><use href="#layer" y="17" fill="#8070f9" stroke="#c1baff"/><use href="#layer" fill="url(#glass)" stroke="white"/><path d="M80 66L96 74L122 58" stroke="#5d4cca" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="35" cy="42" r="4" fill="#76f7dc"/><circle cx="156" cy="114" r="3" fill="#c6bcff"/></svg>';
function hero(){
 $('.summary').innerHTML='<div class="hero">'+mark(current)+'<div><h2>'+esc(current.name||'دسته جدید')+'</h2><small>'+esc(current.parent?'زیردستهٔ '+find(current.parent)?.name:'دسته اصلی • '+fa(current.key?children(current.key).length:0)+' زیردسته')+' • '+(current.enabled?'فعال':'غیرفعال')+'</small></div>'+art+'</div>'
}
function field(key,label,max,dir='rtl'){return '<div class="field"><label for="'+key+'">'+label+'</label><input id="'+key+'" data-k="'+key+'" maxlength="'+max+'" dir="'+dir+'" value="'+esc(current[key])+'"></div>'}
function render(){
 hero();$('#tabs').innerHTML=tabs.map(([t,i],j)=>'<button data-tab="'+j+'" class="'+(j===tab?'active':'')+'">'+ic(i)+t+'</button>').join('');
 let x=current,html='';
 if(tab===0){
 html='<div class="two">'+field('name',x.parent?'نام زیردسته':'نام دسته',80)+field('slug','نشانی اختصاصی',80,'ltr')+'</div>';
 if(x.parent)html+='<div class="field"><label for="parent">دسته اصلی</label><select data-k="parent" id="parent">'+roots().map(g=>'<option value="'+g.key+'" '+(g.key===x.parent?'selected':'')+'>'+esc(g.name)+'</option>').join('')+'</select></div>';
 html+='<div class="opts"><div><label>رنگ اختصاصی</label><div class="pick">'+colors.map(c=>'<button type="button" aria-label="'+c+'" class="color '+(x.color===c?'active':'')+'" data-color="'+c+'" style="--c:'+c+'"></button>').join('')+'<input type="color" aria-label="انتخاب رنگ" data-k="color" value="'+x.color+'"></div></div><div><label>آیکون دسته</label><div class="pick">'+ic(x.icon)+btn('icons','انتخاب آیکون','grid-2x2','','outline')+'</div></div></div>';
 html+='<div class="artFile">'+mark(x)+'<div><label for="file">انتخاب تصویر دسته</label><small>PNG، JPG یا WebP تا ۴ مگابایت</small></div><input hidden type="file" id="file" accept="image/png,image/jpeg,image/webp">'+(x.image?btn('clear','حذف تصویر','x'):btn('file','آپلود تصویر','upload'))+'</div>';
 if(x.key)html+='<div class="tools">'+(!x.parent?btn('child','زیردسته جدید','plus',x.key,'border'):'')+btn('visit','مشاهده صفحه','external-link',x.key,'border')+'</div>'
 }
 if(tab===1)html=[['enabled','فعال','در دسترس بودن در فهرست و جست‌وجو'],['menu','مگامنو','نمایش در دسته‌بندی‌های هدر'],['home','صفحه اصلی','نمایش در بخش دسته‌های صفحه اصلی'],['special','دسته ویژه','نشان ویژه در فهرست دسته‌ها'],['popular','محبوب','اولویت در پیوندهای محبوب فوتر']].map(([k,t,d])=>'<div class="toggle"><label for="'+k+'">'+t+'<small>'+d+'</small></label><input type="checkbox" role="switch" id="'+k+'" data-k="'+k+'" '+(x[k]?'checked':'')+'></div>').join('')+'<p class="note">نمایش زیردسته به فعال بودن گروه اصلی در همان بخش هم بستگی دارد.</p>';
 if(tab===2){
 const parentFields=find(x.parent)?.fields||[];
 html='<p class="note">فیلدهای اختیاری فرم ثبت کسب‌وکار برای این '+(x.parent?'زیردسته':'گروه و همه زیردسته‌هایش')+' • حداکثر ۱۰ فیلد</p>'+(parentFields.length?'<p class="note">ارث‌برده از گروه اصلی • '+parentFields.map(y=>esc(y.label)).join('، ')+'</p>':'')+x.fields.map((f,i)=>'<div class="buttons"><input data-label="'+i+'" placeholder="عنوان فیلد" maxlength="45" value="'+esc(f.label)+'"><select aria-label="نوع فیلد" data-type="'+i+'">'+Object.entries({text:'متن',number:'عدد',tel:'تلفن',date:'تاریخ'}).map(([k,t])=>'<option value="'+k+'" '+(f.type===k?'selected':'')+'>'+t+'</option>').join('')+'</select>'+btn('drop','حذف فیلد','trash-2',i)+'</div>').join('')+(x.fields.length<10?btn('add','افزودن فیلد','plus','','outline'):'')
 }
 if(tab===3)html=field('seo','عنوان سئو',90)+'<label for="description">توضیحات متا</label><textarea rows="4" data-k="description" id="description" maxlength="220">'+esc(x.description)+'</textarea><div class="preview"></div><small>این پیش‌نمایش تقریبی است. تنظیم noindex محیط محلی حفظ می‌شود.</small>';
 $('fieldset').innerHTML='<div>'+html+'</div>';$('fieldset').disabled=!state.edit;$('.actions').hidden=!state.edit;$('[data-a=delete]').hidden=!x.key;$('.warn').textContent='';seo();icons()
}
function seo(){if($('.preview'))$('.preview').innerHTML='<a>/directory/'+esc(current.slug)+'</a><b>'+esc(current.seo||current.name+' | پینسو')+'</b><p>'+esc(current.description||'توضیحات صفحه را وارد کنید.')+'</p>'}
function demo(d){
 const x=find(d.key);
 if(d.op==='delete'){
 if(x&&!x.parent&&roots().length===1)throw Error('آخرین گروه قابل حذف نیست.');
 if(children(d.key).length)throw Error('ابتدا زیردسته‌ها را منتقل یا حذف کنید.');
 state.rows=state.rows.filter(y=>y!==x)
 }else if(d.op==='move'){
 const a=state.rows.indexOf(x),b=state.rows.indexOf(find(d.to));state.rows.splice(a,1);state.rows.splice(b,0,x)
 }else{
 if(state.rows.some(y=>y!==x&&(y.slug===d.slug||y.name===d.name&&!!y.parent===!!d.parent)))throw Error('نام یا نشانی تکراری است.');
 const r=copy(current);if(x)Object.assign(x,r);else{r.key=(r.parent?'s':'g')+Date.now();state.rows.push(r);d.key=r.key}
 }
 return {...state,selected:d.key}
}
async function save(d){
 if(busy||!state.edit)return;busy=true;$('#save').disabled=true;
 try{
 let out;
 if(state.demo)out=demo(d);
 else{
 const res=await fetch('/admin/taxonomy',{method:'POST',headers:{'Content-Type':'application/json','X-CSRF-TOKEN':state.csrf,'Accept':'application/json'},body:JSON.stringify({...d,version:state.version})});
 if(res.status===401||res.status===419)throw Error('نشست منقضی شده است. دوباره وارد پنل شوید.');
 if(res.status===403)throw Error('مجوز تغییر ندارید.');
 out=await res.json();if(!res.ok)throw Error(out.error||out.errors?.category?.[0]||'مقادیر فرم را بررسی کنید.')
 }
 state=out;
 if(d.op==='move')tree();else{
 const next=find(out.selected)||find(current.parent)||roots()[0];$('#q').value='';filter='all';select(next,false);
 $('#rows .active')?.scrollIntoView({block:'nearest'})
 }
 toast((state.demo?'نمونه • ':'')+(d.op==='move'?'ترتیب ثبت شد.':'تغییرات ذخیره شد.'))
 }catch(e){$('.warn').textContent=e.message;toast(e.message)}finally{busy=false;$('#save').disabled=false}
}
function slug(s){return s.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')}
$('form').onsubmit=e=>{
 e.preventDefault();current.name=current.name.trim();current.slug=slug(current.slug);
 if(!current.name||!current.slug){tab=0;render();$('.warn').textContent='نام و نشانی را تکمیل کنید.';return}
 if(current.fields.some(f=>!f.label.trim())){tab=2;render();$('.warn').textContent='عنوان فیلدها را تکمیل کنید.';return}
 save({...current,op:current.key?'edit':'create'})
};
$('#q').oninput=tree;
$('fieldset').oninput=e=>{
 const x=e.target,k=x.dataset.k;if(!state.edit||busy)return;
 if(k){current[k]=x.type==='checkbox'?x.checked:x.value;
 if(k==='slug')slugAuto=false;
 if(k==='name'&&slugAuto){current.slug=slug(current.name);$('#slug').value=current.slug}
 if(k==='color')all('.color').forEach(b=>b.classList.toggle('active',b.dataset.color===current.color));
 if(['name','color','parent','enabled'].includes(k)){hero();lucide.createIcons({root:document.querySelector(".summary")})}seo()
 }else if(x.dataset.label!=null)current.fields[x.dataset.label].label=x.value;
 else if(x.dataset.type!=null)current.fields[x.dataset.type].type=x.value
};
$('fieldset').onchange=async e=>{
 const f=e.target.files?.[0];if(!f||busy)return;busy=true;$('#save').disabled=true;
 try{if(f.size>4194304||!/^image\/(png|jpeg|webp)$/.test(f.type))throw Error();
 const img=await createImageBitmap(f),c=document.createElement('canvas'),side=Math.min(img.width,img.height);c.width=c.height=320;const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,320,320);ctx.drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,320,320);img.close();current.image=c.toDataURL('image/jpeg',.78);render()
 }catch{toast('تصویر معتبر تا ۴ مگابایت انتخاب کنید.')}finally{busy=false;$('#save').disabled=false}
};
function remove(k){const x=find(k);if(children(k).length)return toast('ابتدا زیردسته‌ها را منتقل یا حذف کنید.');confirmBox('حذف دسته','«'+x.name+'» از فهرست عمومی و پنل حذف شود؟',()=>save({op:'delete',key:k}))}
function move(k,to){if(!to||k===to)return;safe(()=>{if(dirty())select(find(current.key)||roots()[0],false);save({op:'move',key:k,to})})}
const rows=$('#rows');
rows.onpointerdown=e=>{
 if(!e.target.closest('.handle')||!state.edit||busy||e.button!==0)return;
 if($('#q').value||filter!=='all')return toast('برای جابه‌جایی، فیلترها را پاک کنید.');
 const node=e.target.closest('.node');e.preventDefault();node.setPointerCapture(e.pointerId);
 drag={node,key:node.dataset.key,y:e.clientY,scroll:rows.scrollTop};node.classList.add('drag')
};
rows.onpointermove=e=>{
 if(!drag)return;
 const {node,y,scroll,key}=drag,r=rows.getBoundingClientRect();
 if(e.clientY<r.top+28)rows.scrollTop-=10;if(e.clientY>r.bottom-28)rows.scrollTop+=10;
 node.style.transform='translateY('+(e.clientY-y+rows.scrollTop-scroll)+'px)';
 const items=all('.node').filter(n=>find(n.dataset.key).parent===find(key).parent);
 items.forEach(el=>el.classList.remove('drop','down'));
 const idx=items.indexOf(node),to=items.filter(el=>el!==node&&el.getBoundingClientRect().top+el.offsetHeight/2<e.clientY).length;
 drag.to=items[to].dataset.key;if(to!==idx){items[to].classList.add('drop');items[to].classList.toggle('down',to>idx)}
};
function finish(e){if(!drag)return;const {node,key,to}=drag;drag=null;node.style.transform='';all('.node').forEach(n=>n.classList.remove('drop','drag','down'));if(e.type==='pointerup')move(key,to)}
rows.onpointerup=rows.onpointercancel=rows.onlostpointercapture=finish;
function theme(d){document.body.classList.toggle('dark',d);$('[data-a=dark]').innerHTML=ic(d?'sun':'moon');icons();try{localStorage.setItem('kv02theme',d?'dark':'light')}catch{}}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const {a,key:k,tab:t,color,filter:f,icon}=b.dataset;
 if(t!=null){tab=+t;render();return}
 if(f){filter=f;tree();return}
 if(a==='yes'){dlg.close();confirmNext();return}
 if(a==='close'){dlg.close();return}
 if(a==='dark')return theme(!document.body.classList.contains('dark'));
 if(a==='tree'||a==='home'&&innerWidth<=850&&document.body.classList.contains('edit'))return safe(()=>select(find(current.key)||roots()[0],false));
 if(['home','identity','team','builder','security','site','visit'].includes(a)){
 if(state.demo)return toast('لینک سایت در نسخه نصب‌شده فعال است.');
 if(a==='site'||a==='visit')window.open(a==='site'?'/category?browse=1':'/directory/'+encodeURIComponent(find(k).slug),'_blank','noopener');
 else location.href=a==='home'?'/admin':'/admin/'+a;return
 }
 if(a==='help')return show('راهنما','<p>با فلش کنار گروه، زیردسته‌ها را باز کنید. ویرایش با انتخاب نام و جابه‌جایی با کشیدن دستگیره یا منوی سه‌نقطه انجام می‌شود.</p><p>ذخیره مستقیماً روی سایت اعمال می‌شود. برای حفظ نشانی‌های قبلی، شناسه عددی زیردسته‌ها ثابت است.</p>');
 if(a==='collapse'){openKeys.clear();$('#q').value='';filter='all';tree();return}
 if(a==='expand'){if(openKeys.has(k))openKeys.delete(k);else openKeys.add(k);tree();return}
 if(a==='select')return safe(()=>select(find(k)));
 if(!state.edit)return;
 if(a==='cancel'){select(find(current.key)||roots()[0],false);return}
 if(a==='more'){
 const x=find(k),list=children(x.parent),j=list.indexOf(x);
 return show(x.name,btn('choose','ویرایش','pencil',k,'option')+(!x.parent?btn('child','زیردسته جدید','plus',k,'option'):'')+(j?btn('up','انتقال به بالا','arrow-up',k,'option'):'')+(j<list.length-1?btn('down','انتقال به پایین','arrow-down',k,'option'):'')+btn('delete','حذف','trash-2',k,'option danger'))
 }
 if(a==='icons')return show('انتخاب آیکون','<div class="iconGrid">'+iconset.map(n=>'<button title="'+n+'" data-icon="'+n+'" class="'+(n===current.icon?'active':'')+'">'+ic(n)+'</button>').join('')+'</div>');
 if(icon){dlg.close();current.icon=icon;current.image='';render();return}
 if(color){current.color=color;render();return}
 if(a==='clear'){current.image='';render();return}
 if(a==='file')return $('#file').click();
 if(a==='add'){current.fields.push({label:'',type:'text'});render();all('[data-label]').at(-1).focus();return}
 if(a==='drop'){current.fields.splice(+k,1);render();return}
 if(a==='delete'){dlg.close();return remove(k||current.key)}
 if(['child','new','choose','up','down'].includes(a)){
 dlg.close();if(a==='choose')return safe(()=>select(find(k)));
 if(a==='up'||a==='down'){const list=children(find(k).parent);return move(k,list[list.indexOf(find(k))+(a==='up'?-1:1)]?.key)}
 safe(()=>create(a==='child'?k:null))
 }
};
window.onbeforeunload=e=>{if(!state.demo&&dirty()){e.preventDefault();e.returnValue=''}};
$('em').textContent=state.demo?'نمونه آفلاین':state.edit?'':'فقط مشاهده';
$('[data-a=new]').hidden=!state.edit;select(roots()[0],false);
try{theme(localStorage.getItem('kv02theme')==='dark')}catch{}
