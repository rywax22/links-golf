(()=>{
const collections=[
 ['Club','Pacific','7bacc5','eddbbd','f4f0da','172f49','Pinstripe'],
 ['Club','Glen','25446a','d6c8b0','f7f5ef','f4f5f1','Dot'],
 ['Club','Pace','ef5f31','202732','f3f6fb','121719','Panel'],
 ['Club','Essex','679c7d','e3ddc6','eef1e6','1c4b38','Stripe'],
 ['Club','Grove','164a3e','cab798','ecd9b4','eecc7a','Plain'],
 ['Club','Tour','353844','969ea9','272b34','faf7ef','Dot'],
 ['Club','Flight','506b94','1d293d','f8fafc','393d4d','Panel'],
 ['Club','Summit','635187','a2b2b9','d2dee0','f8fafb','Pinstripe'],
 ['Club','Sunday','ae1428','18181b','18181b','18181b','Plain'],
 ['Club','Coast','5d8886','374654','e1ded7','d4d8d9','Stripe']
]
collections.forEach((a,i)=>a[0]=window.pack115.brands[i]);const cats=['Tops','Gloves','Pants','Shoes','Caps'],key=['shirt','gloveColor118','pants','shoe105','cap']
const icon=[
'M22 8L32 5L42 8L57 16L51 29L45 26V52H19V26L13 29L7 16Z',
'M23 54L10 27Q11 21 16 25L21 32V12Q24 6 27 12V8Q30 2 34 8V11Q38 4 41 12V16Q46 11 48 17V36L43 54Z',
'M16 6H48L47 54H35L32 20L29 54H17Z',
'M5 26L12 21Q19 31 33 21L47 32Q60 33 59 41H5Z',
'M9 32Q10 10 29 10Q48 10 49 32L61 39Q57 44 41 40L9 36Z']
let cat=0
const list=el('merch'),brand=el('brand105')
for(const [name] of collections)brand.add(new Option(name,name))
function apply(){
 for(const k of ['shirt','pants','cap','model','pattern'])el(k).value=pro[k]
 el('hair105').value=pro.hair105;el('hairColor').value=pro.hairColor
 mark23();render20();show()
}
function show(){
 offers121()
 list.replaceChildren()
 const slot=['shirt118','glove118','pants129','shoe118','brand107'][cat]
 const starter=['#ffffff','#ffffff','#caba99','#f4f4ef','#f8f5ee'][cat]
 if(!brand.value){
   const b=document.createElement('button');b.type='button';b.className='item105'
   b.disabled=pro[slot]===-1;b.setAttribute('aria-pressed',String(b.disabled))
   b.innerHTML='<svg viewBox="0 0 64 60"><path fill="'+starter+'" stroke="#1223" d="'+icon[cat]+'"/></svg><span><strong>Club essentials</strong><em>Unbranded</em></span><b>'+(b.disabled?'Equipped':'Equip')+'</b>'
   b.onclick=()=>{pro[key[cat]]=starter;pro[slot]=-1;if(!cat)pro.pattern='Plain';apply()}
   list.append(b)
 }
 for(const [i,c] of collections.entries()){
  if(brand.value&&brand.value!==c[0])continue
  const color='#'+c[[2,3,3,4,5][cat]],k=key[cat],id=k+':'+i,owned=has129(id),on=pro[slot]===i
  if(window.ownedOnly129&&!owned)continue
  const button=document.createElement('button');button.type='button';button.className='item105';button.setAttribute('aria-pressed',on?'true':'false')
  const details=[['M24 8L32 17L40 8M32 17V24','M19 31H45M19 37H45M19 43H45','M19 25H45','M19 33H45M19 41H45','M19 27H45M19 30H45M19 33H45M19 36H45'][[0,1,2,3,4][['Plain','Stripe','Panel','Dot','Pinstripe'].indexOf(c[6])]],'M14 16H50M14 27L23 16M50 27L41 16','M16 12H48M16 23L25 12M48 23L39 12','M6 38H57M31 24L27 30M36 27L32 33M41 30L37 36','M9 32H49M29 10Q39 14 39 32'][cat]
  button.innerHTML='<svg viewBox="0 0 64 60" aria-hidden="true"><path d="'+icon[cat]+'" fill="'+color+'" stroke="#112a2440"/><path d="'+details+'" fill="none" stroke="#0003" stroke-width="1.5"/></svg><span><strong>'+c[0]+'</strong><em>'+c[1]+' '+['top','glove','trousers','golf shoes','cap'][cat]+'</em></span><b>'+(on?'Equipped':owned?'Equip':'Buy · 1 token')+'</b>'
  button.disabled=on||(!owned&&market.tokens()<1)
  button.onclick=()=>{if(!owned&&!market.buy(id))return;pro[slot]=i;const scroll=list.scrollTop;pro[k]=color;if(cat===3){pro.kicks108=2;if(close20)el("zoom").click()};if(cat===0)pro.pattern=c[6];if(cat===1)pro.glove118=i;if(cat===0)pro.shirt118=i;if(cat===3)pro.shoe118=i;if(cat===4){pro.brand107=i;if(!close20)el('zoom').click()};apply();list.scrollTop=scroll}
  list.append(button)
 }
 if(!list.children.length)list.textContent='No owned items for this brand yet.'
}
cats.forEach((name,i)=>{
 const button=document.createElement('button');button.type='button';button.textContent=name
 button.onclick=()=>{cat=i;for(const b of el('cats105').children)b.setAttribute('aria-pressed',String(b===button));show();list.scrollTop=0}
 el('cats105').append(button)
})
el('hair105').onchange=e=>{pro.hair105=Number(e.target.value);pro.model='Tour';if(!close20)el('zoom').click();apply()}
el('hairColor').oninput=e=>{pro.hairColor=e.target.value;render20()}
el('model').addEventListener('change',show)
window.refresh129=()=>{brand.value='';show()}
brand.onchange=show;el('cats105').firstChild.click();apply()
tabs23[2].addEventListener('click',show)
})()
