const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],ic=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),fa=x=>Number(x).toLocaleString('fa-IR'),escape5=s=>String(s??'').replace(/[<>"'&]/g,c=>'&#'+c.charCodeAt(0)+';'),dlg=$('dialog'),baseLogo='/assets/brand.png';
const panels=[
 ['palette','رنگ‌ها','پالت رنگ سایت','رنگ آماده انتخاب کنید یا رنگ‌های خودتان را بسازید.',['primary','accent','surface']],
 ['image','هویت','نام و نشان سایت','لوگوی سربرگ و فوتر و آیکون تب مرورگر را مشخص کنید.',['brand','tag','logo','favicon']],
 ['type','تایپ','تایپوگرافی','فونت، اندازه پایه و وزن عنوان‌های سایت را انتخاب کنید.',['font','size','weight']],
 ['shapes','اجزا','کارت‌ها و حرکت','ظاهر دکمه‌ها، کارت‌ها و حرکت‌های CSS را تنظیم کنید.',['radius','card','shadow','speed']],
 ['phone','ارتباط','تماس و شبکه‌ها','فیلدهای خالی در فوتر و صفحه تماس نمایش داده نمی‌شوند.',['phone','address','instagram','telegram','whatsapp']]
];
const palettes=[['اقیانوس','#102649','#66edd6','#f5f8fb'],['زنبق','#312564','#cab7ff','#f6f4ff'],['جنگل','#103f39','#bce78b','#f3f8f3'],['غروب','#572846','#ffbd8b','#fff7f2']];
let values={...state.values},index=0,dirty=false,busy=false,timer,versions=[{id:1,stamp:Date.now()/1000,actor:'نمونه',v:{...values}}];
const text=(k,t,l,dir='rtl',ph='')=>'<label for="'+k+'">'+t+'</label><input id="'+k+'" data-k="'+k+'" dir="'+dir+'" maxlength="'+l+'" value="'+escape5(values[k])+'" placeholder="'+ph+'">';
const range=(k,t,min,max)=>'<label for="'+k+'">'+t+'<output id="out'+k+'"></output></label><input data-k="'+k+'" id="'+k+'" type="range" min="'+min+'" max="'+max+'" value="'+values[k]+'">';
const options=(k,t,items)=>'<h3>'+t+'</h3><div class="options">'+items.map(([v,n])=>'<button data-k="'+k+'" data-v="'+v+'">'+n+'</button>').join('')+'</div>';
const file=(k,t)=>'<h3>'+t+'</h3><div class="file"><img alt="" src="'+(values[k]||baseLogo)+'"><label class="upload">'+ic('upload')+' انتخاب تصویر<input type="file" id="'+k+'" accept="image/png,image/webp,image/jpeg" hidden></label>'+(values[k]?'<button data-remove="'+k+'">حذف</button>':'')+'</div>';
const hex=(k,t,h)=>'<div class="line"><div><b>'+t+'</b><small>'+h+'</small></div><div class="color"><input type="color" aria-label="'+t+'" data-k="'+k+'" value="'+values[k]+'"><input type="text" aria-label="کد '+t+'" data-hex="'+k+'" value="'+values[k]+'" maxlength="7"></div></div>';
const nav=panels.map(([i,n],j)=>'<button data-tab="'+j+'">'+ic(i)+n+'</button>').join('');
$('nav').innerHTML=$('.tabs').innerHTML=nav;
function render(){
 all('[data-tab]').forEach(x=>x.classList.toggle('active',+x.dataset.tab===index));
 const [i,,title,desc]=panels[index];
 let html='<div><h2>'+ic(i)+title+'</h2><p>'+desc+'</p>';
 if(index===0)html+='<h3>ترکیب‌های پیشنهادی</h3><div class="palettes">'+palettes.map(([name,...colors],j)=>'<button class="palette" data-palette="'+j+'"><span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>'+name+'</button>').join('')+'</div>'+hex('primary','رنگ اصلی','بنرها و دکمه‌های اصلی')+hex('accent','رنگ مکمل','تأکید و دعوت به اقدام')+hex('surface','رنگ پس‌زمینه','زمینه عمومی صفحات')+'<div class="helper">'+ic('contrast')+'<span id="contrast"></span></div>';
 if(index===1)html+=text('brand','نام سایت',60)+text('tag','شعار کوتاه فوتر',90)+file('logo','لوگوی سایت')+file('favicon','آیکون مرورگر')+'<div class="helper">PNG، JPEG یا WebP تا ۴ مگابایت. تصویر به‌صورت خودکار کوچک می‌شود.</div>';
 if(index===2)html+=options('font','قلم سایت',[['vaz','وزیر'],['Tahoma','تاهوما'],['Arial','آریال']])+range('size','اندازه پایه',13,19)+options('weight','وزن عنوان‌ها',[[400,'معمولی'],[700,'ضخیم']])+'<div class="helper" id="typeSample">پینسو، راهنمای محلی شما</div>';
 if(index===3)html+=range('radius','گردی دکمه‌ها',0,32)+range('card','گردی کارت‌ها',0,32)+options('shadow','سایه کارت‌ها',[[0,'بدون سایه'],[1,'ملایم'],[2,'عمیق']])+options('speed','سرعت حرکت',[[0,'خاموش'],[60,'آرام'],[100,'عادی'],[150,'سریع']])+'<div class="helper">این تنظیم روی انیمیشن‌های CSS سایت اثر می‌گذارد. کنترل نقشه و تور مجازی مستقل است.</div>';
 if(index===4)html+=text('phone','تلفن تماس',16,'ltr','017…')+text('address','نشانی',180)+text('instagram','شناسه اینستاگرام',30,'ltr','pinsu')+text('telegram','شناسه تلگرام',32,'ltr','pinsu')+text('whatsapp','واتساپ با کد کشور، بدون +',15,'ltr','989…');
 $('fieldset').innerHTML=html+'</div>';$('fieldset').disabled=!state.edit;$('.reset').hidden=!state.edit;$('.note').textContent='';icons();preview()
}
const lum=c=>c.slice(1).match(/../g).reduce((s,h,i)=>{const a=parseInt(h,16)/255;return s+[.2126,.7152,.0722][i]*(a<=.04?a/12.92:((a+.055)/1.055)**2.4)},0);
const ink=c=>lum(c)>.179?'#071427':'#fff';
function preview(){
 const v=values;
 dirty=Object.keys(v).some(k=>v[k]!==state.values[k]);
 $('#status').textContent=!state.edit?'فقط مشاهده':dirty?'ذخیره نشده':'نسخه '+fa(state.version);
 $('[data-act=save]').disabled=!state.edit||!dirty||busy;$('[data-act=undo]').disabled=!dirty||busy;
 all('[data-palette]').forEach(x=>x.classList.toggle('active',panels[0][4].every((k,i)=>v[k].toLowerCase()===palettes[x.dataset.palette][i+1])));
 all('[data-v]').forEach(x=>x.classList.toggle('active',v[x.dataset.k]==x.dataset.v));
 all('output').forEach(x=>x.textContent=fa(v[x.id.slice(3)])+' پیکسل');
 if($('#contrast')){let a=lum(v.accent),p=lum(v.primary);$('#contrast').textContent=(Math.max(a,p)+.05)/(Math.min(a,p)+.05)<4.5?'برای خوانایی بهتر، فاصله روشنایی دو رنگ را بیشتر کنید.':'متن دکمه‌ها متناسب با روشنی رنگ انتخاب می‌شود.'}
 if($('#typeSample'))$('#typeSample').style.font=v.weight+' '+v.size+'px '+v.font;
 const css={p:v.primary,a:v.accent,bg5:v.surface,pi:ink(v.primary),ai:ink(v.accent),font:v.font,sz:v.size*.74+'px',wt:v.weight,rr:v.radius*.65+'px',cr:v.card*.65+'px',sh:['none','0 4px 12px #11193212','0 7px 12px #11193233'][v.shadow],dur:v.speed?62/v.speed+'s':'0s',loop:v.speed?350/v.speed+'s':'0s'};
 for(const k in css)$('#frame').style.setProperty('--'+k,css[k]);
 for(const k of ['#siteName','#recommend','#tabName'])$(k).textContent=v.brand;
 $('#tagline').textContent=v.tag;$('#contact').textContent=[v.phone,v.address,v.instagram&&'Instagram @'+v.instagram,v.telegram&&'Telegram @'+v.telegram,v.whatsapp&&'WhatsApp '+v.whatsapp].filter(Boolean).join('\n');
 $('#logo').src=v.logo||baseLogo;$('#icon').src=v.favicon||baseLogo;
}
function replay(){let el=$('#frame');el.classList.remove('replay');void el.offsetWidth;el.classList.add('replay')}
function warn(s){$('.note').textContent=s}
function toast(s){clearTimeout(timer);$('#toast').hidden=false;$('#toast').textContent=s;timer=setTimeout(()=>$('#toast').hidden=true,3300)}
function show(t,s){$('#modal').textContent=t;$('#inside').innerHTML=s;if(!dlg.open)dlg.showModal()}
function clean(k,v){if(['phone','whatsapp'].includes(k))return v.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)&15).replace(/[\s()-]/g,'');if(['instagram','telegram'].includes(k))return v.replace(/^@/,'');return v}
function valid(){
 const validators={brand:/^[\p{L}\p{M}\p{N} ._‌-]{1,60}$/u,phone:/^\+?[0-9]{7,15}$/,instagram:/^[a-zA-Z0-9_][a-zA-Z0-9_.]{0,29}$/,telegram:/^[a-zA-Z0-9_]{5,32}$/,whatsapp:/^[1-9][0-9]{7,14}$/};
 for(const k in validators)if((k==='brand'||values[k])&&!validators[k].test(values[k].trim())){index=k==='brand'?1:4;render();$('#'+k).focus();warn('مقدار «'+$('label[for='+k+']').textContent+'» معتبر نیست.');return false}
 return true
}
async function save(restore){
 if(busy||!state.edit||(!restore&&!valid()))return;
 busy=true;preview();$('fieldset').disabled=true;
 try{
 if(state.demo){
  const v=restore?versions.find(x=>x.id===restore).v:{...values,custom:true};
  versions.unshift({id:++state.version,actor:'نمونه',stamp:Date.now()/1000,v:{...v}});state.values={...v}
 }else{
 const res=await fetch('/admin/identity',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(restore?{restore,version:state.version}:{...values,version:state.version})});
 if(res.status===419||res.status===401){location.href='/admin/login';return}
 if(res.status===403)throw Error('مجوز تغییر تنظیمات را ندارید.');
 const out=await res.json();if(!res.ok)throw Error(out.error||'مقادیر فرم را بررسی کنید. تغییرات ثبت نشد.');state=out
 }
 values={...state.values};toast(state.demo?'تغییرات در پیش‌نمایش ثبت شد.':'نسخه '+fa(state.version)+' ثبت شد.')
 }catch(e){toast(e.message)}finally{busy=false;render()}
}
document.oninput=e=>{
 const x=e.target,k=x.dataset.k,h=x.dataset.hex;
 if(!k&&!h||!state.edit||busy)return;
 if(h){if(!/^#[\da-f]{6}$/i.test(x.value)){warn('رنگ را به شکل #123456 وارد کنید.');return}values[h]=x.value;$('[data-k='+h+']').value=x.value}
 else if(x.type==='color'){values[k]=x.value;$('[data-hex='+k+']').value=x.value}
 else values[k]=x.type==='range'?+x.value:clean(k,x.value);
 warn('');preview()
};
document.onchange=async e=>{
 const input=e.target;if(input.type!=='file'||!input.files.length||busy||!state.edit)return;
 const f=input.files[0];if(f.size>4194304||!/^image\/(png|jpeg|webp)$/.test(f.type))return warn('تصویر معتبر تا ۴ مگابایت انتخاب کنید.');
 try{
 const img=await createImageBitmap(f),c=document.createElement('canvas');
 let size=input.id==='logo'?320:64,uri;
 do{let z=Math.min(1,size/Math.max(img.width,img.height));c.width=Math.max(1,Math.round(img.width*z));c.height=Math.max(1,Math.round(img.height*z));c.getContext('2d').drawImage(img,0,0,c.width,c.height);uri=c.toDataURL('image/png');size*=.75}while(uri.length>255000);
 img.close();values[input.id]=uri;render()
 }catch{warn('تصویر قابل خواندن نیست.')}
};
function theme(d){document.body.classList.toggle('dark',d);$('[data-act=dark]').innerHTML=ic(d?'sun':'moon');icons();try{localStorage.setItem('kv02theme',d?'dark':'light')}catch{}}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return;
 const {act,tab,palette,k,v,remove,restore,yes}=b.dataset;
 if(tab!=null){index=+tab;render();if(innerWidth<=800)$('#editor').scrollIntoView();return}
 if(act==='home'||act==='site'){if(state.demo)return toast('این لینک در نسخه نصب‌شده فعال است.');if(act==='home')location.href='/admin';else window.open('/','_blank','noopener');return}
 if(act==='dark')return theme(!document.body.classList.contains('dark'));
 if(act==='close')return dlg.close();
 if(act==='jump'){$('.preview').scrollIntoView({block:'center'});return}
 if(act==='play'){replay();if(innerWidth<=800)$('.preview').scrollIntoView({block:'center'});return}
 if(act==='phone'||act==='desktop'){$('#frame').classList.toggle('phone',act==='phone');for(const mode of ['phone','desktop'])$('[data-act='+mode+']').classList.toggle('active',act===mode);replay();return}
 if(act==='history')return show('تاریخچه تنظیمات','<p>۱۲ نسخه آخر • بازگردانی به‌صورت یک نسخه تازه ثبت می‌شود.</p>'+(state.demo?versions:state.history).slice(0,12).map(x=>'<div class="line"><div><b>نسخه '+fa(x.id)+' • '+escape5(x.actor)+'</b><small>'+new Date(x.stamp*1000).toLocaleString('fa-IR')+'</small></div>'+(x.id===state.version?'فعلی':state.edit?'<button class="border" data-restore="'+x.id+'">بازگردانی</button>':'')+'</div>').join(''));
 if(!state.edit)return;
 if(restore)return show('بازگردانی نسخه '+fa(restore),'<p>تغییرات ذخیره‌نشده کنار گذاشته می‌شوند و تنظیمات این نسخه اعمال می‌شود.</p><button class="primary" data-yes="'+restore+'">تأیید بازگردانی</button>');
 if(yes){dlg.close();return save(+yes)}
 if(act==='save')return save();
 if(act==='undo')values={...state.values};
 else if(act==='reset')panels[index][4].forEach(k=>values[k]=state.defaults[k]);
 else if(palette!=null)panels[0][4].forEach((k,i)=>values[k]=palettes[palette][i+1]);
 else if(remove)values[remove]='';
 else if(k){values[k]=k==='font'?v:+v;preview();replay();return}else return;
 render();replay()
};
window.onbeforeunload=e=>{if(dirty&&!state.demo){e.preventDefault();e.returnValue=''}};
$('em').textContent=state.demo?'پیش‌نمایش آزمایشی':'';
try{theme(localStorage.getItem('kv02theme')==='dark')}catch{theme(false)}
render();replay()
