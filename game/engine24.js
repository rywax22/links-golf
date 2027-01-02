function install24(html,player){html=html.replace("<head>","<head>"+window.boot115);if(!html.includes("identity.js"))html=html.replace("<title>",window.boot115+"<title>")
 const i=html.indexOf('const id='),j=html.lastIndexOf('const proKey='),k=html.lastIndexOf('const $=k=>')
 if(i<0||j<i||k<j)throw Error('Course version mismatch')
 let h=html.slice(0,i),g=html.slice(k)
 const place45=decodeURIComponent(location.pathname||'').split('/').pop().replace('.html','')
 const ambience45={"Pacific Heights Club":"pines","Harbour Point Links":"coast","Quail Ridge Club":"woods","Brookfield Village":"woods","River Heights":"lake",'Citrus Bay':'lake','Aron Valley Club':'woods','Cavern Valley':'woods','Old Harbour Links':'coast','Dune Hills':'woods','Cypress Beach':'coast','Magnolia National':'pines','Eastern Lake':'lake','Desert Ridge':'desert','Marsh Landing':'marsh'}[place45]||'woods'
 h=h.replace('<script>', '<script src="contact45.js"></script><script src="'+ambience45+'45.js"></script><script src="venue45.js"></script><script>')
 g=g.replace('function hitSound(){',`function shortGame45(){return club===13||style==='Chip'||style==='Bump'}
 function hitSound(){
 if(shortGame45()&&window.short45?.(club===13,power)){
  if(lie==='Sand')sound(0,.22,.016,true)
  return
 }`)
 .replace('if(club!==13)sound(0,.27,.038,true)','if(!shortGame45())sound(0,.27,.038,true)')
 .replace('sound(156,.14,.09)','sound(156,.14,shortGame45()?.012:.09)')
 .replace('sound(486,.16,.092);sound(0,.1,.063,true)','sound(486,.12,.025);sound(0,.08,.014,true)')
 .replace('sound(770,.4,.14);sound(1130,.6,.085)','sound(770,.4,.023);sound(1130,.6,.014)')
 .replace("shot.result==='Water'?.18:.09","shot.result==='Water'?.18:shortGame45()?.015:.09")
 .replace('[1,.91,.74,.42][i]','(shortGame45()?.09:[1,.91,.74,.42][i])')
 h=h.replace('async function load(i,url){',texture35.toString()+'\nasync function load(i,url){').replace('await pic.decode()','await pic.decode();texture35(i,pic)').replace('await texel.decode()','await texel.decode();if(!layer)texture35(4,texel)')
 g=[pearl35,surface35,icon35,pad35,shot36].map(f=>f.toString()).join('\n')+'\n'+g
 // Keep a conservative candidate list for each 48 m cell. Depth passes
 // have their own origin. Preserve instance order and exact distance tests.
 h=h.replace('function drawProps(depth,inLake){',`function candidates151(o,key,reach,depth){
  const slot=depth?'shadow151':'view151',x=Math.floor(key[0]/48),z=Math.floor(key[2]/48)
  let list=o[slot]
  if(list&&list.x===x&&list.z===z&&list.reach===reach)return list
  if(!list)list=o[slot]={ids:new Uint32Array(o.M.length/12)}
  list.x=x;list.z=z;list.reach=reach;list.n=0
  const limit=(reach+34)**2
  for(let i=0;i<o.M.length;i+=12){
   const dx=o.M[i+3]-(x*48+24),dz=o.M[i+11]-(z*48+24)
   if(dx*dx+dz*dz<=limit)list.ids[list.n++]=i
  }
  return list
 }
 function drawProps(depth,inLake){`)
 if(h.includes('function candidates151(')){
  h=h.replace(/let key=depth\?sc:origin,j=0\s+for\(let i=0;i<M.length;i\+=12\)\{/, `let key=depth?sc:origin,j=0
   const subset=M.length>=3072?candidates151(o,key,reach,depth):null
   const count=subset?subset.n:M.length/12
   for(let row=0;row<count;row++){
    const i=subset?subset.ids[row]:row*12`)
 }
 // The legacy WebGL courses already tile terrain and trees in prepare21.
 // Keep the atlas seed and the original order of every surviving plant.
 if(h.includes('function prepare21(')){
 h=h.replace('for(let t=0;t<6;t++)visibleBeds',`if(fr21&&!inside21(botanical[k],botanical[k+1],botanical[k+2],2.2*Math.abs(botanical[k+3])+.1))continue
   for(let t=0;t<6;t++)visibleBeds`)
 .replace('let lastGrass=null,clumps=0','let lastGrass=null,clumps=0,blocks79=[]')
 .replace('patching=false;clumps=items.length/7;',`patching=false;clumps=items.length/7;blocks79=[]
 // Consecutive row segments retain their original instance numbers in the shader.
 for(let j=0;j<clumps;){
   let end=j+1,lo=items[7*j+1],hi=lo
   while(end<clumps&&items[7*end]===items[7*j]&&items[7*end+2]-items[7*j+2]<3.9){
    lo=Math.min(lo,items[7*end+1]);hi=Math.max(hi,items[7*end+1]);end++
   }
   const z0=items[7*j+2],z1=items[7*(end-1)+2]
   blocks79.push([j,end,items[7*j],(lo+hi)/2,(z0+z1)/2,.4+Math.hypot(z1-z0,hi-lo)/2])
   j=end
 }`)
 .replace('uint(gl_InstanceID)*1664525u','uint(gl_InstanceID+base79)*1664525u')
 .replace('float random1(uint i)', 'uniform highp int base79;float random1(uint i)')
 .replace('gl.drawArraysInstanced(gl.TRIANGLES,0,3*32,clumps);',`
 gl.bindBuffer(gl.ARRAY_BUFFER,stems)
 let first79=-1,end79=0
 function emit79(){
  if(first79<0)return
  iv('base79',first79)
  for(let i=0;i<2;i++)gl.vertexAttribPointer(i,4-i,gl.FLOAT,false,28,first79*28+i*16)
  gl.drawArraysInstanced(gl.TRIANGLES,0,96,end79-first79)
  first79=-1
 }
 for(const [a,b,x,y,z,r] of blocks79){
  if(fr21&&!inside21(x,y,z,r)){emit79();continue}
  if(first79<0)first79=a
  end79=b
 }
 emit79();`)
 // Maryland's grass uses gl_VertexID. Retain the exact vertex IDs with multiDrawArrays.
 .replace('gl.drawArrays(gl.TRIANGLES,0,3*550*550)',`
 if(!multi21||!fr21)gl.drawArrays(gl.TRIANGLES,0,3*550*550)
 else{
  const x0=Math.floor((eyePos[0]+dir[0]*9)/.081)-275,z0=Math.floor((eyePos[2]+dir[2]*9)/.081)-275
  let count=0
  for(let z=0;z<550;z+=25){
   let ranges=[]
   for(let x=0;x<550;x+=25){
    const X=(x0+x+12.5)*.081,Z=(z0+z+12.5)*.081
    const i=Math.floor((X+600)/2),j=Math.floor((722-Z)/2)
    let lo=Infinity,hi=-Infinity
    for(let a=i-2;a<=i+2;a++)for(let b=j-2;b<=j+2;b++){
     const y=a<0||a>=601||b<0||b>=697?0:heights[b*601+a]
     lo=Math.min(lo,y);hi=Math.max(hi,y)
    }
    if(!inside21(X,(hi+lo)/2,Z,2.55+.5*(hi-lo)))continue
    if(ranges.length&&ranges.at(-1)[1]===x)ranges.at(-1)[1]+=25
    else ranges.push([x,x+25])
   }
   for(let row=z;row<z+25;row++)for(const [a,b] of ranges){
    grassStart79[count]=3*(row*550+a);grassCount79[count++]=3*(b-a)
   }
  }
  if(count)multi21.multiDrawArraysWEBGL(gl.TRIANGLES,grassStart79,0,grassCount79,0,count)
 }`)
 .replace('function runGrass(', 'const grassStart79=new Int32Array(12100),grassCount79=new Int32Array(12100);function runGrass(')
 // Reuse the full-resolution static depth attachment when only the pin changes.
 .replace('let lastPin=',`let pinDirty79=true
 const static79=gl.createFramebuffer(),depth79=gl.createRenderbuffer()
 gl.bindFramebuffer(gl.FRAMEBUFFER,static79);gl.bindRenderbuffer(gl.RENDERBUFFER,depth79)
 gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,size,size)
 gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,depth79)
 gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)
 const cached79=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 let lastPin=`)
 .replace("lastPin=key;shadowKey=''","lastPin=key;pinDirty79=true;if(!cached79)shadowKey=''")
 .replace('gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,size,size);gl.clear(gl.DEPTH_BUFFER_BIT);use(shadow);sunParams();scene(true);gl.bindFramebuffer(gl.FRAMEBUFFER,null)',`
   if(window.airborne147){
    // During the chase the flag is fixed. Write depth directly, with
    // no full-size depth blit. Rebuild the reusable map at touchdown.
    gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,size,size)
    gl.clear(gl.DEPTH_BUFFER_BIT);use(shadow);sunParams();scene(true)
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);pinDirty79=false;direct150=true
   }else{
   gl.bindFramebuffer(gl.FRAMEBUFFER,cached79?static79:fb);gl.viewport(0,0,size,size)
   gl.clear(gl.DEPTH_BUFFER_BIT);use(shadow);sunParams()
   const markers79=cached79?parts.splice(-3):[]
   // The original scene skips the final (ball) part in its depth pass.
   if(cached79)parts.push(markers79[2])
   scene(true)
   if(cached79){parts.pop();parts.push(...markers79)}
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);pinDirty79=true
   }
  }
  if(cached79&&pinDirty79){
   gl.bindFramebuffer(gl.READ_FRAMEBUFFER,static79);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,fb)
   gl.blitFramebuffer(0,0,size,size,0,0,size,size,gl.DEPTH_BUFFER_BIT,gl.NEAREST)
   gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,size,size);use(shadow);sunParams()
   for(const o of parts.slice(-3,-1))if(o.n){iv('mode',o.kind);gl.bindVertexArray(o.vao);submit21(o,true)}
   gl.bindFramebuffer(gl.FRAMEBUFFER,null);pinDirty79=false`)
 // Compile the swing compositor with the rest of the scene programs.
 const start79=g.indexOf(' if(!static23){'),end79=g.indexOf(' const c=static23,key=',start79)
 if(start79>=0&&end79>start79&&g.includes('view=await createCourseView(canvas,assets);')){
  const startup=g.slice(start79,end79)
  g=g.slice(0,start79)+g.slice(end79)
  g=g.replace('view=await createCourseView(canvas,assets);',"view=await createCourseView(canvas,assets);{const gl=canvas.getContext('webgl2');"+startup+"}")
 }
 }
 // Meshes with authored tile ranges must retain their original index offsets.
 if(h.includes('if(!o.tiles){submit21'))h=h.replace('if(!prepare21(vao,p))upload','if(m.extras?.tiles||!prepare21(vao,p))upload')
 h=h.replace('function draw(time){','let direct150=false,reflection24="";function draw(time){if(direct150&&!window.airborne147){shadowKey="";direct150=false}').replace('for(let mirror=lake?1:0;',`const reflectKey=[eyePos,dir,field,typeof lakeY==='undefined'?0:lakeY,dusk,showPin,pin,hide].join('/')
 const updateLake=lake&&reflection24!==reflectKey
 if(updateLake)reflection24=reflectKey
 for(let mirror=updateLake?1:0;`)
 g=g.replace("phase!=='swing'||scouting","!['power','contact','swing','flight'].includes(phase)||scouting")
 .replace('args.golden,args.ballCenter','args.golden,args.hole,args.day,args.flagVisible')
 .replace('if(refresh)view.render(args)','if(refresh)view.render({...args,ballCenter:add(args.ballCenter,up,-4)})')
 .replace('gl.bindTexture(gl.TEXTURE_2D,c.previous)','gl.bindTexture(gl.TEXTURE_2D,c.previous);return true')
 .replace(' course23({eye',' const cached24=course23({eye')
 .replace('}else if(going){\n let a=lim((time-',` }else if(going&&put){
 if(time>.49&&d>5){
   eye=add(add(ball,f,-2.6),up,2.7+min(4,d*.09))
   target=blend(ball,pin,.34);fov=57;show=false
 }
 }else if(going){
 let a=lim((time-`)
 .replace("if(going&&shot.result==='Holed'){","if(going&&!put&&shot.result==='Holed'){")
 .replace('if(!scouting&&!going){','if(!scouting&&(!going||!put&&time<.57)){')
 .replace('let guides=put',`if(cached24&&(going||!put))ball24(going?p:add(p,up,teeLift()),going,t)
 let guides=put`)
 .replace('if(guides)ctx.clearRect(0,0,w,h)','if(guides)ctx.clearRect(0,0,w,h);if(cached24&&put&&!going)ball24(p,false,0)')
 .replace('if(z>3.5&&t<shot.drop','if(!cached24&&z>3.5&&t<shot.drop')
 .replace('function course23',ball24.toString()+'\nfunction course23')
 .replace(" $('status').innerHTML='<small>'"," const status24='<small>'").replace("fmt(dist(ball,p))+'</b>'","fmt(dist(ball,p))+'</b>';if(status24!==shot.status24){const el=$('status'),k=status24.indexOf('<b>');if(shot.status24&&el.lastElementChild?.tagName==='B'&&shot.status24.slice(0,k)===status24.slice(0,k))el.lastElementChild.textContent=status24.slice(k+3,-4);else el.innerHTML=status24;shot.status24=status24}")
 const begin=g.indexOf(" }else if(going){\n let a=lim((time-")
 const end=g.indexOf(' if(!scouting&&(!going',begin)
 const zoom=g.indexOf(" if(going&&!put&&shot.result==='Holed')",end)
 const cameraStart=g.indexOf(' cam=camera(eye,target,fov)',zoom)
 if(begin<0||end<begin||zoom<end||cameraStart<zoom)throw Error('Unexpected camera script')
 g=g.slice(0,begin)+` }else if(going&&time>=1.03){
   const frame=chase31(t,p,f,r,eye,target,fov)
   eye=frame.eye;target=frame.target;fov=frame.fov;show=false
 }
 `+g.slice(end,zoom).replace('time<.57','time<1.03')+g.slice(cameraStart)
 g=g.replace('put?.44:.81','put?.44:1.03')
 .replace('p=shot.track[t|0]', 'p=blend(shot.track[t|0],shot.track[min(shot.track.length-1,(t|0)+1)],t-(t|0))')
 .replace('cam=camera(eye,target,fov)',`cam=camera(eye,target,fov)
 if(going&&!put&&time>=1.03)canvas.style.transform=''
 else if(!put&&!scouting&&(going||phase==='power'||phase==='contact'||phase==='swing')){
   // Overscan the address shot so a high launch can be followed without
   // moving the camera away from the player's finish or rendering again.
   const extra=club>=8?.80:.53
   const base=1+extra
   fov=360/PI*Math.atan(base*Math.tan(fov*PI/360))
   cam=camera(eye,target,fov)
   const a=going?lim(time/.98):0,ease=a*a*(3-2*a)
   const k=base-extra*ease*.82
   const y=h*(k-1)*ease*.46
   if(going){shot.launchEye151=eye;shot.launchLook151=target}
   cam.crop27={x:0,y,k}
   canvas.style.transform='translate3d(0,'+y+'px,0) scale('+k+')'
 }
 else if(canvas.style.transform)canvas.style.transform=''`)
 .replace('function project(p){',`function project(p){
   const q=raw27(p)
   if(cam.crop27){
    const {x,y,k}=cam.crop27
    q[0]=innerWidth*.5+(q[0]-innerWidth*.5)*k+x
    q[1]=innerHeight*.5+(q[1]-innerHeight*.5)*k+y
   }
   return q
 }
 function raw27(p){`)
 .replace('touring=true', "canvas.style.transform='';touring=true")
 g=g.replace("dpr:min(devicePixelRatio,(going||phase==='swing'?1250:1820)/w)", "dpr:!put&&!scouting&&(going||phase==='swing'||phase==='power'||phase==='contact')?min(1320/w,devicePixelRatio):min(devicePixelRatio,(going||phase==='swing'?1250:1820)/w)")
 g=g.replace("if(going){turf();impacts()}","if(going){turf();impacts();if(!put)track30(p,t)}")
 .replace(/if\(!put&&t<shot.drop-12\)\{[^}]*\}/,'')

 .replace("function ui(){","function ui(){controls30();")
 .replace("txt('step',accuracy","$('meter').dataset.stage=phase;txt('step',accuracy")
 g=g.replace(/if\(shot.result==='Holed'\)\{\s*const slowStart=[^}]*\}/,'')
 .replace('view.render(args);return}', 'view.render({...args,ballCenter:add(args.ballCenter,up,-4)});return true}')
 g=controls30.toString()+'\n'+track30.toString()+'\n'+chase31.toString()+'\n'+g
 .replace('function course23(args){',`function course23(args){
 if(phase==='flight'&&club!==13&&time>=1.03&&!tv154.replay&&clockShot()<shot.track.length-1){
   if(static23)static23.key=''
   view.render({...args,ballCenter:null})
   return true
 }`)
 .replace('let refresh=c.key!==key',`let refresh=c.key!==key
 // Leave the prior canvas image on screen while the separate overlay animates.
 const overlayOnly=phase==='flight'&&!tv154.replay&&(club===13?time>=.49:time>=1.03)
 if(club!==13&&!refresh&&overlayOnly&&c.clean26)return true
 c.clean26=overlayOnly`)
 .replace('const [pace23,miss23]=strike23','const [pace23,miss23,contact47]=strike23')
 .replace('shot=path(pace23,miss23)','shot=path(pace23,miss23,contact47);shot.contact47=contact47;stamp=performance.now()')
 .replace("phase='flight';time=0;hitSound();","phase='flight';time=0;hitSound();if(shot.contact47)notice(shot.contact47);")
 .replace("notice((hit?", "notice((shot.contact47?shot.contact47+' · ':'')+(hit?")
 .replace("notice(result+' · One penalty", "notice((shot.contact47?shot.contact47+' · ':'')+result+' · One penalty")
 .replace("$('meter').dataset.stage=phase;", "$('meter').dataset.stage=phase;$('meter').classList.toggle('miss47',club!==13);")
 if(new URLSearchParams(location.search).has('career')){
   h=h.replace('<script>', '<link rel="stylesheet" href="tour.css"><script src="field.js"></script><script src="tour.js?v=160"></script><script>')
   g=careerPatch28(g)
 }
 if(place45==='Magnolia National')h=h.replace('<style>', '<link rel="preload" as="image" href="covers/0955805bd9.jpg"><link rel="preload" as="image" href="014.png"><style>')
 h=h.replace('<style>', '<link rel="stylesheet" href="broadcast.css"><style>')
 g=lie34.toString()+"\n"+broadcast29(g).replace("map();bug29()","map();bug29();lie34()")
 .replace("aim+=a;map();render()", "aim+=a;$('arrow').style.transform='rotate('+(windDir-aim)+'rad)';map();render()")
 .replace('3.8+3.2*sin','4.75+3.95*sin')
 .replace('drive?.79:.91','drive?.75:.865')
 .replace('put?1.34:drive?1.88:1.61','put?1.46:drive?2.04:1.78')
 .replace('put?.19:drive?.47:.285','put?.215:drive?.53:.322')
 .replace('put?.09:drive?.34:.21','put?.115:drive?.40:.255')
 .replace('?.278:club===13?.627:.49','?.307:club===13?.691:.535')
 .replace('?.505:club===13?1.04:.825','?.558:club===13?1.15:.899')
 .replace("phase='power';time=0;", "phase='power';$('bag').classList.remove('open31');$('tune31').setAttribute('aria-expanded','false');time=0;")
 g=g.replace(/function strike23[(][^]*?\n}/,strike39.toString().replace('strike39','strike23'))
 .replace("if(assets[key])terrain(assets[key])","if(assets[key])terrain(assets[key]);if(id==='Pebble'&&assets.coast)terrain(assets.coast,true)")
 .replace(/function motion\(\)\{[^]*?\n\}/,"function motion(){\n const [a,b,c]=swingTiming(),short=club===13||style==='Chip'||style==='Bump'\n if(phase==='swing'){\n  const q=lim((time-a)/b),t=lim(time/a)\n  return time<a?-.5+.5*cos(PI*(t+.09*t*(1-t))):-cos((q-(short?0:.16)*q*q*(1-q))*PI/2)\n }\n const f=lim(time/c)\n if(short)return sin(f*PI/2)\n // Match impact velocity, then slow to a high finish and settle gently.\n const r=lim(c*PI*.58/b,2,5.8),settle=lim((f-.73)/.27)\n return 1-(1-f)**3*(1+(3-r)*f+(r-3)**2*.5*f*f)-.022*settle*settle*(3-2*settle)\n}")
 .replace("style==='Chip'?.68","style==='Chip'?.76")
 return h+pebble39(html.slice(i,j))
 .replace('let bounce=0','let check103=0;let bounce=0')
 .replace(/let damp=result==='Sand'[^]*?vy\*=-damp\*\(low\?\.23:\.43\)/,landing103.toString().split('{').slice(1).join('{').trim().slice(0,-1))+player+'\n'+analyze37(g)
}
function ball24(p,going,t){
 const made=going&&shot.result==='Holed'
 if(going&&((shot.result==='Water'&&t>=shot.drop-1)||(made&&t>=shot.drop+12)))return
 const [x,y,z]=project(p)
 if(z<=.02)return
 const r=max(club===13||lie==="Green"?.35:going?3.1:3.3,(cam.crop27?.k||1)*.010675*innerHeight/(z*Math.tan(cam.fov*PI/360)))
 ctx.save()
 if(!going&&club===0&&lie==='Tee'){
  const foot=project(add(ball,up,-R)),bottom=max(foot[1],y+2.15*r)
  ctx.fillStyle='rgba(16,33,12,.4)';ctx.beginPath();ctx.ellipse(x+r*.5,bottom,r*1.1,r*.29,0,0,7);ctx.fill()
  ctx.fillStyle='#fff3d6';ctx.beginPath();ctx.moveTo(x-.62*r,y+.73*r);ctx.lineTo(x+.62*r,y+.73*r)
  ctx.lineTo(x+.22*r,y+1.25*r);ctx.lineTo(x+.15*r,bottom);ctx.lineTo(x-.15*r,bottom);ctx.lineTo(x-.22*r,y+1.25*r);ctx.fill()
 }else if(made&&t>=shot.drop-1){
 const [,cy]=project(pin)
 ctx.beginPath();ctx.rect(0,0,innerWidth,cy+r*.65);ctx.clip()
 }else if(!going||club===13||p[1]-height(p[0],p[2])<.07){
 ctx.fillStyle='rgba(22,26,11,.50)';ctx.beginPath();ctx.ellipse(x+r*.26,y+r*.88,r*1.11,r*.42,0,0,7);ctx.fill()
 }
 const light=ctx.createRadialGradient(x-r*.32,y-r*.48,0,x,y,r)
 light.addColorStop(0,'#ffffff');light.addColorStop(.45,'#fffef8');light.addColorStop(.81,'#d2d8d8');light.addColorStop(.96,'#909e9f');light.addColorStop(1,'#bcc5bc')
 ctx.fillStyle=light;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.clip()
 ctx.shadowBlur=0
 const spin=going?dist(ball,p)/.02135:0
 if(r>=5){
  for(let j=-4;j<=4;j++){
   const v=j/5,lat=Math.sqrt(1-v*v)
   for(let i=0;i<23;i++){
    const a=(i+(j%2)*.5)*2*PI/23+spin,s=sin(a)*lat,z=cos(a)*lat
    if(z<.15)continue
    const u=x+v*r,w=y+s*r
    ctx.fillStyle='rgba(55,72,87,.21)';ctx.beginPath();ctx.ellipse(u,w,r*.075,r*.075*z,0,0,7);ctx.fill()
    ctx.fillStyle='rgba(255,255,255,.52)';ctx.fillRect(u,w+r*.045,r*.07,r*.04)
   }
  }
 }
 ctx.restore()
}
// Advance the camera in course coordinates on every airborne frame.
function chase31(t,p,f,r,origin,look,fov){
 const path=shot.track,last=path.length-1,air=shot.air||last
 function ease(q){q=lim(q);return q*q*(3-2*q)}
 // Spread the catch-up over more frames on long carries.
 const enter=ease((time-1.03)/mix(.88,1.52,lim((air-320)/260)))
 const fall=ease((t-air+155)/171)
 const carry=dist(ball,path[air])
 const far=lim(5+carry*.083,7,22)
 const back=mix(far,lim(5+carry*.037,6,14),fall)
 const high=mix(back*.26,back*.53,fall)
 const follow=add(add(add(p,f,-back),r,mix(1.4,.57,fall)),up,high)
 // Ease off the ball's vertical bounce as it runs out.
 const groundEnd=path[air][1]
 follow[1]=mix(follow[1],groundEnd+high,.65*fall)
 const eye=blend(shot.launchEye151||origin,follow,enter)
 const groundY=height(eye[0],eye[2])
 if(Number.isFinite(groundY))eye[1]=max(eye[1],groundY+1.55)
 const aimAt=add(p,f,mix(1.3,.65,fall))
 if(dist(p,pin)<15){
   const bias=fall*.22*lim(1-dist(p,pin)/15)
   for(let i=0;i<3;i++)aimAt[i]=mix(aimAt[i],pin[i],bias)
 }
 const base=club>=8?1.8:1.53
 const scale=1+(base-1)*.18
 const tan=Math.tan(fov*PI/360)*base/scale
 const startDir=unit(sub(shot.launchLook151||look,shot.launchEye151||origin))
 const lift=unit(cross(cross(startDir,up),startDir))
 const start=unit(add(startDir,lift,.92*(scale-1)*tan))
 const dir=unit(blend(start,unit(sub(aimAt,eye)),ease((time-1.03)/.5)))
 const target=add(eye,dir,back)
 const angle=mix(Math.atan(tan)*360/PI,mix(45,39,fall),enter)
 return {eye,target,fov:angle}
}
function track30(p,t){
 const pts=shot.track,air=shot.air||pts.length-1
 const end=Math.min(t|0,air),fade=lim(1-(clockShot()-air)/30)
 if(fade>0&&end>1){
  ctx.save()
  ctx.lineCap='round'
  const start=Math.max(0,end-Math.round(mix(135,32,lim((time-1.03)/.48))))
  const tail=[]
  for(let k=start+(3-start%3)%3;k<=end;k+=3){if(dot(cam.f,sub(pts[k],cam.eye))>1)tail.push(pts[k])}
  if(t<=air)tail.push(p)
  if(tail.length>1){
   ctx.globalAlpha=fade
   line(tail,'rgba(0,31,58,.38)',4)
   const a=project(tail[0]),b=project(tail.at(-1))
   const grad=ctx.createLinearGradient(a[0],a[1],b[0],b[1])
   grad.addColorStop(0,'#ffcf6855');grad.addColorStop(.6,'#ffdc86');grad.addColorStop(1,'white')
   line(tail,grad,2.5)
  }
  ctx.restore()
 }
 const d=sub(p,tee.xyz),angle30=angle(tee.xyz,pin),scale=215/dist(tee.xyz,pin)
 const marker=$('end23')
 marker.setAttribute('cx',lim(56+dot(right(angle30),d)*scale,5,107))
 marker.setAttribute('cy',lim(235-dot(forward(angle30),d)*scale,5,249))
}
function controls30(){
 const picker=$('club')
 if(!$('tune31')){
  const dock=$('bag').parentNode
  dock.id='dock33'
  dock.appendChild($('tools'))
  $('arrow').innerHTML='<svg viewBox="0 0 44 44" width="44" height="44" fill="none" aria-hidden="true"><circle cx="22" cy="22" r="19" stroke="white" stroke-opacity=".58" stroke-width="1.5" stroke-dasharray="1.5 3.47"/><path d="M22 3L31 33L22 27L13 33Z" fill="#fff"/><path d="M22 3L22 27L13 33Z" fill="#8de0ff"/></svg>'
  $('wind').title='Wind direction relative to your aim'
  $('meter').insertAdjacentHTML('afterbegin','<div class="ticks33"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div>')

  const tune=document.createElement('button')
  tune.id='tune31';tune.title='Shot type and shape'
  $('bag').append(tune)
  tune.onclick=()=>{
   if(phase!=='ready')return
   const open=$('bag').classList.toggle('open31')
   tune.setAttribute('aria-expanded',String(open))
  }
  curve.addEventListener('input',()=>{$('shape31').textContent=$('shapeText').textContent})
  $('shapeText').addEventListener('click',()=>{$('shape31').textContent=$('shapeText').textContent})
 }
 $('bag').classList.remove('open31')
 const tune=$('tune31')
 tune.setAttribute('aria-expanded','false')
 tune.hidden=club===13
 tune.innerHTML='<span>'+(style==='Full'?'Full swing':style==='Bump'?'Bump & run':style)+'</span><span id="shape31">'+(curveScale()?(abs(shape)<.005?'Straight':round(abs(shape)*100)+'% '+(shape<0?'draw':'fade')):'')+'</span>'

 picker.tabIndex=0;picker.role='button';picker.title='Choose a club'
 picker.onclick=()=>{
  if(phase!=='ready'||lie==='Green')return
  modal('<small>Golf bag　 /　 Stock carry</small><h2>Choose a club</h2><div class="clubs30">'+clubs.map(([name,yds],i)=>'<button aria-pressed="'+(i===club)+'">'+icon35(i)+name+'<span>'+(yds?yds+' yd':'Roll')+'</span></button>').join('')+'</div>')
  dialog.querySelectorAll('.clubs30 button').forEach((b,i)=>b.onclick=()=>{dialog.close();changeClub(i-club)})
 }
 picker.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.stopPropagation();e.preventDefault();picker.click()}}
 $('scout').setAttribute('aria-pressed',String(scouting))
 $('scout').title='Scout the hole (S)'
 $('card').title='Scorecard (C)'
 $('card').textContent='Scorecard'
 $('strip').title='Scout the hole (S)'
}
function lie34(){
 if(!$('lie34')){
  const box=document.createElement('section')
  box.id='lie34'
  box.innerHTML='<canvas width="240" height="240" id="orb34" tabindex="0" role="slider" aria-label="Drag left for fade, right for draw" aria-valuemin="-100" aria-valuemax="100"></canvas><div id="distance34"></div><div id="clubs34"></div><button id="type34" aria-expanded="false"></button><div id="list34" hidden></div>'
  $('hud').append(box)
  $('distance34').append($('lie'),$('yards'))
  $('clubs34').append($('prev'),$('club'),$('next'))
  box.append($('card'),$('scout'))
  $('type34').onclick=()=>{
   if(phase!=='ready')return
   const list=$('list34')
   list.hidden=!list.hidden
   $('type34').setAttribute('aria-expanded',String(!list.hidden))
   list.replaceChildren()
   for(const opt of $('style').options){
    const b=document.createElement('button')
    b.textContent=opt.text;b.setAttribute('aria-pressed',String(opt.selected))
    b.onclick=()=>{list.hidden=true;$('style').value=opt.value;$('style').dispatchEvent(new Event('change'))}
    list.append(b)
   }
  }
  document.addEventListener('pointerdown',ev=>{if(!box.contains(ev.target))$('list34').hidden=true})
  const orb=$('orb34')
  function set(value){
   if(phase!=='ready'||!curveScale())return
   shape=value===0?stock137():Math.sign(value)*lim(abs(value),.09,1)
   plan(false)
   curveUI();map();lie34();render()
  }
  function drag34(ev){if(phase!=='ready'||!curveScale())return;const b=orb.getBoundingClientRect();trajectory137=lim((b.top+b.height*.48-ev.clientY)/(b.height*.30),-1,1);set((b.left+b.width/2-ev.clientX)/(b.width*.29))}
  orb.onpointerdown=ev=>{orb.setPointerCapture(ev.pointerId);drag34(ev)}
  orb.onpointerup=drag34;orb.onpointermove=ev=>{if(orb.hasPointerCapture(ev.pointerId))drag34(ev)}
  orb.onkeydown=ev=>{if(['ArrowLeft','ArrowRight','Home'].includes(ev.key)){ev.preventDefault();ev.stopPropagation();set(ev.key==='Home'?0:shape+(ev.key==='ArrowLeft'?.1:-.1))}}
  orb.ondblclick=()=>{trajectory137=0;set(0)}
  orb.style.touchAction='none'
  orb.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();trajectory137=lim(trajectory137+(e.key==='ArrowUp'?.1:-.1),-1,1);set(shape)}})
 }
 $('list34').hidden=true
 $('clubs34').querySelectorAll('svg').forEach(el=>el.remove())
 $('clubs34').insertAdjacentHTML('afterbegin',icon35(club))
 $('clubs34').insertAdjacentHTML('beforeend',pad35(false))
 $('type34').setAttribute('aria-expanded','false')
 $('type34').disabled=club===13
 $('type34').textContent=style==='Full'&&lie==='Tee'?'Tee shot':$('style').selectedOptions[0]?.text||style
 $('type34').classList.toggle('long35',$('type34').textContent.length>8)
 $('type34').insertAdjacentHTML('afterbegin',shot36(style==='Full'?$('type34').textContent:style+' '+$('type34').textContent))

 $('type34').insertAdjacentHTML('beforeend',pad35(true))
 $('type34').onclick=ev=>{
  const rect=ev.currentTarget.getBoundingClientRect()
  const x=(ev.clientX-rect.left)/rect.width
  cycle35(x>.74&&x<.87?-1:1)
 }
 function cycle35(step){
  if(phase!=='ready'||club===13)return
  const s=$('style');s.selectedIndex=(s.selectedIndex+step+s.options.length)%s.options.length
  s.dispatchEvent(new Event('change'))
 }
 $('type34').oncontextmenu=ev=>{ev.preventDefault();cycle35(-1)}
 $('scout').textContent=scouting?'Return':'Analyze'
 $('lie').textContent=lie==='Tee'?'Tee Box':lie==='Sand'?'Bunker':lie
 if(club!==13)$('yards').innerHTML=round(capacity(club)/yd)+' <span>YDS</span>';const orb=$('orb34'),c=orb.getContext('2d'),tee=lie==='Tee',sand=lie==='Sand',rough=/rough|straw|native/i.test(lie)
 const slope=right(aim),a=add(ball,slope,.4),b=add(ball,slope,-.4)
 const tilt=lim((height(b[0],b[2])-height(a[0],a[2]))/.8,-.35,.35)||0
 const cy=tee?106:rough?136:118,R=77
 c.clearRect(0,0,240,240)
 function disk(x,y,r,fill){c.fillStyle=fill;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 surface35(c,tee,sand,rough,cy,R,tilt)
 orb.setAttribute('aria-valuenow',round(-shape*100));orb.setAttribute('aria-valuetext',$('shapeText').textContent)
 orb.style.cursor=curveScale()?'ew-resize':'default'
 orb.title=curveScale()?'Left / right for curve · Up / down for flight · Double-click to reset':$('lie').textContent
 if(curveScale()){
  const x=120-shape*69
  c.strokeStyle='#ffffff35';c.lineWidth=3;c.beginPath();c.moveTo(50,cy);c.lineTo(190,cy);c.stroke()
  const y137=cy-trajectory137*52
  c.beginPath();c.moveTo(120,cy-50);c.lineTo(120,cy+50);c.stroke()
  disk(x,y137,10,'#fafafa');disk(x,y137,7,'#143147');disk(x,y137,3,'#ffdc86')
  c.fillStyle='white';c.font='bold 23px Arial';c.textAlign='center';c.fillText(abs(trajectory137)<.06?'MID':(trajectory137>0?'HIGH ':'LOW ')+round(abs(trajectory137)*100),120,24)
  if(shape){c.fillStyle='#07191fd9';c.fillRect(0,194,240,46);c.fillStyle='white';c.font='600 27px Barlow,Arial';c.textAlign='center';c.fillText($('shapeText').textContent.toUpperCase(),120,226)}
 }
}
function analyze37(g){
 return g.replace('function scout(){', 'let zoom37=3,hold38=null,frame38=null;\n'+panel37.toString()+'\nfunction scout(){')
 .replace("club=10;style='Chip'","club=12;style='Chip'")
 .replace("style=e.target.value;e.target.blur()", "style=e.target.value;if(style==='Chip')club=12;e.target.blur()")
 .replace("club=lim(club+d,0,13)", "const next38=lim(club+d,0,13);if(scouting){if(next38===club)return;style=next38===13?'Putt':'Full';shape=0;hold38=null}club=next38")
 .replace("canvas.onpointermove=e=>{if(drag!=null)", "canvas.onpointermove=e=>{if(scouting&&drag!=null){if(hypot(e.clientX-press[0],e.clientY-press[1])>=3){if(club!==13)hold38=frame38;pointAim(e.clientX,e.clientY)}return}if(drag!=null)")
 .replace(/canvas.onpointerup=e=>\{if\(phase==='ready'&&scouting[^\n]+/, "canvas.onpointerup=canvas.onpointercancel=()=>{drag=null;if(hold38){hold38=null;render()}}")
 .replace('canvas.onlostpointercapture=()=>drag=null','canvas.onlostpointercapture=canvas.onpointerup')
 .replace('scouting=!scouting;', 'scouting=!scouting;zoom37=3;')
 .replace('function ui(){','function ui(){panel37();')
 .replace('target=center;eye=add','span/=Math.max(1,zoom37/3);target=blend(center,pin,1-1/Math.max(1,zoom37/3));eye=add')
 .replace('add(center,forward(reference),-span*.09)','add(target,forward(reference),-span*.09)')
 .replace(/let delta=unit\(sub\(pin,ball\)\),wide=.*\n.*\n.*fov=56;show=false/, `const range37=capacity(club)*suggest**1.38
 const end37=add(add(ball,f,range37),r,shape*range37*shapeEnd105())
 target=ground(end37)
 if(!isFinite(target[1]))target=end37
 const span37=Math.max(6,(range37+14)*Math.max(1,h/w)/zoom37)
 eye=add(add(target,f,-span37*.54),up,span37);fov=53;show=false
 if(hold38){eye=hold38.eye;target=hold38.target}
 else frame38={eye,target}`)
 .replace("aim=angle(ball,a);ui();render()", "aim=angle(ball,a);if(club!==13){aim-=Math.atan(shape*shapeEnd105());suggest=lim((dist(ball,a)/capacity(club))**(1/1.38),.05,1)}ui();render()")

}

function panel37(){
 if(canvas.bound38)return
 canvas.bound38=true
 window.addEventListener('wheel',ev=>{
  if(!scouting||dialog.open||hold38)return
  ev.preventDefault()
  zoom37=lim(zoom37*Math.exp(-lim(ev.deltaY*.002,-.4,.4)),club===13?3:1,16)
  render()
 },{passive:false})
}

// A positive timing error sends the ball to the right of the aim line.
function strike39(raw,offset,ideal,put,drive){
 const chip=style==='Chip',edge=0
 const x=Math.max(0,(Math.min(1,Math.abs(offset))-edge)/(1-edge))
 const miss=Math.sign(offset)*x**(chip?.74:drive?.76:put?.89:.85)
 const base=Math.max(.01,Math.min(1,raw))
 if(put)return [Math.min(1,base*(1-.025*miss)),miss*.265,'']

 // Horizontal launch leans toward the face. Curvature follows face minus path.
 const pathDeg=dial89.path??0,face=dial89.deg??0
 const startDeg=pathDeg+(face-pathDeg)*(club<3?.85:club>=9?.72:.79)
 const diff=face-pathDeg
 const prefix=startDeg<-.35?'Pull':startDeg>.35?'Push':''
 const curve=Math.abs(diff)<.35?'':diff>0?(diff>5?'Slice':'Fade'):(diff< -5?'Hook':'Draw')
 const label=[prefix,curve].filter(Boolean).join(' ')||'Straight'
 const pace=base*(1-.0018*startDeg-.00037*Math.min(900,diff*diff))
 return [Math.min(1,pace),startDeg*Math.PI/180,label+' · Path '+pathDeg+'° · Face '+face+'°']
}
function rebound39(vx,vy,vz,normal){
 const v=[vx,vy,vz],incoming=dot(v,normal)
 if(incoming>=0)return null
 // Retain tangential speed, reverse the component into the stone.
 return add(mul(v,.84),normal,-1.66*incoming)
}
function pebble39(src){
 const split=src.indexOf('const bins=')
 if(split<0||!src.startsWith("const id='Pebble'"))return src
 return src.slice(0,split)+rebound39.toString()+'\n'+src.slice(split)
 .replace('function terrain(buffer){','function terrain(buffer,rocks=false){')
 .replace('for(let m of doc.meshes){',"for(let m of doc.meshes){if(rocks&&!/^(Granite|Offshore)$/.test(m.name))continue;")
 .replace('function sample(x,z){','function sample(x,z,face=false){let normal;')
 .replace('h=y;name=n','h=y;name=n;if(face){const dy=v[b+1]-v[a+1],dz=v[c+1]-v[a+1];normal=unit([(dz*w-dy*l)/det,1,(dy*k-dz*u)/det])}')
 .replace('return {h,name,paint}', 'return {h,name,paint,normal}')
 .replace("id==='Pebble'&&y<1.35","id==='Pebble'&&y<1.35&&!(y>.16&&/^(Granite|Offshore)$/.test(sample(x,z).name))")
 .replace('let bounce=0','let bounce=0,rocks39=0')
 .replace('if(n[1]<=y&&vy<0){',`if(n[1]<=y&&y>.16&&rocks39<8){
  const {name,normal}=sample(n[0],n[2],true)
  const stone=name==='Granite'||name==='Offshore'
  const cliff=normal&&normal[1]<.82&&y<40&&['Rough','Out'].includes(lieAt([n[0],y,n[2]]))
  if(normal&&(stone||cliff)){
   const out=rebound39(vx,vy,vz,normal)
   if(out&&hypot(...out)>1.6){
    if(!bounce){carry=dist(ball,n);air=i}
    rocks39++;bounce=1
    ;[vx,vy,vz]=out
    n[1]=Math.min(y,p[1]+.035)+.012
    p=add(n,normal,.035);track.push(p);peak=max(peak,p[1]-ball[1]);continue
   }
  }
 }
 if(n[1]<=y&&vy<0){`)
}

// Installed inside the round scope so all six venues share the same settings.
function progression41(){
 const count41=Math.max(1,Math.min(18,parseInt(localStorage.getItem('links.holes41'))||18))
 const stats41=(JSON.parse(localStorage.getItem('links.season.28')||'{}').stats||[65,65,65,65,65,65]).map(x=>(x-65)/34)
 function simulate42(n){
  const career=typeof event28!=='undefined'
  let seed=((career?event28.seed+event28.r*72183:roundData.seed*1234567)+Math.imul(n+1,0x9e3779b9))>>>0
  seed=Math.imul(seed^(seed>>>16),0x7feb352d);seed=Math.imul(seed^(seed>>>15),0x846ca68b);seed=(seed^(seed>>>16))>>>0
  const skill=stats41.reduce((a,b)=>a+b,0)/6,par=course.holes[n].par
  const form100=((Math.imul((career?event28.seed+event28.r:roundData.seed*1234567)|0,2654435761)>>>0)/4294967296-.5)*.115
  const u=seed/4294967296+skill*.079+form100+(par===5?.044:0)
  const score=u<.018?2:u<.178?1:u<.83?0:u<1.061?-1:-2
  roundData.scores[n]=par+score
  if(career)event28.field[0].holes[event28.r-1][n]=score
 }
 function prepare42(restore){
  roundData.limit41??=count41
  roundData.first42??=1
  if(!restore&&typeof event28!=='undefined'&&!event28.playoff){
   event28.startSeed42??=Math.floor(Math.random()*4294967296)
   const {first,size}=season28.plan42(event28.r,event28.startSeed42)
   roundData.n=roundData.first42=first
   roundData.limit41=size

  }
 }
 function reveal44(start,end,finishLabel,onFinish){
  phase='complete'
  const span=start+1===end?'Hole '+end:'Holes '+(start+1)+'–'+end
  modal('<small>'+venue29().file+' · '+span+'</small><h1 id="autoLabel" aria-live="polite">Simulating</h1><div id="autoPaper">'+sim80(start)+'</div><p id="simTotal">Round '+signed(scoreTotal())+'</p><button class="primary" id="autoSkip">Next score →</button><button class="secondary" id="pace44">Speed · 1×</button>',false)
  let n=start,timer,fast=false
  const step=$('autoSkip'),pace=$('pace44')
  function schedule(){
   clearTimeout(timer)
   timer=setTimeout(()=>{if(document.hidden)schedule();else tick()},fast?270:880)
  }
  function tick(){
   clearTimeout(timer)
   if(n>=end)return
   simulate42(n)
   const score=roundData.scores[n],par=course.holes[n].par
   const outcome=score===1?'Ace':({'-2':'Eagle','-1':'Birdie','0':'Par','1':'Bogey','2':'Double bogey'})[score-par]||signed(score-par)
   const paper=$('autoPaper')
   paper.innerHTML=sim80(n)
   n++
   $('autoLabel').textContent='Hole '+n+' · '+outcome+' ('+score+')'
   $('simTotal').textContent=(n===18?'Round complete':'Through '+n)+' · '+signed(scoreTotal())+'　 /　'+(n-start)+' of '+(end-start)+' auto-played'
   if(n<end){schedule();return}
   pace.remove()
   step.textContent=finishLabel
   step.onclick=onFinish()
  }
  pace.onclick=()=>{fast=!fast;pace.textContent=fast?'Speed · 3×':'Speed · 1×';schedule()}
  step.onclick=tick
  schedule()
 }
 function resolve41(){
  const career=typeof event28!=='undefined',from=roundData.n
  if(career)event28.field[0].holes[event28.r-1][from-1]=roundData.strokes-hole.par
  reveal44(from,18,career?'View results →':'Finish round →',()=>{
   roundData.n=18;roundData.strokes=roundData.scores[17];hole=course.holes[17]
   if(!career)return ()=>{dialog.close();begin()}
   season28.complete(event28);season28.save()
   return ()=>complete28('Round complete',true)
  })
 }
}
const baseInstall41=install24
install24=function(html,player){
 const game=baseInstall41(html,player),a=game.lastIndexOf('function done(')
 if(a<0)throw Error('Round controls unavailable')
 const start=game.indexOf('let end=',a)
 if(start<0)throw Error('Missing hole completion')
 return (game.slice(0,start)+`if(!practice&&roundData.mode==='round'&&n>=roundData.first42+roundData.limit41-1&&n<18&&!(typeof event28!=='undefined'&&event28.playoff))return resolve41()
 `+game.slice(start))
 .replace('function path(power,error){','function path(power,error,impact47){')
 .replace("if(style==='Knockdown')apex*=.66","if(style==='Knockdown')apex*=.66; if(impact47==='Hosel')apex*=.33;else if(impact47==='Chunk')apex*=.6")
 .replace('function capacity(i){',progression41.toString().split('{').slice(1).join('{').trim().slice(0,-1)+'\nfunction capacity(i){')
 .replace('return clubs[i][1]*yd*factor','return clubs[i][1]*yd*factor*(1+(i===13?0:i<3?.091:.047)*stats41[0])')
 .replace('function strike23(raw,offset,ideal,put,drive){',`function strike23(raw,offset,ideal,put,drive){
 const timing47=offset
 const factor100=lie!=='Rough'?1:typeof levels!=='undefined'&&levels?.grass96?.(ball[0],ball[2])>.04?1.78:1.34
 offset*=1.16*factor100
 raw=ideal+(raw-ideal)*(1+.55*(factor100-1))
 const finesse=put?stats41[4]:club>=9||style==='Bump'?stats41[3]:club>=3?stats41[2]:stats41[1]
 offset*=1-.27*finesse-.12*stats41[1]
 raw+=(ideal-raw)*(.19*finesse+(['Sand','Rough'].includes(lie)?.24*stats41[5]:0))
 if(['Sand','Rough'].includes(lie))offset*=1-.25*stats41[5]`)
 .replace(' setup(restore)\n',' prepare42(restore);setup(restore)\n')
 .replace('18 holes &nbsp; / &nbsp; Stroke play',"' + count41 + ' played · ' + (18-count41) + ' auto-played")
}

const installBefore89=install24
install24=function(html,player){
 return installBefore89(html,player)
 .replace('<script src="contact45.js">', /Cavern|Aron|Dune|Old%20Harbour|Old Harbour|Citrus%20Bay|Citrus Bay/.test(location.pathname)?['config','textures','paths','lips','rough','nature','terrain'].map(k=>'<script src="biome/'+k+'.js"></script>').join('')+'<script src="contact45.js">':'<script src="contact45.js">')
 .replace("if(a===' ')act()","if(a===' '&&!e.repeat)act()")
 .replace('function meter(){','function meter(){dial89();')
 .replace(/if\(phase==='power'\)\{power=1-abs[^\n]+\n\s*if\(phase==='contact'\)\{precision=[^\n]+/,"if(phase==='power'||phase==='contact'){if(time>=(club===13?1.04:.92)){time%=club===13?1.04:.92;dial89.lock=false}meter();return}")
 .replace("phase='contact';time=0;precision=1;","phase='contact';time=-.14;dial89.path=null;precision=-1;")
 .replace("power=max(.025,power);","power=max(.01,power);")
 .replace("else if(phase==='contact')swing(precision)","else if(phase==='contact'&&time>=0){if(club===13||dial89.path!=null)swing(precision);else{dial89.pathHit=precision===0;dial89.path=dial89.deg;time=-.12;stamp=performance.now();meter()}}")
 .replace("Power drive · Faster meter and tighter contact window","Power drive · Narrow gold window")
 .replace('Strike as the white line crosses center','Stop at gold for zero degrees')
 .replace("Contact · center","Accuracy")
 .replace("if(!dialog.open)dialog.showModal()", "event89();if(!dialog.open)dialog.showModal()")
}

const install95=install24
install24=function(html,player){
 if(!html.includes('links/play.js')&&!html.includes('links/bayplay.js'))return install95(html,player)
 player=player.replace('out vec3 rgb;',`uniform float cover96[81];out float above96;out vec3 rgb;`)
 .replace('vec3 d=pos-eye;',`vec2 q96=clamp((pos.xz-groundOrigin.xz)*2.+4.,0.,7.999);
 int k96=int(q96.y)*9+int(q96.x);vec2 t96=fract(q96);
 float top96=mix(mix(cover96[k96],cover96[k96+1],t96.x),mix(cover96[k96+9],cover96[k96+10],t96.x),t96.y);
 above96=pos.y-top96;
 vec3 d=pos-eye;`)
 .replace('in vec3 rgb;', 'in float above96;in vec3 rgb;')
 .replace('void main(){if(shadowPass){col=',`void main(){
 float blade96=fract(52.982*fract(floor(gl_FragCoord.x)*.06711));
 if(above96<.085*blade96)discard;
 if(shadowPass){col=`)
 .replace("gl.uniform3fv(ploc23('groundOrigin'),O)",`const depths96=new Float32Array(81)
 for(let i=0;i<81;i++){
  const x=O[0]+(i%9-4)*.5,z=O[2]+(Math.floor(i/9)-4)*.5,h=levels.grass96(x,z)
  depths96[i]=levels.ground(x,z)+(h>.01?h-.08:-.12)
 }
 gl.uniform1fv(ploc23('cover96[0]'),depths96)
 gl.uniform3fv(ploc23('groundOrigin'),O)`)
 return install95(html,player)
 .replace('function ball24(p,going,t){',`function ball24(p,going,t){
 if(p[1]-levels.ground(p[0],p[2])+.025<levels.grass96(p[0],p[2]))return`)
 .replace("$('lie').textContent=lie==='Tee'?",`const tall96=lie==='Rough'&&levels?.grass96?.(ball[0],ball[2])>.04
 $('lie').textContent=tall96?'Long Grass':lie==='Tee'?`)
 .replace('surface35(c,tee,sand,rough,cy,R,tilt)\n orb.setAttribute',`if(tall96){
 c.fillStyle='#574c21';c.fillRect(0,0,240,240)
 c.drawImage(levels.atlas96,0,0,768,512,-50,-80,340,320)
 c.drawImage(pearl35(),120-R,cy-R,R*2,R*2)
 c.drawImage(levels.atlas96,768,0,768,512,-50,69,350,204)
 }else surface35(c,tee,sand,rough,cy,R,tilt)
 orb.setAttribute`)
}

const install96=install24
install24=function(html,player){
 return install96(html,player)
 .replace("phase='swing';time=0","dial89.doubleHit=club!==13&&dial89.powerPerfect===true&&dial89.pathHit&&precision===0;phase='swing';time=0")
 .replace("if(phase==='swing'&&time>=swingTiming()[0]+swingTiming()[1]){",`if(phase==='swing'&&time>=swingTiming()[0]+swingTiming()[1]){
  if(dial89.doubleHit){
   dial89.doubleHit=false
   document.getElementById('perfect97')?.remove()
   const badge=document.createElement('div')
   badge.id='perfect97'
   badge.innerHTML='<span>PERFECT</span><span>PERFECT</span>'
   badge.onanimationend=e=>{if(e.animationName==='hit97')badge.remove()}
   document.body.append(badge)
  }`)
}
const build99=install24
install24=function(html,player){
 let game=build99(html,player).replace('<style>', '<script src="flags100.js?v=144"></script><style>')
 .replace('function turf(){','function turf(){if(typeof levels!=="undefined"&&levels?.grass96?.(ball[0],ball[2])>.04)return;')
 .replace("result==='Fairway'?1.47","result==='Fairway'?1.17")
 if(location.pathname.includes('Old%20Harbour'))game=game.replace('step=max(.75,radius/17)','step=.75')
 if(location.pathname.includes('Cavern'))game=game.replace('const boundary=course.boundaryXZ','const boundary=course.boundaryXZ.map((p,i)=>i===3?[p[0]-80,p[1]+42]:i===4?[p[0]-85,p[1]]:i===5?[p[0]-68,p[1]-37]:p)')
 return game.replace(/async function createCourseView\(canvas,\{[^\n]+\)\{/,m=>m+'\n await window.flagReady100;')
 .replace('const pole=dynamic(0)', 'const yardage138=dynamic(0);let signedHole138=null;const pole=dynamic(0)')
 .replace('pole(p,c);p=[];c=[]',`
  const tee116=current.tees[0].xyz,route116=current.routingXZ[1]
  const dir116=atan2(route116[0]-tee116[0],tee116[2]-route116[1])
  if(signedHole138!==current){
  const oldP138=p,oldC138=c;p=[];c=[]
  // Run-length encode the sign face into the existing static marker buffer.
  const panel136=window.board136(game.holes.indexOf(current)+1,current.par,Math.round(current.tees[0].meters/.9144))
  const ctx136=document.createElement('canvas').getContext('2d')
  ctx136.canvas.width=216;ctx136.canvas.height=288
  ctx136.drawImage(panel136,0,0,216,288)
  const pixels136=ctx136.getImageData(0,0,216,288).data
  const sx136=cos(dir116),sz136=sin(dir116)
  const offset136=-3.20,forward144=.95
  const px144=tee116[0]+offset136*sx136+forward144*sz136,pz144=tee116[2]+offset136*sz136-forward144*sx136
  const floor144=sample(px144,pz144).h,base136=Number.isFinite(floor144)?floor144:tee116[1]
  const c145=cos(dir116-Math.PI/4),s145=sin(dir116-Math.PI/4)
  const point136=(u,v,d=0)=>[px144+u*c145-d*s145,base136+v,pz144+u*s145+d*c145]
  const {vertices:v138,faces:f138,panel:rect138}=window.signModel138,points138=[]
  for(let k=0;k<v138.length;k+=3)points138.push(point136(v138[k]*.001,v138[k+1]*.001,v138[k+2]*.001))
  for(let k=0;k<f138.length;k+=4){
   const A=points138[f138[k]],B=points138[f138[k+1]],C=points138[f138[k+2]]
   const color=[16,8,0].map(s=>(((f138[k+3]>>s)&255)/255)**2.2)
   tri(A,B,C,color);tri(A,C,B,color)
  }
  const [mid138,low138,width138,height138,z138]=rect138.map(a=>a*.001)
  const at=(u,v)=>point136(mid138+(u/216-.5)*width138,low138+(1-v/288)*height138,z138)
  for(let row=0;row<288;row++)for(let col=0;col<216;){
   const k=4*(216*row+col),start=col++
   while(col<216&&[0,1,2].every(j=>Math.abs(pixels136[k+j]-pixels136[4*(216*row+col)+j])<8))col++

   quad(at(start,row),at(start,row+1),at(col,row+1),at(col,row),[0,1,2].map(j=>(pixels136[k+j]/255)**2.2))
  }
  yardage138(p,c);p=oldP138;c=oldC138;signedHole138=current;shadowKey=''
  }
  const canvas116=document.createElement('canvas');canvas116.width=canvas116.height=36
  const pen116=canvas116.getContext('2d');pen116.fillStyle='#fff';pen116.fillRect(0,0,36,36)
  window.fit116(pen116,window.marker116,3,3,30,30)
  const colors116=pen116.getImageData(0,0,36,36).data
  for(const side of [-1,1]){
   const base121=sample(tee116[0]+side*1.65*cos(dir116),tee116[2]+side*1.65*sin(dir116)).h
   const pt116=(u,v,h=0)=>{const dx=side*1.65+(u-18)*.009
    return [tee116[0]+dx*cos(dir116)+h*sin(dir116),(Number.isFinite(base121)?base121:tee116[1])+(window.logs121?.356:.371)-v*.009,tee116[2]+dx*sin(dir116)-h*cos(dir116)]}
   if(window.native122)continue
   if(window.model122){
    const {vertices:v,faces:f}=window.model122,pts=[]
    for(let j=0;j<v.length;j+=3){
     const truck144=/truck/i.test(window.model122.name),dx=side*1.65+(truck144?v[j+2]:v[j])*.001,dz=(truck144?-v[j]:v[j+2])*.001
     pts.push([tee116[0]+dx*cos(dir116)-dz*sin(dir116),(Number.isFinite(base121)?base121:tee116[1])+v[j+1]*.001-.002,tee116[2]+dx*sin(dir116)+dz*cos(dir116)])
    }
    for(let j=0;j<f.length;j+=4){
     const a=pts[f[j]],b=pts[f[j+1]],e=pts[f[j+2]],color=[16,8,0].map(k=>(((f[j+3]>>k)&255)/255)**2.2)
     tri(a,b,e,color);tri(a,e,b,color)
    }
    continue
   }
   if(window.logs121){
    const ring121=(a,h,r=11)=>pt116(18+r*cos(a),29+r*sin(a),h)
    for(let j=0;j<24;j++){
     const a=j*PI/12,b=(j+1)*PI/12,t=.082+.024*sin(j*7)
     quad(ring121(a,-.16),ring121(b,-.16),ring121(b,.16),ring121(a,.16),[t,t*.48,t*.21])
     for(const h of [-.16,.16]){
      tri(ring121(a,h,0),ring121(a,h,9),ring121(b,h,9),[.62,.39,.16])
      quad(ring121(a,h,9),ring121(a,h),ring121(b,h),ring121(b,h,9),[.11,.047,.019])
     }
    }
    continue
   }
   for(let u=0;u<36;u++)for(let v=0;v<36;v++){
    let q=(v*36+u)*4
    quad(pt116(u,v),pt116(u,v+1),pt116(u+1,v+1),pt116(u+1,v),[0,1,2].map(k=>(colors116[q+k]/255)**2.2))
   }
   const edge116=[.03,.1,.09]
   for(let off of [-.03,.11])quad(pt116(-3,36,off),pt116(-3,43,off),pt116(39,43,off),pt116(39,36,off),edge116)
   quad(pt116(-3,36,-.03),pt116(39,36,-.03),pt116(39,36,.11),pt116(-3,36,.11),edge116)
   quad(pt116(0,0,.06),pt116(36,0,.06),pt116(36,36,.06),pt116(0,36,.06),edge116)
   for(const u of [0,36])quad(pt116(u,0),pt116(u,0,.06),pt116(u,36,.06),pt116(u,36),edge116)
   quad(pt116(0,0),pt116(36,0),pt116(36,0,.06),pt116(0,0,.06),edge116)
  }
  pole(p,c);p=[];c=[]`)
 .replace(/  const penn=\(t,k\)=>[^]*?  flag\(p,c\);/, `  if(showPin){
   const tex=document.createElement('canvas');tex.width=128;tex.height=84
   const brush=tex.getContext('2d');brush.drawImage(window.fabricCanvas100(game.holes.indexOf(current)+1),0,0,128,84)
   const dye=brush.getImageData(0,0,128,84).data
   const penn=(a,b)=>[x+.719*a/128,y+2.49-b*.006,z-.246*a/128]
   for(let j=0;j<128;j++)for(let b=0;b<84;b++){
    const v=(b*128+j)*4
    quad(penn(j,b),penn(j,b+1),penn(j+1,b+1),penn(j+1,b),[0,1,2].map(l=>(dye[v+l]/255)**2.2))
   }
  }
  flag(p,c);`)
}

const install100=install24
install24=function(html,player){
 return install100(html,player)
 .replace("$('style').disabled=phase!=='ready';",`if(phase==='contact'){
  const pathStage=club!==13&&dial89.path==null
  txt('step',club===13?'Accuracy':pathStage?'Club path':'Face angle')
  if(time<0)txt('percent','Ready');else if(club!==13)txt('percent',(dial89.deg>0?'+':'')+dial89.deg.toFixed(1)+'°')
  txt('action',pathStage?'Set path':club===13?'Putt':'Strike')
 }
 $('style').disabled=phase!=='ready';`)
 .replace('function path(power,error,impact47){','function path(power,error,impact47,spin101=0){')
 .replace('shot=path(pace23,miss23,contact47)','shot=path(pace23,miss23,contact47,club===13?0:dial89.deg-dial89.path)')
 .replace('let bend=shape*curveScale()', 'let bend=0')
 .replace('curve=.205*bend*V/T*dt','curve=(.205*bend+Math.max(-.85,Math.min(.85,spin101*(low?.002:club<3?.052:club>=9?.026:.042))))*V/T*dt')
}

// Space owns the charge until released. Pointer users retain tap-to-lock.
function swingInput102(){
 let held=null
 function cancel(){
  if(held===null)return
  held=null
  if(phase==='power')reset()
 }
 addEventListener('keyup',e=>{
  if(e.key!==' '||held===null)return
  e.preventDefault()
  if(dialog.open){cancel();return}
  const duration=(e.timeStamp-held)/1000
  held=null
  if(phase!=='power')return
  time=Math.max(0,duration)
  meter()
  act()
  stamp=performance.now()
 })
 addEventListener('blur',cancel)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)cancel()})
 return {
  press(e){
   if(held!==null)return
   if(phase==='ready'&&!scouting)held=e.timeStamp
   act()
  },
  clear(){held=null},
  charging(){return held!==null},
  elapsed(){return Math.max(0,(performance.now()-held)/1000)}
 }
}
function swingDisplay102(){
 const root=$('meter'),stage=phase==='contact'?(club===13?'putt':dial89.path==null?'path':'face'):phase
 if(stage==='ready')input102.clear()
 if(stage==='ready'&&!scouting)txt('action',tv154.tap()?(matchMedia('(pointer:coarse)').matches?'Tap in':'Space · Tap in'):matchMedia('(pointer:coarse)').matches?'Tap to start':'Hold Space')
 if(stage==='power')txt('action',input102.charging()?'Release':'Set power')
 if(root.dataset.step102!==stage){
  root.dataset.step102=stage
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   $('readout').animate([{opacity:.4,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:90})
   if(phase==='contact')$('ring89').animate([{filter:'brightness(2.1) drop-shadow(0 0 6px #ffe497)'},{filter:'none'}],{duration:105})
  }
 }
 root.classList.toggle('waiting103',phase==='contact'&&time<0)
 root.classList.toggle('onGold102',phase==='power'?dial89.powerPerfect:phase==='contact'&&precision===0)
 if(phase!=='flight')$('flight102')?.remove()
}
function flight102(t){
 if(club===13)return
 let bar=$('flight102')
 if(!bar){
  bar=document.createElement('div')
  bar.id='flight102'
  const [shape,path,face]=shot.contact47.split(' · ')
  bar.innerHTML='<strong></strong><span></span><b></b><i></i>'
  bar.firstChild.textContent=shape
  bar.children[1].textContent=Math.round(power*100)+'%   ·   '+path+'   ·   '+face
  document.body.append(bar)
 }
 const end=shot.track.length-1,air=shot.air||end
 bar.lastChild.style.transform='scaleX('+Math.min(1,t/air)+')'
 const label=t<air?'In flight':shot.result==='Holed'&&t>=end?'Holed':shot.carry?Math.round(shot.carry/yd)+' yd carry':'Landed'
 if(bar.children[2].textContent!==label)bar.children[2].textContent=label
}
const install101=install24
install24=function(html,player){
 return install101(html,player)
 .replace('function curveScale(){', 'function shapeEnd105(){return curveScale()?(club<3?.069:club>=9?.009:.041):0}\nfunction curveScale(){')
 .replace('curveScale()*shape*far*q*(.094*q-.037)','shape*far*q*((shapeEnd105()+.038)*q-.038)')
 .replace('function act(){',swingInput102.toString()+'\n'+swingDisplay102.toString()+'\n'+flight102.toString()+'\nconst input102=swingInput102();\nfunction act(){')
 .replace("if(a===' '&&!e.repeat)act()","if(a===' '&&!e.repeat)input102.press(e)")
 .replace("$('strike').onclick=act","$('strike').onclick=()=>{if(!input102.charging())act()}")
 .replace("if(time>=(club===13?1.04:.92)){time%=club===13?1.04:.92;dial89.lock=false}","if(phase==='power'&&input102.charging())time=input102.elapsed();else if(phase==='contact')time%=club===13?1.04:.92;")
 .replace("Press again at the gold mark","Lock power at the gold ring")
 .replace("$('strike').disabled=moving","$('strike').disabled=moving;swingDisplay102()")
 .replace('if(shot.contact47)notice(shot.contact47);','')
 .replace('let t=clockShot()\n if(shot.splash','let t=clockShot();flight102(t)\n if(shot.splash')
 .replace('function finish(){',"function finish(){$('flight102')?.remove();")
 .replace("line(tail,grad,2.5)","ctx.shadowColor=dial89.powerPerfect&&dial89.pathHit&&precision===0?'#ffcc57':'#9cdeff';ctx.shadowBlur=7;line(tail,grad,2.5)")
}

// The first collision converts descent speed into a short hop. Remaining
// backspin acts only at the next turf contact, along the incoming track.
function landing103(){
 const speed103=Math.hypot(vx,vz),safe103=Math.max(.001,speed103)
 const ux103=vx/safe103,uz103=vz/safe103
 const turf103=result==='Green',short103=turf103||result==='Fairway'||result==='Fringe'||result==='First cut'
 if(!short103){
  const loss103=result==='Sand'?.025:.105
  vx*=loss103;vz*=loss103;vy=0
 }else{
  const grad103=green(n[0],n[2])?.gradient
  const rise103=grad103?grad103[0]*ux103+grad103[1]*uz103:
   (height(n[0]+ux103*.4,n[2]+uz103*.4)-height(n[0]-ux103*.4,n[2]-uz103*.4))/.8
  const slope103=Number.isFinite(rise103)?lim(rise103,-.14,.14):0
  const down103=Math.max(0,-vy+speed103*slope103)
  const steep103=down103/Math.max(.01,Math.hypot(speed103,down103))
  const clean103=(lie==='First cut'?.72:lie==='Rough'?.26:lie==='Sand'?.61:1)*(hit?.08:1)*lim(1-Math.abs(spin101)*.034,.38,1)
  const loft103=lim((club-4)/7)
  if(!bounce){
   const checkShot=style==='Chip',runner=style==='Bump'
   const grip103=clean103*(style==='Knockdown'?.78:style==='Stinger'?.35:1)
   const retain103=runner?.30:checkShot?.425:style==='Flop'?.18:
    lim(.49-.19*steep103-.125*loft103+(turf103?0:.055)+(1-grip103)*.09,.16,.64)
   const skip103=Math.max(0,speed103*(retain103-slope103*.72))*(result==='First cut'?.61:1)
   vx=ux103*skip103;vz=uz103*skip103
   vy=lim(down103*(low?.21:.119-.05*loft103)*(turf103?.9:1),0,3.45)
   if(skip103>1&&down103>1.4)vy=Math.max(.69,vy)
   check103=(turf103?1:.48)*grip103*(runner?0:checkShot?Math.min(1.55,skip103*.23):
     (partial?.85:2.79)*loft103*steep103*Math.pow(power,1.9))
  }else{
   const run103=speed103*(low?.69:turf103?.57:.63)-check103
   vx=ux103*run103;vz=uz103*run103;vy=0
  }
 }
}

const install136=install24
install24=function(html,player){
 return install136(html,player)
 .replace('let shape=0',`let trajectory137=0
 function stock137(){return pro.stock137==='fade'?.32:-.32}
 let shape=stock137()
 function flight137(){return club===13||!curveScale()?0:trajectory137}
 function first137(x,z){
  for(let j=0;j<8;j++){
   const u=x+1.55*cos(j*PI/4),v=z+1.55*sin(j*PI/4)
   if(typeof onCut==='function'?onCut(u,v,0):lies(course.fairways,u,v))return true
  }
  return false
 }`)
 .replace('shape=0;aim=reference','trajectory137=0;shape=stock137();aim=reference')
 .replaceAll('shape=0;curveUI()','shape=stock137();trajectory137=0;curveUI()')
 .replace('shape=+curve.value/100','shape=+curve.value/100||stock137()')
 .replace('if(rail.hidden)shape=0','if(rail.hidden)shape=0;else if(!shape)shape=stock137()')
 .replace("function curveUI(){","function curveUI(){if(curveScale()&&!shape)shape=stock137();")
 .replace("return 'Rough'\n}","return first137(x,z)?'First cut':'Rough'\n}")
 .replace("if(lie==='Sand'&&club!==13)effect(ball,time,'Exit')","")

 .replace('if(club===13)suggest=puttPace()', 'if(auto&&club!==13&&curveScale())aim-=Math.atan(shape*shapeEnd105());if(club===13)suggest=puttPace()')
 .replace('return clubs[i][1]*yd','return (lie==="First cut"?.956:1)*(1-.055*flight137())*clubs[i][1]*yd')
 .replace('let T=sqrt(8*apex','apex*=1+.36*flight137();let T=sqrt(8*apex')
 .replace('drag=low?.11:.166','drag=low?.11:.166+.023*flight137()')
 .replace("result==='Sand'?7:3.2","result==='Sand'?7:result==='First cut'?2.04:3.2")
 .replace("if(shot.result==='Water'||shot.result==='Sand'){","if(shot.result==='Water'||(shot.result==='Sand'&&shot.air>0&&lieAt(shot.track[shot.air])==='Sand')){")
 .replace(/flagVisible:!put&&!\(going&&shot.result==="Holed"&&t>shot.drop-150\)/g,"flagVisible:lie!=='Green'")
 .replace('if(!cached24&&z>3.5&&t<shot.drop','if(!cached24&&!put&&z>3.5&&t<shot.drop')
 .replace("ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,6,0,7);ctx.fill()","")
 .replace("ctx.arc(a,b,6,0,7)","ctx.arc(a,b,max(1,.027*innerHeight/(project(pin)[2]*Math.tan(cam.fov*PI/360))),0,7)")
}

function studio140(){
const air140=(()=>{
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const weather=window.weather140={fog:0,rain:0,wet:0,mode:'Live'}
 let since=performance.now(),last=since,cut=null,banner,expire,walked=false,pitches=[],seen=null,cue=null,music=null
 const career=()=>typeof event28!=='undefined'&&event28
 const style=document.createElement('style')
 style.textContent=`
 body:has(dialog[open] #blimp140) #hud{visibility:hidden!important}
 #dialog.venue89[open]:has(#blimp140)::backdrop, #dialog[open]:has(#blimp140)::backdrop{background:linear-gradient(180deg,#031d3215,#031d3222 45%,#031d32ad)!important;backdrop-filter:none!important}
 #dialog[open]:has(#blimp140){max-height:80vh!important}
 #dialog[open]:has(.between86) #withdraw129{grid-column:1/-1;justify-self:center;width:auto;background:#042033cc;color:#e3edf3;border:0;font-size:.85em}
 #dialog:has(.standings) #blimp140{display:none}
 @media(max-width:700px){#blimp140{transform:scale(.73);transform-origin:top right}#dialog:has(#blimp140) .brand89{max-width:40vw;overflow:hidden}}
 #blimp140{position:fixed;right:3vw;top:3vh;display:flex;align-items:center;background:#072747;color:white;box-shadow:0 2px 10px #00132433;pointer-events:none;padding:9px 14px;gap:14px;border-bottom:2px solid #f3c46b}
 #blimp140 span{font:700 10px/1.8 system-ui;letter-spacing:.14em;text-transform:uppercase;border-right:1px solid #ffffff50;padding-right:13px}
 #blimp140 img{width:124px;height:24px;object-fit:contain}
 #blimp140 b{display:flex;align-items:center;gap:5px;font:italic 800 16px system-ui;letter-spacing:.035em}
 #air140{position:fixed;z-index:36;top:19%;left:50%;transform:translateX(-50%);background:linear-gradient(110deg,#0a2733fa,#0b3942ee);color:white;border-left:4px solid #f5cb79;padding:11px 21px;box-shadow:0 6px 18px #0002;font:600 clamp(14px,1.38vw,22px) system-ui;pointer-events:none;max-width:88vw;width:max-content}
 #air140 small,#cin140 small,#cup140 small{display:block;color:#f6cf84;text-transform:uppercase;letter-spacing:.17em;font:700 11px/1.8 system-ui}
 #cin140,#cup140{position:fixed;inset:0;z-index:9999;color:white;background:linear-gradient(#03192277,transparent 20%,transparent 52%,#02171ee8);box-shadow:inset 0 4vh #021318,inset 0 -4vh #021318}
 #cin140 section,#cup140 section{position:absolute;bottom:10%;left:6%;text-shadow:0 2px 8px #0015;max-width:70vw}
 #cin140 strong,#cup140 strong{display:block;font:clamp(27px,4vw,64px)/1.25 Georgia}
 #cin140 p,#cup140 p{font:600 16px system-ui;margin:5px 0;color:white}
 #cin140 button,#cup140 button{position:absolute;bottom:10%;right:5%;border:1px solid #ffffff66;background:#001d27aa;color:white;font:600 14px system-ui;padding:10px 16px;border-radius:30px}
 #cup140{background:radial-gradient(ellipse at 50% 40%,#146062,#031a25 74%);text-align:left}
 #cup140 canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
 body.cinema140 #hud,body.cinema140 body:has(dialog[open] #blimp140) #hud{visibility:hidden!important}
 #dialog.venue89[open]:has(#blimp140)::backdrop, #dialog[open]:has(#blimp140)::backdrop{background:linear-gradient(180deg,#031d3215,#031d3222 45%,#031d32ad)!important;backdrop-filter:none!important}
 #dialog[open]:has(#blimp140){max-height:80vh!important}
 #dialog[open]:has(.between86) #withdraw129{grid-column:1/-1;justify-self:center;width:auto;background:#042033cc;color:#e3edf3;border:0;font-size:.85em}
 #dialog:has(.standings) #blimp140{display:none}
 @media(max-width:700px){#blimp140{transform:scale(.73);transform-origin:top right}#dialog:has(#blimp140) .brand89{max-width:40vw;overflow:hidden}}
 #blimp140{position:fixed;right:3vw;top:3vh;display:flex;align-items:center;background:#072747;color:white;box-shadow:0 2px 10px #00132433;pointer-events:none;padding:9px 14px;gap:14px;border-bottom:2px solid #f3c46b}
 #blimp140 span{font:700 10px/1.8 system-ui;letter-spacing:.14em;text-transform:uppercase;border-right:1px solid #ffffff50;padding-right:13px}
 #blimp140 img{width:124px;height:24px;object-fit:contain}
 #blimp140 b{display:flex;align-items:center;gap:5px;font:italic 800 16px system-ui;letter-spacing:.035em}
 #air140{visibility:hidden!important}
 #flight102 b{font-variant-numeric:tabular-nums}
 @media(max-width:900px){#flight102{display:flex!important;flex-direction:column;gap:4px!important;max-width:96vw}#flight102 b{border:0;padding:0;font-size:12px}#air140{top:24%}}
 `
 document.head.append(style)
 function sky(){
  const now=performance.now(),t=(now-since)/1000,dt=Math.min(.5,(now-last)/1000);last=now
  // One forecast per round. Keep the same front through hole transitions.
  const live=weather.mode==='Live',forecast=(roundData?.seed||0)/6.28
  const shower=forecast<.06,age=t-60-240*forecast/.06
  const rain=weather.mode==='Rain'?1:live&&shower?lim(age/25)*lim((900-age)/45):0
  weather.fog=weather.mode==='Morning mist'?lim(1-t/240):live&&forecast>=.06&&forecast<.10?.38*lim(1-t/240):0
  weather.rain=rain
  weather.wet=lim(weather.wet+dt*(rain*.12-(1-rain)*.014))
 }
 function sponsor(){
  if(!dialog.querySelector('.between86,#autoPaper')||!hole||!tee||!pin)return
  dialog.append(badge144('Blimp view'))
  blimp144()
 }
 function badge144(label){
  const badge=document.createElement('div'),logo=window.pack115?.blimp?.[0]
  badge.id='blimp140'
  badge.innerHTML='<span>'+label+'</span>'
  if(logo){
   const img=new Image();img.alt='Blimp sponsor';img.src=logo;badge.append(img)
  }else badge.insertAdjacentHTML('beforeend','<b><svg width="34" height="22" viewBox="0 0 34 22" aria-hidden="true"><path fill="#f3c46b" d="M1 18L16 2H33L28 7H18L15 10H26L21 15H11L8 18Z"/></svg>ALTAVANE</b>')
  return badge
 }
 function blimp144(){
  const badge=dialog.querySelector("#blimp140")
  const start=performance.now(),base=sceneTime,d=dist(tee.xyz,pin),side=right(angle(tee.xyz,pin)),n=hole.hole,day=hole.pins[roundData.di]?.day||hole.pins[0].day
  const origin=tee.xyz,goal=pin
  let last=-100
  function fly(now){
   if(!badge.isConnected||!dialog.open)return
   if(!document.hidden&&now-last>48&&!dialog.querySelector(".standings")){
    canvas.style.transform=""
    last=now
    const t=reduced?0:(now-start)*.001,s=.5-.5*cos(t*.14)
    const eye=add(add(blend(origin,goal,.14+.36*s),side,d*(.21-.30*s)),up,48+d*.26-19*s)
    const target=blend(origin,goal,.68+.21*s)
    view.render({eye,target,fov:39,golden,hole:n,day,ballCenter:ball,flagVisible:true,seconds:base+t,dpr:min(devicePixelRatio,1.5)})
    ctx.clearRect(0,0,overlay.width,overlay.height);atmosphere()
   }
   if(!reduced)requestAnimationFrame(fly)
  }
  requestAnimationFrame(fly)
 }
 function settings(){
  sponsor()
  if(!$('backGame')||$('wx140'))return
  const label=document.createElement('label');label.style.cssText='display:block;margin:12px auto;font:600 14px system-ui'
  label.textContent='Weather　'
  const select=document.createElement('select');select.id='wx140';select.style.cssText='padding:7px;border-radius:5px;font:inherit;background:#edf4ed;color:#124136'
  for(const m of ['Live','Clear','Morning mist','Rain'])select.add(new Option(m,m))
  select.value=weather.mode
  select.onchange=()=>{weather.mode=select.value;since=performance.now();weather.wet=select.value==='Rain'?.92:0;sky();plan(false);ui()}
  label.append(select);dialog.append(label)
 }
 function note(tag,title){
  clearTimeout(expire);banner?.remove()
  banner=document.createElement('aside');banner.id='air140';banner.setAttribute('role','status')
  const a=document.createElement('small');a.textContent=tag;banner.append(a,title)
  document.body.append(banner);expire=setTimeout(()=>banner?.remove(),3700)
 }
 function situation(){
  if(practice||lie!=='Green'||phase!=='ready'||dialog.open)return
  const delta=roundData.strokes+1-hole.par,e=career()
  const name=({'-3':'Albatross','-2':'Eagle','-1':'Birdie',0:'Par',1:'Bogey'})[delta]
  if(!name)return
  let title=name+' putt'
  if(e&&!e.playoff){
   const rows=season28.rows(e),me=rows.find(a=>a.p.id===0),others=rows.filter(a=>a.p.id&&!a.p.out&&!a.p.wd)
   const rank=s=>1+others.filter(a=>a.total<s).length
   const before=rank(me.total),after=rank(me.total+delta)
   const mark=[5,10,20,25].find(k=>before>k&&after<=k)
   if(after===1&&delta<0&&others.every(a=>a.total>me.total+delta)&&others.some(a=>a.total<=me.total))title+=' for the lead'
   else if(after===1&&before>1)title+=' to tie the lead'
   else if(mark)title+=' to move into the top '+mark
   else if(delta===0&&before===1)title+=' to stay on top'
  }else if(e?.playoff)title+=' in sudden death'
  if(delta<0||title!==name+' putt'||hole.hole===18||dist(ball,pin)>4)
   note('Hole '+hole.hole+'   ·   '+round(dist(ball,pin)/.3048)+' ft',title)
 }
 function numbers(){
  const a=shot.track,b=a[1]||a[0],v=sub(b,a[0]),d=hypot(v[0],v[2])||1
  const end=a[shot.air||a.length-1]||a.at(-1),u=sub(end,a[0])
  const curve=(u[2]*v[0]-u[0]*v[2])/d/yd
  return round(hypot(...v)*120*2.23694)+' mph  ·  '+(shot.air?round(shot.carry/yd)+' yd carry':'No carry')+'  ·  '+(abs(curve)<.5?'<1 yd curve':round(abs(curve))+' yd '+(curve<0?'left':'right'))
 }
 function impact(){
  extra159.impact(shot.perfect159);banner?.remove()
  shot.stats140=numbers();tv154.speed164()
 }
 function landed(){
  const p=shot.track[shot.air]
  if(p&&shot.carry>6&&lieAt(p)==='Green'){
   pitches.push(p);if(pitches.length>20)pitches.shift()
  }
 }
 function marks(){
  ctx.save();ctx.lineJoin='round'
  function patch(p,a,w,h,color,offset=0){
   const center=add(p,forward(a),offset),q=project(center)
   if(q[2]<.24||q[2]>34)return
   ctx.beginPath()
   for(let i=0;i<12;i++){
    const t=i*PI/6,s=add(add(center,right(a),cos(t)*w),forward(a),sin(t)*h)
    const [x,y]=project(s);if(!i)ctx.moveTo(x,y);else ctx.lineTo(x,y)
   }
   ctx.fillStyle=color;ctx.fill()
  }

  if(lie==='Sand'&&phase!=='flight'&&!scouting){
   const opening=style==='Flop'?.58:dist(ball,pin)<50*yd?.38:0
   for(const sign of [1,-1]){
    const p=ground(add(add(ball,right(aim),-.84-sign*.25*sin(opening)),forward(aim),sign*.25*cos(opening)))
    if(isFinite(p[1])&&lieAt(p)==='Sand'){
     patch(p,aim+PI/2,.105,.174,'#70462669');patch(p,aim+PI/2,.075,.145,'#50301272')
    }
   }
  }
  for(const p of pitches){
   patch(p,0,.034,.03,'#b2c762a8',.008);patch(p,0,.025,.022,'#304620bd')
  }
  ctx.restore()
 }
 function atmosphere(){
  const w=innerWidth,h=innerHeight
  ctx.save()
  if(phase==='flight'&&shot.splash?.kind==='Water'){
   const age=(clockShot()-shot.splash.frame)/120,p=shot.splash.at
   for(let j=0;j<4;j++){
    const t=age-j*.135
    if(t<=0||t>2)continue
    ctx.globalAlpha=.8*lim(1-t/1.7)
    const circle=Array.from({length:57},(_,k)=>add(p,forward(k*PI/28),.08+1.85*t))
    line(circle,'#deffff',1.4);line(circle.map(q=>blend(q,p,.04)),'#19494f',1)
   }
  }
  ctx.globalAlpha=1
  if(weather.rain>.01){
   ctx.fillStyle='rgba(28,49,70,'+.11*weather.rain+')';ctx.fillRect(0,0,w,h)
   ctx.strokeStyle='rgba(231,247,255,'+.39*weather.rain+')';ctx.lineWidth=1;ctx.beginPath()
   const now=performance.now()*.001
   for(let j=0;j<min(420,w*.23)*weather.rain;j++){
    const v=630+j%7*88,x=(j*193.31+now*99)%(w+18)-9,y=(j*321.27+now*v)%(h+28)-28
    ctx.moveTo(x,y);ctx.lineTo(x+1.9,y+v*.015)
   }
   ctx.stroke()
  }
  ctx.restore()
 }
 function loadMusic(){
  if(cue||hole.hole!==18)return
  const script=document.createElement('script');script.src='arrival140.js'
  script.onload=()=>{cue=window.arrival140;delete window.arrival140;script.remove()}
  document.head.append(script)
 }
 function score(){
  if(!ac||!cue||localStorage.getItem('links.quiet45')==='yes')return
  const current=cut
  ac.decodeAudioData(decode(cue)).then(buffer=>{
   if(cut!==current)return
   const src=ac.createBufferSource(),amp=ac.createGain()
   src.buffer=buffer;src.connect(amp).connect(ac.destination);amp.gain.value=.31
   src.start();music={src,amp}
  }).catch(()=>{})
 }
 function hush(){
  if(!music)return
  music.amp.gain.setTargetAtTime(0,ac.currentTime,.045);music.src.stop(ac.currentTime+.23);music=null
 }
 function frame(title,tag,subline,win=false){
  const el=document.createElement('div');el.id=win?'cup140':'cin140'
  el.innerHTML='<section><small></small><strong></strong><p></p></section><button type="button"></button>'
  el.querySelector('small').textContent=tag;el.querySelector('strong').textContent=title
  el.querySelector('p').textContent=subline;el.lastChild.textContent=win?'Results':'Skip'
  return el
 }
 function stop(){
  if(!cut)return
  const walk=cut.walk;cut.el.remove();cut=null;hush()
  document.body.classList.remove('cinema140')
  stamp=performance.now();render()
  if(walk)situation()
 }
 function startCut(walk){
  if(reduced||practice||cut||phase!=='ready')return
  const n=hole.hole,el=frame(walk?'The walk to 18':'Hole '+n,walk?'Final green':'Aerial view',walk?pro.name:'Par '+hole.par+'   ·   '+round(tee.meters/yd)+' yards')
  let direction=angle(tee.xyz,pin)
  if(walk){
   // Prefer the line of play, but approach from inside the green near hazards.
   let best=-Infinity,chosen=direction
   for(let k=0;k<24;k++){
    const a=direction+k*PI/12,f=forward(a),dest=add(ball,right(a),-.68)
    let value=cos(a-direction)*4,prev=ball
    for(let i=0;i<=16;i++){
     const pt=ground(add(dest,f,-7.48*i/16)),slope=abs(pt[1]-prev[1])
     if(!isFinite(slope)||slope>.42||behind(lieAt(pt))||lieAt(pt)==='Sand'){value=-Infinity;break}
     value+=(lieAt(pt)==='Green'?.28:0)-slope
     prev=pt
    }
    if(value>best){best=value;chosen=a}
   }
   if(best===-Infinity)return
   direction=chosen
  }
  if(!walk)el.prepend(badge144("Presented by"))
  cut={walk,el,direction,start:performance.now()};el.lastChild.onclick=stop
  document.body.classList.add('cinema140');document.body.append(el)
  if(walk)score()
  render()
 }
 function intro(){
  if(seen!==roundData.seed){since=performance.now();weather.wet=weather.mode==="Rain"?1:0;seen=roundData.seed}walked=false;pitches=[];banner?.remove();sky();loadMusic()
 }
 function finish(previous){
  if(phase!=='ready'||behind(previous)||practice)return

  situation()
 }
 function movie(){
  const {walk,start}=cut,e=career(),elapsed=(performance.now()-start)*.001
  const opening=!walk&&e&&!e.playoff&&hole.hole===(roundData.first42||1)&&!roundData.strokes?(e.r===1?3.8:1.7):0
  if(elapsed<opening){
   const section=cut.el.querySelector('section')
   section.style.visibility='hidden'
   if(!cut.caption){cut.caption=document.createElement('div');cut.caption.style.cssText='position:absolute;left:6%;bottom:15%;font:700 26px Georgia;color:white;text-shadow:0 2px 7px black;border-left:5px solid var(--accent160);padding:12px 19px;background:#001727bb';cut.el.append(cut.caption)}
   const sig=elapsed>=1.7,no=sig?[7,16,6,17,17,12,18,18,17,18,18,18,18,18,17,18][e.i]:18,H=course.holes[no-1],P=H.pins[0].xyz,A=H.tees[0].xyz
   const dir=angle(A,P),eye=add(add(add(P,forward(dir),sig?-82+24*(elapsed-1.7):-42+elapsed*7),right(dir),sig?18:-15+elapsed*8),up,sig?22:10),target=add(P,up,sig?1:5),fov=44
   const champion=season28.db.book160?.filter(x=>x.i===e.i&&x.year<season28.db.year).at(-1)
   cut.caption.textContent=venue28.name+'   /   '+(sig?'Hole '+no:'Round '+e.r)+(champion?'   ·   Defending champion '+champion.champ:'')
   if(!cut.medal164){const badge=new Image();badge.style.cssText='position:absolute;left:6%;top:10%;width:16vmin;height:13vmin;object-fit:contain;background:#fffffff2;padding:1vmin';badge.src=tv154.mark165();cut.el.append(badge);cut.medal164=badge}
   cam=camera(eye,target,fov);view.render({eye,target,fov,golden,hole:no,day:H.pins[0].day,ballCenter:add(P,up,-4),flagVisible:true,seconds:sceneTime,dpr:min(devicePixelRatio,1.5)})
   ctx.clearRect(0,0,overlay.width,overlay.height);return
  }
  if(cut.caption){cut.medal164?.remove();cut.caption.remove();cut.caption=null;cut.el.querySelector('section').style.visibility=''}
  const t=elapsed-opening,k=lim(t/(walk?6.4:2.65))
  if(k>=1){stop();return}
  if(k>.87&&!cut.out)cut.out=cut.el.animate([{opacity:1},{opacity:0}],{duration:300,fill:'forwards'})
  const s=k*k*(3-2*k),a=cut.direction,f=forward(a),r=right(a)
  let eye,target,actor
  if(walk){
   const dest=add(ball,r,-.68),step=add(dest,f,-(1-k)*7.48)
   actor=ground(step)
   if(!isFinite(actor[1])||/Water|Out/.test(lieAt(actor)))actor=add(ball,r,-.7)
   target=add(actor,up,1.02)
   eye=add(add(add(actor,r,3.8-1.65*s),f,3.3-7.8*s),up,1.22+1.21*s)
  }else{
   const d=dist(tee.xyz,pin)
   target=blend(tee.xyz,pin,.69+.15*s)
   eye=add(add(blend(tee.xyz,pin,.03+.27*s),r,d*(.23-.18*s)),up,40+.25*d-18*s)
  }
  cam=camera(eye,target,walk?38:42);canvas.style.transform=''
  view.render({eye,target,fov:cam.fov,golden,hole:hole.hole,day:hole.pins[roundData.di]?.day||hole.pins[0].day,ballCenter:ball,flagVisible:true,seconds:sceneTime,dpr:min(devicePixelRatio,1.5)})
  ctx.clearRect(0,0,overlay.width,overlay.height)
  if(walk){
   window.walk140={actor,a,t}
   try{player(cam.eye,cam.f,cam.r,cam.u,.001,1,null)}finally{window.walk140=null}
  }
  atmosphere()
 }
 window.addEventListener('keydown',e=>{
  if(!cut)return
  e.stopImmediatePropagation();e.preventDefault();if(['Escape','Space','Enter'].includes(e.code))stop()
 },true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hush()})
 function victory(){
  const e=career()
  if(!e||e.winner!==0||e.result!=='Champion'||$('cup140'))return
  const el=frame('Champion',venue28.name,pro.name+'   ·   '+season28.signed(season28.rows(e)[0].total),true)
  const c=document.createElement('canvas'),g=c.getContext('2d'),start=performance.now()
  dialog.append(el);el.prepend(c)
  const end=()=>el.remove()
  el.lastChild.onclick=end;el.lastChild.focus()
  const flakes=Array.from({length:145},()=>[Math.random(),Math.random(),Math.random()*7,Math.random()*4])
  function draw(now){
   if(!el.isConnected)return
   const t=reduced?2:(now-start)/1000
   const w=innerWidth,h=innerHeight
   if(c.width!==w||c.height!==h){c.width=w;c.height=h}
   g.clearRect(0,0,w,h);g.save();g.translate(.5*w,.39*h)
   const scale=min(w/395,h/530)*(1+.48*Math.exp(-1.9*t))
   g.scale(scale,scale)
   const metal=g.createLinearGradient(-94,0,94,0)
   ;['#82491c','#fbe5a0','#a76822','#ffe695','#fffcdf','#b77928','#61351c','#edbc59','#fffbd1'].forEach((color,i)=>metal.addColorStop(i/8,color))
   const curve=(data,width,paint)=>{g.strokeStyle=paint;g.lineWidth=width;g.stroke(new Path2D(data))}
   for(let s of [1,-1]){
    g.save();g.scale(s,1)
    const path='M74 -84 C163 -131 130 -11 47 6'
    curve(path,14,'#bf8135');curve(path,6,'#ffe797');curve(path,2,'#fffcdc');g.restore()
   }
   g.fillStyle=metal
   g.fill(new Path2D('M-91 -106 L91 -106 Q86 -6 20 14 L14 22 L10 60 Q12 74 50 80 L50 88 L-50 88 L-50 80 Q-12 74 -10 60 L-14 22 L-20 14 Q-86 -6 -91 -106'))
   function band(y,w,h,color){g.fillStyle=color;g.beginPath();g.roundRect(-w/2,y,w,h,3);g.fill()}
   band(-112,190,10,metal);band(-96,177,3,'#f9df8c');band(15,48,9,metal);band(60,37,8,metal)
   band(87,122,35,'#151c1f');band(119,146,12,'#070f13');band(89,124,2,metal);band(93,85,21,'#dbb268')
   g.font='bold 10px Georgia';g.textAlign='center';g.fillStyle='#573513';g.fillText('CHAMPION',0,107)
   g.fillStyle='#fff2ba';g.font='24px Georgia';g.fillText('✦',0,-48)
   const shine=exp140(t)
   g.fillStyle='rgba(255,255,242,'+shine+')';g.fillRect(-70,-112,18,6)
   g.restore()
   for(const [x,y,a,v] of flakes){
    g.save();g.translate((x*w+42*sin(t*2+a)),((y+t*(.14+.034*v))%1)*h);g.rotate(t*3+a)
    g.fillStyle=['#f4cd75','#fff1c4','#5fbbad','#e29f34'][v|0];g.fillRect(-3,-4,6*cos(a+5*t),11);g.restore()
   }
   if(!reduced&&t<8)requestAnimationFrame(draw)
   else if(!reduced)setTimeout(end,500)
  }
  function exp140(t){return Math.exp(-((t-.9)**2)*12)}
  requestAnimationFrame(draw)
 }
 return {intro,startCut,finish,settings,sky,impact,landed,marks,atmosphere,victory,movie,active:()=>!!cut}
})()

}

const install139=install24
install24=function(html,player){
 const studio=studio140.toString().split('{').slice(1).join('{').trim().slice(0,-1)
 return install139(html,player)
 .replace('function setup(restore){',()=>studio+'\nfunction setup(restore){')
 .replace('windDir=seed+n*1.82;', 'air140.intro();windDir=seed+n*1.82;')
 .replaceAll('roundData.n++;roundData.strokes=0;setup()', 'roundData.n++;roundData.strokes=0;setup();air140.startCut(false)')
 .replaceAll('roundData.strokes=0;roundData.n++;setup()', 'roundData.strokes=0;roundData.n++;setup();air140.startCut(false)')
 .replace("if(!dialog.open)dialog.showModal()", "if(!dialog.open)dialog.showModal();air140.settings();if($('board28'))air140.victory()")
 .replace("phase='flight';time=0;hitSound();","phase='flight';time=0;air140.impact();hitSound();")
 .replace('shot.landed=true;', 'shot.landed=true;air140.landed();')
 .replace(/(function finish\(\)[^]*?\n reset\(\))\n}/,'$1;air140.finish(result)\n}')
 .replace("let friction=result==='Green'?.72:", "let friction=result==='Green'?.72*(1+.24*window.weather140.wet):")
 .replace('const label=t<air?', 'const label=shot.stats140||(t<air?')
 .replace("+' yd carry':'Landed'","+' yd carry':'Landed')")
 .replace("function paint(){", "function paint(){air140.sky();if(air140.active())return air140.movie();")
 .replace("if(going){turf();impacts();", "if(!guides)air140.marks();if(going){turf();impacts();")
 .replace("if(guides)ctx.clearRect(0,0,w,h);","if(guides){ctx.clearRect(0,0,w,h);air140.marks()}air140.atmosphere();")
 .replace("if(dirty||phase==='swing'", "if(air140.active()||dirty||phase==='swing'")
 .replace("&&(id!=='Maryland'||club===13)", "&&(id!=='Maryland'||club===13||now-paused>260)")
 .replace("uniform sampler2D sky,evening;uniform float late;", "uniform sampler2D sky,evening;uniform float late;uniform vec3 weather140;uniform float cloudTime140;")
 .replace("vec3 skyview(vec3 d){", "vec3 skyview(vec3 d){float drift140=cloudTime140*.004;d.xz=mat2(cos(drift140),sin(drift140),-sin(drift140),cos(drift140))*d.xz;")
 .replace("vec3 c=skyview(ray);","vec3 c=mix(skyview(ray),vec3(.76,.82,.85),weather140.x*.48+weather140.y*.37);")
 .replace("rgb=mix(rgb,air,1.-exp(-opticalDepth));","opticalDepth+=(.007*weather140.x+.002*weather140.y)*dist;rgb=mix(rgb,air,1.-exp(-opticalDepth));")
 .replace("frag=vec4(rgb,1.);\n}\u0060)", "rgb*=1.-.134*smoothstep(.39,.73,noise2(p.xz*.014+cloudTime140*vec2(.046,.018)))-.082*weather140.z;frag=vec4(rgb,1.);\n}\u0060)")
 .replaceAll("fv('late',+dusk);","fv('late',+dusk);fv('cloudTime140',performance.now()*.001);if(window.weather140)vec('weather140',[window.weather140.fog,window.weather140.rain,window.weather140.wet]);")
 .replace("lakeSky,.24+.49","lakeSky,.30+.51")
}

const install140=install24
install24=function(html,player){
 return install140(html,player)
 .replace("let m=phase==='power'||phase==='contact'", "let m=phase==='power'||phase==='contact';window.airborne147=phase==='flight'&&club!==13&&shot.air>0&&clockShot()<shot.air;window.busy141=m||phase==='swing'||phase==='flight'||air140.active()")
 .replace("if(air140.active()||dirty||phase", "const dry141=window.layer141&&phase==='ready'&&club!==13&&!dirty&&!air140.active();if(dry141)air140.sky();if(air140.active()||dirty||phase")
 .replace("!m&&phase==='ready'&&now-paused", "!m&&phase==='ready'&&(!dry141||weather140.rain>0||rain141||now-paused>1000)&&now-paused")
 .replace("function loop(now){","let rain141=false;function loop(now){")
 .replace("paint();dirty=false;paused=now", "paint();rain141=weather140.rain>0;dirty=false;paused=now")
}

function add142(){
const life142=(()=>{
 let swap=0,previous=0,next=0,props=[],lastHole=null,lastBall=null,variant=0
 const quiet=()=>localStorage.getItem('links.quiet45')==='yes'
 const reduced143=matchMedia('(prefers-reduced-motion: reduce)')
 let address143=0,seen143=null,was143=-1
 function change(c){
  if(c===club)return
  previous=c;swap=performance.now();next=0;render()
 }
 function idle(now){
  if(phase!=='ready'||scouting||air140.active()){
   window.pose142=null;swap=0;seen143=null;return false
  }
  if(seen143!==ball){
   address143=now;seen143=ball;was143=club;next=0
  }
  if(was143!==club){
   previous=was143;was143=club;swap=now;address143=now+1050;next=0
  }
  if(reduced143.matches&&!swap){window.pose142=null;return false}
  if(now<next&&window.pose142)return false
  const t=max(0,(now-address143)/1000),k=t%6.8,u=swap?lim((now-swap)/1120):1
  const put=club===13,arc=v=>v<=0||v>=1?0:sin(PI*v)**2
  const lift=put?0:arc(u),look=put?0:arc((k-.26)/1.92)
  const wag=put?0:arc((k-2.04)/2.05)+.67*arc((k-4.93)/1.55)
  const active=lift>0||look>0||wag>0
  next=now+(u<1?22:active?40:85)
  if(u>=1)swap=0
  window.pose142={tap:put?0:arc(t/.47),glove:0,age:t,breath:(put?.005:.017)*sin(t*1.95),look,roll:wag*(.128*sin(t*9)-.105),lift,old:!put&&u<.5?previous:club}
  return true
 }
 function strike(){

  variant=(variant+1+Math.floor(Math.random()*3))%4
  return [.94,1.03,.985,1.065][variant]
 }
 function contact(type,strength){
  if(!ac||quiet())return
  const q=.9+.2*Math.random(),v=lim(strength/16,.16,1)*.085
  const [hz,length,noise]=({Path:[805,.16,.5],Trunk:[235,.23,.38],Water:[114,.52,1.65],Sand:[90,.22,1.25],Green:[212,.11,.34],Fairway:[158,.13,.69],Lip:[455,.082,.22]})[type]||[98,.12,.9]
  sound(hz*q,length,v);sound(0,length*.78,v*noise,true)
  if(type==='Path'||type==='Trunk')sound(hz*q*1.73,length*.64,v*.42)
 }
 function bounce(t){
  for(const b of shot.contacts142||[])if(!b.done&&t>=b.frame){b.done=true;contact(b.type,b.force)}
 }
 function pathAt(x,z){
  return (typeof onCut==='function'&&onCut.path142?.(x,z))||(typeof levels!=='undefined'&&levels?.path142?.(x,z))||/Path|Road|Concrete|Asphalt/i.test(sample(x,z).name||'')
 }
 function build(){
  props=[];lastHole=hole;lastBall=ball
  let seed=hole.hole*67873
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  const trees=new Set()
  for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
   const key=(Math.floor(ball[0]/12)+i)*8192+Math.floor(ball[2]/12)+j
   for(const tree of woods.get(key)||[])trees.add(tree)
  }
  for(const tree of trees){
   const {x,z,radius}=tree
   if(hypot(x-ball[0],z-ball[2])>18)continue
   for(let j=0;j<35;j++){
    let a=rand()*6.28,r=.35+rand()*min(3,radius),p=ground([x+r*cos(a),0,z+r*sin(a)])
    if(isFinite(p[1])&&lieAt(p)==='Rough')props.push([p,j%5===0?'stone':j%3===0?'leaf':'straw',a])
   }
  }
  for(let i=-12;i<=12;i+=3)for(let j=-12;j<=12;j+=3){
   const x=Math.round(ball[0]/3)*3+i,z=Math.round(ball[2]/3)*3+j
   if(props.some(([p,k])=>k==='drain'&&hypot(p[0]-x,p[2]-z)<10)||!pathAt(x,z))continue
   const p=ground([x,0,z]);if(isFinite(p[1]))props.push([p,'drain',0])
  }
 }
 function details(){
  // Props are spawned within 18 m of the lie and drawn within 20 m.
  if(window.airborne147&&hypot(cam.eye[0]-ball[0],cam.eye[2]-ball[2])>40)return
  if(lastHole!==hole||lastBall!==ball)build()
  ctx.save()
  for(const [p,k,n] of props){
   const [x,y,z]=project(p)
   if(z<.4||z>(20)||x<0||y<0||x>innerWidth||y>innerHeight)continue
   const scale=innerHeight/(2*z*Math.tan(cam.fov*PI/360))*(cam.crop27?.k||1)
   const size=scale*(k==='drain'?.24:k==='stone'?.023:.045)
   if(size<.7)continue
   ctx.save();ctx.translate(x,y);ctx.scale(size,size*lim((cam.eye[1]-p[1])/z,.16,1))
   if(k==='drain'){
    ctx.fillStyle='#26352e';ctx.beginPath();ctx.arc(0,0,1,0,7);ctx.fill();ctx.strokeStyle='#949685';ctx.lineWidth=.085;ctx.stroke()
    for(let i=-3;i<=3;i++){let w=sqrt(.85-(i*.24)**2);ctx.fillStyle='#858978';ctx.fillRect(-w,i*.24,2*w,.115)}
   }else{
    ctx.rotate(n);ctx.fillStyle=k==='leaf'?'#ab7839':k==='stone'?'#978f79':'#ad864a'
    ctx.beginPath();ctx.ellipse(0,0,1,k==='straw'?.055:k==='stone'?.78:.42,0,0,7);ctx.fill()
   }
   ctx.restore()
  }
  ctx.restore()
 }
 function grass(){
  if(lie!=='Rough'||phase==='flight'||scouting)return
  const [x,y,z]=project(ball)
  if(z<.4||z>9)return
  const r=max(3.3,(cam.crop27?.k||1)*R*innerHeight/(2*z*Math.tan(cam.fov*PI/360)))
  ctx.save()
  for(let i=0;i<31;i++){
   const u=x+((i*13)%31-15)*r*.17,v=y+r*(1+.25*sin(i*13))
   ctx.fillStyle=['#59762b','#769336','#425c21','#92a948'][i%4]
   ctx.beginPath();ctx.moveTo(u,v);ctx.lineTo(u+r*.17,v);ctx.lineTo(u+sin(i*17)*r*.43,v-r*(.65+.54*cos(i*8)));ctx.fill()
  }
  ctx.restore()
 }
 return {idle,change,strike,bounce,contact,pathAt,details,grass}
})()

}
const install141=install24
install24=function(html,player){
 return install141(html,player)
 .replace('const air140=(()=>{',()=>add142.toString().slice(add142.toString().indexOf('{')+1,-1)+'\nconst air140=(()=>{')
 .replace('const dry141=', 'const animate142=life142.idle(now);const dry141=')
 .replace('if(air140.active()||dirty||phase','if(animate142||air140.active()||dirty||phase')
 .replace("!['power','contact','swing','flight'].includes(phase)","!['ready','power','contact','swing','flight'].includes(phase)")
 .replace('let refresh=c.key!==key','let refresh=c.key!==key||phase==="ready"&&performance.now()-(c.last142||0)>160;if(refresh)c.last142=performance.now()')
 .replace('function changeClub(d){','function changeClub(d){const old142=club;')
 .replace('club=next38','club=next38;life142.change(old142)')
 .replace("style=e.target.value;if(style==='Chip')club=12;", "const old142=club;style=e.target.value;if(style==='Chip')club=12;life142.change(old142);")
 .replace("if(!guides)air140.marks();","if(!guides){life142.details();air140.marks();}")
 .replace('air140.atmosphere();if(cached24','air140.atmosphere();life142.grass();if(cached24')
 .replace('if(p[1]-levels.ground(p[0],p[2])+.025<levels.grass96(p[0],p[2]))return',"if(going){const clearance=p[1]-levels.ground(p[0],p[2])+.025;if(clearance<.62&&clearance<levels.grass96(p[0],p[2]))return}")

 .replace('let p=add(ball,up,teeLift()),track=', 'const contacts142=[];let lip142=false;let p=add(ball,up,teeLift()),track=')
 .replace('n[1]=y;result=lieAt(n)',`n[1]=y;result=lieAt(n)
 const hard142=(result==='Rough'||result==='First cut')&&life142.pathAt(n[0],n[2])
 if(!behind(result))contacts142.push({frame:i,type:hard142?'Path':result,force:-vy})`)
 .replace('if(!short103){', 'if(hard142){vx*=.78;vz*=.78;vy=bounce?0:min(7,-vy*.46)}else if(!short103){')
 .replace('(partial?.85:2.79)*loft103*steep103*Math.pow(power,1.9)','(partial?1.22:3.66)*loft103*steep103*Math.pow(power,1.65)*(1-.26*weather140.wet)')
 .replace('const run103=speed103*(low?.69:turf103?.57:.63)-check103','const run103=max(-2.15,speed103*(low?.69:turf103?.57:.63)-check103)')
 .replace("if(rim<.05&&s<2.05){result='Holed';break}",`if(!lip142&&rim<.055){
  const dx=p[0]-pin[0],dz=p[2]-pin[2],speed=hypot(vx,vz)||.001
  const cross142=(dx*vz-dz*vx)/speed,offset=abs(cross142)/.055
  if(speed<2.05*sqrt(max(0,1-offset**2))&&offset<.97){result='Holed';break}
  if(dx*vx+dz*vz<0&&speed<3.6&&offset>.16){
   lip142=true;contacts142.push({frame:track.length-1,type:'Lip',force:4})
   const sign=Math.sign(cross142),entry=atan2(dz,dx)
   const sweep=lim((1.25-offset)*3.45/speed,.24,2.85)
   const frames=Math.ceil(.055*sweep*120/(speed*.78))
   for(let j=1;j<=frames;j++){
    const a=entry+sign*sweep*j/frames
    p=[pin[0]+.055*cos(a),pin[1]+R-.009*sin(PI*j/frames),pin[2]+.055*sin(a)]
    track.push(p)
   }
   const exit=entry+sign*(sweep+1.37)
   vx=.61*speed*cos(exit);vz=.61*speed*sin(exit)
  }
 }`)
 .replace('return {track,carry,peak,result,air,hit,p,drop}',"return {track,carry,peak,result,air,hit,p,drop,contacts142,lip142,miss142:behind(result)||!!hit||abs(spin101)>8||result==='Sand'&&lie!=='Sand'}")
 .replace('let t=clockShot();flight102(t)','let t=clockShot();life142.bounce(t);flight102(t)')
 .replace("shot.landed=true;air140.landed();sound(156,.14,shortGame45()?.012:.09)","shot.landed=true;air140.landed()")
 .replace("if(shot.hit.kind==='Trunk')sound(179,.15,.15)","if(shot.hit.kind==='Trunk')life142.contact('Trunk',17)")
 .replace('function hitSound(){','function hitSound(){const variation142=life142.strike();')
 .replace('window.short45?.(club===13,power)','window.short45?.(club===13,lim(power*variation142))')
 .replace('node.playbackRate.value=[1,1.02,.93,.72]', 'node.playbackRate.value=variation142*[1,1.02,.93,.72]')
 .replace('filter.frequency.value=[16000,13800,9200,2700][i]', 'filter.frequency.value=[16000,13800,9200,2700][i]*variation142**3')
 .replace("notice((shot.contact47?shot.contact47+' · ':'')+(hit?", "notice((shot.lip142?'Lip out · ':'')+(shot.contact47?shot.contact47+' · ':'')+(hit?")
 .replace('-.022*settle*settle*(3-2*settle)','-(shot.miss142?.08:0)*settle*settle*(3-2*settle)')
}

const install142=install24
install24=function(html,player){
 const game=install142(html,player)
 return game.replace('return {render(args){\n const w=round(innerWidth*args.dpr)', `let cleared150=false
 return {render(args){
 // The ball and trail are on the HUD. Once the golfer leaves the frame,
 // keep the transparent WebGL player layer clear without resubmitting it.
 const chase150=phase==='flight'&&!tv154.replay&&club!==13&&time>=follow143()
 if(chase150&&cleared150){east.render(args,pin);return}
 cleared150=chase150
 const w=round(innerWidth*args.dpr)`).replace(/eastGame41\.js(?:\?v=\d+)?/g,"eastGame41.js?v=152").replace(/(links\/(?:play|bayplay|venues109)\.js)\?v=\d+/g,'$1?v=167').replace('function motion(){','function follow143(){return club===13||style==="Chip"||style==="Bump"||!shot||shot.air<320?1.03:1.32}\nfunction motion(){')
 .replace(/(time>=|time<|time-|put\?\.44:)1\.03/g,'$1follow143()')
 .replace('function advance(dt){',`function advance(dt){
  // Repay short display stalls gradually. The simulation and all impact cues share one clock.
  if(phase==='flight'&&club!==13&&shot.air&&clockShot()<shot.air){
   const due=dt+(shot.delay147||0)
   const pace=shot.pace147||1/60
   shot.pace147=pace*.88+min(dt,.045)*.12
   // Filter alternating short and long display intervals without
   // changing the trajectory clock or losing fractional frames.
   dt=min(due,.05,pace*1.24,shot.pace147+min(.0015,max(0,due-shot.pace147)*.16))
   shot.delay147=min(.13,due-dt)
  }`)
 .replace("abs(spin101)>8","abs(spin101)>5")
 .replace("if(dry141)air140.sky();",`if(dry141){
    air140.sky()
    // The course and HUD are separate layers. Keep their last frame during address.
    if(animate142&&cam&&!rain141&&!weather140.rain&&now-paused<900&&!canvas.style.transform){
      const gl=canvas.getContext('webgl2')
      gl.clearBufferfv(gl.COLOR,0,[0,0,0,0]);gl.clearBufferfv(gl.DEPTH,0,[1])
      player(cam.eye,cam.f,cam.r,cam.u,0,1,null)
      job=requestAnimationFrame(loop);return
    }
  }`)
}

// Injected into the course scope by install24. No extra render loop.
function television154(){
 const venue=venue29(),index=window.base115.courses.indexOf(venue.file)
 const theme=({5:'masters',9:'pga',11:'us',13:'open',4:'players',14:'playoffs',15:'playoffs'})[index]||'tour'
 const T=window.Tour28,event=()=>typeof event28==='undefined'?null:event28
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let mode=localStorage.getItem('links.broadcast154')||'Balanced'
 const css=document.createElement('style')
 css.textContent=`
 #cin140 .tv154 strong{font:800 1em/1.25 Barlow,Arial,sans-serif;text-shadow:none} #cin140 .tv154{ text-shadow:none } .hidden155{opacity:0!important}.tv154{--navy:#092b43;--a:#297fb9;--b:#073454;--hi:#ffc642;--fg:white;--ink:#102c40;--score:#098ece;--body:white;--strip:#f6f8fb;--label:#17384a;position:fixed;left:2vw;bottom:17vh;z-index:1100;width:min(23em,88vw);font:700 clamp(12px,1.16vw,18px)/1.2 Barlow,Arial,sans-serif;pointer-events:none;box-shadow:0 4px 18px #04172745;text-align:left;color:var(--body);background:linear-gradient(105deg,var(--a),var(--b));overflow:hidden;isolation:isolate}
 .tv154 *{box-sizing:border-box;letter-spacing:normal;text-transform:none;margin:0}
 .tv154.masters{--navy:white;--fg:#006747;--a:#006747;--b:#004d36;--hi:#ffd535;--score:#b31933;--label:#006747}
 .tv154.pga{--navy:#032e50;--a:#104674;--b:#062e50;--hi:#d8bd81;--score:#b71934;--strip:#e5e6e8}
 .tv154.us{--navy:#004168;--a:#003456;--b:#003456;--hi:#cd2946;--ink:white;--score:#112d58;--strip:#cd2946;--label:white}
 .tv154.open{--navy:#080923;--a:#101536;--b:#050722;--hi:#ffc400;--score:#b61c39;--strip:#090b24;--label:white;border-radius:.4em}
 .tv154.players{--navy:#003d5f;--a:#054869;--b:#003858;--hi:#d3b589;--score:#ceac79;--strip:#d3b589;--label:#08334b}
 .tv154.playoffs{--navy:#075957;--a:#0e6261;--b:#074643;--hi:#e1e6e6;--score:#b71b35;--strip:#e1e6e6}
 .tv154 .head154,.tv154 .row154,.tv154 .foot154{width:100%;display:flex;align-items:center;gap:.6em}
 .tv154 .head154{padding:.28em .7em;background:var(--navy);color:var(--fg);border-bottom:2px solid var(--hi);font-weight:800;letter-spacing:.035em}
 .tv154 .head154 img{width:2.75em;height:2em;object-fit:contain;flex:none}
 .tv154 .row154{border-top:1px solid #ffffff30;padding-left:.7em;justify-content:space-between;background:linear-gradient(90deg,#ffffff20 var(--v,0%),transparent var(--v,0%))}
 .tv154 .row154 strong{background:#e1edf5;color:#0c2c42;text-align:center;padding:.4em .64em;min-width:4em;align-self:stretch;white-space:nowrap}
 .tv154 .solo154{font-size:1.26em}.tv154 .solo154 strong{background:var(--score);color:white}
 .tv154.players strong{color:#072f45}.tv154.masters .solo154,.tv154.pga .solo154,.tv154.playoffs .solo154{background:white;color:var(--navy)}
 .tv154.masters .solo154{color:#006747}.tv154.open .solo154{background:#ffc400;color:#ae132b}
 .tv154 .foot154{justify-content:center;text-align:center;background:var(--strip);color:var(--label);padding:.45em;font-size:.94em}
 .tv154.players .foot154,.tv154.masters .head154,.tv154.tour .foot154{font-family:Georgia,serif}
 .tv154 .highlight154{color:var(--ink);background:var(--hi);text-align:center;padding:.5em}
 .tv154.center154{left:50%;translate:-50% 0;bottom:22vh}
 .tv154.right154{left:auto;right:2vw;bottom:6vh}
 @media(max-width:700px){.tv154:not(.sim154){bottom:27vh}.tv154.right154{bottom:10vh}}
 `
 document.head.append(css)
 const name=p=>String(p.name).trim().split(/\s+/).pop().toUpperCase()
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const src=theme==='tour'?window.tour121:venue.air
 // Convert opaque logo backplates to alpha once, retaining enclosed white details.
 let logo=src
 if((theme==='pga'||theme==='playoffs')&&window.pack115.logos[index]){
  const img=new Image()
  img.onload=()=>{try{
   const c=document.createElement('canvas'),w=c.width=240,h=c.height=Math.max(1,Math.min(480,Math.round(w*img.height/img.width)))
   const g=c.getContext('2d');g.drawImage(img,0,0,w,h)
   const pixels=g.getImageData(0,0,w,h),d=pixels.data,q=[]
   function visit(i){const j=i*4;if(d[j+3]===0||Math.min(d[j],d[j+1],d[j+2])>226){if(d[j+3]===1)return;d[j+3]=1;q.push(i)}}
   for(let x=0;x<w;x++){visit(x);visit((h-1)*w+x)}
   for(let y=0;y<h;y++){visit(y*w);visit(y*w+w-1)}
   for(let k=0;k<q.length;k++){const i=q[k];if(i%w)visit(i-1);if(i%w<w-1)visit(i+1);if(i>=w)visit(i-w);if(i<w*(h-1))visit(i+w)}
   for(const i of q)d[4*i+3]=0
   g.putImageData(pixels,0,0);logo=c.toDataURL('image/png')
   document.querySelectorAll('.tv154 img.mark154').forEach(x=>x.src=logo)
  }catch{}}
  img.src=src
 }
 function card(title,rows,foot='',cls=''){
  const el=document.createElement('aside');el.className='tv154 '+theme+' '+cls;el.setAttribute('role','status')
  el.innerHTML='<div class="head154"><img class="mark154" alt="">'+esc(title)+'</div>'+rows.map(([l,v,p])=>'<div class="row154 '+(rows.length===1?'solo154':'')+'" style="--v:'+(p||0)+'%"><span>'+esc(l)+'</span><strong>'+esc(v)+'</strong></div>').join('')+(foot?'<div class="foot154">'+esc(foot)+'</div>':'')
  const icon=el.querySelector('img');icon.src=logo
  if(theme==='pga'||theme==='playoffs')icon.style.filter='drop-shadow(0 0 1px white) brightness(1.35)'
  return el
 }
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length
 function field(e){return T.rows(e).filter(a=>!a.p.out&&!a.p.wd)}
 function partners(rows,me){return rows.filter(a=>a!==me).sort((a,b)=>Math.abs(a.tee-me.tee)-Math.abs(b.tee-me.tee))}
 function win(rows){
  // Approximate remaining scores using only holes already played.
  const hits=new Map(),rnd=(()=>{let r=123456;return ()=>((r=Math.imul(1664525,r)+1013904223)>>>0)/4294967296})()
  const leaders=rows.filter(a=>a.total<=rows[0].total+10)
  for(let k=0;k<600;k++){
   let best=Infinity,w=[]
   for(const a of leaders){
    const left=(4-event().r)*18+18-a.thru
    const v=a.total+Math.round(-.10*left+.68*Math.sqrt(left)*(rnd()+rnd()+rnd()+rnd()-2)*1.732)
    if(v<best){best=v;w=[a]}else if(v===best)w.push(a)
   }
   for(const a of w)hits.set(a,(hits.get(a)||0)+1/w.length)
  }
  return new Map(rows.map(a=>[a,Math.round((hits.get(a)||0)/6)]))
 }
 function history(n){
  const e=event()
  if(n!==(roundData.first42||1)||e?.playoff)return
  if(mode==='Off'||mode==='Minimal'||!e)return
  const rows=field(e),me=rows.find(a=>!a.p.id)
  if(!me)return
  let el
  {
   const order=rows.slice().sort((a,b)=>b.tee-a.tee),pairs=[]
   for(let j=0;j+1<Math.min(6,order.length);j+=2)pairs.unshift([name(order[j+1].p)+' / '+name(order[j].p),T.clock(order[j+1].tee)])
   el=e.r===4?card('FINAL PAIRINGS',pairs,'Projected groups • Local time'):card('FEATURED GROUP',[me,...partners(rows,me).slice(0,e.r===3?1:2)].map(a=>[name(a.p),signed(a.total)]),'Round '+e.r+' • '+T.clock(me.tee))
   const intro=label(profile164(me.p),'foot154');el.append(intro)
   if(e.r!==4){
    const partner=partners(rows,me)[0]?.p,bio=partner&&profile164(partner)
    if(bio)el.append(label(name(partner)+'   /   '+bio,'foot154'))
   }
   el.style.cssText='position:absolute;left:0;bottom:105%;width:min(65vw,26em)'
   ;[...el.querySelectorAll('.row154')].reverse().forEach((r,i)=>move(r,[{translate:'0 100%',opacity:0},{translate:'0 0'}],400,i*220))
  }
  return el
 }
 function trace(t){
  if(mode==='Off'||!shot.air||shot.air<75)return
  if(!shot.apex154){
   let k=0
   for(let j=1;j<=shot.air;j++)if(shot.track[j][1]>shot.track[k][1])k=j
   shot.apex154={k,feet:Math.round((shot.track[k][1]-shot.track[0][1])/.3048)}
  }
  const {k,feet}=shot.apex154
  if(t<k||t>k+125||feet<4)return
  const [x,y,z]=project(shot.track[k])
  if(z<=1)return
  ctx.save();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()
  ctx.font='bold 13px Arial';const label='APEX   '+feet+' FT',w=ctx.measureText(label).width+18
  const left=Math.max(5,Math.min(innerWidth-w-5,x-w/2)),top=Math.max(6,y-38)
  ctx.fillStyle=({masters:'#006747',open:'#090b24',playoffs:'#075957'})[theme]||'#073454'
  ctx.beginPath();ctx.rect(left,top,w*lim((t-k)/18),26);ctx.clip();ctx.fillRect(left,top,w,26);ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(label,left+9,top+18);ctx.restore()
 }
 const boardEl=()=>$('tourButton'),bug=()=>$('score')?.querySelector('.dist80,.tvDistance')
 const rowSelector162='.line80,.tvRow'
 const nodes=()=>[...boardEl().querySelectorAll(rowSelector162)]
 const move=(x,frames,ms=400,delay=0)=>!reduced&&x.animate(frames,{duration:ms*.54,delay:delay*.48,easing:'ease-in-out',fill:'backwards'})
 const reveal=[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0)'}]
 const style=document.createElement('style')
 style.textContent=`
 #hud #tourButton[data-live] {overflow:hidden;display:block}
 #hud #tourButton[data-live] :is(.line80,.tvRow){display:grid!important;position:relative}
 #hud #tourButton[data-live] :is(.line80,.tvRow)>*{position:relative;z-index:1}
 #hud #tourButton[data-live] .fill156:before{content:'';position:absolute;inset:0 0 0 auto;width:var(--width);background:#00244c;animation:bar156 .8s ease-out;transform-origin:right}
 @keyframes bar156{from{transform:scaleX(0)}to{transform:scaleX(1)}}
 #hud #tourButton[data-live] .fill156 :is(b,em){background:transparent!important;color:white;box-shadow:none;border:none;white-space:nowrap}
 #hud #tourButton[data-live] .fill156 span{color:white}
 #hud #tourButton .title156{background:#102d41;color:white;text-align:center;font:bold .93em/1.65 Georgia}
 #hud #tourButton .stripe156{text-align:center;background:#ffc738;color:#10243a;font-weight:700}
 #hud #tourButton .dual156{display:grid;grid-template-columns:24% 52% 24%;align-items:center;text-align:center;border-bottom:1px solid #fff4;font:inherit}
 #hud #tourButton .dual156 span{font-size:.82em}
 #hud #score:has(.streak156){grid-template-rows:1.61em 1.27em auto!important;overflow:visible!important;height:auto!important}
 #hud #score .streak156{width:100%!important;display:block!important;padding:.32em 0;line-height:1.35!important;height:auto!important}
 .streak156 div{display:flex;justify-content:center;gap:1.1em;flex-wrap:wrap}
 .streak156 i{font:inherit}.streak156 b{display:inline-grid;place-content:center;margin-left:.28em;width:1.35em;height:1.35em;border:1px solid;border-radius:50%}
 #hud #tourButton[data-live=rain]{width:min(38vh,65vw,360px);pointer-events:auto}
 #tourButton .radar156{position:relative;display:grid;grid-template-columns:1fr 1fr;overflow:hidden}
 #tourButton .radar156 img{width:100%;height:auto;display:block;aspect-ratio:1}
 .radar156:after{content:'';position:absolute;inset:-40%;background:radial-gradient(ellipse 20% 12%,#cd171ddc,#ffbb0099 40%,#00af7188 76%,transparent);animation:storm156 15s linear forwards}
 @keyframes storm156{from{translate:calc(-1 * var(--x)) calc(-1 * var(--y))}to{translate:var(--x) var(--y)}}
 @media(prefers-reduced-motion:reduce){.fill156:before,.radar156:after{animation:none!important}}
 #hud #score:not([data-tv80]) .tvDistance,#hud #score[data-tv80=TPC] .dist80,#hud #score[data-tv80=SH] .dist80{padding-top:.1em;box-sizing:border-box}
 #cin140 section:has(.tv154){left:50%;top:50%;bottom:auto;transform:translate(-50%,-50%);width:min(78vw,640px);max-width:92vw}
 #cin140 section:has(.tv154)>:not(.tv154),#cin140 section>small{display:none}
 #cin140 #blimp140{top:6vh}
 #cin140 .tv154{position:relative!important;inset:auto!important;width:100%!important;font-size:clamp(15px,2.1vw,29px);line-height:1.15}
 #cin140 .tv154 .head154{min-height:2.6em}
 #cin140 .tv154 .row154{min-height:2.35em;gap:.25em}
 #cin140 .tv154 .row154 span{min-width:0;overflow-wrap:anywhere}
 #cin140 .tv154 .head154 img{display:block;object-fit:contain;width:2.4em;height:1.85em;flex:none}
 #cin140 .tv154.open .head154 img{filter:brightness(0) invert(1)}
 #hud #tourButton[data-live]{--bright:#338ac5;--dark:#063453;--left:white;--right:white}
 #hud #tourButton[data-tv80=AN]{--bright:white;--dark:#00613d;--left:#005635}
 #hud #tourButton[data-tv80=AGC]{--bright:#fff;--dark:#003659;--left:#002d4e}
 #hud #tourButton[data-tv80=EL]{--bright:white;--dark:#b91730;--left:#9c122a}
 #hud #tourButton[data-tv80=CV]{--bright:#bce4ff;--dark:#074684;--left:#002b56}
 #hud #tourButton[data-tv80=STA]{--bright:#f8ce43;--dark:#070d2b;--left:#070d2b}
 #hud #tourButton[data-tv80=TPC]{--bright:#247ba5;--dark:#003451}
 #hud #tourButton[data-live] .fill156{background:var(--dark)!important;color:var(--right)!important;border:0!important;box-shadow:none!important}
 #hud #tourButton[data-live] .fill156:before{left:0;right:auto;transform-origin:left;background:var(--bright)}
 #hud #tourButton[data-live] .fill156>:is(i,span,b,em,small){color:transparent!important;background:linear-gradient(to right,var(--left) var(--width),var(--right) var(--width))!important;background-size:var(--boardW) 100%!important;background-position:var(--dx) 0!important;background-clip:text!important;-webkit-background-clip:text!important;box-shadow:none!important;border:0!important;opacity:1!important;text-shadow:none!important}
 #hud #tourButton[data-live=cut] :is(.line80,.tvRow){background:transparent!important;border-top:none!important;color:white!important}
 #hud #tourButton[data-live=cut] :is(.line80,.tvRow) span{color:white!important;background:none!important}
 #hud #tourButton[data-live] :is(.stripe156,.dual156,.news158,.stat158,.radarLabel158,.compare158){font-family:var(--face158)!important;font-weight:var(--weight158)!important;letter-spacing:var(--spacing158)}
 #hud #tourButton[data-live] .dual156>div{font:inherit}
 #hud #tourButton[data-live] .driver158{display:flex!important;flex-direction:column;align-items:flex-start;padding-left:.3em;line-height:1.12}
 #hud #tourButton[data-live] .driver158 small{font:.71em/1.1 var(--face158)!important;color:inherit!important;background:none!important;letter-spacing:0}
 #hud #tourButton[data-tv80=AN] .arrow158{background:#fff!important;color:#00613d!important}
 #hud #strip{transition:translate .28s ease}
 #hud:has(.streak156) #strip{translate:0 var(--streakRoom159,0px)}
 #hud #tourButton .arrow158{background:#102d45!important;color:white!important;white-space:nowrap}
 #hud #tourButton[data-live=rain] .radar156{display:block;aspect-ratio:1;width:100%;background-size:50% 50%;background-repeat:no-repeat;background-position:left top,right top,left bottom,right bottom}
 #hud #score .streak156{padding:0!important;line-height:1.4!important;text-align:center;white-space:normal}
 #hud #score .streak156 .sim80{position:relative!important;display:flex!important;width:100%;height:4.4em;gap:0;font-size:1em;line-height:1.08}
 #hud #score .streak156 .box80{display:grid;grid-template-rows:24% 25% 51%;font-size:.78em;gap:0}
 #hud #score .streak156 .box80>div{display:grid;place-items:center;gap:0}
 #hud #score .streak156 .box80 span{display:grid;width:1.42em;height:1.42em;place-items:center}
 #hud #score .streak156 .box80 i{font:inherit;font-style:normal}
 #hud #score .streak156 .box80>div:last-child{font-size:1.32em}
 #hud #score[data-tv80=STA] .streak156{width:82%!important}
 #hud #score[data-tv80=STA] .dist80.press158{white-space:nowrap;font-size:.6em}
 #hud #meter.tap158 :is(#ring89,#track,#readout,#locks101,#wave101){visibility:hidden}
 #hud #meter.tap158 #action{visibility:visible}
 `
 document.head.append(style)
 let saved=null,prior=[],seen='',first='',due=[],active=null,until=0,readyAt=0,movement=new Map(),streakUntil=0,nearUntil=0,storm='',rainTimer,drive=0
 const rank=a=>parseInt(String(a.pos).replace('T',''),10)
 const mine=x=>x.matches('.mine80,.top81,.extra32')
 function board(){
  const e=event(),b=boardEl()
  if(!e||!b||mode==='Off'||practice)return
  const rows=field(e),now=performance.now()
  if(active&&!b.querySelector('[data-part156]'))stop()
  nodes().forEach((r,i)=>{
   const a=mine(r)?rows.find(x=>!x.p.id):rows[i]
   if(!a)return
   const old=prior.findIndex(x=>x.p.id===a.p.id)
   if(old>=0&&rank(prior[old])!==rank(a)&&!movement.has(a.p.id)){
    movement.set(a.p.id,{d:rank(prior[old])-rank(a),end:now+1500})
    const offset=Math.max(-8,Math.min(8,old-rows.indexOf(a)))
    r.style.position='relative';r.style.zIndex=mine(r)?3:2
    move(r,[{translate:'0 '+offset*100+'%'},{translate:'0 0'}],600)
    if(mine(r))move(r,[{boxShadow:'inset 0 0 20px #ffdb44'},{boxShadow:'none'}],2400)
   }
   const cue=movement.get(a.p.id),em=r.querySelector('em')
   if(cue&&cue.end>now&&em){
    const value=em.textContent
    em.classList.add('arrow158');em.dataset.thru=value;
    move(em,[{opacity:1},{opacity:0}],180,Math.max(0,cue.end-now-180));em.textContent=(cue.d>0?'↑':'↓')+Math.abs(cue.d)
    em.style.color=cue.d>0?'#a7ffc4':'#ffada2'
    setTimeout(()=>{em.classList.remove('arrow158');em.textContent=value;em.style.color='';delete em.dataset.thru},cue.end-now)
   }
  })
  pressure(e,rows)
 }
 let closing
 function stop(force=false){
  if(!active)return
  const panel=boardEl()
  if(!force&&!reduced&&panel.querySelector('[data-part156]')){
   if(closing)return
   const kind=active,old=panel.getBoundingClientRect()
   const rows=nodes(),expanded=rows.find(x=>x.style.height&&x.style.gridTemplateColumns)
   const collapse=kind==='news'||kind==='drive'
   const stats=Array.from(panel.querySelectorAll('.feature160,.dual156,.stat158,.radar156,.radarLabel158,.news158,.stripe156'))
   const bars=kind==='win'||kind==='points'
   const duration=bars?180:140
   if(bars){
    for(const row of rows){
     const bar=row.animate([{transform:'scaleX(1)'},{transform:'scaleX(0)'}],{pseudoElement:'::before',duration,fill:'forwards',easing:'ease-in-out'})
     if(!bar.effect.pseudoElement)bar.cancel()
     move(row.lastElementChild,[{opacity:1},{opacity:0}],duration)
    }
   }
   if(expanded&&collapse){
    move(expanded,[{height:expanded.offsetHeight+'px'},{height:expanded.offsetHeight/2+'px'}],duration)
    const sub=expanded.querySelector('small.driver158,.driver158 small')
    if(sub)move(sub,[{opacity:1},{opacity:0}],duration)
   }
   if(kind==='cut'){
    const track=panel.querySelector('[data-part156]')?.firstElementChild
    if(track)move(track,[{transform:getComputedStyle(track).transform},{transform:'translateY(0)'}],duration)
   }
   for(const [i,x] of stats.entries())move(x,[{clipPath:'inset(0)'},{clipPath:'inset(0 0 100% 0)'}],duration-i*12,i*12)
   const title=panel.querySelector('.tvRound,section,.title156')
   const anchor=expanded||title||stats[0]||rows[0]
   closing=anchor.animate([{filter:'brightness(1)'},{filter:'brightness(.97)'}],{duration})
   const exit=closing
   const deadline=setTimeout(()=>{if(closing===exit)exit.onfinish?.()},duration+45)
   closing.onfinish=()=>{
    clearTimeout(deadline)
    const restore=panel.querySelector('[data-part156]')
    const from=panel.getBoundingClientRect()
    const spot=rows.find(mine)?.getBoundingClientRect()
    stop(true)
    if(!restore)return
    const target=panel.getBoundingClientRect()
    if(target.width&&target.height&&(target.height!==from.height||target.width!==old.width)){
     panel.animate([{width:from.width+'px',height:from.height+'px',overflow:'hidden'},{width:target.width+'px',height:target.height+'px',overflow:'hidden'}],{duration:245,easing:'ease-out'})
    }
    const restored=panel.querySelector('.tvRound,section')
    if(restored&&!collapse)move(restored,[{opacity:.5},{opacity:1}],190)
    nodes().forEach((row,i)=>{
     if(kind==='sg'&&mine(row)&&spot){
      move(row,[{translate:'0 '+(spot.top-row.getBoundingClientRect().top)+'px'},{translate:'0 0'}],360)
     }else if(bars||kind==='drive'){
      if(bars||i===rows.indexOf(expanded))for(const cell of [...row.children].slice(1))move(cell,[{opacity:.35},{opacity:1}],240)
     }else if(kind!=='news'||i>rows.indexOf(expanded)){
      move(row,[{translate:kind==='news'?'95% 0':'0 -5px',opacity:0},{translate:'0 0',opacity:1}],220,i*19)
     }
    })
   }
   return
  }
  if(closing){closing.onfinish=null;closing.cancel();closing=null}
  active=null;clearInterval(rainTimer)
  const b=boardEl()
  delete b.dataset.live;b.style.removeProperty('width')
  if(saved&&b.querySelector('[data-part156]'))b.replaceChildren(...saved)
  saved=null
 }
 function title(text){
  const b=boardEl()
  let h=b.querySelector('.tvRound,section')
  if(!h){h=document.createElement('div');h.className='title156';nodes()[0].before(h)}
  h.textContent=text;h.dataset.part156='1';move(h,[{opacity:0},{opacity:1}])
 }
 function label(text,cls=''){
  const x=document.createElement('div');x.className=cls;x.textContent=text;return x
 }
 function pressure(e,rows){
  const box=bug()
  if(!box||lie!=='Green'||(!e.playoff&&(e.r!==4||hole.hole!==18)))return
  const me=rows.find(a=>!a.p.id),others=rows.filter(a=>a.p.id)
  if(!me||!others.length)return
  let diff
  if(e.playoff){
   // Use the same seeded hole scores as Tour28.extra without advancing the playoff.
   let seed=e.seed+e.playoff.n*98371
   const scores=e.playoff.ids.map(id=>{
    const x=((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
    return id===0?Infinity:x<.21?-1:x<.85?0:1
   })
   diff=roundData.strokes+1-hole.par-Math.min(...scores)
  }else{
   if(others.some(a=>a.thru!==18))return
   diff=me.total+roundData.strokes+1-hole.par-others[0].total
  }
  if(diff!==0&&diff!==-1)return
  const majors=[5,9,11,13],wins=T.wins()
  const firstMajor=majors.includes(e.i)&&!majors.some(i=>wins[i]?.length)
  box.textContent=diff===0?(e.playoff?'To Extend Playoff':'To Force a Playoff'):firstMajor?'For First Major Win':!wins.some(w=>w.length)?(window.pack115.tour[0]?'For First PGA Tour Win':'For First Tour Win'):'For the Win'
  const last=$('score').querySelector('.shots80 .now80')
  if(index===13&&last){box.classList.add('press158');box.style.width=Math.ceil(last.getBoundingClientRect().right-box.getBoundingClientRect().left)+'px'}
  else box.style.width='100%'
 }
 function streak(){
  const arr=[],box=bug()
  for(let j=roundData.n-2;j>=0&&roundData.scores[j]===course.holes[j].par-1;j--)arr.unshift([j+1,roundData.scores[j]])
  if(arr.length<3||!box)return
  box.clean156=box.cloneNode(true);box.classList.add('streak156');box.textContent=arr.length+' BIRDIES IN A ROW'
  const group=label('');box.append(group)
  arr.slice(-3).forEach(([n],i)=>{
   const tmp=label('');tmp.innerHTML=sim80(n-1)
   group.className=tmp.querySelector('.sim80').className
   const c=[...tmp.querySelectorAll('.box80')].find(c=>Number(c.firstElementChild.textContent)===n)
   if(!c)return
   c.classList.remove('new89');c.style.flex='1';group.append(c);move(c,reveal,320,i*145)
  })
  const strip=$('strip'),score=$('score').getBoundingClientRect()
  if(strip){const m=strip.getBoundingClientRect(),gap=score.right>m.left&&score.left<m.right?max(0,score.bottom+14-m.top):0;strip.style.setProperty('--streakRoom159',gap+'px')}
  move(box,reveal,300,260);streakUntil=performance.now()+5100
 }
 function shotEnd(){clear164();
  if(practice||mode==='Off')return
  const y=Math.round(dist(ball,shot.p)/yd),n=hole.hole
  const stats=roundData.stats156??={}
  const stat=stats[n]??={}
  if(!roundData.strokes&&hole.par>3&&!behind(shot.result)){
   stat.drive=y;stat.finish162=shot.p.slice();if(club===0&&mode!=='Minimal')distance160=y
   if(club===0&&y>(roundData.drive154||0)){roundData.drive154=y;drive=y}
  }
  if(['Green','Holed'].includes(shot.result)&&roundData.strokes+1<=hole.par-2)stat.gir=true
  if(shot.result==='Green'&&lie!=='Green'&&plan164==='near'&&claim164())nearUntil=performance.now()+4000
  const expected=(d,g)=>d<.1?0:g?1+Math.min(1.5,1.35*(1-Math.exp(-d/5))):2.15+Math.sqrt(d)*.106
  const sg=roundData.sg155??=[0,0,0,0],d=dist(ball,pin)
  sg[lie==='Green'?3:!roundData.strokes&&hole.par>3?0:d<28?2:1]+=expected(d,lie==='Green')-1-(behind(shot.result)?1+expected(d,lie==='Green'):expected(dist(shot.p,pin),shot.result==='Green'))
 }
 function closePin(){
  nearUntil=0
  const p=$('pin'),old=p.dataset.old156
  if(!old)return
  delete p.dataset.old156
  p.innerHTML=old
  if(!reduced)move(p,[{opacity:1},{opacity:0},{opacity:1}],240)
 }
 function proximity(){
  if(!nearUntil||phase!=='ready'||lie!=='Green'||scouting)return
  const box=$('pin')
  if(performance.now()>nearUntil){closePin();return}
  if(!box.dataset.old156){box.dataset.old156=box.innerHTML;move(box,[{opacity:0},{opacity:1}])}
  const text=fmt(dist(ball,pin))+'  ·  '+lie
  if(box.textContent!==text)box.textContent=text
  const [x,y,z]=project(ball)
  if(z>0){box.style.left=lim(x+85,72,innerWidth-80)+'px';box.style.top=lim(y-36,90,innerHeight-56)+'px'}
 }
 function present(type,data){
  const e=event(),b=boardEl(),rows=field(e),lines=nodes(),me=rows.find(a=>!a.p.id)
  if(!lines.length||!me)return
  const font=getComputedStyle(lines[0].children[1])
  b.style.setProperty('--face158',font.fontFamily);b.style.setProperty('--weight158',font.fontWeight);b.style.setProperty('--spacing158',font.letterSpacing)
  const h=lines[0].getBoundingClientRect().height||22
  const own=lines.find(mine)||lines[rows.indexOf(me)]
  saved=Array.from(b.childNodes,n=>n.cloneNode(true))
  saved.forEach((x,i)=>{
   if(!x.matches?.(rowSelector162))return
   const cell=x.querySelector('em')
   if(cell?.dataset.thru){cell.classList.remove('arrow158');cell.textContent=cell.dataset.thru;cell.style.color='';delete cell.dataset.thru}
  })
  active=type;b.dataset.live=type;lines[0].dataset.part156='1';until=performance.now()+3300
  function dual(l,c,r){
   const x=label('','dual156');x.style.height=h*2+'px'
   for(const v of [l,c,r])x.append(label(v))
   b.append(x);move(x,reveal,420,b.querySelectorAll('.dual156').length*95)
  }
  if(type==='feature'){
   title(data.caption)
   const body=label('')
   body.dataset.part156='1'
   body.style.cssText='background:'+palette[0]+';color:white;font:inherit;font-family:var(--face158);text-align:left;text-transform:none;white-space:normal;line-height:1.2'
   lines[0].before(body);lines.forEach(x=>x.remove())
   b.style.width='min(82vw, 18em, 44vh)'
   if(data.art){const img=new Image();img.src=data.art;img.alt=data.caption;img.style.cssText='width:100%;display:block;height:auto;position:static';body.append(img)}
   for(const [key,val] of data.rows){
    const row=label('');row.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:.5em;padding:.46em .6em;background:#ffffff10;border-bottom:1px solid #fff3;font-size:.91em'
    row.append(label(key),label(val));body.append(row)
   }
   if(data.plan){
    const c=document.createElement('canvas');c.width=640;c.height=256
    c.style.cssText='position:static!important;display:block;width:100%!important;height:auto!important;transform:none!important;pointer-events:none'
    planView168={c,row:body.lastChild};body.prepend(c);refresh168()
   }
   const foot=label(data.foot);foot.style.cssText='text-align:center;font-size:.8em;background:#f6f8fa;color:#12304b;padding:.5em';body.append(foot)
   move(body,reveal,310);return
  }
  if(['scatter','distance','heat','chase','record'].includes(type))return fieldFeature(type,e,data,b,lines)
  if(type==='cut'){
   const limit=Math.max(rows[49].total,T.hosted(e.i)?rows[0].total+10:-Infinity)
   const k=rows.findIndex(a=>a.total>limit)
   if(k<1)return stop()
   const viewport=label(''),track=label('')
   viewport.dataset.part156='1';viewport.style.cssText='overflow:hidden;height:'+9*h+'px';viewport.append(track)
   lines[0].before(viewport);lines.forEach(r=>r.remove())
   rows.forEach((a,i)=>{
    if(i===k){
     const bar=label('Projected Cut   '+signed(limit),'stripe156');bar.style.lineHeight=h+'px';track.append(bar)
     move(bar,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],430,4000)
    }
    const r=lines[0].cloneNode(true);r.style.cssText='height:'+h+'px;box-sizing:border-box'
    r.className=r.matches('.tvRow')?'tvRow':'line80';r.querySelector('em')?.classList.remove('arrow158')
    ;[i&&a.total===rows[i-1].total?'':rank(a),name(a.p),signed(a.total),a.thru===18?'F':a.thru||'–'].forEach((v,j)=>{r.children[j].textContent=v;r.children[j].style.color=''})
    track.append(r)
    if(Math.abs(i-k+.5)<2)move(r,[{backgroundColor:'transparent'},{backgroundColor:'#ffffff66'},{backgroundColor:'transparent'}],750,4440)
   })
   const pos=i=>'translateY(-'+Math.max(0,Math.min(rows.length-8,i-4))*h+'px)'
   track.style.transform=pos(k);move(track,[{transform:'none'},{transform:pos(k)}],4000)
   const ix=rows.indexOf(me)
   if(!reduced)track.animate([{transform:pos(k)},{transform:pos(ix+(ix>=k?1:0))}],{delay:3600,duration:420,easing:'ease-in-out',fill:'forwards'})
   until+=950
  }else if(type==='rain'){
   title('Rain Delay');lines.forEach(x=>x.remove());until=Infinity
   const map=label('','radar156')
   map.style.backgroundImage=['00','10','01','11'].map(k=>'url("radar154/'+index+'-'+k+'.jpg")').join(',')
   map.style.setProperty('--x',Math.sin(windDir)*30+'%');map.style.setProperty('--y',-Math.cos(windDir)*30+'%')
   const direction=['N','NE','E','SE','S','SW','W','NW'][(Math.round(windDir*4/Math.PI)%8+8)%8]
   const status=label(''),skip=label('Skip delay','stripe156')
   skip.style.cssText='padding:.5em;cursor:pointer';status.style.fontSize='.83em'
   const credit=label('Esri World Imagery • Weather radar')
   credit.style.cssText='font-size:.76em;text-align:center;padding:.35em 0 0'
   status.style.cssText='font-size:.88em;text-align:center;padding:.3em'
   for(const a of [status,credit])a.classList.add('radarLabel158')
   b.append(map,credit,status,skip);move(map,reveal)
   let sec=15
   const update=()=>status.textContent='Moving '+direction+' · '+sec+'s'
   update();rainTimer=setInterval(()=>{if(--sec<=0)stop();else update()},1000)
  }else if(type==='drive'||type==='news'){
   const idx=type==='drive'?lines.indexOf(own):rows.findIndex(a=>a.p.id===data.id)
   const r=lines[idx]
   if(!r||type==='news'&&data.score==null)return stop()
   r.style.height=2*h+'px';r.style.gridTemplateColumns='10% 55% 35%'
   r.children[1].style.cssText='font-size:1.16em!important;white-space:normal;line-height:1.05;overflow-wrap:anywhere'
   move(r.children[1],[{scale:'.86'},{scale:'1'}],500)
   r.children[2].style.cssText='display:grid;align-content:center;height:100%;font-size:1em'
   r.children[2].style.gridColumn='3 / -1';r.children[3].style.display='none'
   move(r,[{height:h+'px'},{height:h*2+'px'}],500)
   if(type==='drive'){const driver=r.children[1];driver.classList.add('driver158');const cap=document.createElement('small');cap.textContent='Longest Drive';driver.append(cap);r.children[2].textContent=data+' YD';return}
   lines.slice(idx+1).forEach(x=>{move(x,[{translate:'0 0'},{translate:'110% 0'}],420);setTimeout(()=>x.remove(),415)})
   const details=label('','news158');details.style.cssText='text-align:center;padding:.55em;background:#041d3680;color:white'
   if(data.score!=null){
    const score=label(data.score)
    score.style.cssText='margin:.3em auto;width:1.65em;line-height:1.65em;border:2px solid;border-radius:50%;outline:1px solid;outline-offset:3px;font-size:1.4em'
    details.append(score,label(data.label+' • Hole '+data.hole),label(profile164(rows[idx].p)))
   }
   setTimeout(()=>{if(r.isConnected){r.after(details);move(details,reveal)}},420)
  }else if(type==='win'||type==='points'){
   const points=type==='points'
   title(points?(e.i===15?'Season Points':'Projected Standings'):'Win Probability')
   const order=points?projected(e):rows.slice(0,8),prob=points?null:win(rows)
   lines.forEach((r,i)=>{
    if(i>=8||!order[i]){r.remove();return}
    const a=order[i],v=points?a.points:prob.get(a)||0
    const share=points?v/Math.max(1,order[0].points)*100:v
    r.style.setProperty('--width',share+'%');r.className=(r.matches('.tvRow')?'tvRow':'line80')+' fill156'
    if(points){
     r.classList.remove('mine80','extra32','top81')
     r.children[0].textContent=i+1;r.children[1].textContent=name(a)
     r.style.setProperty('grid-template-columns','10% 44% 26% 20%','important')
     r.children[2].textContent=Math.round(v);r.children[3].textContent=a.delta?(a.delta>0?'↑':'↓')+Math.abs(a.delta):'–'
    }else{
     r.children[2].style.gridColumn='3 / -1';r.children[2].textContent=v+'%';r.children[3].style.display='none'
    }
    r.style.setProperty('--boardW',r.offsetWidth+'px')
    for(const cell of r.children)cell.style.setProperty('--dx',-cell.offsetLeft+'px')
    move(r.children[2],[{opacity:0},{opacity:1}],650)
   })
  }else if(type==='sg'){
   title('Strokes Gained')
   if(!own)return stop()
   own.firstElementChild.textContent=rank(me);const offset=own.offsetTop-lines[0].offsetTop
   lines.filter(x=>x!==own).forEach(x=>x.remove());move(own,[{translate:'0 '+offset+'px'},{translate:'0 0'}],600)
   let total=0,count=0
   for(let j=0;j<roundData.n-1;j++){
    const sample=rows.filter(a=>a.p.id&&a.thru>j).map(a=>a.p.holes[e.r-1][j]).filter(Number.isFinite)
    if(sample.length&&roundData.scores[j]){total+=avg(sample)+course.holes[j].par-roundData.scores[j];count++}
   }
   const sg=roundData.sg155||[0,0,0,0],sum=sg.reduce((a,b)=>a+b,0)
   if(!count)total=sum
   ;['Off the tee','Approach','Around green','Putting','Total'].forEach((key,i)=>{
    const v=i===4?total:sg[i]+(total-sum)/4,x=label('')
    x.style.cssText='display:flex;justify-content:space-between;padding:.2em .6em;border-top:1px solid #fff4'
    x.classList.add('stat158');x.append(label(key),label((v>0?'+':'')+v.toFixed(2)));b.append(x);move(x,reveal,320,500+i*90)
   })
  }else if(type==='compare'){
   const other=partners(rows,me)[0];if(!other)return stop()
   title('');const head=b.querySelector('.tvRound,section,.title156')
   head.style.cssText='display:flex;justify-content:space-between;padding:.25em .5em'
   head.classList.add('compare158');head.append(label(name(me.p)),label(name(other.p)))
   lines.forEach(x=>x.remove())
   b.style.width='min(17em,70vw)'
   const stats=Object.values(roundData.stats156||{}),drives=stats.map(a=>a.drive).filter(Number.isFinite)
   const scores=a=>a.p.holes[e.r-1].slice(0,a.thru).filter(Number.isFinite)
   // Opponents only have hole scores. Derive stable auto-played shot stats for this round.
   const partnerScores=scores(other),lengths=[]
   let seed=(e.seed+other.p.id*281+e.r*4099)>>>0,gir=0
   const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
   const base=282+random()*29
   partnerScores.forEach((delta,j)=>{
    if(course.holes[j].par>3)lengths.push(base+random()*36-18)
    if(random()<(delta<0?.94:delta===0?.7:.27))gir++
   })
   dual(drives.length?Math.round(avg(drives)):'–','AVG DRIVE',lengths.length?Math.round(avg(lengths)):'–')
   dual(stats.length?stats.filter(x=>x.gir).length+'/'+stats.length:'–','GIR',partnerScores.length?gir+'/'+partnerScores.length:'–')
   dual(scores(me).filter(v=>v<0).length,'BIRDIE OR BETTER',scores(other).filter(v=>v<0).length)
   dual(signed(me.today||0),'TODAY',signed(other.today||0))
  }
 }
 function projected(e){
  const table=new Map(T.standings().map((v,i)=>[v.me?null:v.name,{name:v.name,points:v.points,old:i+1}]))
  for(const a of T.rows(e)){
   const key=a.p.id?a.p.name:null
   const entry=table.get(key)||{name:a.p.name,points:0}
   entry.points+=T.points({...e,result:'Projected'},a);table.set(key,entry)
  }
  return [...table.values()].sort((a,b)=>b.points-a.points).slice(0,8).map((a,i)=>({...a,delta:a.old?a.old-i-1:0}))
 }
 function schedule(e,n){
  const rows=field(e)
  const changed=prior.length&&rows.some((a,i)=>(i<8||!a.p.id)&&rank(a)!==rank(prior.find(o=>o.p.id===a.p.id)||a))
  if(prior.length&&!e.playoff){
   let story
   for(const a of rows.slice(0,8)){
    const old=prior.find(b=>b.p.id===a.p.id)
    if(!old)continue
    for(let j=old.thru;j<a.thru;j++){
     const delta=a.p.holes[e.r-1][j]
     if(delta<=-2)story={id:a.p.id,score:course.holes[j].par+delta,hole:j+1,label:delta===-2?'Eagle':'Albatross'}
    }
   }
   if(story)due.push(['news',story])
  }
  if(changed){
   movement.clear()
   bug29();board()
  }
  prior=rows
  readyAt=0
  plan164=choice164(e,n)
 }
 function tick(){
  if(!roundData||!hole||practice||document.hidden||mode==='Off')return
  const e=event(),n=hole.hole,now=performance.now()
  if(phase!=='ready'||dialog.open||scouting||air140.active()){
   if(active&&active!=='rain')stop()
   return
  }
  const key=[roundData.seed,e?.r,n,e?.playoff?.n].join('/')
  if(seen!==key){
   if(active)stop(true)
   if(seen.split('/')[1]!==String(e?.r))prior=[]
   seen=key;due=[];streakUntil=0
   if(e)schedule(e,n)
   if(!roundData.strokes&&n===(roundData.first42||1)&&!e?.playoff&&first!==key){
    first=key
    if(!reduced){air140.startCut(false);return}
   }
  }
  if(streakUntil>0&&now>=streakUntil){streakUntil=-1;endStreak(bug())}
  if(!e)return
  if(active==="feature"&&planView168)refresh168()
  if(active&&now>=until)stop()
  if(active)return
  if(plan164!=='quiet'&&window.weather140.rain>.88&&storm!==roundData.seed&&!roundData.strokes&&last164!==key164()){
   last164=key164();storm=roundData.seed;present('rain');return
  }
  direct164(e,n,key)
 }
 function endStreak(x){
  if(!x?.clean156||x.exiting)return
  x.exiting=true
  if(reduced)x.replaceWith(x.clean156)
  else move(x,reveal.slice().reverse(),220).onfinish=()=>x.replaceWith(x.clean156)
 }
 function cancel(){
  clear164();hideNine();distance160=0;due=[];drive=0;stop()
  const x=bug()
  endStreak(x)
  if(nearUntil)closePin()
 }
 document.addEventListener('click',ev=>{
  if(active==='rain'&&boardEl().contains(ev.target)){ev.stopImmediatePropagation();ev.preventDefault();stop()}
 },true)
 function tap(){return club===13&&lie==='Green'&&dist(ball,pin)<.3048}
 function hitTap(){
  aim=angle(ball,pin);power=.035;precision=0
  swing(0)
  const track=[],frames=Math.max(10,Math.round(dist(ball,pin)*150))
  for(let j=0;j<=frames;j++)track.push(blend(ball,add(pin,up,R),j/frames))
  const drop=track.length
  for(let j=1;j<=84;j++)track.push(add(pin,up,R-Math.min(.104,4.905*(j/120)**2)))
  shot={...shot,track,drop,p:track[track.length-1],carry:0,peak:0,air:0,hit:false,result:'Holed',contacts142:[],lip142:false,miss142:false}
 }
 // Replays read a completed trajectory. Only finish() commits the stroke.
 let replay=null,cardTimer,shown160='',lowBall,lowView=false
 const palette=({4:['#003452','#d8bf8a'],5:['#006644','#ffdf54'],9:['#002f50','#d8ba72'],11:['#003c66','#db2846'],13:['#080e28','#ffcf30'],14:['#053e71','#9ed6ff'],15:['#95182d','#fff']})[index]||['#08456e','#52bbef']
 document.documentElement.style.setProperty('--tv160',palette[0])
 document.documentElement.style.setProperty('--accent160',palette[1])
 css.textContent+=`
 #replay160{position:fixed;inset:0;box-shadow:inset 0 4vh #061420,inset 0 -4vh #061420;pointer-events:none;z-index:9999;font:700 15px Barlow,Arial;color:white}
 #replay160 span,#replay160 button{position:absolute;bottom:8%;padding:11px 19px;background:var(--tv160);border:0;color:white;font:inherit}
 #replay160 span{left:4%;border-left:5px solid var(--accent160);letter-spacing:.09em}
 #replay160 button{right:4%;pointer-events:auto;cursor:pointer}
 body:has(#replay160) #hud{visibility:hidden!important}
 #hud #score #nine160{position:absolute;left:0;top:100%;display:grid;grid-template-columns:repeat(9,1fr);width:min(92vw,25em);color:white;background:var(--tv160);border-top:3px solid var(--accent160);font:700 .72em/1.5 Barlow,Arial;box-shadow:0 6px 22px #0014}
 #hud #score:has(#nine160){overflow:visible!important;z-index:90}
 #hud #score[data-tv80=AN] #nine160{right:0;left:auto}
 #hud #score #nine160 div{display:grid;place-items:center;border-right:1px solid #ffffff40;padding:.25em 0}
 #hud #score #nine160 div strong{font:inherit;border-radius:50%;width:1.55em;text-align:center}
 #hud #score #nine160 div small{font:inherit;opacity:.72}
 #hud:has(#nine160) #strip{translate:0 75px}
 #hud #tourButton .feature160{background:var(--tv160);border-top:2px solid var(--accent160);color:white;text-align:center;padding:.65em;font:700 .94em/1.4 var(--face158)}
 .feature160 canvas{display:block;width:100%;margin:.4em 0}
 .feature160 strong{display:block;font-size:1.65em}
 .feature160 small{font:inherit;font-size:.74em;opacity:.85}
 #dialog.take160[open]{
 --base:#06365b;--mid:#166399;--stripe:#18afe3;--ink:#fff;--on:#001e32;--display:Tour33,Arial,sans-serif;
 width:100vw!important;height:100dvh!important;max-height:none!important;max-width:none!important;box-sizing:border-box;padding:clamp(10px,4vh,55px) max(3vw,(100vw - 1140px)/2)!important;margin:0!important;border:none;border-radius:0;display:flex;flex-direction:column;gap:0;background:linear-gradient(125deg,color-mix(in srgb,var(--base) 93%,transparent),#03151ef7),var(--course) center/cover;color:white;overflow:hidden;font-family:Tour33,Arial,sans-serif}
 #dialog.take160[data-cast=masters]{--base:#004830;--mid:#006844;--stripe:#ffe05a;--on:#004830;--display:Georgia,serif}
 #dialog.take160[data-cast=players]{--base:#003959;--mid:#004c72;--stripe:#dabe91;--on:#002a44;--display:Georgia,serif}
 #dialog.take160[data-cast=pga]{--base:#061d40;--mid:#143567;--stripe:#d3ad61;--on:#091e3d;--display:Georgia,serif}
 #dialog.take160[data-cast=us]{--base:#003454;--mid:#03446c;--stripe:#cf2746;--on:white}
 #dialog.take160[data-cast=open]{--base:#080d24;--mid:#161e3d;--stripe:#ffdc18;--on:#111730;--display:Georgia,serif}
 #dialog.take160[data-cast=champ]{--base:#371322;--mid:#991c32;--stripe:#fff;--on:#9c132c}
 #dialog.take160 .mast163{display:flex;align-items:center;gap:1.5vw;position:static;background:linear-gradient(90deg,var(--mid) 20%,var(--base) 67%,transparent),var(--course) center 53%/cover;padding:clamp(12px,2.5vh,28px) 2.2%;border-bottom:4px solid var(--stripe);text-align:left}
 .mast163 img{width:clamp(52px,6vw,86px);height:clamp(52px,6vw,86px);background:#fff;object-fit:contain;padding:6px;box-sizing:border-box}
 #dialog.take160 .mast163 small{color:white;letter-spacing:.14em;font:bold clamp(10px,1vw,13px) Tour33,Arial;text-transform:uppercase}
 #dialog.take160 .mast163 h1{font:700 clamp(23px,3.2vw,44px)/1.1 var(--display);color:white;margin:4px 0;text-align:left}
 #dialog.take160 .mast163 p{font:500 15px/1.2 Tour33,Arial;margin:0;color:#fff;opacity:.92}
 #dialog.take160 .totals163{margin-left:auto;display:flex;align-self:stretch;background:var(--base);min-width:24%;justify-content:space-evenly;align-items:center}
 .totals163 div{flex:1;text-align:center;padding:6px 10px}
 .totals163 div+div{background:var(--stripe);color:var(--on);align-self:stretch;display:grid;align-content:center}
 .totals163 b{display:block;font-size:clamp(24px,3vw,42px);line-height:1.12}
 .totals163 span{font-weight:700;letter-spacing:.11em;font-size:11px}
 #dialog.take160 #body28{flex:1;min-height:0;overflow:auto;background:white;color:#102437;margin:0}
 #dialog.take160 #body28 .standings{display:flex;flex-direction:column;background:#f4f7fa;height:100%;margin:0;padding:0;border-radius:0;box-sizing:border-box}
 #dialog.take160 .standings nav{background:var(--base);gap:24px;padding:0 2%;border:0;margin:0;flex-shrink:0}
 #dialog.take160 .standings nav button{font:700 16px var(--display);color:#ffffffbc;padding:12px 0 9px;margin:0;border-bottom:3px solid transparent}
 #dialog.take160 .standings nav button[aria-pressed=true]{color:white;border-bottom-color:var(--stripe)}
 #dialog.take160 .find33{margin:6px 2%;color:var(--base)}
 #dialog.take160 .find33 input{background:white;border:1px solid #c8d3dc;width:min(54%,320px);padding:7px 10px}
 #dialog.take160 .standings .scroll{flex:1;min-height:0;max-height:none;overflow:auto;scrollbar-color:var(--mid) #edf2f5}
 #dialog.take160 .scroll tr>*{padding:clamp(7px,1.2vh,15px) 8px;border-bottom:1px solid #dce4ea}
 #dialog.take160 .scroll tr>*:first-child{padding-left:2%;width:10%}
 #dialog.take160 .scroll thead th{color:white;background:var(--mid);font:700 12px Tour33,Arial;letter-spacing:.08em;padding-block:6px}
 #dialog.take160 .scroll select{color:var(--on);background:var(--stripe);padding:3px 7px}
 #dialog.take160 .scroll tbody tr:nth-child(even) td{background:#f4f7fa}
 #dialog.take160 .scroll tbody tr.mine td{background:var(--base);color:white}
 #dialog.take160 .scroll tbody tr.mine td:nth-child(3){background:var(--stripe);color:var(--on);font-weight:800}
 #dialog.take160 .standings .jump33{background:var(--mid);color:white;border:0;padding:9px 2%;margin:0}
 #dialog.take160 .actions163{display:flex;gap:14px;align-items:center;padding-top:12px;flex-wrap:wrap}
 #dialog.take160 .actions163>*{box-sizing:border-box;color:white;font:600 15px Tour33,Arial;width:auto;margin:0;border:none;padding:10px;background:none;text-decoration:none;cursor:pointer}
 #dialog.take160 .actions163>*:hover{text-decoration:underline}
 #dialog.take160 .actions163 #continue{order:5;margin-left:auto;background:var(--stripe);color:var(--on);border-radius:3px;padding:12px 23px;font-weight:750}
 #dialog.take160 .actions163 #withdraw129{opacity:.76}
 #dialog.take160 .award160{margin:0;background:var(--mid)}
 @media(max-width:660px){
 #dialog.take160[open]{padding:0!important}
 #dialog.take160 .mast163{flex-wrap:wrap;padding:12px;gap:9px}
 #dialog.take160 .mast163 h1{font-size:22px}
 #dialog.take160 .mast163 p{font-size:12px}
 #dialog.take160 .totals163{width:100%}
 .totals163 div,.totals163 div+div{display:flex;align-items:center;justify-content:center;gap:8px;padding:4px}
 .totals163 b{font-size:22px}
 #dialog.take160 .actions163{padding:6px 8px 12px;gap:2px;justify-content:space-between}
 #dialog.take160 .actions163>*{font-size:13px;padding:7px 4px}
 #dialog.take160 .actions163 #continue{width:100%;padding:10px}
 #dialog.take160 .standings nav{gap:18px}
 #dialog.take160 .scroll table{font-size:14px}
 }
 #dialog.take160[open].venue89{border:0!important;border-radius:0!important;background:linear-gradient(120deg,color-mix(in srgb,var(--base) 94%,transparent),#03141df2),var(--course) center/cover!important}
 #dialog.take160[data-cast=masters] .mast163{background:linear-gradient(90deg,#fff 44%,#fffffff0 65%,#ffffff66),var(--course) center/cover}
 #dialog.take160[data-cast=masters] .mast163 :is(small,h1,p){color:var(--base)}
 #dialog.take160[data-cast=open] .totals163 div+div{color:#bd251b}
 #dialog.take160[data-cast=us] .mast163 h1,#dialog.take160[data-cast=champ] .mast163 h1{text-transform:uppercase;letter-spacing:-.025em}
 #dialog.take160[data-cast=players] .standings nav{background:var(--stripe)}
 #dialog.take160[data-cast=players] .standings nav button{color:var(--base)}
 #dialog.take160[data-cast=players] .standings nav button[aria-pressed=true]{border-bottom-color:var(--base)}
 #dialog.take160 .mast163>div:nth-child(2){flex:1;min-width:0}
 @media(max-width:660px){#dialog.take160 .mast163>div:nth-child(2){flex-basis:70%}}
 #dialog.take160[open]{background:linear-gradient(120deg,color-mix(in srgb,var(--base) 95%,transparent),#03141df7),var(--course) center/cover!important}
 #dialog.take160[data-cast=masters] .mast163 :is(small,h1,p){color:#004830!important;-webkit-text-fill-color:#004830!important}
 #dialog.take160 .standings nav button[aria-pressed=true],#dialog.take160 .standings button.jump33{color:#fff!important;background-color:var(--mid)!important;transition:none!important}
 #dialog.take160 .standings nav button[aria-pressed=true]{background-color:transparent!important}
 #dialog.take160[data-cast=players] .standings nav button[aria-pressed=true]{color:#003959!important}
 .award160{background:var(--tv160);color:white;border-left:4px solid var(--accent160);padding:10px;margin:10px auto;font-weight:700}
 `
 function hideNine(){
  clearTimeout(cardTimer)
  const x=$('nine160');if(!x)return
  if(reduced)x.remove();else move(x,reveal.slice().reverse(),220).onfinish=()=>x.remove()
 }
 function nine(){
  if(phase!=='ready'||dialog.open||air140.active()||!hole||scouting)return
  if($('nine160'))return hideNine();if(active||bug()?.classList.contains('streak156'))return
  const n=roundData.n,start=n>9?9:0,box=label('')
  box.id='nine160'
  for(let j=start;j<start+9;j++){
   const h=course.holes[j],s=roundData.scores[j]
   const c=label('');c.innerHTML=(j+1)+'<small>'+h.par+'</small><strong>'+(s||'–')+'</strong>'
   if(j===n-1)c.style.background='#ffffff30'
   if(s&&s!==h.par)c.lastChild.style.cssText='background:'+(s<h.par?'#b92742':'#edf6ff;color:#143553;border-radius:0')
   box.append(c)
  }
  $('score').append(box);move(box,reveal);cardTimer=setTimeout(hideNine,4900)
 }
 addEventListener('keydown',ev=>{
  if(replay){ev.stopImmediatePropagation();ev.preventDefault();if(['Escape','Space','Enter'].includes(ev.code))replay.skip=true}
  else if(ev.code==='KeyN'&&!ev.repeat&&!dialog.open&&!ev.metaKey&&!ev.ctrlKey){ev.stopImmediatePropagation();nine()}
 },true)
 let active164,slot164='',last164='',timer164,plan164='',strip164
 const key164=()=>[event()?.seed,event()?.r,hole.hole,event()?.playoff?.n,roundData.strokes].join('/')
 function claim164(){
  if(!event()||mode==='Off'||mode==='Minimal'||practice||last164===key164()||plan164==='quiet')return false
  last164=key164();due=[];drive=distance160=0;return true
 }
 function clear164(){
  clearTimeout(timer164)
  const a=active164;active164=null
  if(a){if(reduced)a.remove();else a.animate([{opacity:1},{opacity:0,transform:'translateY(10px)'}],160).onfinish=()=>a.remove()}
  if(strip164){const [box,old]=strip164;if(box.isConnected&&box.dataset.speed164){box.innerHTML=old;delete box.dataset.speed164}strip164=null}
 }
 function speed164(){
  if(!event()||!shot||club===13||plan164!=='speed'||!shot.track[1])return
  const box=bug()
  if(!box||!claim164())return
  strip164=[box,box.innerHTML];box.dataset.speed164='1'
  box.textContent='BALL SPEED   '+round(hypot(...sub(shot.track[1],shot.track[0]))*120*2.23694)+' MPH'
  timer164=setTimeout(clear164,2150)
 }
 function panel164(title,rows,foot,art){
  if(!claim164())return
  present('feature',{caption:title,rows,foot,art})
 }
 let planView168
 function shape164(){
  if(!curveScale()||club===13||!claim164())return
  present('feature',{caption:'SHOT PLAN',rows:[['','']],foot:'Intended flight',plan:true})
 }
 function refresh168(){
  const v=planView168
  if(!v||!v.c.isConnected){planView168=null;return}
  if(club===13||!curveScale()){planView168=null;stop();return}
  const t=flight137()
  if(v.shape===shape&&v.t===t&&v.club===club)return
  v.shape=shape;v.t=t;v.club=club
  const g=v.c.getContext('2d')
  g.fillStyle=palette[0];g.fillRect(0,0,640,256)
  g.strokeStyle='#ffffff70';g.lineWidth=3;g.setLineDash([9,10])
  g.beginPath();g.moveTo(320,226);g.lineTo(320,30);g.stroke()
  g.setLineDash([]);g.strokeStyle='#ffdf76';g.lineWidth=7;g.lineCap='round'
  g.beginPath();g.moveTo(320,226)
  g.quadraticCurveTo(320-shape*(220+900*shapeEnd105()),116,320,30);g.stroke()
  g.fillStyle='#fff';g.beginPath();g.arc(320,226,8,0,7);g.fill()
  g.lineWidth=4;g.strokeStyle='#fff';g.beginPath();g.arc(320,30,14,0,7);g.stroke()
  v.row.firstChild.textContent=round(abs(shape)*100)+'% '+(shape>0?'FADE':'DRAW')
  v.row.lastChild.textContent=abs(t)<.06?'MID':(t>0?'HIGH ':'LOW ')+round(abs(t)*100)+'%'
 }
 function location164(){
  const dir=angle(tee.xyz,pin),f=forward(dir),r=right(dir)
  const distances=[f,r,mul(f,-1),mul(r,-1)].map(v=>{
   let d=0;for(;d<65;d+=.25)if(!green(pin[0]+v[0]*d,pin[2]+v[2]*d))break
   return d
  })
  const c=document.createElement('canvas');c.width=900;c.height=500
  const g=c.getContext('2d');g.scale(2,2);g.translate(0,-68)
  landing162(g,[],0,null,{target:pin,span:max(17,...distances)*1.35,distances})
  panel164('HOLE '+hole.hole+'   /   PIN POSITION',[],'Yards to the edge of the green',c.toDataURL())
 }
 function leaders164(type,e){
  const rows=field(e),me=rows.find(a=>!a.p.id),others=rows.filter(a=>a.p.id)
  if(!me||!others.length)return
  const leader=others[0],n=hole.hole,day=e.r-1
  if(type==='momentum'){
   const group=rows.filter(a=>a.thru>=6).slice(0,4)
   if(group.length)panel164('LAST SIX HOLES',group.map(a=>[name(a.p),a.p.holes[day].slice(a.thru-6,a.thru).map(x=>signed(x)).join('  ')]),'Scores relative to par')
  }else if(type==='run'){
   const live=rows.filter(a=>a.total<=rows[0].total+4).slice(0,6)
   panel164('SUNDAY   /   RUN IN',live.map(a=>[name(a.p)+'   '+signed(a.total),18-a.thru+' left  •  '+course.holes.slice(a.thru).reduce((t,h)=>t+h.par,0)+' par']),'Remaining holes and par')
  }else if(type==='move'){
   const before=rows.map(a=>a.total-(a.today||0))
   const gains=rows.map((a,i)=>[name(a.p),1+before.filter(x=>x<before[i]).length-rank(a)]).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,4)
   if(gains.length)panel164('MOVING DAY',gains.map(([n,d])=>[n,'▲ '+d]),'Places gained since Friday')
  }else if(type==='scenario'){
   const need=leader.total-me.total-1
   panel164('PATH TO VICTORY',[['Target',signed(leader.total-1)],['Over the last '+(19-n),signed(need)]],leader.thru===18?'To beat the clubhouse leader':'If '+name(leader.p)+' finishes at '+signed(leader.total))
  }else if(type==='season'){
   const table=new Map()
   for(const t of Object.values(T.db.events))if(t.result)for(const p of t.field){
    if(p.wd)continue
    const id=p.id?p.name:'@',v=table.get(id)||[0,0]
    for(const row of p.holes)for(const x of row)if(Number.isFinite(x)){v[0]+=Number(x<0);v[1]++}
    if(v[1])table.set(id,v)
   }
   const own=table.get('@')
   if(own){const rate=own[0]/own[1];panel164('SEASON   /   BIRDIE OR BETTER',[['Per 18 holes',(18*rate).toFixed(2)],['Tour rank','#'+(1+[...table.values()].filter(a=>a[0]/a[1]>rate).length)]],'Completed events')}
  }
 }
 function profile164(p){
  if(!p.id){
   const recent=(T.db.book160||[]).slice(-24)
   // In-game ranking model, weighted toward recent finishes and major championships.
   const points=recent.reduce((sum,x,i)=>{
    const pos=Number(String(x.pos).replace('T',''))
    return sum+(pos>0?(x.result==='Champion'?1:1/pos**.68)*([5,9,11,13].includes(x.i)?100:65)*.96**(recent.length-i-1):0)
   },0)/max(8,recent.length)
   const rank=recent.length?1+window.pack115.bios.filter((b,i)=>12/Math.pow(b?.rank||i+1,.48)>points).length:0
   return [T.profile.age164&&'Age '+T.profile.age164,T.profile.town164||T.profile.country,rank?'World #'+rank:'Rookie',T.wins().flat().length+' wins'].filter(Boolean).join('  •  ')
  }
  const b=window.pack115.bios?.[window.pack115.players.indexOf(p.name)]
  return !b?'': [b.age&&'Age '+b.age,b.town?'Plays from '+b.town:b.birthplace?'Born in '+b.birthplace:null,b.rank&&'World #'+b.rank,b.wins!=null&&b.wins!==''?b.wins+' wins':null].filter(Boolean).join('  •  ')
 }
 function choice164(e,n){
  const offset=Math.abs(e.seed|0)+e.r*11
  if(e.playoff||n===(roundData.first42||1))return 'quiet'
  if(e.r===4&&n===17)return 'scenario'
  if(e.r===4&&n===10)return 'run'
  if(e.r===3&&n===11)return 'move'
  if(e.r===2&&n%6===0&&T.hasCut(e.i))return 'cut'
  if((n+offset)%4===0)return 'quiet'
  if(e.r===4&&n>=10&&n%2===0)return 'win'
  if(e.r===4&&n===15)return 'points'
  if(e.r===4&&n===8&&T.db.records160?.[index]!=null)return 'record'
  if(n===7)return 'sg'
  if(n===10)return 'compare'
  if(n===13)return 'momentum'
  const list=['shape','speed','location','distance','heat','season','scatter','nine','near','shape','heat','location','distance','season','scatter','nine','speed','location']
  const selected=list[(n+offset+Math.floor(offset/4))%list.length]
  return hole.par===3&&['distance','scatter'].includes(selected)?'location':selected
 }
 function direct164(e,n,key){
  if($('nine160')||active||!e||mode==='Minimal'||last164===key164()||plan164==='quiet')return
  const first=!roundData.strokes
  if(first&&streakUntil===0){streakUntil=-1;streak();if(bug()?.classList.contains('streak156')){claim164();return}}
  const news=due.find(x=>x[0]==='news')
  if(first&&news&&claim164()){present(...news);return}
  if(plan164==='heat'&&club===13&&lie==='Green'&&dist(ball,pin)>.5&&claim164()){present('heat');return}
  if(plan164==='distance'&&distance160){const y=distance160;if(claim164())present('distance',y);return}
  if(drive&&plan164==='nine'){const y=drive;if(claim164())present('drive',y);return}
  if(!first){
   if(roundData.strokes===1&&n%3===0&&club!==13&&plan164!=='location'&&slot164!==key164()){
    slot164=key164();location164()
   }
   return
  }
  if(slot164===key)return
  slot164=key
  if(plan164==='shape')shape164()
  else if(plan164==='location')location164()
  else if(plan164==='nine'){if(hole.par>3&&n%2)return;if(claim164())nine()}
  else if(['season','move','scenario','run','momentum'].includes(plan164))leaders164(plan164,e)
  else if(['win','points','record','cut','compare','sg','scatter'].includes(plan164)&&claim164())present(plan164)
 }
 function remember164(){
  if(shot.saved164)return
  shot.saved164=true
  const e=event(),track=shot.track
  const path=track.filter((_,i)=>i%Math.ceil(track.length/48)===0).map(p=>p.map(v=>Math.round(v*100)/100))
  path.push(shot.p.slice())
  if(roundData.strokes===0)roundData.paths164=[]
  ;(roundData.paths164??=[]).push(path)
  if(e&&!e.playoff&&!roundData.strokes&&club===0){
   const drives=e.drives164??={}
   shot.before164=drives[(e.r-1)+'/'+hole.hole]
   drives[e.r+'/'+hole.hole]=path
  }
 }
 let png165=''
 const badge165=new Image()
 badge165.onload=()=>{
  const c=document.createElement('canvas');c.width=512;c.height=Math.min(1024,Math.max(1,Math.round(512*badge165.height/badge165.width)))
  c.getContext('2d').drawImage(badge165,0,0,c.width,c.height)
  png165=c.toDataURL('image/png')
 }
 badge165.src=window.logo115(index)
 function mark165(){return png165||badge165.src}
 function wipe164(){
  if(reduced)return
  const a=label('');a.style.cssText='position:fixed;inset:0;background:linear-gradient(115deg,'+palette[0]+' 65%,'+palette[1]+' 65% 69%,'+palette[0]+' 69%);z-index:99999;display:grid;place-items:center;pointer-events:none'
  const img=new Image();img.src=mark165();img.style.cssText='width:14vmin;height:14vmin;padding:1vmin;background:white;object-fit:contain';a.append(img);document.body.append(a)
  a.animate([{translate:'-105% 0'},{translate:'0 0',offset:.45},{translate:'0 0',offset:.56},{translate:'105% 0'}],460).onfinish=()=>a.remove()
 }
 function path164(points,color,u=1){
  const n=lim(u)*(points.length-1),j=Math.floor(n)
  const arr=points.slice(0,j+1)
  if(j+1<points.length)arr.push(blend(points[j],points[j+1],n-j))
  if(arr.length>1)line(arr,color,3)
 }
 function sign164(modal,e){
  if(e.playoff)return
  const btn=$('continue'),after=btn.textContent
  btn.textContent='Review & sign →'
  btn.addEventListener('click',ev=>{
   if(btn.dataset.signed)return
   ev.stopImmediatePropagation()
   const sheet=document.createElement('dialog')
   sheet.style.cssText='width:min(730px,92vw);background:#faf9f2;color:#102d34;padding:3%;border:0;border-top:7px solid '+palette[0]+';font:600 16px Tour33,Arial'
   const day164=e.field[0].holes.findLastIndex(r=>r?.some(Number.isFinite))+1||e.r,scores=e.field[0].holes[day164-1]
   let html='<small style="color:#264c62;opacity:1">OFFICIAL SCORECARD　 /　 R'+day164+'</small><h2>'+esc(T.events[e.i].name)+'</h2>'
   for(const start of [0,9]){
    const group=course.holes.slice(start,start+9)
    const par=group.map(h=>h.par),st=par.map((v,i)=>v+scores[i+start])
    html+='<table style="table-layout:fixed;width:100%;font:inherit;text-align:center;margin:16px 0;border-spacing:2px">'
    for(const [key,arr] of [['Hole',group.map(h=>h.hole)],['Par',par],['Gross',st]]){
     html+='<tr style="background:'+(key==='Hole'?palette[0]+';color:white':'#e5ebe6')+'"><td style="width:16%;padding:6px 0">'+key+'</td>'+arr.map(x=>'<td>'+x+'</td>').join('')+'<td>'+(key==='Hole'?(start?'IN':'OUT'):arr.reduce((a,b)=>a+b,0))+'</td></tr>'
    }
    html+='</table>'
   }
   sheet.innerHTML=html+'<p style="color:#102d34;opacity:1">'+esc(pro.name)+'　 /　 '+signed(scores.reduce((a,b)=>a+b,0))+'</p><button>Back</button> <button>Confirm & sign</button>'
   document.body.append(sheet)
   const [back,sign]=sheet.querySelectorAll('button')
   for(const b of [back,sign])b.style.cssText='padding:12px 16px;color:white;border:0;cursor:pointer;background:'+palette[0]
   back.onclick=()=>sheet.close()
   sign.onclick=()=>{(e.signed164??={})[day164]=true;T.save();btn.dataset.signed='1';btn.textContent=after;sheet.close();btn.click()}
   sheet.onclose=()=>sheet.remove();sheet.showModal()
  },true)
 }
 function intro164(el,e){
  const weather=window.weather140,wet=weather.wet>.35||weather.mode==='Rain'
  const temp=([59,73,64,78,74,76,75,78,77,77,78,76,80,62,83,86][e.i]||74)+round(4*sin(e.seed+e.r))
  const box=label('','conditions164')
  box.style.cssText='display:flex;justify-content:space-around;flex-wrap:wrap;gap:10px;padding:12px;background:'+palette[0]+';color:white;border-bottom:3px solid '+palette[1]+';font:600 15px Tour33,Arial;margin:12px 0'
  for(const v of [temp+' °F',windSpeed+' MPH '+['N','NE','E','SE','S','SW','W','NW'][(Math.round(windDir*4/PI)%8+8)%8],wet?'Slower greens':'Fast greens',wet?'Soft':'Firm'])box.append(label(v))
  el.before(box)
 }
 function landing162(g,drives,mean,own,greenView){
  // Find the point on the hole route at the field's average distance.
  const start=tee.xyz,route=[start,...(hole.routingXZ||[]).map(([x,z])=>[x,start[1],z]),pin]
  let left=mean*yd,center=pin
  for(let i=1;i<route.length;i++){
   const length=dist(route[i-1],route[i])
   if(length>0&&left<=length){center=blend(route[i-1],route[i],left/length);break}
   left-=length
  }
  const a=angle(start,center),f=forward(a),r=right(a)
  const samples=drives.map(([x,y])=>add(add(center,f,(y-mean)*yd),r,x*yd))
  const pts=own?[...samples,own]:samples
  const target=greenView?pin:ground(own?blend(center,own,.38):center)
  if(!Number.isFinite(target[1]))target[1]=start[1]
  const aspect=414/242,ratio=innerWidth/innerHeight
  const span=greenView?.span||Math.max(49,...pts.map(p=>Math.max(abs(dot(sub(p,target),f)),abs(dot(sub(p,target),r))/aspect)*1.25))
  const altitude=span*max(1,aspect/ratio)/Math.tan(PI/8)+9
  const eye=add(add(target,up,altitude),f,-.08),lens=camera(eye,target,45)
  const behindScene=canvas.previousElementSibling
  const source=behindScene?.tagName==='CANVAS'?behindScene:canvas
  const projectDrive=p=>{
   const v=sub(p,eye),z=dot(v,lens.f)
   return [225+dot(v,lens.r)/z*121*max(ratio,aspect),193-dot(v,lens.u)/z*121*max(1,aspect/ratio)]
  }
  g.save()
  try{
   view.render({eye,target,fov:45,hole:hole.hole,day:hole.pins[roundData.di]?.day||hole.pins[0].day,seconds:sceneTime,golden,flagVisible:false,ballCenter:add(target,up,-15),dpr:min(devicePixelRatio,1.5)})
   const w=min(source.width,source.height*aspect),h=w/aspect
   g.beginPath();g.rect(18,72,414,242);g.clip()
   g.drawImage(source,(source.width-w)/2,(source.height-h)/2,w,h,18,72,414,242)
   g.fillStyle='#06211830';g.fillRect(18,72,414,242)
   if(greenView){
    const [x,y]=projectDrive(pin)
    g.font='bold 19px Tour33,Arial';g.textAlign='center';g.lineWidth=4
    for(const [i,d] of greenView.distances.entries()){
     const dx=[0,1,0,-1][i],dy=[-1,0,1,0][i],v=[f,r,mul(f,-1),mul(r,-1)][i]
     const [u,w]=projectDrive(add(pin,v,d))
     g.strokeStyle='#fffe';g.lineWidth=1.5;g.beginPath();g.moveTo(x,y);g.lineTo(u,w);g.stroke()
     g.fillStyle='#092238';g.fillRect(u+dx*16-15,w+dy*12-11,30,22);g.fillStyle='white';g.fillText(round(d/yd),u+dx*16,w+dy*12+7)
    }
    g.fillStyle='#ffdb42';g.beginPath();g.arc(x,y,5,0,7);g.fill()
   }
   for(const p of pts){
    const mine=p===own,q=mine?p:ground(p)
    const [x,y]=projectDrive(Number.isFinite(q[1])?q:p)
    g.beginPath();g.arc(x,y,mine?11:4.3,0,2*PI)
    g.lineWidth=mine?5:1.6;g.strokeStyle=mine?'#051928':'#06191baa';g.stroke()
    g.fillStyle=mine?'#ffda34':'#ffffffdc';g.fill()
   }
  }finally{
   g.restore()
   if(typeof static23!=='undefined'&&static23)static23.key=''
   dirty=true;paint()
  }
 }
 function slot162(n,offset){
  return (n+Math.abs((roundData.seed|0)+(event()?.r||0)*3))%6===offset
 }
 function fieldFeature(type,e,data,b,lines){
  const holeNo=hole.hole,rows=field(e),me=rows.find(a=>!a.p.id)
  const x=label('','feature160')
  x.dataset.part156='1'
  let heading='',main='',foot='',chart
  if(type==='heat'){
   const feet=dist(ball,pin)/.3048
   const chance=d=>Math.round(100/(1+(d/8.1)**1.86))
   heading='Putting • '+feet.toFixed(1)+' ft';main=chance(feet)+'% made';foot='Field • 1 to 40 ft'
   chart=true;heading='Putting heat map'
  }else if(type==='scatter'||type==='distance'){
   let seed=(e.seed+holeNo*931+e.r*21)>>>0
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   const gauss=()=>rand()+rand()+rand()-1.5
   const field=rows.filter(a=>a.p.id).map(()=>[gauss()*31,294+gauss()*39])
   const mean=field.length?Math.round(avg(field.map(a=>a[1]))):data||294
   heading=type==='distance'?'Driving distance':'Drive dispersion'
   main=type==='distance'?data+' yd':field.length?mean+' yd avg':'Landing area'
   foot=!field.length?'Hole '+holeNo:'Field • '+mean+' yd'+(type==='distance'?' • '+signed(data-mean):'')
   chart={drives:field,mean}
  }else if(type==='record'){
   const best=T.db.records160?.[index]
   if(best==null)return stop(true)
   heading='Tournament record';main=signed(best);const pace=Math.round(me.total*72/max(1,(e.r-1)*18+me.thru));foot='Pace '+signed(pace)+' • '+(pace===best?'On record':abs(pace-best)+(pace<best?' ahead':' behind'))
  }else{
   heading='Chasing the leader';main=(me.total-rows[0].total)+' back';foot=name(rows[0].p)+' '+signed(rows[0].total)+' • '+(19-holeNo)+' to play'
  }
  title(heading)
  lines.slice(3).forEach(r=>r.remove())
  if(chart){
   // Keep the bitmap out of the game's full-screen canvas and resize handlers.
   const c=document.createElement('canvas'),g=c.getContext('2d')
   c.width=900;c.height=760;g.scale(2,2)
   const txt=(v,x,y,size,color='white',align='center')=>{
    g.font=b.style.getPropertyValue('--weight158')+' '+size+'px '+b.style.getPropertyValue('--face158');g.letterSpacing=b.style.getPropertyValue('--spacing158')||'0px';g.textAlign=align;g.fillStyle=color;g.fillText(v,x,y,414)
   }
   const rect=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
   rect(0,0,450,380,palette[0]);rect(0,0,450,4,palette[1])
   if(type==='heat'){
    const feet=dist(ball,pin)/.3048,limit=Math.max(20,Math.ceil(feet/10)*10)
    txt(main.toUpperCase(),225,64,48)
    txt(feet.toFixed(1)+' FT  /  MAKE RATE',225,105,27,'#e2ebf2')
    for(let i=0;i<200;i++){
     const rate=1/(1+((i+.5)*limit/200/8.1)**1.86)
     rect(28+i*1.97,158,2.2,72,'hsl('+rate*145+',65%,45%)')
    }
    const x=28+394*feet/limit
    rect(x-5,151,10,85,'#001a31');rect(x-2,149,4,85,'white')
    g.fillStyle='white';g.beginPath();g.moveTo(x,157);g.lineTo(x-14,135);g.lineTo(x+14,135);g.fill()
    for(let j=0;j<=4;j++)txt(j*limit/4,28+j*98.5,272,26)
    txt('Distance in feet',225,337,29)
   }else{
    const drives=chart.drives,mean=chart.mean,has=type==='distance'
    txt(!drives.length?(has?data+' YD':'HOLE '+holeNo):has?data+' YD   /   '+signed(data-mean)+' VS AVG':mean+' YD FIELD AVG',225,53,34)
    landing162(g,drives,mean,has?roundData.stats156?.[holeNo]?.finish162:null)
    txt(!drives.length?(has?'● YOUR DRIVE':'LANDING AREA'):has?'● YOU     • FIELD '+mean+' YD':'HOLE '+holeNo+'   /   LANDING AREA',225,356,28,has?'#ffe697':'white')
   }

   x.style.cssText='display:block!important;position:relative!important;width:100%!important;height:auto!important;aspect-ratio:45/38;padding:0!important;border:0!important;background:url('+c.toDataURL()+') center/100% 100% no-repeat!important;overflow:hidden'
   x.setAttribute('role','img');x.setAttribute('aria-label',heading+' '+main+' '+foot)
   b.append(x);move(x,reveal);return
  }
  const big=document.createElement('strong');big.textContent=main;x.append(big)

  const note=document.createElement('small');note.textContent=foot;x.append(note);b.append(x);move(x,reveal)
 }
 function begin(){
  if(!shot.seen160&&!practice)remember164();if(shot.seen160||practice||mode==='Off'||reduced)return false
  shot.seen160=true
  const home=shot.result==='Holed',put=club===13,d=dist(ball,pin),e=event()
  let win=false
  if(home&&put&&e?.r===4&&hole.hole===18){
   const copy=JSON.parse(JSON.stringify(e))
   if(copy.playoff)T.extra(copy,roundData.strokes+1-hole.par)
   else{copy.field[0].holes[3][17]=roundData.strokes+1-hole.par;T.complete(copy)}
   win=copy.winner===0
  }
  const best=home&&(!put||d>=5.4864||hole.par-roundData.strokes-1>=2||win)||!put&&shot.result==='Green'&&dist(shot.p,pin)<.9144
  const available=mode!=='Minimal'&&last164!==key164()&&plan164!=='quiet'
  const sequence=available&&home&&(roundData.strokes+1-hole.par>=2||hole.par-roundData.strokes-1>=2)
  const compare=available&&!sequence&&shot.before164&&e?.r>1&&hole.hole%5===e.r%5
  if(!best&&!shot.perfect159&&!sequence&&!compare)return false
  const clips=[]
  if(shot.perfect159)clips.push(['Slow motion • Impact',2600])
  if(best&&put){if(win)clips.push(['Championship putt',2400]);clips.push(['Cup camera',2200])}
  else if(best)clips.push(['Flagstick',2250],['Reverse tracer',2400])
  if(compare||sequence)last164=key164()
  if(compare)clips.push(['Drive comparison',3400])
  if(sequence)clips.push(['Hole recap',3300])
  if(!clips.length)return false
  const el=document.createElement('div');el.id='replay160';el.innerHTML='<span></span><button>Skip · Space</button>'
  const mark=new Image();mark.src=mark165();mark.style.cssText='position:absolute;top:7%;right:4%;width:66px;height:50px;background:#fff;object-fit:contain;padding:5px;border-bottom:4px solid '+palette[1]
  el.insertBefore(mark,el.lastChild);el.style.visibility="hidden";wipe164()
  replay={clips,el,start:0,enter:performance.now()+230}
  el.lastChild.onclick=()=>{if(replay)replay.skip=true};document.body.append(el)
  canvas.style.transform='';window.airborne147=false
  return true
 }
 function advance160(){
  if(!replay)return false
  const r=replay
  const now=performance.now()
  if(!r.start&&!r.skip)return true
  if(!r.exit&&(r.skip||now-r.start>=r.clips[0][1])){
   if(!r.skip&&r.clips.length>1){r.clips.shift();r.start=now}
   else{r.exit=now+230;wipe164()}
  }
  if(r.exit&&now>=r.exit){
   r.el.remove();replay=null
   if(typeof static23!=='undefined'&&static23)static23.key=''
   stamp=performance.now();finish()
  }
  return true
 }
 function divot161(t){
  if(t<=.001||club<3||club>12||power<.22||style==='Chip'||!/^(Fairway|Tee|Rough|First Cut|Cut)$/.test(lie))return
  const a=aim+(dial89.path||0)*PI/180,f=forward(a),r=right(a)
  const length=.105+.095*power,width=.034+.009*power,opened=lim((t-.001)/.006)
  const at=(x,z,y=0)=>{const p=add(add(ball,f,x),r,z);p[1]=height(p[0],p[2])+y+.002;return project(p)}
  const poly=(arr,c)=>{
   if(arr.some(p=>p[2]<.08||!isFinite(p[1])))return
   ctx.fillStyle=c;ctx.beginPath();for(const p of arr)ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fill()
  }
  const rand=i=>{const v=sin(i*91.731+hole.hole)*8731;return v-Math.floor(v)}
  ctx.save()
  for(let j=0;j<3;j++){
   const pts=[]
   for(const s of [-1,1])for(let i=0;i<=26;i++){
    const k=(s===1?i:26-i)/26
    pts.push(at(.024+length*k*opened,s*width*(.93-.21*j)*(.83+.26*rand(i+32*s))*sin(PI*k)**.32))
   }
   poly(pts,['#343219','#604126','#805833'][j])
  }
  const q=max(0,t-.006),x=.024+length*.5+q*3.55,z=.024*sin(q*9),y=max(0,2.12*q-4.905*q*q)
  const slab=(k,s,h,shade=false)=>{
   const l=(k-.5)*length*opened,spin=q*17+.45*sin(PI*k)*lim(q*36)
   return at(x+l*cos(spin)-h*sin(spin)+(shade?y*.36:0),z+s*width*(.78+.21*rand(23*k))*(.64+.36*sin(PI*k)),shade?0:y+l*sin(spin)+h*cos(spin))
  }
  if(q>0&&y>0){
   for(let i=0;i<12;i++){
    const k=i/12,m=(i+1)/12
    poly([slab(k,-1,0,true),slab(m,-1,0,true),slab(m,1,0,true),slab(k,1,0,true)],'#15241155')
    poly([slab(k,-1,0),slab(m,-1,0),slab(m,1,0),slab(k,1,0)],cos(q*17)>0?'#567b2b':'#4b321f')
    poly([slab(k,1,0),slab(m,1,0),slab(m,1,-.012),slab(k,1,-.012)],i%2?'#624429':'#50361f')
   }
   for(let i=1;i<=84;i++){
    const k=rand(i),s=rand(i+250)*2-1
    poly([slab(k,s,0),slab(k+.018,s,0),slab(k+.036,s,.006+.008*rand(i+164))],['#94ac49','#59732e','#aac560'][i%3])
   }
  }
  for(let i=1;i<=132;i++){
   const v=t-.001-.009*rand(i),h=v*(.5+3.1*rand(i+136))-4.905*v*v
   if(v<=0||h<=0)continue
   const X=.03+rand(i)*length+v*(1.1+5*rand(i+282)),Z=(rand(i+432)-.5)*(.076+v*1.9)
   const b=.0012+.004*rand(i+556),rot=v*(18+i)+i
   poly([at(X-b,Z,h),at(X+b,Z,h),at(X+b*2*cos(rot),Z+b,h+sin(rot)*b*2)],['#47331e','#7d5937','#93ae49','#5b792c','#362719'][i%5])
  }
  ctx.restore()
 }
 function play160(){
  if(replay.exit||performance.now()<replay.enter)return
  if(!replay.start){replay.start=performance.now();replay.el.style.visibility=''}
  try{drawClip162()}catch(error){
   console.warn('Replay interrupted',error)
   if(replay)replay.skip=true
  }
 }
 function drawClip162(){
  const r=replay,[kind,ms]=r.clips[0],u=lim((performance.now()-r.start)/ms)
  if(r.label166!==kind){r.label166=kind;r.el.firstChild.textContent='REPLAY   /   '+kind.toUpperCase()}
  const path=shot.track,end=min(path.length-1,shot.drop||path.length-1),f=forward(aim),side=right(aim)
  let eye,target,fov=36,frame=u*end
  const impact=kind.startsWith('Slow'),cup=kind==='Cup camera',reverse=kind==='Reverse tracer'
  const v=u-.46,seconds=v*.054+v**3*(v<0?.28:.64)
  const recap=kind==='Hole recap',compare=kind==='Drive comparison',flag=kind==='Flagstick'
  if(recap||compare){
   if(!r.overhead166||r.overhead166.kind!==kind){
   const paths=recap?roundData.paths164:[shot.before164,shot.track],points=paths.flat()
   const first=paths[0][0],last=paths.at(-1).at(-1),dir=forward(angle(first,last))
   target=blend(first,last,.5)
   const radius=max(6,...points.map(q=>dist(target,q)))
   eye=add(add(target,up,radius*2.95+max(...points.map(q=>q[1]-target[1]))),dir,-.4);fov=48
   r.overhead166={kind,eye,target,fov}
   }
   ;({eye,target,fov}=r.overhead166)
   if(compare&&!r.compare166){r.compare166=true;r.el.firstChild.textContent='REPLAY   /   WHITE R'+(event().r-1)+'    •    GOLD R'+event().r}
  }else if(flag){
   eye=add(add(pin,up,1.82),side,.08);frame=max(0,end-180)+u*min(180,end);target=blend(path[Math.floor(frame)],pin,.12);fov=66
  }else if(impact){
   const follow=lim(v*2),reach=1.55+.94*follow**2
   eye=add(add(add(ball,side,reach),up,.35+.22*follow),f,-.18+.36*u)
   target=add(add(ball,up,.135+.22*follow**2),f,.29*follow)
   frame=max(0,seconds*120);fov=29+follow*9
  }else if(cup){
   eye=add(add(add(pin,f,.86),side,.28),up,.19);target=add(pin,f,-.19);frame=max(0,end-155)+lim(u*1.24)*min(end,155)
  }else if(club===13){
   eye=add(add(ball,side,1.6),up,.87);target=blend(ball,pin,.46);fov=55
  }else if(reverse){
   eye=add(add(add(pin,f,13),side,4),up,4);target=add(blend(pin,ball,.29),up,5);fov=49
  }else{
   eye=add(add(add(pin,side,12),f,4),up,2.2);frame=max(0,end-320)+u*min(320,end)
   target=blend(pin,path[Math.floor(frame)],.65);fov=46
  }
  const floor=height(eye[0],eye[2]);if(isFinite(floor))eye[1]=max(eye[1],floor+.15)
  frame=lim(frame,0,end);const j=Math.floor(frame),p=blend(path[j],path[min(j+1,end)],frame-j)
  cam=camera(eye,target,fov)
  // Reuse the same course compositor as live shots for fixed replay cameras.
  const render166=impact||flag?args=>view.render(args):course23
  render166({eye,target,fov,golden,hole:hole.hole,day:hole.pins[roundData.di]?.day||hole.pins[0].day,ballCenter:add(pin,up,-10),flagVisible:!flag&&lie!=='Green',seconds:sceneTime,dpr:min(devicePixelRatio,1.5)})
  ctx.clearRect(0,0,overlay.width,overlay.height)
  // Cull only when the full golfer and extended club are outside the replay frustum.
  const offset166=sub(add(ball,up,1),eye),depth166=dot(offset166,cam.f)
  const sy166=Math.tan(fov*PI/360),sx166=sy166*innerWidth/innerHeight
  if(!impact&&depth166>0&&abs(dot(offset166,cam.r))<depth166*sx166+4*hypot(1,sx166)&&abs(dot(offset166,cam.u))<depth166*sy166+4*hypot(1,sy166)){
   const old=time,rx=shot.react159,pose=window.pose142
   try{
    window.pose142=null;shot.react159=null;time=frame/120
    player(cam.eye,cam.f,cam.r,cam.u,motion(),power,null)
   }finally{time=old;shot.react159=rx;window.pose142=pose}
  }
  if(impact){
   const old=time,rx=shot.react159,pose=window.pose142
   try{
    window.pose142=null;shot.react159=null;shot.impact161=true
    phase=seconds<0?'swing':'flight'
    time=seconds<0?swingTiming()[0]+swingTiming()[1]+seconds:seconds
    const k=lim((abs(seconds)-.012)/.045)
    const swing=mix(seconds*5.65/max(.6,.56+.44*power),motion(),k*k*(3-2*k))
    player(cam.eye,cam.f,cam.r,cam.u,swing,power,null)
    divot161(seconds)
   }finally{phase='flight';time=old;shot.react159=rx;shot.impact161=false;window.pose142=pose}
  }
  if(recap||compare){
   const paths=recap?roundData.paths164:[shot.before164,path]
   paths.forEach((pts,i)=>{
    const k=lim(u*1.25*(recap?paths.length:1)-(recap?i:0))
    path164(pts,i%2?'#ffda44':'#ffffff',k)
    if(k>0&&k<1){const [x,y]=project(pts[Math.floor(k*(pts.length-1))]);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill()}
    if(k===1){const [x,y]=project(pts.at(-1));ctx.fillStyle='#09263e';ctx.beginPath();ctx.arc(x,y,10,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.font='bold 13px Arial';ctx.textAlign='center';ctx.fillText(recap?i+1:event().r-1+i,x,y+4)}
   });return
  }
  if(club===13)path164(path,'#ffdc61',frame/max(1,path.length-1))
  if(reverse&&j>=3){
   const tracePoints=[]
   for(let i=0;i<j;i+=max(3,Math.ceil(j/180)))tracePoints.push(path[i])
   tracePoints.push(p);line(tracePoints,'#f9f5dbce',2.2)
  }
  ball24(p,!(impact&&seconds<=0),frame)
 }

 let lastHeat,distance160
 function low(){if(lowBall!==ball){lowBall=ball;lowView=!reduced&&Math.random()<.22&&dist(ball,pin)>.5}return lowView}
 let photo160
 function trophy160(){
  if(hole.hole===18&&event()?.r===4&&phase==='flight'&&shot.result==='Holed'&&!shot.captured160){
   shot.captured160=true
   try{
    const c=document.createElement('canvas');c.width=480;c.height=270
    const g=c.getContext('2d')
    for(const a of document.querySelectorAll('body canvas'))if(a.getBoundingClientRect().width>=innerWidth*.8&&getComputedStyle(a).visibility!=='hidden')g.drawImage(a,0,0,480,270)
    photo160=c.toDataURL('image/jpeg',.8)
   }catch{photo160=null}
  }

  if(hole.hole!==18||event()?.r!==4)return
  const point=ground(add(pin,right(angle(tee.xyz,pin)),18)),[x,y,z]=project(point)
  if(!(z>1&&x>0&&x<innerWidth&&y>0&&y<innerHeight))return
  const g=ctx,k=Math.min(1,innerHeight/(z*320))
  g.save();g.translate(x,y);g.scale(k,k);g.fillStyle=palette[0];g.fillRect(-99,-340,198,340);g.translate(0,-471)
   const metal=g.createLinearGradient(-94,0,94,0)
   ;['#82491c','#fbe5a0','#a76822','#ffe695','#fffcdf','#b77928','#61351c','#edbc59','#fffbd1'].forEach((color,i)=>metal.addColorStop(i/8,color))
   const curve=(data,width,paint)=>{g.strokeStyle=paint;g.lineWidth=width;g.stroke(new Path2D(data))}
   for(let s of [1,-1]){
    g.save();g.scale(s,1)
    const path='M74 -84 C163 -131 130 -11 47 6'
    curve(path,14,'#bf8135');curve(path,6,'#ffe797');curve(path,2,'#fffcdc');g.restore()
   }
   g.fillStyle=metal
   g.fill(new Path2D('M-91 -106 L91 -106 Q86 -6 20 14 L14 22 L10 60 Q12 74 50 80 L50 88 L-50 88 L-50 80 Q-12 74 -10 60 L-14 22 L-20 14 Q-86 -6 -91 -106'))
   function band(y,w,h,color){g.fillStyle=color;g.beginPath();g.roundRect(-w/2,y,w,h,3);g.fill()}
   band(-112,190,10,metal);band(-96,177,3,'#f9df8c');band(15,48,9,metal);band(60,37,8,metal)
   band(87,122,35,'#151c1f');band(119,146,12,'#070f13');band(89,124,2,metal);band(93,85,21,'#dbb268')
   g.font='bold 10px Georgia';g.textAlign='center';g.fillStyle='#573513';g.fillText('CHAMPION',0,107)

  g.restore()
 }
 function complete(e,ids,end){
  const b=$('body28'),modal=b.closest('dialog')
  if(end&&modal){
   const ev=T.events[e.i],row=T.rows(e).find(a=>!a.p.id)
   modal.classList.add('take160')
   modal.dataset.cast=({4:'players',5:'masters',9:'pga',11:'us',13:'open',15:'champ'})[e.i]||'tour'
   modal.style.setProperty('--course','url("'+ev.pic+'")')
   const mast=label('','mast163'),info=label(''),icon=document.createElement('img')
   icon.alt='';icon.src=ev.logo
   const sub=modal.querySelector(':scope > p')
   sub.textContent=roundData.strokes+' strokes on 18'+(e.result?'   ·   '+T.earned(e)+' tokens'+(e.i===10?'':'   ·   '+T.points(e)+' pts   ·   Season '+T.total()):'')
   const title=modal.querySelector(':scope > small')
   title.textContent=ev.name+'   /   '+ev.file
   info.append(title,modal.querySelector(':scope > h1'),sub)
   const stats=label('','totals163')
   for(const [k,val] of [['Position',row.pos],['Total',T.signed(row.total)]]){
    const x=label('');x.innerHTML='<span>'+k.toUpperCase()+'</span><b></b>';x.lastChild.textContent=val;stats.append(x)
   }
   mast.append(icon,info,stats);modal.prepend(mast)
   const actions=label('','actions163'),toggle=$('board28')
   actions.append(toggle,modal.querySelector(':scope > a'),$('withdraw129'),$('continue'))
   b.after(actions);if(!ids.length)sign164(modal,e)
   if(e.result)$('withdraw129').remove()
   else $('withdraw129').onclick=()=>T.withdraw(e)
   toggle.textContent='Scorecard'
   toggle.addEventListener('click',()=>queueMicrotask(()=>{toggle.textContent=b.querySelector('.standings')?'Scorecard':'Leaderboard'}))
   modal.addEventListener('close',()=>{modal.classList.remove('take160');modal.style.removeProperty('--course');delete modal.dataset.cast},{once:true})
  }
  const gone=ids.filter(id=>!(e.playoff?.ids||[e.winner]).includes(id))
  const msg=gone.length?['Eliminated • '+gone.map(i=>e.field[i].name).join(', ')]:[]
  if(e.result&&T.log160){
   const m=T.log160(e);if(e.winner===0&&photo160)try{localStorage.setItem("links.win160."+e.i,photo160)}catch{};if(m)msg.push(m)
  }
  if(msg.length)b.prepend(label(msg.join('  /  '),'award160'))
 }
 return {tick,cancel,board,trace,mark165,speed164,intro164,trophy160,begin,advance160,play160,complete,low,get replay(){return !!replay},tap,hitTap,shotEnd,proximity,history,get rain(){return active==='rain'},get mode(){return mode}}
}
const base154=install24
install24=function(html,player){
 return base154(html,player)
 .replace("if(phase==='ready'){phase='power';","if(phase==='ready'&&tv154.tap())return tv154.hitTap();if(phase==='ready'){phase='power';")
 .replace('function meter(){',"function meter(){$('meter').classList.toggle('tap158',phase==='ready'&&!scouting&&tv154.tap());")
 .replace("$('round').onclick=()=>{dialog.close();stamp=performance.now();render()}","$('round').onclick=()=>{dialog.close();stamp=performance.now();tv154.tick();render()}")
 .replace('life142.bounce(t);flight102(t)','life142.bounce(t)')
 .replace("const open137=(style==='Flop'?.58:sand137?.38:0)","const tap158=put&&dist(ball,pin)<.3048,open137=(style==='Flop'?.58:sand137&&dist(ball,pin)<50*yd?.38:0)")
 .replace('z=-L-sign*half*sin(open137)','z=-L-sign*half*sin(open137)-(tap158&&sign>0?.42:0)')
 .replace('x=sign*half*cos(open137)','x=sign*half*cos(open137)-(tap158&&sign>0?.16:0)')
 .replace('function point(x,y,z){return add(end,rotateHead([x,y,z]))}', 'function point(x,y,z){const a=open137*.55;return add(end,rotateHead([x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a)]))}')
 .replace('const air140=(()=>{',()=>television154.toString()+'\nconst tv154=television154()\nconst air140=(()=>{')
 .replace('function situation(){','function situation(){return;')
 .replace('fade=lim(1-(clockShot()-air)/30)', 'fade=t<air?1:lim(1-(performance.now()-(shot.landed155??=performance.now())-2000)/450)')
 .replace(/const start=Math.max\(0,end-Math.round\(mix\(135,32,.*$/m,'const start=0')
 .replace('function act(){',"function act(){if(tv154.rain)return;if(phase==='ready'&&!dialog.open&&!scouting)tv154.cancel();")
 .replace('function swing(error){','function swing(error){tv154.cancel();')
 .replace('function finish(){','function finish(){tv154.shotEnd();')
 .replace('for(let k=start+(3-start%3)%3;k<=end;k+=3)', 'for(let k=start;k<=end;k+=Math.max(3,Math.ceil(air/125)))')
 .replace('function track30(p,t){','function track30(p,t){tv154.trace(t);')
 .replace('if(fade>0&&end>1)',"if(tv154.mode!=='Off'&&fade>0&&end>1)")

 .replace(/(if\(!going\)\{\$\('pin'\).style.left[^\n]+)/,'$1;tv154.proximity()')
 .replace('map();bug29()','map();bug29();tv154.board();if(phase==="ready")queueMicrotask(()=>tv154.tick())')
 .replace('if(!walk)el.prepend(badge144("Presented by"))','if(!walk){el.prepend(badge144("Presented by"));const stat=tv154.history(n);if(stat)el.querySelector("section").append(stat)}')
 .replace('cut={walk,el,direction,start:performance.now()};el.lastChild.onclick=stop','cut={walk,el,direction,start:performance.now()};el.querySelector("button").onclick=stop')
 .replace("function setup(restore){", "setInterval(()=>tv154.tick(),100);function setup(restore){")
}

function extras159(){
 const low=matchMedia('(prefers-reduced-motion: reduce)'),venue=window.base115.courses.indexOf(venue29().file)
 function impact(perfect){
  const d=dist(ball,pin),miss=dist(shot.p,pin),put=club===13,home=shot.result==='Holed'
  const lateral=(shot.p[0]-ball[0])*right(aim)[0]+(shot.p[2]-ball[2])*right(aim)[2],off=abs(lateral)/max(25,shot.carry)
  let kind='',duration=1.3
  if(home){
   const e=typeof event28==='undefined'?null:event28
   const under=hole.par-roundData.strokes-1
   const rows=e&&e.r===4&&hole.hole===18?Tour28.rows(e).filter(x=>!x.p.out&&!x.p.wd):[]
   const me=rows.find(x=>!x.p.id)
   if(me&&rows.every(x=>x===me||me.total-under<x.total)){
    kind=[5,9,11,13].includes(venue)?'major':'win';duration=kind==='major'?4:3
   }else if(under>=2||!put||d>7){kind='pump';duration=2.15}
   else if(under===1){kind='birdie';duration=1.25}

  }else if(put){
   if(shot.lip142||miss<.115){kind='knees';duration=1.85}
   else if(d<2.5)kind='step'
  }else if(club===0&&(shot.hit||/Out|Water|Lost/.test(shot.result)||shot.carry<110))kind='drop'
  else if(club===0&&off>.115)kind='signal'
  else if(perfect&&club>=3&&club<=9)kind='twirl'
  else if(shot.miss142||shot.hit)kind='inspect'
  else if(off>.055)kind='lean'
  if(!put&&perfect&&club>=3&&club<=9)kind='twirl'
  if(kind&&!low.matches)shot.react159={kind,duration,side:Math.sign(lateral)||1}

 }
 function reaction(t){
  const r=shot.react159
  if(!r)return false
  const put=club===13
  if(!put){
   r.u=lim((time-.34)/max(.55,follow143()-.39))
   return false
  }
  const start=r.kind==='walk'?max(44,shot.drop-55):r.kind==='step'||r.kind==='knees'?max(44,shot.track.length-18):shot.drop+12
  r.u=lim((t-start)/(120*r.duration))
  return dist(ball,pin)<=5&&r.u<1
 }
 return {impact,reaction}
}

const install158=install24
install24=function(html,player){
 player=player
 .replace("const pose=window.portrait20",`const rx=phase==='flight'&&shot?.react159,k159=rx?.kind,u159=rx?.u||0
 const eas159=x=>lim(x)**2*(3-2*lim(x)),amt159=eas159(u159*2.6)
 const on159=k=>k159===k?amt159:0,celebrate159=on159('win')+on159('major')+on159('pump')+.6*on159('birdie')
 const knees159=on159('knees'),lean159=on159('lean')*(rx?.side||1),walk159=on159('walk'),step159=on159('step')
 const pose=window.portrait20`)
 .replace('const spine=unit([-.03',`hip[1]-=.13*knees159
 const spine=unit([.27*lean159-.03`)
 .replace('(put?.68:.49)+crouch137','(put?.68:.49)+crouch137+.59*knees159-.57*(celebrate159+walk159+step159)')
 .replace('const face=window.portrait20',`if(celebrate159||walk159||step159)gaze=unit(blend(gaze,[.08,-.17,.98],amt159))
 if(on159('inspect'))gaze=unit(blend(gaze,[.32,-.58,.75],amt159))
 const face=window.portrait20`)
 .replace('let end=add(grip,d,radius)',`if(amt159){
  const tw=on159('twirl'),check=on159('inspect'),loose=on159('drop')+on159('signal')
  if(tw||check||loose){
   const palm159=add(add(shoulder,side,-.21),front31,.36)
   grip=blend(grip,add(palm159,Y,tw?-.12:check?-.19:-.44),amt159)
   roll=mix(roll,tw?5.72:check?2.42:5.96,amt159)
   d=rotateHead(unit(shaft))
  }
  if(put){
   grip=blend(grip,add(hip,[-.28,-.087,.23]),celebrate159+walk159+step159)
   grip=blend(grip,[-.23,.59,-L+.28],knees159)
   roll-=.91*(celebrate159+walk159+step159+knees159)
   d=rotateHead(unit(shaft))
  }
 }
 if((phase==="swing"||phase==="flight")&&shot?.impact161&&!short&&club142>=3&&club142<=12&&abs(sw)<.16&&phase!=='ready'&&!amt159){
  const travel=sw*3.42,k=lim(1-abs(sw)/.16)
  grip[1]-=.026*Math.exp(-((travel-.121)**2)/.022)*k
 }
 let end=add(grip,d,radius)`)
 .replace('let pivot=lead?',`if(walk159||step159){
  const cycle=2*PI*u159,beat=sign*sin(cycle)
  foot[2]+=(walk159*.24+step159*.13)*beat
  foot[1]+=.08*max(0,sign*cos(cycle))*sin(u159*PI)
 }
 let pivot=lead?`)
 .replace('// Two-link arm',`if(lead&&amt159){
  const loose=on159('twirl')+on159('drop')+on159('inspect')+walk159+step159
  if(loose)palm=blend(palm,add(add(root,side,.09),Y,-.6),loose)
  if(on159('signal'))palm=blend(palm,add(add(root,side,.52),Y,.21),amt159)
  if(knees159)palm=blend(palm,add(knee,[0,.075,.035]),knees159)
  if(celebrate159){
   const raise=k159==='major'?.52:k159==='win'?.32:.11
   palm=blend(palm,add(root,[.28,raise-.19*sin(u159*PI*2),.27]),celebrate159)
  }
 }
 // Two-link arm`)
 .replace('O=add(ball,Y,-R);count=num=0',`O=add(ball,Y,-R);count=num=0
 if(phase==='flight'&&shot?.react159?.u){
  const {kind,u}=shot.react159
  if(kind==='step'||kind==='walk'){
   if(kind==='walk'){
    const a=angle(ball,pin),v=lim(u*4),yaw=aim+Math.atan2(sin(a-PI/2-aim),cos(a-PI/2-aim))*v*v*(3-2*v)
    O=add(add(O,B,-.85),forward(a),min(dist(ball,pin)-.25,1.32)*lim((u-.25)/.75))
    F=forward(yaw);B=right(yaw);O=add(O,B,.85)
   }else O=add(O,B,-.46*u)
   const floor159=height(O[0],O[2]);if(isFinite(floor159))O[1]=floor159
  }
 }`)
 .replace('const color=lead?white:',"lead=lead&&club!==13;const color=lead?white:")
 .replace('roll+=pose.roll','grip[1]+=.048*(pose.tap||0)+.26*(pose.glove||0);roll+=pose.roll')
 .replace('let root=add(shoulder,side,.184*sign),palm=add(grip,d,-sign*.04)',`let root=add(shoulder,side,.184*sign),palm=add(grip,d,-sign*.04)
 if(put&&pose?.glove&&lead)palm=blend(palm,add(hip,[.21,.035,-.11]),pose.glove)
 if(put&&lead)oval(add(hip,[.105,-.049,-.144]),.047,.073,.013,white)`)
 .replace('if(window.walk140)return stride140(window.walk140.t)',"if(rx?.kind==='walk'&&u159>=.25)return stride140((u159-.25)*1.47);if(window.walk140)return stride140(window.walk140.t)")
 .replace('uniform float build119;', 'uniform float build119;uniform vec4 cloth164;')
 .replace(' pos=groundOrigin+frame119*vec3(dot(A,pt)',` float sleeve=smoothstep(.17,.26,abs(a.x))*(1.-smoothstep(.32,.42,abs(a.x)));
 float shirt=smoothstep(.045,.14,a.y)*(1.-smoothstep(.41,.53,a.y))*(1.-smoothstep(.22,.31,abs(a.x)));
 float pants=smoothstep(-.82,-.65,a.y)*(1.-smoothstep(-.31,-.12,a.y))*(1.-smoothstep(.18,.23,abs(a.x)));
 float cloth=shirt+ .74*pants+sleeve*smoothstep(.1,.29,a.y)*(1.-smoothstep(.48,.55,a.y));
 float fold=sin(77.*a.y+22.*a.x+cloth164.x*8.*a.x+3.*sin(a.z*17.));
 float gust=sin(cloth164.y*4.+a.x*13.+a.y*6.)+.4*sin(cloth164.y*7.+a.y*19.);
 pt.xyz+=cloth*(n*fold*(.001+.002*abs(cloth164.x))+vec3(cloth164.z,0.,cloth164.w)*gust*.004);
 C*=1.+cloth*fold*(.024+.048*abs(cloth164.x));
 pos=groundOrigin+frame119*vec3(dot(A,pt)`)
 .replace(" gl.uniform4fv(ploc23('joints119[0]')",` const wind164=typeof windDir==='number'?windDir-aim:0
 gl.uniform4f(ploc23('cloth164'),t,sceneTime,sin(wind164)*lim(windSpeed/8),cos(wind164)*lim(windSpeed/8))
 gl.uniform4fv(ploc23('joints119[0]')`)
 .replace('const arc=a=>at(y,.024*cos(a),.024*sin(a))',`const loosen=phase==='ready'&&club!==13?.006*sin(PI*lim(((window.pose142?.age||0)-.35-.05*k-(lead?0:.2))/.52))**2:0
  const arc=a=>at(y,(.024+loosen)*cos(a),(.024+loosen)*sin(a))`)
 .replace('x=sign*half*cos(open137)',"x=sign*half*cos(open137)+(pose&&!put?sign*.027*sin(PI*lim((pose.age-(sign>0?.06:.42))/.4))**2:0)")
 .replace('shift=short?.01*sw:.097*finish-.023*load+.072*transition','shift=short?.01*sw:.103*finish-.046*load+.082*transition')
 .replace('hip[1]-=.13*knees159','hip[1]-=.13*knees159;if(!short)hip[1]+=.016*transition*(1-load)')
 .replace('let pivot=lead?0:short?0:lim(.09*transition+1.05*finish*finish)',`if(!lead&&!short)normal=unit(add(normal,X,.17*transition*(1-finish)))
 let pivot=lead?0:short?0:lim(.055*transition+.43*finish+.62*finish*finish)`)
 .replace('foot[2]+.086]', 'foot[2]+.086-(lead&&!short?.037*transition*(1-load):0)]')
 .replace('const face=window.portrait20?',`if(put&&phase==='flight'&&shot?.lip142&&k159==='knees')gaze=unit(blend(gaze,[-.38,-.82,.36],amt159))
 const face=window.portrait20?`)
 .replace('link(add(grip,d,.13),heel,.0068,.0048,club142<3?navy:silver)',`const flex164=short?0:power*(phase==='swing'?-.031*sin(PI*transition)*transition+.009*transition**8:phase==='flight'?.009*cos(time*52)*Math.exp(-time*13):0)
 const base164=add(grip,d,.13),axis164=unit(cross(d,axisHead))
 let prev164=base164
 const pieces164=abs(flex164)>.0004?10:1
 for(let k=1;k<=pieces164;k++){
  const v=k/pieces164,pt=add(blend(base164,heel,v),axis164,4*v*(1-v)*flex164)
  link(prev164,pt,.0068-.002*(k-1)/pieces164,.0068-.002*v,club142<3?navy:silver);prev164=pt
 }`)
 const game=install158(html,player)
 return game.replace('const tv154=television154()',()=>extras159.toString()+'\nconst extra159=extras159();const tv154=television154()')
 .replace('function paint(){air140.sky();',`function paint(){air140.sky();if(phase==='flight')extra159.reaction(clockShot());`)
 .replace('air140.atmosphere();life142.grass();','air140.atmosphere();tv154.trophy160();life142.grass();')
 .replace('if(dial89.doubleHit){','shot.perfect159=dial89.doubleHit;if(dial89.doubleHit){')
 .replace("show=time<(put?.44:follow143())","show=put&&shot.react159&&d<=7||time<(put?.44:follow143())")
 .replace('{finish();return}\n let p=shot.track','{if(!extra159.reaction(t))finish();return}\n let p=shot.track')
 .replace('function point(x,y,z){const a=open137*.55;return add(end,rotateHead([x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a)]))}', 'function point(x,y,z){const a=open137*.55,v=rotateHead([x*cos(a)-z*sin(a),y,z*cos(a)+x*sin(a)]),spin=k159==="twirl"?4*PI*eas159((u159-.15)/.85):0;return add(end,add(add(mul(v,cos(spin)),cross(d,v),sin(spin)),d,(1-cos(spin))*dot(d,v)))}')
 .replace("$('round').onclick=()=>{dialog.close();stamp=performance.now();tv154.tick()", "if(!po&&!s&&tv154.mode!=='Off')tv154.intro164($('round'),e);$('round').onclick=()=>{dialog.close();stamp=performance.now();tv154.tick()")
 .replace('function finish(){tv154.shotEnd();','function finish(){if(tv154.begin())return;tv154.shotEnd();')
 .replace('function advance(dt){','function advance(dt){if(tv154.advance160())return;')
 .replace("if(time>.49&&d>5){","if(time>.49&&d>5&&shot.react159?.kind!=='walk'){")
 .replace('reset();air140.finish(result)','reset();tv154.tick();air140.finish(result)')
 .replace('function paint(){air140.sky();','function paint(){if(tv154.replay)return tv154.play160();air140.sky();')
 .replace('cam=camera(eye,target,fov)\n if(going&&!put','if(put&&!scouting&&!going&&tv154.low()){eye=add(add(ball,f,-2.1),up,.53);target=blend(ball,pin,.52);fov=42} cam=camera(eye,target,fov)\n if(going&&!put')
 .replace('if(settled){}','const oldIds160=po?.ids.slice()||[];if(settled){}')
 .replace("$('board28').onclick=()=>","tv154.complete(e,oldIds160,end);$('board28').onclick=()=>")
 .replace(/(eastGame41|links\/(?:play|bayplay|venues109))\.js\?v=\d+/g,'$1.js?v=167')
}
