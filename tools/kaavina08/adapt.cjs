const fs=require('fs'),read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
let s=read('public/assets/app-b07.js')
function sub(a,b){if(!s.includes(a))throw Error('Missing B07 anchor '+a);s=s.replace(a,()=>b)}
const lo=s.indexOf('const mg=regions'),hi=s.indexOf('const kv=window.kv07')
if(lo<0||hi<lo)throw Error('Expected B07')
s=s.slice(0,lo)+read('tools/kaavina08/geo.js')+'\n'+s.slice(hi)
s=s.replace('centres=k18Locations()','centres=k8xy').replace('geo=k18Locations()','geo=k8xy')
s=s.replace(/const centres=\{.*$/m,'const centres=k8xy').replace(/catalog\(cityIndex\),geo=\{.*$/m,'catalog(cityIndex),geo=k8xy')
if(!s.includes('const centres=k8xy')||!s.includes('geo=k8xy'))throw Error('Missing city coordinates')
sub('const land=world.map(line)',`const original={...iran}
for(const k in iran)delete iran[k]
for(const [,,name,x,y,org] of k8parents)iran[name]=[x,y,original[org]?.[2]||[]]
const land=world.map(line)`)
sub('dx:(east-west)*rad*cos(y*rad),dy:(north-south)*rad','dx:Math.max(.009,(east-west)*rad*cos(y*rad)),dy:Math.max(.009,(north-south)*rad)')
sub('        provinces,','        Object.fromEntries(k8parents.filter(a=>provinces[a[5]]).map(a=>[a[2],provinces[a[5]]])),')
sub("focus.classList.add('chosen')","if(!focus){land.querySelector('circle').style.display='none';land.querySelector('span').textContent=region.value+' · '+town.value;change(pos,emit);return}land.querySelector('circle').style.display='';focus.classList.add('chosen')")
s=s.replaceAll('x[0] === region.value','x?.[0] === region.value').replaceAll('x[0]===selected','x?.[0]===selected').replaceAll('x[0] === province.value','x?.[0] === province.value').replaceAll("cities.indexOf('گرگان')",'k8start').replace(/places.findIndex\(\(?x\)?\s*=>\s*x\[1\]\s*===\s*'گرگان'\)/g,'k8start')
sub('function locate(root, init, change) {','function locate(root, init, change) {if(!places[init])init=cityIndex')
sub("if(!hasCity(town))town='تبریز'","if(!hasCity(town)&&centres[selected]['تبریز'])town='تبریز'")
sub('const updateLocation = () => { locationId = places.findIndex','const updateLocation = () => { const prev=locationId; locationId = places.findIndex')
sub('town.value) }\n        fillTowns(initialPlace[1])','town.value);k8district(province.form||out,locationId,prev!==locationId) }\n        fillTowns(initialPlace[1])')
sub("pos=>$('#owEdit').dataset.pos=pos","pos=>{const f=$('#owEdit');k8district(f,pos,f.dataset.pos!=null&&+f.dataset.pos!==pos);f.dataset.pos=pos}")
sub('const z = [','const areas=k8zones[Math.floor((index%100000)/10)];const z = areas?.length?areas[j%areas.length]:[')
new (require('vm').Script)(s)
const f='public/assets/app-b08.js'
if(fs.existsSync(f)){if(read(f)!==s)throw Error('B08 output differs; existing file preserved')}else fs.writeFileSync(f,s,{flag:'wx'})
