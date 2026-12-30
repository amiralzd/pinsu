const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b11.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B11 integration: '+a);s=s.replace(a,()=>b)}
sub('ticket:ticket10,priceRev','gateway12:window.kv12,ticket:ticket10,priceRev')
sub('result10=await b10Send(draft,level,period)','result10=await b10Send(draft,level,period);if(!result10.redirect)throw Error("سفارش ثبت نشد");location.assign(result10.redirect);return')
sub('if(!host||!kv10.mine.length)return', 'if(!host)return;host.insertAdjacentHTML("afterbegin",\x27<a style="display:inline-flex;margin:12px;padding:12px 18px;border-radius:14px;background:#5846e4;color:white" href="/account/payments">پیگیری پرداخت‌ها و رسیدها</a>\x27);if(!kv10.mine.length)return')
s=s.replaceAll('رسید آزمایشی','رسید')
sub('پرداخت آزمایشی است. اعتبار طرح','\${window.kv12==="live"?"پرداخت از طریق زرین‌پال است.":"پرداخت آزمایشی است."} اعتبار طرح')
sub('پرداخت آزمایشی</b><p>به اطلاعات کارت نیازی نیست و مبلغی کسر نمی‌شود.', '\${window.kv12==="live"?"زرین‌پال":"پرداخت آزمایشی"}</b><p>\${window.kv12==="live"?"برای پرداخت به درگاه هدایت می‌شوید.":"مبلغی کسر نمی‌شود."}')
sub('تأیید و پرداخت نمایشی','ادامه و پرداخت')
sub('پرداخت آزمایشی است. حداکثر','حداکثر')
sub("const requests = read('subscriptions', [])",`const requests = read('subscriptions', [])
    if(page==='account'){
      for(const row of kv10.mine.slice().reverse()){
       const item={...row.info,name:row.name,listing10:row.id,level:row.tier,months:row.months,receipts:[{when:row.stamp*1000,code:row.receipt,sum:row.amount,duration:row.months}]}
       const idx=requests.findIndex(r=>r?.listing10===row.id)
       if(idx<0)requests.push(item);else requests[idx]={...requests[idx],...item}
      }
    }`)
new (require('vm').Script)(s)
const f='public/assets/app-b12.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B12 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
