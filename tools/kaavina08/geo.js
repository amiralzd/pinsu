const k8=window.kv08, k8sort=(a,b)=>b[6]-a[6]||a[7]-b[7]
const k8parents=k8.rows.filter(x=>!x[1]&&k8.rows.some(y=>y[1]===x[0])).sort(k8sort)
const regions=Object.create(null),k8xy=Object.create(null),places=[],k8zones=Object.create(null)
for(const [id,,name] of k8parents){
 const kids=k8.rows.filter(x=>x[1]===id).sort(k8sort)
 regions[name]=kids.map(x=>x[2])
 k8xy[name]=Object.create(null)
 for(const [code,,n,x,y] of kids){
  const pos=+code.slice(1)
  places[pos]=[name,n]
  k8xy[name][n]=[x,y]
 }
}
for(const [id,p,n] of k8.rows.filter(x=>x[0][0]==='d').sort(k8sort))(k8zones[+p.slice(1)]??=[]).push(n)
const cities=places.map(x=>x[1]),k8start=+k8.default.slice(1)
const cityIndex=places[read('location',-1)]?+read('location',-1):k8start
const city=cities[cityIndex]
function k8district(root,pos,reset){
 const input=root.querySelector('[name="district"]')
 if(!input)return
 if(reset)input.value=''
 let list=input.nextElementSibling
 if(!list||list.tagName!=='DATALIST'){
  list=document.createElement('datalist');list.id='k8-'+Math.random().toString(36).slice(2)
  input.after(list);input.setAttribute('list',list.id)
 }
 list.replaceChildren(...(k8zones[pos]||[]).map(n=>new Option(n,n)))
}
