const kvExtra=document.createElement('div')
kvExtra.className='kv7fields'
catSelect.closest('label').after(kvExtra)
function kvAddFields(){
 const item=kvRows.find(x=>x.name===catSelect.value)
 kvExtra.replaceChildren()
 if(!item)return
 for(const x of [groups[item.g],item]){
  x.fields.forEach((f,i)=>{
   const l=document.createElement('label'),input=document.createElement('input')
   input.type=f.type;input.name='kv_'+x.key+'_'+i;input.maxLength=120
   input.value=draft[input.name]||''
   l.textContent=f.label;l.append(input);kvExtra.append(l)
  })
 }
}
catSelect.value=draft.category||''
kvAddFields()
catSelect.addEventListener('change',kvAddFields)
