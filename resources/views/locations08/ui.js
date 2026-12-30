const $=q=>document.querySelector(q),esc=s=>String(s??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';'),fa=n=>n.toLocaleString('fa-IR'),ic=n=>'<i data-lucide="'+n+'"></i>',icons=()=>lucide.createIcons(),titles={p:'استان',c:'شهر',d:'محله'},labels={p:'استان‌ها',c:'شهرها',d:'محله‌ها'},symbols={p:'map',c:'building-2',d:'map-pin'},next={p:'c',c:'d'},by=id=>state.rows.find(x=>x.id===id),kids=p=>state.rows.filter(x=>x.p===p).sort((a,b)=>b.star-a.star||a.o-b.o),kind=x=>x.id[0],norm=s=>s.replace(/ك/g,'ک').replace(/ي/g,'ی').replace(/[\s‌]/g,'').toLowerCase()
let level='c',parent=by(state.default).p,current,dirty=false,busy=false,filter=0,timer,confirmAction
const dialog=$('dialog'),q=$('#q'),mobile=()=>matchMedia('(max-width:820px)').matches
function toast(s){$('#toast').textContent=s;$('#toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('#toast').hidden=true,3200)}
function ask(t,s,fn){$('dialog h2').textContent=t;$('dialog p').textContent=s;confirmAction=fn;$('[data-a=yes]').hidden=!fn;dialog.showModal()}
function guard(fn){if(dirty)ask('تغییرات ذخیره نشده','ویرایش‌ها کنار گذاشته شوند؟',fn);else fn()}
function path(x){let a=[];while(x?.p){x=by(x.p);a.unshift(x.n)}return a.join(' / ')}
function select(id,list,value){return '<select id="'+id+'" aria-label="'+(id==='prov'?'استان':'محدوده بالادست')+'">'+list.map(x=>'<option value="'+x.id+'" '+(value===x.id?'selected':'')+'>'+esc(x.n)+'</option>').join('')+'</select>'}
function active(x){return x.on&&(!x.p||active(by(x.p)))}
function list(){
 const term=norm(q.value)
 let data=(term?state.rows.filter(x=>norm(x.n).includes(term)):kids(parent)).filter(x=>!filter||(filter===1?x.star:!active(x)))
 $('#scope').textContent=(term?'نتایج جست‌وجو':labels[level])+' · '+fa(data.length)
 $('#statusName').textContent=['همه','منتخب','غیرفعال'][filter]
 $('#rows').innerHTML=data.map(x=>{
 const k=kind(x),text=term?path(x)||'استان':k==='d'?by(x.p).n:fa(kids(x.id).length)+' '+titles[next[k]]
 return '<div class="place '+(active(x)?'':'off ')+(current?.id===x.id?'active':'')+'"><button data-open="'+x.id+'"><span class="badge '+k+'">'+ic(symbols[k])+'</span><span>'+esc(x.n)+'<small>'+esc(text)+(state.default===x.id?' • پیش‌فرض':'')+(!active(x)?' • غیرفعال':'')+'</small></span>'+(x.star?'<span class="star">'+ic('star')+'</span>':'')+'</button>'+(next[k]?'<button title="مشاهده '+labels[next[k]]+'" data-drill="'+x.id+'">'+ic('chevron-left')+'</button>':'')+'</div>'
 }).join('')||'<p class="empty">موردی پیدا نشد.</p>';icons()
}
function render(){
 $('#intro').textContent='شهر پیش‌فرض • '+by(state.default).n
 $('em').textContent=state.demo?'پیش‌نمایش آفلاین':state.edit?'':'فقط مشاهده'
 $('#tabs').innerHTML=Object.keys(titles).map(k=>'<button data-tab="'+k+'" class="'+(k===level?'active':'')+'"><span class="badge '+k+'">'+ic(symbols[k])+'</span>'+labels[k]+'<strong>'+fa(state.rows.filter(x=>kind(x)===k).length)+'</strong></button>').join('')
 const add=$('[data-a=add]');add.innerHTML=ic('plus')+titles[level]+' جدید';add.hidden=!state.edit;add.disabled=level!=='p'&&!parent
 const top=level==='d'?by(parent)?.p||emptyProv:parent
 $('#selectors').innerHTML=level==='p'?'':select('prov',kids(''),top)+(level==='d'?select('city',kids(top),parent):'')
 $('#selectors').hidden=level==='p';list();editor()
}
let emptyProv=''
function go(k,p,id,edit=false){
 level=k;parent=p;filter=0;q.value='';dirty=false;current=id?{...by(id)}:kids(p).find(x=>kind(x)===k)
 current=current?{...current}:null;document.body.classList.toggle('edit',edit);render();$('#rows').scrollTop=0
 if(edit&&mobile())scrollTo(0,0)
 if(current?.id&&!mobile())$('.place.active')?.scrollIntoView({block:'nearest'})
}
function map(){
 const x=current,a=level==='p'?x:level==='c'?by(x.p):by(by(x.p)?.p),shapes=borders[a?.org]||[],points=shapes.flatMap(r=>Array.from({length:r.length/2},(_,i)=>[r[i*2]/1000,r[i*2+1]/1000]))
 const valid=x.x!=null&&x.y!=null&&x.x>=43&&x.x<=64&&x.y>=24&&x.y<=41
 if(valid)points.push([x.x,x.y])
 const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),min=Math.min(...xs),max=Math.max(...xs),low=Math.min(...ys),high=Math.max(...ys),scale=Math.min(300/Math.max(.1,max-min),150/Math.max(.1,(high-low)*1.22))
 const xy=(u,v)=>[(175+(u-(max+min)/2)*scale).toFixed(2),(90-(v-(high+low)/2)*scale*1.22).toFixed(2)]
 const paths=shapes.map(r=>'<path d="M'+Array.from({length:r.length/2},(_,i)=>xy(r[i*2]/1000,r[i*2+1]/1000).join(',')).join('L')+'Z"/>').join('')
 const dot=valid?'<g transform="translate('+xy(x.x,x.y).join(' ')+')"><circle class="ring" r="13"/><circle r="8" style="fill:#4bf0dc"/><circle r="4"/></g>':''
 $('#cover').innerHTML='<div><b>'+titles[level]+'　/　'+(x.on?'فعال':'غیرفعال')+'</b><h2>'+esc(x.n||titles[level]+' جدید')+'</h2><small>'+esc(path(x)||'ایران')+'</small><span class="coords">'+(valid?x.y+'° N　'+x.x+'° E':'بدون مختصات')+'</span></div><div class="map"><svg viewBox="0 0 350 180" role="img" aria-label="نمای محدوده استان">'+paths+dot+'</svg></div>'
}
function input(k,t,type='text',attrs=''){return '<label>'+t+'<input '+attrs+' type="'+type+'" id="'+k+'" value="'+esc(current[k])+'"></label>'}
function sw(k,t,checked,disabled=false){return '<label><input id="'+k+'" type="checkbox" '+(checked?'checked ':'')+(disabled?'disabled':'')+'>'+t+'</label>'}
function editor(){
 $('#err').textContent='';$('form').hidden=!current
 if(!current){$('#cover').innerHTML='<div><h2>'+titles[level]+' ثبت نشده است</h2><small>برای شروع، یک '+(level==='d'&&!parent?'شهر':titles[level])+' اضافه کنید.</small></div>';return}
 map();const x=current,k=level,req=k==='d'?'':'required',opts=k==='p'?'':'<label>'+titles[k==='c'?'p':'c']+' والد'+select('p',k==='c'?kids(''):state.rows.filter(z=>kind(z)==='c').map(z=>({...z,n:path(z)+' / '+z.n})),x.p)+'</label>'
 $('fieldset').innerHTML='<div class="pair">'+input('n','نام '+titles[k],'text','required maxlength="70"')+input('o','ترتیب نمایش','number','required min="0" max="9999"')+'</div>'+opts+'<div class="pair">'+input('y','عرض جغرافیایی','number',req+' dir="ltr" step="any" min="24" max="41"')+input('x','طول جغرافیایی','number',req+' dir="ltr" step="any" min="43" max="64"')+'</div><small>'+(k==='d'?'مختصات محله اختیاری است. ':k==='p'&&!x.org?'استان جدید تا زمان افزودن مرز جغرافیایی فقط از فهرست انتخاب می‌شود. ':'')+'منتخب‌ها ابتدا و سپس به ترتیب عدد کوچک‌تر نمایش داده می‌شوند.</small><div class="toggles">'+sw('on','فعال',x.on)+sw('star','منتخب',x.star)+(k==='c'?sw('primary','شهر پیش‌فرض',state.default===x.id,state.default===x.id):'')+'</div>'
 $('fieldset').disabled=!state.edit;$('.actions').hidden=!state.edit;$('[data-a=del]').hidden=!x.id;icons()
}
function draft(){
 const d={...current,kind:level,n:$('#n').value.trim(),o:+$('#o').value,on:$('#on').checked,star:$('#star').checked,primary:!!$('#primary')?.checked,p:$('#p')?.value||''}
 for(const k of ['x','y'])d[k]=$('#'+k).value===''?null:+$('#'+k).value
 return d
}
$('fieldset').oninput=e=>{dirty=true;current=draft();if(e.target.id!=='o')map()}
function simulate(d){
 const s=structuredClone(state);let x=s.rows.find(y=>y.id===d.id)
 if(d.op==='delete'){
 if(kids(d.id).length)throw Error('ابتدا زیرمجموعه‌ها را منتقل یا حذف کنید.')
 s.rows=s.rows.filter(y=>y!==x);s.selected=x.p
 }else{
 if(!norm(d.n)||!(/^[\p{L}\p{M}\p{N} ‌،.()_-]+$/u.test(d.n)))throw Error('نام معتبر وارد کنید.')
 if((d.x==null)!==(d.y==null))throw Error('هر دو مختصات لازم است.')
 if(s.rows.some(y=>y!==x&&y.p===d.p&&norm(y.n)===norm(d.n)))throw Error('نام تکراری است.')
 if(!x){x={};s.rows.push(x);d.id=level+s.next++}Object.assign(x,d);s.selected=x.id
 if(d.primary&&level==='c')s.default=x.id
 }
 const def=s.rows.find(y=>y.id===s.default);if(!def?.on||!s.rows.find(y=>y.id===def.p)?.on)throw Error('ابتدا شهر فعال دیگری را پیش‌فرض کنید.')
 return s
}
async function save(del=false){
 if(!state.edit||busy)return;busy=true
 const d=del?{op:'delete',kind:level,id:current.id}:{...draft(),op:'save'}
 $('#save').disabled=true;$('fieldset').disabled=true
 try{
 let out
 if(state.demo)out=simulate(d)
 else{
 const r=await fetch('/admin/locations',{method:'POST',headers:{'Accept':'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify({...d,version:state.version})})
 if(r.status===419||r.status===403)throw Error('نشست یا دسترسی معتبر نیست. دوباره وارد پنل شوید.')
 out=await r.json();if(!r.ok)throw Error(out.error||out.errors?.place?.[0]||'مقادیر فرم را بررسی کنید.')
 }
 state={...state,...out};const x=by(out.selected)
 if(x)go(kind(x),x.p,x.id);else go('p','')
 toast((state.demo?'نمونه • ':'')+(del?'حذف شد.':'تغییرات ذخیره شد.'))
 }catch(e){$('#err').textContent=e.message;toast(e.message)}finally{busy=false;$('#save').disabled=false;$('fieldset').disabled=false}
}
$('form').onsubmit=e=>{e.preventDefault();save()}
q.oninput=list
$('#selectors').onchange=e=>{
 const value=e.target.value,id=e.target.id
 renderSelectorsOnly()
 guard(()=>{if(level==='d'&&id==='prov'){emptyProv=value;go('d',kids(value)[0]?.id||null)}else go(level,value)})
}
function renderSelectorsOnly(){if($('#prov'))$('#prov').value=level==='d'?by(parent)?.p||emptyProv:parent;if($('#city'))$('#city').value=parent||''}
document.onclick=e=>{
 const b=e.target.closest('button');if(!b||busy)return
 const {tab,open,drill,a}=b.dataset
 if(a==='close'||a==='yes'){dialog.close();if(a==='yes')confirmAction();return}
 if(a==='dark'){document.body.classList.toggle('dark');return}
 if(a==='help')return ask('راهنمای مدیریت مناطق','برای ویرایش روی نام و برای دیدن زیرمجموعه روی فلش بزنید. شهر پیش‌فرض برای بازدیدکنندگانی اعمال می‌شود که انتخاب ذخیره‌شده ندارند. غیرفعال‌کردن والد، زیرمجموعه‌های آن را هم در سایت پنهان می‌کند.')
 if(a==='site')return state.demo?toast('نمایش سایت پس از نصب فعال است.'):window.open('/','_blank','noopener')
 if(a==='del')return ask('حذف '+current.n,'این مورد از فهرست حذف می‌شود. ادامه می‌دهید؟',()=>save(true))
 if(!a&&!tab&&!open&&!drill)return
 if(a==='cancel'){go(level,parent,by(current?.id)?.id);return}
 guard(()=>{
 if(open){const x=by(open);go(kind(x),x.p,x.id,true);return}
 if(drill){go(next[drill[0]],drill);return}
 if(tab){
 const c=by(state.default),focus=by(current?.id)
 const p=focus?(level==='p'?focus.id:level==='c'?focus.p:by(focus.p).p):c.p
 const town=focus&&level==='c'?focus.id:focus&&level==='d'?focus.p:p===c.p?c.id:kids(p)[0]?.id
 emptyProv=p;go(tab,tab==='p'?'':tab==='c'?p:town||null,tab==='p'?p:tab==='c'?town:null);return
 }
 if(a==='add'&&state.edit){
 current={id:'',n:'',p:parent,org:'',x:null,y:null,on:true,star:false,o:kids(parent).length}
 dirty=false;document.body.classList.add('edit');editor();$('#n').focus();return
 }
 if(a==='filter'){filter=(filter+1)%3;list();return}
 if(a==='back'||a==='tree'||a==='home'&&mobile()&&document.body.classList.contains('edit'))return go(level,parent,by(current?.id)?.id)
 if(['home','taxonomy','team','identity','builder','security'].includes(a)){if(state.demo)return toast('سایر بخش‌ها پس از نصب فعال می‌شوند.');location.href=a==='home'?'/admin':'/admin/'+a}
 })
}
window.onbeforeunload=e=>{if(dirty&&!state.demo){e.preventDefault();e.returnValue=''}}
try{document.body.classList.toggle('dark',localStorage.getItem('kv02theme')==='dark')}catch{}
go('c',parent,state.default)
