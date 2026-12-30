const $=s=>document.querySelector(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),num=n=>Number(n).toLocaleString('fa-IR'),ico=k=>'<i data-lucide="'+k+'"></i>',mobile=matchMedia('(max-width:850px)'),icons=()=>lucide.createIcons(),form=$('form'),modal=$('dialog')
let mode=0,selected='',timer,working=false
const say=s=>{$('#toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',3300)}
const sent=x=>x.total!=null,date=(x,full=false)=>new Date(x.stamp*1000).toLocaleString('fa-IR',{day:'numeric',month:'short',...(full?{hour:'2-digit',minute:'2-digit',year:'numeric'}:{})}),tile=(x,l='')=>'<span class="tile '+l+(x.urgent?' red':sent(x)?'':' green')+'">'+ico(x.urgent?'zap':x.id.startsWith('t')?'messages-square':sent(x)?'send':'megaphone')+'</span>'
$('#back').href=state.demo?'#':'/'+state.side
if(state.demo)$('#back').onclick=e=>{e.preventDefault();say('پیش‌نمایش آفلاین پینسو')}
$('#who').textContent=state.demo?'پیش‌نمایش تعاملی':{admin:'مدیریت',owner:'پنل کسب‌وکار',account:'پنل کاربری'}[state.side]
$('#new').hidden=!state.root
function render(){
 const rows=state.rows.sort((a,b)=>b.stamp-a.stamp),n=rows.filter(x=>!x.read).length
 $('#stats').innerHTML=[[rows.length,'کل پیام‌ها'],[n,'خوانده‌نشده'],[rows.filter(x=>x.urgent).length,'فوری']].map(([a,b])=>'<span><b>'+num(a)+'</b>'+b+'</span>').join('')
 $('#tabs').innerHTML=['همه','خوانده‌نشده','فوری',...(state.root?['ارسالی‌ها']:[])].map((s,i)=>'<button data-tab="'+i+'" class="'+(mode===i?'on':'')+'">'+s+'</button>').join('')
 $('#all').disabled=!n
 const list=rows.filter(x=>[true,!x.read,x.urgent,sent(x)][mode]&&(x.title+x.body+x.label).includes($('#q').value.trim()))
 const active=rows.find(x=>x.id===selected)||list[0]
 $('#rows').innerHTML=list.map(x=>'<button class="row '+(x===active?'active':'')+'" data-key="'+x.id+'">'+tile(x)+'<div class="txt"><b>'+esc(x.title)+'</b><span>'+esc(x.label)+' · '+esc(x.body.slice(0,85))+'</span></div><time>'+date(x)+'</time>'+(!x.read?'<i class="dot"></i>':'')+'</button>').join('')||'<div class="empty">اعلانی در این بخش نیست.</div>'
 const x=active
 $('#detail').innerHTML='<button id="return">'+ico('arrow-right')+' بازگشت به فهرست</button>'+(x?'<div class="in"><div class="line">'+tile(x,'large')+'<time>'+date(x,true)+'</time></div><h2>'+esc(x.title)+'</h2><span class="muted">'+esc(x.label)+(x.urgent?' · فوری':'')+'</span><pre>'+esc(x.body)+'</pre>'+(sent(x)?'<b>'+num(x.seen)+' نفر از '+num(x.total)+' گیرنده خوانده‌اند</b><progress style="width:100%;accent-color:#6246ea" value="'+x.seen+'" max="'+x.total+'"></progress>':(!x.read?'<button class="primary" id="read">'+ico('check-check')+'علامت‌گذاری به‌عنوان خوانده‌شده</button>':'<small style="color:#00867c">✓ خوانده‌شده</small>'))+(x.id.startsWith('t')?'<a id="desk" href="/'+state.side+'/tickets">ورود به پشتیبانی '+ico('arrow-left')+'</a>':'')+'</div>':'<div class="empty">پیامی برای نمایش وجود ندارد.</div>')
 $('#return').onclick=()=>{$('.grid').classList.remove('open');selected='';render()}
 if($('#read'))$('#read').onclick=()=>mark([x.id])
 if($('#desk')&&state.demo)$('#desk').onclick=e=>{e.preventDefault();say('این پیوند در نسخهٔ نصب‌شده فعال است.')}
 icons()
}
async function request(data){
 const res=await fetch(location.pathname,{method:data?'POST':'GET',headers:{Accept:'application/json','Content-Type':'application/json','X-CSRF-TOKEN':state.csrf},body:JSON.stringify(data)})
 if(!res.ok)throw Error(res.status===422?'مشخصات پیام و وجود گیرندهٔ فعال را بررسی کنید.':'ارتباط برقرار نشد. وضعیت ورود را بررسی کنید.')
 return res.json()
}
async function act(fn){
 if(working)return
 working=true;form.querySelector('button.primary').disabled=true
 try{await fn();render()}catch(e){if(modal.open)$('#error').textContent=e.message;else say(e.message)}finally{working=false;form.querySelector('button.primary').disabled=false}
}
function mark(ids){return act(async()=>{
 if(!state.demo)for(let i=0;i<ids.length;i+=500)await request({op:'read',items:ids.slice(i,i+500)})
 state.rows.forEach(x=>{if(ids.includes(x.id))x.read=true});say('وضعیت خواندن ذخیره شد')
})}
$('#all').onclick=()=>{selected='';mark(state.rows.filter(x=>!x.read).map(x=>x.id))}
$('#rows').onclick=e=>{const b=e.target.closest('[data-key]');if(!b)return;selected=b.dataset.key;$('.grid').classList.add('open');render();if(mobile.matches)$('#detail').scrollIntoView();const x=state.rows.find(y=>y.id===selected);if(!x.read)mark([selected])}
$('#q').oninput=()=>{selected='';render()}
$('#tabs').onclick=e=>{if(e.target.dataset.tab!=null){selected='';mode=+e.target.dataset.tab;render()}}
$('#refresh').onclick=()=>act(async()=>{if(!state.demo)state=await request();say('صندوق به‌روز شد')})
$('#new').onclick=()=>{$('#error').textContent='';modal.showModal()}
$('#cancel').onclick=()=>modal.close()
form.group.onchange=()=>{form.phone.disabled=form.phone.hidden=form.group.value!=='one'}
form.onsubmit=e=>{
 e.preventDefault()
 const d=Object.fromEntries(new FormData(form));d.urgent=form.urgent.checked;d.op='send'
 if(!d.title.trim()||!d.body.trim())return $('#error').textContent='عنوان و متن را کامل کنید.'
 act(async()=>{
 if(state.demo)state.rows.unshift({...d,id:'a'+Date.now(),label:form.group.selectedOptions[0].textContent,read:true,total:{one:1,owner:48,member:120,all:168}[d.group],seen:0,stamp:Date.now()/1000})
 else await request(d)
 modal.close();form.reset();form.group.onchange();mode=3;selected='';$('#q').value='';$('.grid').classList.remove('open')
 if(!state.demo)state=await request()
 say(state.demo?'ارسال آزمایشی انجام شد':'اطلاعیه ارسال شد')
 })
}
render()
