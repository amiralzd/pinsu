const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';'),ic=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),fa=n=>n.toLocaleString('fa-IR'),date=t=>t?new Date(t*1000).toLocaleDateString('fa-IR'):'بدون ورود',norm=s=>String(s).replace(/[۰-۹]/g,c=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(c)).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[\s‌-]/g,'').toLowerCase()
const names={pending:'در صف بررسی',published:'منتشر شده',changes:'نیاز به اصلاح',paused:'متوقف',rejected:'رد شده',archived:'بایگانی'},plans=['سیلور','گلد','الماس'],labels={approve:'تأیید و انتشار',changes:'درخواست اصلاح',reject:'رد درخواست',pause:'توقف انتشار',archive:'بایگانی',reopen:'بررسی مجدد',note:'یادداشت مدیر',edit:'ویرایش اطلاعات'},allowed={pending:['approve','changes','reject'],published:['pause','changes'],changes:['reopen','reject'],rejected:['reopen','archive'],paused:['approve','archive','changes'],archived:['reopen']}
const groups={all:['کل پرونده‌ها','store',x=>true],pending:['در صف بررسی','clock-3',x=>x.state==='pending'],published:['منتشر شده','badge-check',x=>x.live],changes:['نیاز به اصلاح','file-pen-line',x=>x.state==='changes']}
const dlg=$('dialog'),btn=(a,t,i='',cls='')=>'<button type="button" class="'+cls+'" data-a="'+a+'">'+(i?ic(i):'')+t+'</button>',opts=o=>Object.entries(o).map(([v,n])=>'<option value="'+esc(v)+'">'+esc(n)+'</option>').join('')
const media={cover:'کاور',logo:'لوگو',gallery:'گالری',certificates:'مجوز خصوصی',portfolio:'نمونه‌کار'},pics=['/assets/p1.webp','/assets/p2.webp','/assets/p3.webp','/assets/p4.webp','/assets/p5.webp','/assets/p6.webp','/assets/p7.webp','/assets/p8.webp'],extra=['/assets/kp75-0.webp','/assets/kp75-1.webp','/assets/kp75-2.webp']
const src=(x,j)=>state.demo?(x.sample===1?extra[j]:pics[x.sample-1]):'/admin/directory/'+x.id+'/'+j+'?v='+x.version
const pill=x=>'<span class="pill '+x.state+'">'+(x.state==='published'&&!x.live?'خارج از نمایش':names[x.state])+'</span>'
let page=1,group='all',current=null,tab='info',busy=false,timer
function reset(){group='all';page=1;for(const k of ['q','roleFilter','statusFilter','cityFilter'])$('#'+k).value='';$('#sort').value='stamp'}
function notify(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3400)}
function draw(keep=false){
 $('#stats').innerHTML=Object.entries(groups).map(([k,[t,i,f]],j)=>'<button data-group="'+k+'" style="--i:'+j+'" class="'+(k===group?'selected':'')+'"><span class="ico tone'+[3,2,1,0][j]+'">'+ic(i)+'</span><span>'+t+'<b>'+fa(state.rows.filter(f).length)+'</b></span></button>').join('')
 const q=norm($('#q').value),sort=$('#sort').value,f=['role','status','city'].filter(k=>$('#'+k+'Filter').value)
 $('#total').textContent=f.length?fa(f.length):''
 const data=state.rows.filter(x=>groups[group][2](x)&&f.every(k=>String(x[{role:'tier',status:'state',city:'city'}[k]])===$('#'+k+'Filter').value)&&norm([x.name,x.phone,x.applicant,x.info.mobile,x.type,x.id,x.receipt,x.region].join(' ')).includes(q)).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'fa'):sort==='old'?a.stamp-b.stamp:b.stamp-a.stamp)
 const count=Math.max(1,Math.ceil(data.length/8));page=Math.min(page,count)
 const lo=(page-1)*8,list=data.slice(lo,lo+8)
 if(!keep||!current)current=list[0]
 if(!keep)tab='info'
 $('#rows').innerHTML=list.map((x,j)=>{
 const pic=x.media.findIndex(n=>n!=='certificates')
 return '<button style="--i:'+j+'" class="line '+(current?.id===x.id?'sel':'')+'" data-id="'+x.id+'"><span class="person">'+(pic<0?'<span class="thumb fallback">'+ic('store')+'</span>':'<img class="thumb" src="'+src(x,pic)+'" alt="">')+'<span><b>'+esc(x.name)+'</b><small>'+esc(x.type)+' • '+fa(x.id)+'</small></span></span><span class="plan">'+plans[x.tier]+'</span><span>'+esc(x.region.split('،')[0])+'</span>'+pill(x)+ic('chevron-left')+'</button>'
 }).join('')||'<div class="empty">'+ic('inbox')+'<p>'+(state.rows.length?'پرونده‌ای با این مشخصات پیدا نشد.':'هنوز درخواستی ثبت نشده است.')+'</p>'+(state.rows.length?btn('reset','پاک کردن فیلترها'):'')+'</div>'
 $('#range').textContent=data.length?fa(lo+1)+' تا '+fa(lo+list.length)+' از '+fa(data.length)+' پرونده':'۰ پرونده'
 $('#page').textContent=fa(page)+' / '+fa(count);$('[data-a=prev]').disabled=page===1;$('[data-a=next]').disabled=page>=count
 detail();icons()
}
const fieldNames={manager:'مسئول',mobile:'موبایل مسئول',nameEn:'نام انگلیسی',role:'سمت',legalType:'شخصیت',specialty:'تخصص',since:'شروع فعالیت',branches:'شعب',registrationNo:'شناسه ثبت',managerEmail:'ایمیل مسئول',summary:'معرفی کوتاه',description:'توضیحات',services:'خدمات',amenities:'امکانات',priceRange:'سطح قیمت',audience:'مخاطب',priceMin:'حداقل قیمت',priceMax:'حداکثر قیمت',conditions:'شرایط',district:'محله',address:'نشانی',postal:'کد پستی',lat:'عرض جغرافیایی',lng:'طول جغرافیایی',delivery:'ارائه خدمات',mapUrl:'نقشه',landline:'تلفن ثابت',publicPhone:'شماره عمومی',whatsappPhone:'واتساپ',website:'سایت',instagram:'اینستاگرام',telegram:'تلگرام',linkedin:'لینکدین',email:'ایمیل',bookingUrl:'رزرو',seoTitle:'عنوان سئو',seoDescription:'متا',promotionOptions:'تبلیغات',openDays:'روزهای کاری'}
function row(icon,label,value){return '<div class="data">'+ic(icon)+esc(label)+'<strong>'+esc(value)+'</strong></div>'}
function detail(){
 const x=current
 if(!x){$('#detail').innerHTML='<div class="empty">'+ic('files')+'<p>با انتخاب یک درخواست، اطلاعات آن را اینجا می‌بینید.</p></div>';return}
 const j=x.media.findIndex(n=>n!=='certificates')
 let body=''
 if(tab==='info'){
 body=row('user-round','متقاضی',x.applicant)+row('phone','شماره حساب کاربر',x.phone)+row('map-pin','محدوده',x.region)+row('calendar','آخرین تغییر',date(x.stamp))+row('receipt','پرداخت آزمایشی',plans[x.tier]+' • '+fa(x.months)+' ماه • '+fa(x.amount)+' تومان')+row('hash','رسید',x.receipt)
 if(x.expires)body+=row('clock-3','پایان اعتبار',date(x.expires))
 if(x.reason)body+='<div class="notice alert">'+esc(x.reason)+'</div>'
 if(!x.valid||x.state==='published'&&!x.live)body+='<div class="notice alert">حساب، مالکیت، دسته، شهر یا اعتبار طرح را بررسی کنید. نمایش عمومی فعال نیست.</div>'
 if(x.note)body+='<div class="notice">یادداشت داخلی • '+esc(x.note)+'</div>'
 }else if(tab==='history')body='<div class="history">'+[...x.history].reverse().map(l=>'<div class="log">'+esc(l.text)+'<small>'+esc(l.actor)+' • '+date(l.time)+'، '+new Date(l.time*1000).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})+'</small>'+esc(l.reason)+'</div>').join('')+'</div>'
 else if(tab==='files')body=x.media.length?'<div class="photos">'+x.media.map((m,i)=>'<button data-photo="'+i+'"><img src="'+src(x,i)+'" alt="">'+media[m]+'</button>').join('')+'</div><div class="notice">تصویر مجوزها فقط در پنل مدیر قابل مشاهده است.</div>':'<p class="notice">تصویری ارسال نشده است.</p>'
 else body='<div class="read">'+Object.entries(x.info).filter(([k,v])=>v&&String(v)&&!['category','pos'].includes(k)).map(([k,v])=>'<p><b>'+esc(fieldNames[k]||k)+'</b><br>'+esc(Array.isArray(v)?v.join('، '):v)+'</p>').join('')+'</div>'
 $('#detail').innerHTML='<div class="splash">'+(j<0?ic('store'):'<img alt="" src="'+src(x,j)+'">')+pill(x)+(j<0?'':'<button class="photo" data-photo="'+j+'">'+ic('expand')+' تصاویر</button>')+'<div class="caption"><h2>'+esc(x.name)+'</h2><small>'+esc(x.type)+' • پرونده '+fa(x.id)+'</small></div></div><div class="content"><div class="tabs">'+Object.entries({info:'خلاصه',data:'مشخصات',files:'رسانه',history:'تاریخچه'}).map(([k,t])=>btn(k,t,'',k===tab?'chosen':'')).join('')+'</div>'+body+'<div class="actions">'+allowed[x.state].map((k,i)=>btn(k,labels[k],'',k==='reject'?'danger':i===0?'primary':'outline')).join('')+'</div><div class="tools">'+btn('edit','ویرایش','pencil')+btn('note','یادداشت','notebook-pen')+(x.live?btn('visit','مشاهده','external-link'):'')+'</div></div>';icons()
}
function modal(title,body){$('dialog h2').textContent=title;$('#inner').innerHTML=body;$('#err').textContent='';if(!dlg.open)dlg.showModal();dlg.scrollTop=0;icons()}
function photo(i){const x=current;modal(media[x.media[i]],'<img src="'+src(x,i)+'" class="full" alt="'+media[x.media[i]]+'"><div class="photos">'+x.media.map((m,k)=>'<button data-photo="'+k+'"><img src="'+src(x,k)+'" alt="">'+media[m]+'</button>').join('')+'</div>')}
function decision(op){
 const x=current,check=(k,t)=>'<label class="checks"><input type="checkbox" name="'+k+'" required>'+t+'</label>',area=(k,t,v,len,req=true)=>'<label>'+t+'<textarea name="'+k+'" maxlength="'+len+'" '+(req?'required':'')+'>'+esc(v)+'</textarea></label>'
 let body='<p>'+esc(x.name)+' • '+esc(x.applicant)+'</p>'
 if(op==='approve')body+='<p class="notice alert">پرداخت آزمایشی است و وجه واقعی دریافت نشده است. پس از تأیید، صفحه در سایت محلی منتشر می‌شود.</p>'+check('checked','مشخصات و مدارک لازم را بررسی کردم.')+(x.role!=='owner'?check('grant','مالکیت این حساب و دسترسی به پنل صاحب کسب‌وکار را هم تأیید می‌کنم.'):'')
 else if(op==='note')body+=area('note','فقط برای مدیر',x.note,1000,false)
 else if(op==='edit')body+=area('name','نام مجموعه',x.name,90)+area('summary','معرفی کوتاه',x.info.summary,260)+area('address','نشانی',x.info.address,500)+area('publicPhone','شماره تماس عمومی',x.info.publicPhone,22,false)
 else if(op==='reopen')body+='<p>پرونده دوباره وارد صف بررسی می‌شود.</p>'
 else body+=area('reason','دلیل قابل مشاهده برای متقاضی','',500)
 modal(labels[op],'<form>'+body+'<div class="actions">'+btn('close','انصراف')+'<button class="primary">'+labels[op]+'</button></div></form>')
 $('form').onsubmit=async e=>{
 e.preventDefault();if(busy)return
 const d={op,id:x.id,version:x.version,...Object.fromEntries(new FormData(e.target))}
 if('reason'in d&&!d.reason.trim())return $('#err').textContent='دلیل را وارد کنید.'
 busy=true;const b=$('form .primary');b.disabled=true
 try{
 if(state.demo){
 if(op==='edit'){x.name=d.name;for(const k of ['summary','address','publicPhone'])x.info[k]=d[k]}
 else if(op==='note')x.note=d.note
 else{x.state=({approve:'published',changes:'changes',reject:'rejected',pause:'paused',archive:'archived',reopen:'pending'})[op];x.live=x.state==='published';x.reason=d.reason||'';if(op==='approve')x.role='owner'}
 x.history.push({actor:'مدیر',text:labels[op],reason:d.reason,time:Date.now()/1000});x.stamp=Date.now()/1000
 }else{
 const r=await fetch('/admin/directory',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(d)})
 if(r.status===403||r.status===419)throw Error('لطفاً دوباره وارد پنل شوید.')
 const j=await r.json();if(!r.ok)throw Error(j.errors?.person?.[0]||j.error||'اطلاعات فرم را بررسی کنید.')
 state.rows=j.rows
 }
 current=state.rows.find(y=>y.id===d.id);tab='info';dlg.close();reset();draw(true);notify('ثبت شد • '+labels[op])
 }catch(err){$('#err').textContent=err.message}finally{busy=false;b.disabled=false}
 }
}
$('#cityFilter').innerHTML='<option value="">همه شهرها</option>'+opts(Object.fromEntries(state.rows.map(x=>[x.city,x.region])))
$('#roleFilter').innerHTML='<option value="">همه طرح‌ها</option>'+opts(plans)
$('#statusFilter').innerHTML='<option value="">وضعیت</option>'+opts(names)
$('#q').oninput=$('#filters').onchange=()=>{page=1;draw()}
$('em').textContent=state.demo?'پیش‌نمایش آفلاین':'مدیر اصلی'
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const {a,id,group:g,photo:j}=b.dataset
 if(j!=null)return photo(+j)
 if(id){current=state.rows.find(y=>y.id===+id);tab='info';document.body.classList.add('open');document.querySelectorAll('.line.sel').forEach(n=>n.classList.remove('sel'));b.classList.add('sel');detail();if(innerWidth<=1000)scrollTo(0,0);return}
 if(g){reset();group=g;draw();return}
 if(a==='prev'||a==='next'){page+=a==='prev'?-1:1;draw();$('.directory').scrollIntoView({block:'start'});return}
 if(['info','history','data','files'].includes(a)){tab=a;detail();return}
 if(a==='filters')$('#filters').hidden=!$('#filters').hidden
 if(a==='reset'){reset();draw()}
 if(a==='close')dlg.close()
 if(a==='refresh'){if(!state.demo)location.reload();else{reset();draw();notify('فهرست به‌روز شد.')}}
 if(a==='dark'){document.body.classList.toggle('dark');try{localStorage.setItem('kv02theme',document.body.classList.contains('dark')?'dark':'light')}catch{}}
 if(a==='help')modal('راهنما','<p>مشخصات، رسید آزمایشی، رسانه‌ها و هویت متقاضی را بررسی کنید. درخواست اصلاح امکان ارسال دوباره بدون پرداخت مجدد را می‌دهد. توقف انتشار، صفحه را از فهرست عمومی برمی‌دارد. اعتبار طرح از اولین تأیید محاسبه می‌شود.</p>')
 if(a==='visit'){if(state.demo)return modal(esc(current.name),'<p>'+esc(current.info.summary)+'</p><p>'+esc(current.info.address)+'</p>');window.open('/listing/'+current.id,'_blank','noopener')}
 if(Object.hasOwn(labels,a))decision(a)
 if(a==='back'||a==='tree'||a==='home'&&innerWidth<=1000&&document.body.classList.contains('open'))return document.body.classList.remove('open')
 if(['site','home','taxonomy','team','identity','builder','locations','security','people'].includes(a)){
 if(state.demo)return notify('سایر صفحات پس از نصب فعال می‌شوند.')
 location.href=a==='site'?'/':a==='home'?'/admin':'/admin/'+a
 }
}
dlg.oncancel=e=>{if(busy)e.preventDefault()}
try{document.body.classList.toggle('dark',localStorage.getItem('kv02theme')==='dark')}catch{}
draw()
