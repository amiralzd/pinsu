;(()=>{
const $=q=>document.querySelector(q),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),num=n=>Number(n).toLocaleString('fa-IR',{maximumFractionDigits:2}),date=(d,full=false)=>new Date(d+'T12:00:00Z').toLocaleDateString('fa-IR',{day:'numeric',month:'short',...(full?{year:'numeric'}:{})}),icon=k=>'<i data-lucide="'+k+'"></i>',icons=()=>lucide.createIcons(),key=c=>'<i class="key" style="background:'+c+'"></i>',money=x=>num(x)+' تومان',days=state.days,modal=$('#modal')
const metrics=[['بازدید صفحات','eye','#5945dc'],['جست‌وجوها','search','#009b88'],['نرخ تبدیل رزرو','mouse-pointer-click','#e37c30'],['درآمد','wallet','#4472ea']],labels=['صفحات پربازدید','عبارت‌های پرتکرار','کسب‌وکارهای محبوب'],colors=['#5945dc','#0ca78e','#e48e48'],pages={'/':'صفحه اصلی','/categories':'همه خدمات','/category':'فهرست کسب‌وکارها','/business':'معرفی کسب‌وکار','/search':'نتایج جست‌وجو','/about':'درباره ما','/contact':'تماس با ما','/help':'راهنما','/terms':'قوانین','/journal':'مجله شهرها'}
let metric=0,period=30,end=days.length-1,compare=true,custom=false,current,previous,pointer=0,coords=[],mode='live'
const compact=x=>x>=1e9?num(x/1e9)+' میلیارد':x>=1e6?num(x/1e6)+' میلیون':x>=10000?num(x/1000)+' هزار':num(x)
const val=(x,k)=>k===3?money(x):num(x)+(k===2?'٪':'')
const empty=()=>({page:0,search:0,biz:0,convert:0,book:0,sale:0,renew:0,count:0})
function collect(to){
 const list=days.slice(to-period+1,to+1),data=new Map(list.map(day=>[day,empty()])),sum=empty(),ranks=[new Map(),new Map(),new Map()]
 const add=(i,k,v)=>ranks[i].set(k,(ranks[i].get(k)||0)+v)
 for(const x of state.rows){
 const row=data.get(x.day);if(!row)continue
 const n=+x.hits;row[x.kind]+=n
 if(x.kind==='page'){
 add(0,x.item,n)
 if(x.item.startsWith('/listing/')){row.biz+=n;add(2,x.item.slice(9),n)}
 }else if(x.kind==='search')add(1,x.item,n)
 }
 for(const x of state.payments){const row=data.get(x.day);if(!row||x.mode!==mode)continue;row[x.kind]+=+x.amount;row.count+=+x.count}
 for(const row of data.values())for(const k in sum)sum[k]+=row[k]
 const values=x=>[x.page,x.search,x.biz?100*x.convert/x.biz:0,x.sale+x.renew]
 return {list,data,total:values(sum),sum,series:metrics.map((_,k)=>Array.from(data.values(),x=>values(x)[k])),ranks:ranks.map(m=>Array.from(m).sort((a,b)=>b[1]-a[1]))}
}
function spark(arr,col){
 const mx=Math.max(1,...arr),p=arr.map((y,i)=>(i*100/Math.max(1,arr.length-1))+','+(34-30*y/mx))
 return '<svg class="spark" viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,38 '+p.join(' ')+' 100,38" fill="'+col+'" opacity=".1"/><polyline class="linePath" pathLength="1" points="'+p.join(' ')+'" fill="none" stroke="'+col+'" stroke-width="2.2" stroke-linejoin="round"/></svg>'
}
function title(k,s){
 if(k===2)return (state.shops[s]||'کسب‌وکار')+' · '+num(s)
 if(k===1)return s
 return pages[s]||(s.startsWith('/listing/')?title(2,s.slice(9)):s)
}
function ranked(k,all=false){
 const rows=current.ranks[k]
 return rows.slice(0,all?rows.length:5).map(([s,n],i)=>'<div class="item" style="--c:'+colors[k]+'"><div class="rank">'+num(i+1)+'</div><div class="track"><span dir="auto">'+esc(title(k,s))+'</span><div class="bar"><i style="width:'+100*n/rows[0][1]+'%"></i></div></div><b>'+num(n)+'</b></div>').join('')||'<div class="empty">هنوز داده‌ای ثبت نشده است.</div>'
}
function draw(){
 const plot=$('#plot'),w=Math.max(225,plot.clientWidth),h=w<450?193:229,left=w<450?49:65,right=w-12,top=13,bottom=h-29,arr=current.series[metric],old=previous.series[metric]
 const max=Math.max(1,...arr,...(compare?old:[])),step=Math.pow(10,Math.floor(Math.log10(max/4))),cap=Math.ceil(max/(4*step))*4*step
 const X=i=>left+(right-left)*(arr.length===1?.5:i/(arr.length-1)),Y=n=>bottom-n/cap*(bottom-top),points=a=>a.map((y,i)=>[X(i),Y(y)]),path=a=>points(a).map(([x,y],i)=>(i?'L':'M')+x+' '+y).join(' ')
 coords=points(arr)
 let svg='<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs><linearGradient id="wash" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#6851ee" stop-opacity=".26"/><stop offset="1" stop-color="#6851ee" stop-opacity=".005"/></linearGradient></defs>'
 for(let i=0;i<5;i++){
 let n=cap*i/4,y=Y(n)
 svg+='<line x1="'+left+'" y1="'+y+'" x2="'+right+'" y2="'+y+'" stroke="#e0e5f2" stroke-dasharray="4 4"/><text x="'+(left-6)+'" y="'+(y+4)+'" text-anchor="end">'+compact(n)+(metric===2?'٪':'')+'</text>'
 }
 const ticks=Math.min(w<440?4:7,arr.length)
 for(let j=0;j<ticks;j++){
 let i=Math.round(j*(arr.length-1)/Math.max(ticks-1,1))
 svg+='<text x="'+X(i)+'" y="'+(h-5)+'" text-anchor="'+(j===ticks-1?'end':'middle')+'">'+date(current.list[i])+'</text>'
 }
 if(compare)svg+='<path d="'+path(old)+'" stroke="#12b99d" fill="none" stroke-width="2" stroke-dasharray="5 5"/>'
 svg+='<path d="'+path(arr)+' L'+X(arr.length-1)+' '+bottom+' L'+X(0)+' '+bottom+'Z" fill="url(#wash)"/><path class="linePath" pathLength="1" d="'+path(arr)+'" stroke="#6045e7" fill="none" stroke-width="3" stroke-linejoin="round"/><circle cx="'+coords.at(-1)[0]+'" cy="'+coords.at(-1)[1]+'" r="4" fill="#6045e7"/><g id="cursor" visibility="hidden"><line y1="0" y2="'+bottom+'" stroke="#8c7de2" stroke-dasharray="3 4"/><circle r="5" stroke="white" fill="#6146e2" stroke-width="2"/></g></svg><div class="tip" hidden></div>'
 plot.innerHTML=svg
 $('#heading').textContent='روند '+metrics[metric][0]+(metric===3?' · تومان':'')
 $('#legend').innerHTML='<span>'+key('#6045e7')+'بازه انتخابی</span>'+(compare?'<span>'+key('#12b99d')+'بازه قبلی</span>':'')
 $('#compare').setAttribute('aria-pressed',compare)
}
function show(i){
 pointer=Math.max(0,Math.min(coords.length-1,i))
 const [x,y]=coords[pointer],tip=$('.tip')
 $('#cursor').setAttribute('visibility','visible');$('#cursor').setAttribute('transform','translate('+x+' 0)');$('#cursor circle').setAttribute('cy',y)
 tip.innerHTML=date(current.list[pointer],true)+'<br>'+val(current.series[metric][pointer],metric)+(compare?'<br><small>'+date(previous.list[pointer])+' · '+val(previous.series[metric][pointer],metric)+'</small>':'')
 tip.hidden=false;tip.style.left=Math.max(0,Math.min($('#plot').clientWidth-tip.offsetWidth,x+12+tip.offsetWidth>$('#plot').clientWidth?x-tip.offsetWidth-12:x+12))+'px'
}
function render(){
 current=collect(end);previous=collect(end-period);pointer=period-1
 $('#status').textContent=(state.demo?'داده‌های نمونه':'زمان گزارش '+state.now+' تهران')+' · '+(mode==='live'?'درآمد واقعی':'مبالغ آزمایشی')
 $('#ranges').innerHTML=[7,30,90,0].map(n=>'<button data-days="'+n+'" class="'+((custom?0:period)===n?'active':'')+'">'+(n?num(n)+' روز':'دلخواه')+'</button>').join('')
 $('#range').textContent=date(current.list[0],true)+' تا '+date(current.list.at(-1),true)
 $('#metrics').innerHTML=metrics.map(([name,ic,col],k)=>{
 const value=current.total[k],before=previous.total[k],diff=before?(value-before)/before*100:0
 const missing=k!==3&&(!state.first||previous.list[0]<state.first)
 return '<button data-k="'+k+'" style="--c:'+col+';--n:'+k+'" class="metric '+(metric===k?'sel':'')+'" aria-pressed="'+(metric===k)+'"><div class="type"><span class="symbol">'+icon(ic)+'</span>'+name+(k===3&&mode==='test'?' آزمایشی':'')+'</div><strong>'+(k===3?compact(value)+' <small>تومان</small>':k===2&&!current.sum.biz?'—':val(value,k))+'</strong><span class="delta '+(diff<0?'neg':'')+'">'+(missing||!before?'بدون مبنا':(diff>0?'↑ ':diff<0?'↓ ':'')+num(Math.abs(diff))+'٪')+'</span>'+spark(current.series[k],metric===k?'#81ffdc':col)+'</button>'
 }).join('')
 const a=current.sum,t=a.sale+a.renew,ratio=t?a.sale/t:0
 $('#ring').innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" stroke="'+(t?'#12b99d':'#e8ebf3')+'" stroke-width="12" fill="none"/><circle cx="60" cy="60" r="48" fill="none" stroke="#6045e7" stroke-width="12" pathLength="100" stroke-dasharray="'+(100*ratio)+' 100"/></svg><div><b>'+num(a.count)+'</b><small>پرداخت موفق</small></div>'
 $('#split').innerHTML=['خرید اشتراک','تمدید اشتراک'].map((s,i)=>'<div class="pair"><span>'+key(i?'#12b99d':'#6045e7')+s+'</span><b>'+money(i?a.renew:a.sale)+'</b></div>').join('')
 $('#lists').innerHTML=labels.map((s,i)=>'<section><div class="flex"><h2>'+s+'</h2><button class="more" data-rank="'+i+'">مشاهده همه</button></div>'+ranked(i)+'</section>').join('')
 $('#note').textContent=num(a.convert)+' تبدیل از '+num(a.biz)+' بازدید کسب‌وکار · '+num(a.book)+' رزرو آنلاین ثبت‌شده · '+(state.first?'آغاز ثبت رویدادها از '+date(state.first,true):'ثبت رویدادها پس از نخستین بازدید آغاز می‌شود.')+' '+(mode==='test'?'مبالغ آزمایشی درآمد واقعی محسوب نمی‌شوند.':'')
 icons();draw()
}
const open=(name,body)=>{$('#caption').textContent=name;$('#panel').innerHTML=body;modal.showModal();modal.scrollTop=0}
$('#metrics').onclick=e=>{const b=e.target.closest('[data-k]');if(b){metric=+b.dataset.k;render()}}
$('#lists').onclick=e=>{const k=e.target.dataset.rank;if(k!=null)open(labels[k],ranked(+k,true))}
$('#compare').onclick=()=>{compare=!compare;draw()}
$('#mode').onchange=e=>{mode=e.target.value;render()}
$('#ranges').onclick=e=>{
 if(e.target.dataset.days==null)return
 const n=+e.target.dataset.days
 if(n){period=n;custom=false;end=days.length-1;render();return}
 const options=days.map((d,i)=>'<option value="'+i+'">'+date(d,true)+'</option>').reverse().join('')
 open('انتخاب بازه','<label>از روز<select id="from">'+options+'</select></label><label>تا روز<select id="to">'+options+'</select></label><p>حداکثر ۹۰ روز از ۱۸۰ روز اخیر، همراه با بازهٔ قبلی هم‌اندازه.</p><small id="warn"></small><button class="primary" id="apply">نمایش گزارش</button>')
 $('#from').value=end-period+1;$('#to').value=end
 $('#apply').onclick=()=>{let a=+$('#from').value,b=+$('#to').value,len=b-a+1;if(len<=0||len>90||len>a){$('#warn').textContent='بازه نامعتبر یا روزهای قبل برای مقایسه کافی نیست.';return}end=b;period=len;custom=true;modal.close();render()}
}
$('#close').onclick=()=>modal.close()
$('#info').onclick=()=>open('راهنمای محاسبه آمار','<p>بازدیدها تعداد بارگذاری موفق صفحات عمومی منتخب هستند. بارگذاری مجدد هم شمارش می‌شود. تعداد افراد یکتا محاسبه نمی‌شود.</p><p>جست‌وجو شامل ورود به نتایج با عبارت جست‌وجو، ثبت فرم جست‌وجو و انتخاب پیشنهاد کسب‌وکار است. تایپ به‌تنهایی ثبت نمی‌شود.</p><p>تبدیل یعنی یک بازدید صفحه کسب‌وکار به ثبت رزرو همان مجموعه در همان نشست و روز تهران منجر شود. هر رزرو فقط به آخرین بازدید نسبت داده می‌شود. لغو بعدی این رویداد را حذف نمی‌کند.</p><p>درآمد ناخالص از مجموع پرداخت‌های موفق خرید و تمدید اشتراک، براساس تاریخ تأیید پرداخت و به تومان است. حالت آزمایشی شامل پرداخت‌های محلی، قدیمی و آزمایش درگاه است.</p><p>درصد تغییر نسبت به بازه قبلی هم‌اندازه است. روز جاری هنوز کامل نشده است. روزهای بدون رویداد در نمودار صفر هستند.</p>')
$('#refresh').onclick=()=>location.reload()
if(state.demo)$('#back').onclick=e=>{e.preventDefault();$('#info').click()}
const hover=e=>{const x=e.clientX-$('#plot').getBoundingClientRect().left;show(Math.round((x-coords[0][0])/(coords.at(-1)[0]-coords[0][0]||1)*(period-1)))}
$('#plot').onpointermove=hover;$('#plot').onpointerdown=hover
$('#plot').onpointerleave=()=>{$('.tip').hidden=true;$('#cursor').setAttribute('visibility','hidden')}
$('#plot').onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(pointer+(e.key==='ArrowRight'?1:-1))}}
$('#export').onclick=()=>{
 const table=[['تاریخ میلادی','تاریخ شمسی','بازدید','جست‌وجو','بازدید کسب‌وکار','ثبت رزرو','تبدیل','درصد تبدیل','پرداخت موفق','خرید تومان','تمدید تومان','مجموع تومان','نوع پرداخت']]
 for(const [d,x] of current.data)table.push([d,date(d,true),x.page,x.search,x.biz,x.book,x.convert,x.biz?(100*x.convert/x.biz).toFixed(2):'',x.count,x.sale,x.renew,x.sale+x.renew,mode])
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+table.map(row=>row.map(v=>'"'+v+'"').join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Pinsu-'+mode+'-'+current.list[0]+'-'+current.list.at(-1)+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}
render();new ResizeObserver(draw).observe($('#plot'))
})()
