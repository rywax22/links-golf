(()=>{
 if(location.protocol!=='file:')return
 const base=new URL('./',document.currentScript.src)
 const local=new Map(),waiting=new Map()
 const key=url=>decodeURIComponent(new URL(url,document.baseURI).href.slice(base.href.length))
 window.receive70=(name,mime,data)=>{
  const bytes=Uint8Array.fromBase64?Uint8Array.fromBase64(data):Uint8Array.from(atob(data),c=>c.charCodeAt(0))
  local.set(name,URL.createObjectURL(new Blob([bytes],{type:mime})))
 }
 function asset(name){
  if(!waiting.has(name))waiting.set(name,new Promise((resolve,reject)=>{
   const el=document.createElement('script')
   const fail=()=>{el.remove();reject(Error('Missing offline asset '+name+'. Extract the entire ZIP before playing.'))}
   el.src=new URL('offline/'+name+'.js',base)
   el.onload=()=>{el.remove();local.has(name)?resolve(local.get(name)):fail()}
   el.onerror=fail
   document.head.append(el)
  }))
  return waiting.get(name)
 }
 window.image70=url=>asset(key(url))
 window.course70=async name=>{
  const [three,orbit,view]=await Promise.all(['three.js','Orbit.js',name].map(asset))
  const moduleURL=code=>URL.createObjectURL(new Blob([code],{type:'text/javascript'}))
  const source=async url=>(await fetch(url)).text()
  const controls=moduleURL((await source(orbit)).replaceAll('./three.js',three))
  const T=await import(three)
  await asset('stone.jpg')
  T.DefaultLoadingManager.setURLModifier(url=>local.get(key(url))||url)
  for(const Loader of [T.ImageLoader,T.TextureLoader]){
   const original=Loader.prototype.loadAsync
   Loader.prototype.loadAsync=async function(url,progress){
    return original.call(this,await image70(url),progress)
   }
  }
  const code=(await source(view)).replaceAll('./three.js',three).replaceAll('./Orbit.js',controls)
   .replaceAll('import.meta.url',JSON.stringify(new URL(name,base).href))
  window.readCourse70=async url=>fetch(await asset(key(url)))
  return import(moduleURL('const fetch=globalThis.readCourse70;\n'+code))
 }
})()
