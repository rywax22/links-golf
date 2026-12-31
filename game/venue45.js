(()=>{
 const game=!!window.contact45,dialog=document.getElementById('dialog')
 let ac,clips=[],volume,muted=false,hidden=false
 try{muted=localStorage.getItem('links.quiet45')==='yes'}catch{}
 function level(){
  if(volume)volume.gain.setTargetAtTime(muted||document.hidden||hidden?0:1,ac.currentTime,.18)
 }
 function enable(){
  if(!game||!window.AudioContext)return
  if(!ac){
   ac=new AudioContext()
   volume=ac.createGain();volume.gain.value=0;volume.connect(ac.destination)
   const unpack=s=>ac.decodeAudioData(Uint8Array.from(atob(s),x=>x.charCodeAt(0)).buffer)
   contact45.forEach((s,i)=>unpack(s).then(b=>clips[i]=b).catch(console.warn))
   if(window.nature45)unpack(nature45).then(b=>{
    const loop=ac.createBufferSource();loop.buffer=b;loop.loop=true;loop.connect(volume)
    loop.start(0,Math.random()*b.duration);level()
   }).catch(console.warn)
  }
  if(ac.state==='suspended')ac.resume().catch(()=>{})
 }
 window.short45=(put,power)=>{
  const buffer=clips[put?0:1]
  if(!buffer)return false
  const node=ac.createBufferSource(),gain=ac.createGain()
  node.buffer=buffer;node.playbackRate.value=.95+.05*power+.03*Math.random()
  gain.gain.value=.39+.57*Math.sqrt(Math.max(0,power))
  node.connect(gain).connect(ac.destination);node.start();return true
 }
 if(game){
  for(const event of ['pointerdown','keydown','click'])addEventListener(event,enable,true)
  document.addEventListener('visibilitychange',level)
  addEventListener('pagehide',()=>{hidden=true;level()})
  addEventListener('pageshow',()=>{hidden=false;level()})
 }
 const css=document.createElement('style')
 css.textContent=`
 .tools45{display:inline-flex;align-items:center;gap:6px;pointer-events:auto}
 .tools45 button.v45,#explore .tools45 button.v45,#hud .tools45 button.v45,dialog .tools45 button.v45{display:inline-flex;align-items:center;justify-content:center;position:static;gap:6px;width:auto;min-width:34px;height:34px;padding:0 8px;color:#fff;background:#10281de0;border:1px solid #ffffff38;border-radius:7px;font:500 13px system-ui;cursor:pointer;margin:0;text-transform:none;letter-spacing:0;box-shadow:none}
 .tools45 button.v45:hover{filter:brightness(1.35)}
 dialog .tools45{display:flex;justify-content:center;margin:12px 0 0}
 .tools45 svg{width:17px;height:17px;flex:none}
 .tools45:not(.wide45) span{display:none}
 #dock45{position:fixed;bottom:12px;right:14px;z-index:800}
 @media(max-width:670px){.tools45.wide45 span{display:none}#hud .tools45{gap:2px}}
 `
 document.head.append(css)
 const svg=d=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>'
 function sync(){
  const fs=!!document.fullscreenElement
  for(const b of document.querySelectorAll('.v45')){
   const audio=b.dataset.action==='nature'
   const title=audio?(muted?'Ambience off':'Ambience on'):(fs?'Exit fullscreen':'Fullscreen')
   const path=audio?'M3 9h4l5-4v14l-5-4H3Z '+(muted?'M16 10l5 5m0-5-5 5':'M16 8q4 4 0 8m3-11q7 7 0 14'):fs?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'
   b.title=title+(audio?'':' (F)');b.setAttribute('aria-label',title)
   b.innerHTML=svg(path)+'<span>'+title+'</span>'
  }
 }
 async function toggle(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen()
   else await document.documentElement.requestFullscreen({navigationUI:'hide'})
  }catch{
   const note=document.createElement('div')
   note.style.cssText='position:fixed;z-index:9999;bottom:12%;left:50%;transform:translateX(-50%);padding:14px;background:#10251f;color:white;border-radius:6px;font:14px system-ui'
   note.textContent='Fullscreen unavailable here. Open the game directly in Chrome and use View → Enter Full Screen or the fullscreen key.'
   ;(dialog?.open?dialog:document.body).append(note);setTimeout(()=>note.remove(),6000)
  }
 }
 function bar(parent,wide=false){
  const node=document.createElement('div');node.className='tools45'+(wide?' wide45':'')
  for(const action of game?['nature','screen']:['screen']){
   const b=document.createElement('button');b.type='button';b.className='v45';b.dataset.action=action
   b.onclick=()=>{b.blur();if(action==='screen')toggle();else{
    muted=!muted;try{localStorage.setItem('links.quiet45',muted?'yes':'no')}catch{}level();sync()
   }}
   node.append(b)
  }
  parent.append(node);sync();return node
 }
 document.addEventListener('fullscreenchange',()=>{sync();requestAnimationFrame(()=>dispatchEvent(new Event('resize')))})
 addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.closest?.('input,select,textarea,[contenteditable]'))return
  if(e.key.toLowerCase()==='f'){e.preventDefault();e.stopImmediatePropagation();toggle()}
 },true)
 if(!game){bar(document.body).id='dock45';return}
 const menu=document.getElementById('menu')
 if(menu){const node=bar(menu.parentNode);node.append(menu)}
 if(dialog)new MutationObserver(()=>{
  if(dialog.open&&!dialog.querySelector('.tools45')&&!dialog.querySelector('#autoPaper,.between86'))bar(dialog,true)
 }).observe(dialog,{attributes:true,attributeFilter:['open'],childList:true})
 new MutationObserver(()=>{
  const nav=document.querySelector('#explore nav')
  if(nav&&!nav.querySelector('.tools45'))bar(nav)
 }).observe(document.body,{childList:true})
})()
