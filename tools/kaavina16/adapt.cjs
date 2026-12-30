const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b15.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B15 integration: '+a);s=s.replace(a,()=>b)}
function block(a,b,v){let x=s.indexOf(a),y=s.indexOf(b,x+a.length);if(x<0||y<0)throw Error('Missing B15 '+a);s=s.slice(0,x)+v+'\n'+s.slice(y)}
block('const articles = [','function editorial()',[
"const posts16=window.kv16||[],articles={},notes16={},story16={},order16=[],home16=[]",
"for(const x of posts16){const i=x.id-1,v=x.content;story16[i]=x;order16.push(i);if(x.home)home16.push(i);articles[i]=[esc(x.title),x.img,esc(v.a||''),esc(v.b||''),v.cat];notes16[i]=[x.category,v.lead,v.h1||'متن مقاله',v.h2||'بیشتر بخوانید',v.detail,v.tips].map(k=>esc(k||''))}"
].join('\n'))
block('function editorial()', 'const options = (names)',"function editorial(){return ''}")
block('articles.push(', 'function mapPointForBusiness','')
sub("articles.map(([t, img], i) =>","home16.map(i=>")
sub("asset('p' + img)","esc(story16[i].src)")
sub('<b>'+'§{t}</b></a>'.replace('§','$'),'<b>§{articles[i][0]}</b></a>'.replace('§','$'))
sub("new Swiper('.mag', {","if(!home16.length)$('#editorial').hidden=true;else new Swiper('.mag', {")
block("if (page === 'journal') out.innerHTML", "// Kaavina Districts 16","")
sub("const order=[3,0,1,4,2,6,9,8,5,10,7,11]","const order=order16,slides=order.slice(0,3)")
block('const notes=[\n              ', 'const href=i=>url', "const notes=notes16;function image8(i){return '<img src=\"'+esc(story16[i].src)+'\" alt=\"'+articles[i][0]+'\">'}")
sub('یک دقیقه مطالعه</span></span>',"§{fa(story16[i].minutes)} دقیقه مطالعه §{esc(story16[i].town)}</span></span>".replaceAll('§','$'))
sub('if(!reading&&!listing){',"if(!order.length){main.innerHTML='<div class=\"j8-empty\">هنوز مقاله‌ای منتشر نشده است.</div>';icons()}else if(!reading&&!listing){")
sub('[0,1,2].map(n=>','slides.map((_,n)=>')
sub('[4,1,2].map(tile)','order.slice(3,6).map(tile)')
sub('[9,11,5,6].map(tile)','order.slice(6,12).map(tile)')
sub('slide=(n+3)%3','slide=(n+slides.length)%slides.length')
sub('const i=[3,0,10][slide]','const i=slides[slide]')
sub('notes.map(r=>r[0])','order.map(i=>notes[i][0])')
sub('notes.map(n=>n[0])','order.map(i=>notes[i][0])')
sub("'map'][j]","'map'][j%4]")
sub("...articles[i],...notes[i]","...articles[i],...notes[i],story16[i].town,story16[i].author")
sub("تحریریهٔ کاوینا</span>","§{esc(story16[i].author)} · §{new Date(story16[i].starts*1000).toLocaleDateString('fa-IR',{timeZone:'Asia/Tehran'})}</span>".replaceAll('§','$'))
sub("const text=$('.j8-text'),parts=", "if(!tips) $('.j8-tips').hidden=true;if(!b&&!detail) all('.j8-text section')[1].hidden=true;all('.j8-text p').forEach(p=>p.style.whiteSpace='pre-line');all('[data-j8go]').forEach((el,k)=>el.hidden=all('.j8-text section')[k].hidden);const text=$('.j8-text'),parts=")
sub('esc(articles[first][0])','articles[first][0]')
new (require('vm').Script)(s)
const f='public/assets/app-b16.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('Existing B16 bundle differs.')}else fs.writeFileSync(f,s,{flag:'wx'})
