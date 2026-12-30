const kv=window.kv07,kvGroups=kv.rows.filter(x=>!x.parent).map(g=>({...g,children:[]}))
const services=[],kvRows=[],kvByKey=new Map(kvGroups.map((g,i)=>[g.key,i]))
for(const r of kv.rows){
 if(!r.parent)continue
 const i=+r.key.slice(1),g=kvByKey.get(r.parent),group=kvGroups[g].name
 const x={...r,i,g,group}
 services[i]=x;kvRows.push(x);kvGroups[g].children.push(x)
}
const kvMenu=kvGroups.filter(x=>x.menu),kvHome=kvGroups.filter(x=>x.home)
const kvFlag=x=>x.special?'<small class="kv7flag">ویژه</small>':x.popular?'<small class="kv7flag">محبوب</small>':''
const kvMark=x=>'<span class="kv7ico" style="--kv7:'+x.color+'">'+(x.image?'<img alt="" src="'+x.image+'">':ico(x.icon))+'</span>'
window.kv07links=Object.fromEntries(kvRows.map(x=>[x.i,base+'directory/'+encodeURIComponent(x.slug)]))
if(kv.current?.startsWith('s'))params.set('id',kv.current.slice(1))
const id=Number(params.get('id'))||0
const cafeIndex=services[2]?2:-1
const category=params.has('id')&&services[id]?id:(cafeIndex>=0?2:kvRows[0].i)
const topic=services[category]
const featured=[2,185,10,163,69,74,156,49].map((n,i)=>services[n]?n:kvRows[i%kvRows.length].i)
featured.forEach((n,i)=>cats[i]=services[n].name)
