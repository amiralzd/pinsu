const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b09.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B09 anchor '+a);s=s.replace(a,()=>b)}
sub('function record(i) {',read('tools/kaavina10/public.js')+'\nfunction record(i) {if(b10Live.has(+i))return b10Live.get(+i);')
sub("const url = (p, id) =>","const url = (p, id) => (p==='business'||p==='booking')&&id>=10000000000?base+'listing/'+(id-10000000000):")
sub("const listFor = (cat, pos = cityIndex) =>","const listFor = (cat,pos=cityIndex)=>b10Rows(pos).filter(x=>x.cat===cat).concat(seedFor10(cat,pos))\nconst seedFor10 = (cat, pos = cityIndex) =>")
sub("const pic = (i, j = 0) =>","const pic = (i, j = 0) => b10Live.has(i)?(b10Live.get(i).cover||asset('brand18')):")
sub("function visual(x) {","function visual(x) {if(x.cover)return '<img loading=\"lazy\" src=\"'+x.cover+'\" alt=\"\">';")
sub("const tier = (x) =>","const tier = (x) => x.listing?x.listing.tier:")
sub("const tagsFor = x =>","const tagsFor = x => x.listing?[x.listing.type]:")
sub('const score = x =>','const score = x => x.listing?\'<span>تأیید شده</span>\':')
sub('const profileState = x.demo','const profileState = x.listing?"تأیید شده":x.demo')
sub("function ways(x) {","function ways(x) {if(x.listing){location.href=url('business',x.i);return}")
sub("const availability = x => {","const availability = x => {if(x.listing&&!x.h.length)return '<span>ساعات نامشخص</span>';")
sub("${ico('calendar-days')}رزرو</a>","${ico('calendar-days')}${x.listing?'اطلاعات':'رزرو'}</a>")
// Preserve the original output on cached B09. Older B09 returns the array directly.
if(s.includes('k18Catalog={pos,rows}')){
 sub('k18Catalog={pos,rows}',"rows.sort((a,b)=>(b.listing?10+tier(b):0)-(a.listing?10+tier(a):0));k18Catalog={pos,rows}")
}else{
 const decl=/\bconst\s+catalog\s*=\s*(?:\(\s*pos\s*\)|pos)\s*=>/g
 const hits=[...s.matchAll(decl)]
 if(hits.length!==1)throw Error('Unsupported B09 catalog declaration. Original files retained.')
 const at=hits[0].index
 const body=s.slice(at,at+1300).split('// Kaavina Navigation')[0]
 if(!/\blistFor\s*\(/.test(body))throw Error('Catalog source not recognized. Original files retained.')
 const rank='(b.listing?10+tier(b):0)-(a.listing?10+tier(a):0)'
 const cached=/\bk18Catalog\s*=\s*\{\s*pos\s*,\s*rows\s*,?\s*\}/
 if(cached.test(body)){
  const mark=at+body.search(cached)
  s=s.slice(0,mark)+'rows.sort((a,b)=>'+rank+');'+s.slice(mark)
 }else{
  s=s.slice(0,at)+'const catalog = (pos) => catalogBase10(pos).slice().sort((a,b)=>'+rank+')\n    const catalogBase10 = (pos) =>'+s.slice(at+hits[0][0].length)
 }
}
sub("const chosen = featured.map((cat,i) => {","const chosen = featured.map((cat,i) => {if(b10Rows(cityIndex)[i])return b10Rows(cityIndex)[i];")
sub('return groupIds.map((group,index)=>{','return b10Rows(pos).map((item,i)=>{const point=mapPointForBusiness(item,center,i),s=services[item.cat];return {...item,mapLat:point.lat,mapLng:point.lng,mapAccuracy:point.accuracy,mapGroup:s.g,mapCategory:s.name,mapCategoryGroup:s.group,mapIcon:s.icon}}).concat(groupIds.map((group,index)=>{')
sub('return listFor(cat,pos).slice(0,2)','return seedFor10(cat,pos).slice(0,2)')
sub('}).flat().filter(Boolean)\n        }\n        function mapBusinessPopup','}).flat().filter(Boolean))\n        }\n        function mapBusinessPopup')
sub("params.get('next')==='owner'?ownerLink():url('account')","params.get('next')==='submit'?url('submit'):params.get('next')==='owner'?ownerLink():url('account')")
sub("$('#builderNext').innerHTML = activeStep === 4 ?", "$('#builderNext').innerHTML = activeStep===4&&fix10?'ارسال اصلاحات بدون پرداخت':activeStep === 4 ?")
sub("const draft = read('businessDraft', {}) || {}", "const fix10=kv10.mine.find(x=>x.id===+params.get('fix')&&x.state==='changes'); if(params.has('fix')&&!fix10){location.replace(url('account')+'?listings=1');return} const draft=fix10?fix10.info:read('businessDraft',{})||{}")
sub("${field('لینک موقعیت روی نقشه'", "${field('عرض جغرافیایی','lat','number','dir=\"ltr\" step=\"any\" min=\"24\" max=\"41\"')}${field('طول جغرافیایی','lng','number','dir=\"ltr\" step=\"any\" min=\"43\" max=\"64\"')}${field('لینک موقعیت روی نقشه'")
s=s.replace(/^.*<label class="builder-upload".*name="(video|catalogue)".*$/gm,'')
s=s.replace(/<div class="builder-demo-note">.*<\/div>/,'<div class="builder-demo-note">پرداخت آزمایشی است. حداکثر ۱۶ عکس پذیرفته می‌شود. مجوزها فقط برای مدیر قابل مشاهده‌اند. هنگام اصلاح، تصاویر قبلی هر بخش با عکس‌های جدید همان بخش جایگزین می‌شوند.</div>')
sub("if(!write('draft',{...data,name:data.name.trim(),pos:locationId,reviewed:true})){",`if(!form.elements.agree.checked)return message('تأیید لازم است','شرایط را تأیید کنید.')
 if(Boolean(data.lat)!==Boolean(data.lng))return message('مختصات ناقص','طول و عرض را با هم وارد کنید.')
 const nextButton=$('#builderNext');nextButton.disabled=true
 try{
 data.category10=kvRows.find(x=>x.name===data.category)?.key
 data.ticket10=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
 const pics=await b10Media(form)
 const old=read('draft',null)
 if(!fix10&&old?.ticket10)sessionStorage.removeItem(b10Key(old.ticket10))
 sessionStorage.setItem(b10Key(data.ticket10),JSON.stringify(pics))
 if(fix10){
 await b10Send(data,fix10.tier,fix10.months,fix10)
 sessionStorage.removeItem(b10Key(data.ticket10));write('businessDraft',null);location.href='/account?listings=1';return
 }
 }catch(err){return message('ثبت انجام نشد',err.message)}finally{nextButton.disabled=false}
 if(!write('draft',{...data,name:data.name.trim(),pos:locationId,reviewed:true})){`)
sub("$('#mockPay').onclick = e => {","$('#mockPay').onclick = async e => {")
sub("e.currentTarget.disabled = true\n                const now12=Date.now(),code12='KV-'+now12.toString(36).toUpperCase()",`const payment=e.currentTarget
 if(renew&&draft.listing10){$('.kb-error').textContent='تمدید اشتراک ثبت‌شده در این مرحله فعال نیست.';return}
 payment.disabled=true
 let result10
 if(!renew)try{result10=await b10Send(draft,level,period)}catch(err){payment.disabled=false;$('.kb-error').textContent=err.message;return}
 const now12=Date.now(),code12=result10?.receipt||'KV-'+now12.toString(36).toUpperCase()`)
sub('const updated = {...draft,level,months:', 'const updated = {...draft,listing10:result10?.id,level,months:')
sub("if (!write('subscriptions',latest)) {","if (!write('subscriptions',latest)&&renew) {")
sub("write('ownerActive',paidKey)","if(!renew)sessionStorage.removeItem(b10Key(draft.ticket10));write('ownerActive',paidKey)")
sub('href="${ownerLink(paidKey)}">ورود به پنل کسب‌وکار','href="/account?listings=1">پیگیری درخواست')
sub("if(params.get('ownership')==='1'&&user.role!=='owner'){","if(tab==='home')b10Panel($('#mePage'));if(params.get('ownership')==='1'&&user.role!=='owner'&&!kv10.mine.length){")
sub("if (page==='account' && params.get('panel')==='owner') ownerPanel()","if(page==='account' && params.get('panel')==='owner'){ownerPanel();b10Panel($('.ow-inner'))}")
sub('رسید فقط در این مرورگر ذخیره شد.','این رسید آزمایشی است و ارزش مالی ندارد.')
new (require('vm').Script)(s)
const f='public/assets/app-b10.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('B10 output differs. Existing bundle retained.')}else fs.writeFileSync(f,s,{flag:'wx'})
