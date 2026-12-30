const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b08.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B08 anchor '+a);s=s.replace(a,()=>b)}
function span(a,b,v){const i=s.indexOf(a),j=s.indexOf(b,i+1);if(i<0||j<=i)throw Error('Missing '+a);s=s.slice(0,i)+v+'\n'+s.slice(j)}
sub('const read = (k, fallback) => {',read('tools/kaavina09/public.js')+"\nconst read = (k, fallback) => {if(k==='member')return person09||fallback;if(k==='login')return !!person09;if(k==='location'&&person09?.city&&localStorage.getItem(key09(k))==null)return +person09.city.slice(1);")
s=s.replaceAll("localStorage['kb2_' + k]","localStorage[key09(k)]")
sub("const tourDbName='kaavina-virtual-tours-v1'","const tourDbName=key09('kaavina-virtual-tours-v1')")
sub("const registered=phoneOf(member.phone)","const registered=''")
span('const notice=\'<p class="a7-note"', 'const go=t=>', "const notice='<p class=\"a7-note\">ورود محلی با کد یک‌بارمصرف ترمینال انجام می‌شود. پیامک ارسال نمی‌شود.</p>'")
span('<p>${fresh?\'نام و شماره', '<form id="a7entry"', '<p>شماره موبایل خود را وارد کنید.</p>')
span("${!registered?act('sample'",'</div>','')
span(":recover&&!registered?",'${notice}',":''}")
span('if(registered&&fresh)', 'expires=Date.now()+120000;',`verify(false)
 }
 }
 async function verify(again){
 let result
 try{result=await post09({op:'start',mode,phone:mobile,name:person,agree:accepted,city:'c'+cityIndex})}
 catch(err){return error(err.message)}
 `)
span('<div class="a7-demo"><span>کد نمایشی',"`,title,'#a7code')",'<div class="a7-demo"><code dir="ltr" style="overflow-wrap:anywhere;user-select:all">php artisan kaavina:otp ${result.key}</code></div><small class="a7-tip">دستور بالا را در ترمینال پروژه اجرا کنید و کد را اینجا بنویسید.</small>')
sub("$('#a7verify').onsubmit=e=>","$('#a7verify').onsubmit=async e=>")
span('if(input.value!==code)', 'const done=mode===', "try{await post09({op:'verify',code:input.value})}catch(err){return error(err.message,input)}")
sub('ورود نمایشی در این مرورگر انجام شد.','ورود به حساب انجام شد.')
sub('href="${url(\'account\')}">ورود به پنل کاربری','href="${params.get(\'next\')===\'owner\'?ownerLink():url(\'account\')}">ورود به پنل کاربری')
sub("write('login', false)\n            goto('login')","post09({op:'logout'}).then(()=>goto('login')).catch(()=>location.reload())")
s=s.replaceAll('حساب آزمایشی','حساب کاربری')
sub("if($('#mResults')){",read('tools/kaavina09/request.js')+"\nif($('#mResults')){")
sub('شماره موبایل (اختیاری)<input name="phone"', 'شماره موبایل<input readonly name="phone"')
sub('در نسخه نمایشی از شماره آزمایشی استفاده کنید.','تغییر شماره از طریق پشتیبانی انجام می‌شود.')
span("locate(form,cityIndex,n=>pos=n)", "||!write('rememberVisits'",`locate(form,cityIndex,n=>pos=n)
 form.onsubmit=async e=>{
 e.preventDefault()
 try{await post09({op:'profile',name:form.elements.namedItem('name').value.trim(),city:'c'+pos})}catch(err){return toast(err.message)}
 if(false`)
sub('<div class="ow-inner"><div id="owTitle">','<div class="ow-inner"><div class="ow-panel" style="padding:14px 18px;margin-bottom:16px;overflow-wrap:anywhere"><b>مالک تأییدشده • ${esc(person09.business)}</b><p>دسترسی این حساب تأیید شده است. اطلاعات عملیاتی پایین صفحه هنوز نمونه است.</p></div><div id="owTitle">')
s=s.replace("if(false\n||!write('rememberVisits'", "if(!write('rememberVisits'")

s=s.replace(/if\(k==='sample'\)\{[\s\S]*?if\(k==='edit'\)/,"if(k==='edit')").replace(/if\(k==='fill'\).*$/m,'')
new (require('vm').Script)(s)
const f='public/assets/app-b09.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('B09 output differs; existing file preserved')}else fs.writeFileSync(f,s,{flag:'wx'})
