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
 .replace(" $('status').innerHTML='<small>'"," const status24='<small>'").replace("fmt(dist(ball,p))+'</b>'","fmt(dist(ball,p))+'</b>';if(status24!==shot.status24){$('status').innerHTML=status24;shot.status24=status24}")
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
 if(phase==='flight'&&club!==13&&time>=1.03&&clockShot()<shot.track.length-1){
   if(static23)static23.key=''
   view.render({...args,ballCenter:null})
   return true
 }`)
 .replace('let refresh=c.key!==key',`let refresh=c.key!==key
 // Leave the prior canvas image on screen while the separate overlay animates.
 const overlayOnly=phase==='flight'&&(club===13?time>=.49:time>=1.03)
 if(!refresh&&overlayOnly&&c.clean26)return true
 c.clean26=overlayOnly`)
 .replace('const [pace23,miss23]=strike23','const [pace23,miss23,contact47]=strike23')
 .replace('shot=path(pace23,miss23)','shot=path(pace23,miss23,contact47);shot.contact47=contact47;stamp=performance.now()')
 .replace("phase='flight';time=0;hitSound();","phase='flight';time=0;hitSound();if(shot.contact47)notice(shot.contact47);")
 .replace("notice((hit?", "notice((shot.contact47?shot.contact47+' · ':'')+(hit?")
 .replace("notice(result+' · One penalty", "notice((shot.contact47?shot.contact47+' · ':'')+result+' · One penalty")
 .replace("$('meter').dataset.stage=phase;", "$('meter').dataset.stage=phase;$('meter').classList.toggle('miss47',club!==13);")
 if(new URLSearchParams(location.search).has('career')){
   h=h.replace('<script>', '<link rel="stylesheet" href="tour.css"><script src="field.js"></script><script src="tour.js"></script><script>')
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
   $('simTotal').textContent=(n===18?'Round complete':'Through '+n)+' · '+signed(scoreTotal())+'　 /　'+(n-start)+' of '+(end-start)+' simulated'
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
 .replace('18 holes &nbsp; / &nbsp; Stroke play',"' + count41 + ' played · ' + (18-count41) + ' simulated")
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
  ctx136.canvas.width=108;ctx136.canvas.height=144
  ctx136.drawImage(panel136,0,0,108,144)
  const pixels136=ctx136.getImageData(0,0,108,144).data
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
  const at=(u,v)=>point136(mid138+(u/108-.5)*width138,low138+(1-v/144)*height138,z138)
  for(let row=0;row<144;row++)for(let col=0;col<108;){
   const k=4*(108*row+col),start=col++
   while(col<108&&[0,1,2].every(j=>Math.abs(pixels136[k+j]-pixels136[4*(108*row+col)+j])<14))col++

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
 if(stage==='ready'&&!scouting)txt('action',matchMedia('(pointer:coarse)').matches?'Tap to start':'Hold Space')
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
  banner?.remove()
  shot.stats140=numbers()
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
   const opening=style==='Flop'?.58:.38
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
  if(hole.hole===18&&!walked&&lie==='Green'){
   walked=true;startCut(true);if(cut)return
  }
  situation()
 }
 function movie(){
  const {walk,start}=cut,t=(performance.now()-start)*.001,k=lim(t/(walk?6.4:2.65))
  if(k>=1){stop();return}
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
  const lift=arc(u),look=put?0:arc((k-.26)/1.92)
  const wag=put?0:arc((k-2.04)/2.05)+.67*arc((k-4.93)/1.55)
  const active=lift>0||look>0||wag>0
  next=now+(u<1?22:active?40:85)
  if(u>=1)swap=0
  window.pose142={breath:(put?.005:.017)*sin(t*1.95),look,roll:wag*(.128*sin(t*9)-.105),lift,old:u<.5?previous:club}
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
 const chase150=window.airborne147&&time>=follow143()
 if(chase150&&cleared150){east.render(args,pin);return}
 cleared150=chase150
 const w=round(innerWidth*args.dpr)`).replace(/eastGame41\.js(?:\?v=\d+)?/g,"eastGame41.js?v=152").replace(/(links\/(?:play|bayplay|venues109)\.js)\?v=\d+/g,'$1?v=151').replace('function motion(){','function follow143(){return club===13||style==="Chip"||style==="Bump"||!shot||shot.air<320?1.03:1.32}\nfunction motion(){')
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
 let queue=[],current=null,expires=0,seen='',previous=[],lastRows=[],rainAt=0,delay=null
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
 .tv154.sim154{position:relative;inset:auto;margin:.6em auto;grid-column:1/-1;font-size:clamp(11px,1vw,15px);width:min(30em,86vw)}
 .tv154.center154{left:50%;translate:-50% 0;bottom:22vh}
 .tv154.right154{left:auto;right:2vw;bottom:6vh}
 .tv154 .map154{display:grid;grid-template-columns:50% 50%;position:relative;overflow:hidden}
 .tv154 .map154 img{display:block;width:100%;aspect-ratio:1}
 .tv154 .map154:after{content:'';position:absolute;inset:-20%;animation:storm155 15s linear forwards;background:radial-gradient(ellipse 35% 24% at 12% 45%,#ed3c2aa8,#ffc83199 36%,#15de7b88 66%,transparent),radial-gradient(ellipse 30% 38% at 21% 8%,#ffdc4f88,#39d69288,transparent)}
 @keyframes storm155{from{translate:15% 18%}to{translate:calc(15% + var(--dx)) calc(18% + var(--dy))}} #delay154{padding:0;background:#082235;border:none;max-height:96vh;overflow:auto;margin:auto;inset:0;width:fit-content}
 #delay154::backdrop{background:#00132688}#delay154 button{display:block;width:100%;padding:12px;color:white;background:#104976;border:none;cursor:pointer;font-weight:bold}
 #delay154 #cin140 .tv154 strong{font:800 1em/1.25 Barlow,Arial,sans-serif;text-shadow:none} #cin140 .tv154{ text-shadow:none } .hidden155{opacity:0!important}.tv154{position:relative;inset:auto;width:min(84vw,50vh,390px)}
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
 function clear(){restore();queue=[];current?.remove();current=null;expires=0}
 function offer(priority,...args){
  if(mode==='Off'||mode==='Minimal'&&priority<8||practice)return
  queue.push({priority,args});queue.sort((a,b)=>b.priority-a.priority)
 }
 function enter(el){
  if(!reduced&&el.textContent.includes('BIRDIE STREAK'))el.animate([{scale:'.9',opacity:0},{scale:'1.04',opacity:1},{scale:'1'}],{duration:460})
  else if(!reduced)el.animate([{opacity:0,transform:'translateX(-35px)'},{opacity:1,transform:'none'}],{duration:290,easing:'ease-out'})
 }
 const avg=a=>a.reduce((s,x)=>s+x,0)/a.length
 const freq=()=>mode==='Full'?3:5
 const pick=(n,s)=>Math.floor((n-1)%freq())===Math.floor(Math.abs(Math.sin(roundData.seed*32+s+Math.floor((n-1)/freq())*5))*freq())%freq()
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
  let rem=100
  return leaders.map(a=>[a,hits.get(a)||0]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([a,x])=>{const p=Math.min(rem,Math.round(x/6));rem-=p;return [name(a.p),p+'%',p]})
 }
 function news(rows,e,me){
  const before=previous;previous=rows
  if(!before.length||e.playoff)return
  const leader=rows[0]
  if(leader.p.id&&leader.total<rows[1]?.total&&before[0].p.id!==leader.p.id){
   offer(9,'TOUR UPDATE',[[name(leader.p),signed(leader.total)]],'Takes the outright lead');return
  }
  for(const a of rows.slice(0,10)){
   if(!a.p.id||a.total>leader.total+5)continue
   const old=before.find(b=>b.p.id===a.p.id)
   if(!old)continue
   for(let j=old.thru;j<a.thru;j++){
    const d=a.p.holes[e.r-1][j]
    if(d<=-2){offer(9,'TOUR UPDATE',[[name(a.p),signed(a.total)]],(course.holes[j].par+d===1?'Ace':d===-2?'Eagle':'Albatross')+' at '+(j+1));return}
   }
  }
 }
 function teeCards(n,e){
  if(!e||e.playoff)return
  const rows=field(e),me=rows.find(a=>!a.p.id)
  if(!me||rows.length<2)return
  news(rows,e,me)
 }
 function between(finalSim=false){
  const host=dialog.querySelector('.between86,#autoPaper'),e=event()
  if(!host||!e||practice||mode==='Off'||!dialog.open)return
  if(host.id==='autoPaper'&&!finalSim){
   if(!host.dataset.recent){host.dataset.recent='1';recent(host,e)}
   return
  }
  if(host.dataset.played)return
  host.dataset.played='1'
  const rows=field(e),me=rows.find(a=>!a.p.id)
  if(!me||e.playoff)return
  const n=finalSim?roundData.scores.filter(Boolean).length:hole.hole
  const pal=partners(rows,me)[0],items=[]
  if(!pal)return
  if(!previous.length)previous=rows
  news(rows,e,me)
  const update=queue.find(a=>a.args[0]==='TOUR UPDATE')
  queue=queue.filter(a=>a!==update)
  const ds=moves(rows)
  const cut=e.r===2&&T.hasCut(e.i)&&n%4===0&&roundData.cut155!==n&&mode!=='Minimal'
  if(cut||update||ds.some((x,i)=>x&&(i<9||!rows[i].p.id))){
   const panel=list(rows,cut)

   items.push([panel.el,panel.k>0?9250:3200,()=>{
    if(panel.k>0){roundData.cut155=n;return}
    if(update){
     spotlight(panel.el,update.args)
    }else panel.all.slice(0,9).forEach((x,i)=>lift(x,ds[x.dataset.idx||i],!rows[x.dataset.idx||i].p.id))
   }])
   if(update&&panel.k>0)items.push([card(...update.args),3000])
  }
  if(mode!=='Minimal'){
   if(n%6===0||finalSim){
    let gain=0,count=0
    for(let j=0;j<n;j++){
     const pool=rows.filter(a=>a.p.id&&a.thru>j).map(a=>a.p.holes[e.r-1][j]).filter(Number.isFinite)
     if(pool.length&&roundData.scores[j]){gain+=avg(pool)+course.holes[j].par-roundData.scores[j];count++}
    }
    if(count){
     const cats=['Off the tee','Approach','Around green','Putting'],sg=roundData.sg155||[0,0,0,0]
     const drift=(gain-sg.reduce((s,x)=>s+x,0))/4
     const fmt=x=>(x>0?'+':'')+x.toFixed(2)
     items.push([card(pro.name+' • STROKES GAINED',cats.map((v,i)=>[v,fmt(sg[i]+drift)]).concat([['Total',fmt(gain)]]),'Estimated split • '+count+' comparable holes'),4400,null,true])
    }
   }
   if(n%9===0||finalSim){
    const stats=a=>{
     const h=a.p.holes[e.r-1].slice(0,a.thru).filter(Number.isFinite)
     return [a.thru,signed(a.today||0),h.filter(x=>x<0).length,h.filter(x=>x===0).length,h.filter(x=>x>0).length]
    }
    const l=stats(me),r=stats(pal)
    const comp=card('PLAYING PARTNERS',[])
    ;['', 'Through','Today','Birdies or better','Pars','Bogeys or worse'].forEach((label,i)=>{
     const line=document.createElement('div');line.className='row154';line.style.cssText='display:grid;grid-template-columns:42% 29% 29%;padding:.38em;text-align:center'
     line.innerHTML='<span>'+label+'</span><span>'+esc(i?l[i-1]:name(me.p))+'</span><span>'+esc(i?r[i-1]:name(pal.p))+'</span>';comp.append(line)
    })
    items.push([comp,4300,null,true])
   }
   if(e.r===4&&n>=13&&n<18&&e.i!==15&&n%2){
    const total=new Map(T.standings().map(a=>[a.me?null:a.name,a.points]))
    const old=[...total.keys()]
    for(const a of T.rows(e)){
     const key=a.p.id?a.p.name:null
     total.set(key,(total.get(key)||0)+T.points({...e,result:'Projected'},a))
    }
    const order=[...total].sort((a,b)=>b[1]-a[1]).map(([k,v],i)=>[(i+1)+'   '+(k||pro.name),v,k]).filter((a,i)=>i<3||a[2]===null)
    const pts=card(window.pack115.tour[0]?'PROJECTED FEDEXCUP':'PROJECTED SEASON POINTS',order.map(a=>a.slice(0,2)),'If current positions hold')
    const prior=order.slice().sort((a,b)=>old.indexOf(a[2])-old.indexOf(b[2]))
    pts.querySelectorAll('.row154').forEach((r,i)=>r.dataset.delta=prior.indexOf(order[i])-i)
    items.push([pts,3400])
   }
   if(e.r>=3&&n<18&&n%3===0){
    const best=win(rows),other=100-best.reduce((s,x)=>s+x[2],0)
    items.push([card('WIN PROBABILITY',[...best,['Others',other+'%',other]],'Estimate • Round '+e.r),3400])
   }
  }
  pending=items.filter(([el])=>!['LEADERBOARD','SECOND ROUND'].includes(el.firstChild.textContent))
  const id=++epoch
  const valid=()=>dialog.open&&host.isConnected&&epoch===id
  async function play(){
   const wait=t=>new Promise(resolve=>setTimeout(resolve,t))
   for(const [panel,ms,start,extend] of items){
    if(!valid())return
    if(!extend){
     motion(host,[{transform:'perspective(900px) rotateX(0)'},{transform:'perspective(900px) rotateX(90deg)'}],250)
     await wait(245);if(!valid())return
     host.style.display='none'
    }
    pending=pending.filter(entry=>entry[0]!==panel)
    panel.classList.add('sim154')
    panel.style.cssText='position:relative;inset:auto;margin:auto;grid-column:1/-1;width:min(85vw,48em);font-size:clamp(11px,1.35vw,17px)'
    host.after(panel)
    if(!extend)motion(panel,[{transform:'perspective(900px) rotateX(-90deg)'},{transform:'none'}],250)
    else motion(panel,[{clipPath:'inset(0 0 100%)',scale:panel.textContent.includes('PARTNERS')?'.65 1':'1'},{clipPath:'inset(0)',scale:'1'}],600)
    start?.();decorate(panel,panel.firstChild.textContent)
    if(panel.firstChild.textContent.includes('STROKES GAINED'))motion(panel.firstChild,[{translate:'0 350%',background:'#f5bd31'},{translate:'0 0'}],600)
    if(panel.firstChild.textContent.includes('WIN PROBABILITY')||panel.firstChild.textContent.startsWith('PROJECTED')){
     panel.querySelectorAll('.row154').forEach((r,i)=>{
      const col=r.querySelector('strong'),old=col.cloneNode()
      old.textContent=rows[i]?signed(rows[i].total):'–'
      old.style.cssText='position:absolute;inset:0 0 0 auto'
      r.style.position='relative';r.append(old);motion(old,[{opacity:1},{opacity:0}],450);setTimeout(()=>old.remove(),435)
     })
    }
    await wait(ms);if(!valid())return
    if(!extend){motion(panel,[{transform:'none'},{transform:'perspective(900px) rotateX(-90deg)'}],250);await wait(245)}
    panel.remove();host.style.display=''
    if(!extend)motion(host,[{transform:'perspective(900px) rotateX(90deg)'},{transform:'none'}],250)
    await wait(600)
   }
  }
  if(window.weather140.rain>.88&&rainAt!==roundData.seed){rainAt=roundData.seed;delayRain(host);delay.addEventListener('close',play,{once:true})}
  else play()
 }
 function recent(host,e){
  const results=T.db.history.flat().map(a=>[a[0],a[1]==='Finished'?a[2]:a[1]])
  for(const ev of Object.values(T.db.events))if(ev.result&&ev!==e)results.push([T.events[ev.i].name,ev.result==='Finished'?T.rows(ev).find(a=>!a.p.id)?.pos:ev.result])
  if(!results.length)return
  const strip=card('LAST FIVE STARTS',[],results.slice(-5).reverse().map(a=>a[1]).join('   •   '),'sim154')
  host.after(strip);motion(strip,unfold);setTimeout(()=>{motion(strip,unfold.slice().reverse());setTimeout(()=>strip.remove(),400)},2600)
 }
 function spotlight(el,args){
  const rows=[...el.querySelectorAll('.row154')]
  const target=rows.find(r=>r.textContent.includes(args[1][0][0]))
  for(const r of rows)if(r!==target)motion(r,[{scale:'1'},{scale:'1 0',opacity:0}],330)
  setTimeout(()=>{if(!el.isConnected)return
   const big=card(...args);el.replaceChildren(...big.children)
   motion(el.children[1],[{scale:'.7'},{scale:'1'}]);motion(el.lastChild,unfold,400,260)
  },320)
 }
 function history(n){
  const e=event(),key='links.holes154.'+index
  let data={}
  try{data=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
  if(e&&!e.playoff){
   const record=data[e.seed]??={}
   for(let j=0;j<e.r-1;j++){
    if(record[j])continue
    record[j]=course.holes.map((h,k)=>e.field.filter(p=>!p.wd&&!(p.out&&j>1)&&Number.isFinite(p.holes[j][k])).map(p=>h.par+p.holes[j][k])).map(a=>[a.reduce((s,v)=>s+v,0),a.length])
   }
   if(e.r>1)try{localStorage.setItem(key,JSON.stringify(data))}catch{}
  }
  let total=0,count=0
  for(const ev of Object.values(data))for(const rd of Object.values(ev)){
   total+=rd[n-1][0];count+=rd[n-1][1]
  }
  if(mode==='Off'||mode==='Minimal'||!e)return
  const rows=field(e),me=rows.find(a=>!a.p.id)
  if(!me)return
  let el
  if(n===1){
   const order=rows.slice().sort((a,b)=>b.tee-a.tee),pairs=[]
   for(let j=0;j+1<Math.min(6,order.length);j+=2)pairs.unshift([name(order[j+1].p)+' / '+name(order[j].p),T.clock(order[j+1].tee)])
   el=e.r===4?card('SUNDAY PAIRINGS',pairs,'Projected groups • Local time'):card('FEATURED GROUP',[me,...partners(rows,me).slice(0,e.r===3?1:2)].map(a=>[name(a.p),signed(a.total)]),'Round '+e.r+' • '+T.clock(me.tee))
   el.style.cssText='position:absolute;left:0;bottom:105%;width:min(65vw,26em)'
   ;[...el.querySelectorAll('.row154')].reverse().forEach((r,i)=>motion(r,[{translate:'0 100%',opacity:0},{translate:'0 0'}],400,i*220))
  }else{
   const av=course.holes.map((h,j)=>{
    const sample=rows.filter(a=>a.thru>j).map(a=>a.p.holes[e.r-1][j]).filter(Number.isFinite)
    return sample.length?avg(sample):null
   }),d=av[n-1]
   if(count&&(n%2||d==null))el=card('HISTORICAL SCORING',[['Average',(total/count).toFixed(2)]],count+' recorded field scores')
   else if(d!=null)el=card('HOLE DIFFICULTY',[['Rank '+(1+av.filter(x=>x!=null&&x>d).length)+' / '+av.filter(x=>x!=null).length,(hole.par+d).toFixed(2)]],'Field scoring average')
   if(!el)return
   el.style.cssText='position:absolute;bottom:0;left:calc(100% + 1rem);width:min(42vw,23em)'
   const wipe=[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}]
   motion(el,wipe,430);setTimeout(()=>{if(el.isConnected){motion(el,wipe.reverse(),380);setTimeout(()=>el.remove(),375)}},2140)
  }
  return el
 }
 function pressure(){
  const e=event()
  if(!e||lie!=='Green'||(!e.playoff&&(e.r!==4||hole.hole!==18)))return
  const rows=field(e),me=rows.find(a=>!a.p.id),others=rows.filter(a=>a.p.id)
  if(!me||!others.length||(!e.playoff&&!others.every(a=>a.thru===18)))return
  if(e.playoff&&roundData.strokes+1>hole.par+1)return
  const diff=me.total+roundData.strokes+1-hole.par-others[0].total
  if(!e.playoff&&diff!==0&&diff!==-1)return
  const delta=roundData.strokes+1-hole.par
  offer(11,e.playoff?'SUDDEN DEATH':diff?'MUST MAKE TO WIN':'MUST MAKE TO FORCE A PLAYOFF',[[({'-2':'Eagle','-1':'Birdie',0:'Par',1:'Bogey'})[delta]||signed(delta),fmt(dist(ball,pin))]],e.playoff?'Playoff putt':'Final round')
 }
 function shotEnd(){
  clear()
  if(practice||mode==='Off')return
  const e=event(),n=hole.hole,y=Math.round(dist(ball,shot.p)/yd)
  const expectation=(d,green)=>d<.1?0:green?1+Math.min(1.5,1.35*(1-Math.exp(-d/5))):2.15+Math.sqrt(d)*.106
  const sg=roundData.sg155??=[0,0,0,0],before=dist(ball,pin)
  sg[lie==='Green'?3:!roundData.strokes&&hole.par>3?0:before<28?2:1]+=expectation(before,lie==='Green')-1-(behind(shot.result)?1+expectation(before,lie==='Green'):expectation(dist(shot.p,pin),shot.result==='Green'))
  if(!roundData.strokes&&club===0&&lie==='Tee'&&!behind(shot.result)&&y>(roundData.drive154||0)){
   roundData.drive154=y
   offer(6,'YOUR LONGEST DRIVE TODAY',[[pro.name,y+' YD']],'Hole '+n+' • '+Math.round(shot.carry/yd)+' carry  •  '+(y-Math.round(shot.carry/yd))+' net roll')
  }
  if(shot.result==='Green'){
   const feet=dist(shot.p,pin)/.3048
   if(club!==13&&shot.carry>30){
    const yards=Math.round(before/yd)
    offer(7,'APPROACH PROXIMITY',[['To the pin',Math.floor(feet)+' ft '+Math.floor(feet%1*12)+' in'],['Shot distance',y+' yd'],['Est. field avg.',Math.round(6+.13*yards)+' ft']], 'From '+yards+' yd')
   }
  }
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
 const motion=(el,frames,duration=400,delay=0)=>!reduced&&el.animate(frames,{duration,delay,easing:'ease-in-out',fill:'backwards'})
 const unfold=[{clipPath:'inset(0 0 100%)'},{clipPath:'inset(0)'}]
 const slide=[{opacity:0,transform:'translateX(35px)'},{opacity:1,transform:'none'}]
 const rowSel='.line80,.tvRow'
 function moves(rows){
  const prev=new Map(lastRows)
  lastRows=rows.map(a=>[a.p.id,Number(String(a.pos).replace(/^T/,''))])
  return lastRows.map(([id,rank])=>prev.has(id)?prev.get(id)-rank:0)
 }
 function lift(x,d,mine){
  if(!d)return
  x.style.position='relative';x.style.zIndex=mine?4:2
  motion(x,[{transform:'translateY('+Math.max(-8,Math.min(8,d))*100+'%)'},{transform:'none'}],600)
  if(mine)motion(x,[{boxShadow:'inset 0 0 20px #ffd345'}, {boxShadow:'none'}],2400)
  const tag=document.createElement('small')
  tag.style.cssText='position:absolute;right:0;top:0;height:100%;display:grid;place-items:center;background:#092338;color:'+(d>0?'#8dffbc':'#ff9282')+';width:3em;font:bold 12px Arial'
  tag.textContent=(d>0?'▲':'▼')+Math.abs(d);x.append(tag);setTimeout(()=>tag.remove(),3000)
 }
 let pending=[],firstFly='',lastKey='',epoch=0
 function board(){
  const b=$('tourButton'),e=event()
  if(!b||!e||mode==='Off')return
  const rows=field(e),key=e.r+':'+rows.map(a=>a.p.id+':'+a.pos).join('/')
  if(key===lastKey)return
  lastKey=key
  const ds=moves(rows)
  b.querySelectorAll(rowSel).forEach((x,i)=>{
   if(x.matches('.mine80,.top81,.extra32'))i=rows.findIndex(a=>!a.p.id)
   if(rows[i])lift(x,ds[x.dataset.idx||i],!rows[x.dataset.idx||i].p.id)
  })
 }
 function list(rows,cut=false){
  const el=card(cut?'SECOND ROUND':'LEADERBOARD',[])
  el.style.cssText='position:relative;inset:auto;width:100%;font-size:inherit'
  const viewport=document.createElement('div'),strip=document.createElement('div')
  viewport.style.overflow='hidden';viewport.append(strip);el.append(viewport)
  let limit,k=-1
  if(cut&&rows.length>50){
   limit=Math.max(rows[49].total,T.hosted(event().i)?rows[0].total+10:-Infinity)
   k=rows.findIndex(a=>a.total>limit)
  }
  const myIndex=rows.findIndex(a=>!a.p.id)
  if(!cut&&rows.findIndex(a=>!a.p.id)>=9)rows=[...rows.slice(0,8),rows.find(a=>!a.p.id)]
  const all=rows.map((a,i)=>{
   if(i===k){
    const bar=document.createElement('div');bar.className='highlight154';bar.style.cssText='height:1.65em;padding:0;line-height:1.65em'
    bar.textContent='PROJECTED CUT   '+signed(limit);strip.append(bar)
    motion(bar,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],470,4000)
   }
   const r=document.createElement('div');r.className='row154';if(!a.p.id)r.dataset.idx=myIndex
   r.style.cssText='height:1.65em;padding:0 .5em;display:grid;grid-template-columns:2.4em 1fr 3em 2em;align-items:center;white-space:nowrap;text-align:left'
   if(!a.p.id){r.style.background='#ffc946';r.style.color='#092338'}
   const pos=i&&rows[i-1].total===a.total?'':String(a.pos).replace(/^T/,'')
   r.innerHTML='<span>'+esc(pos)+'</span><span style="overflow:hidden">'+esc(name(a.p))+'</span><span>'+signed(a.total)+'</span><span>'+(a.thru===18?'F':a.thru||'–')+'</span>'
   strip.append(r);return r
  })
  viewport.style.height='14.85em'
  if(k>0){
   const target=i=>'translateY(-'+Math.max(0,Math.min(rows.length-8,i-4))*1.65+'em)'
   const me=rows.findIndex(a=>!a.p.id)
   strip.style.transform=target(k)
   motion(strip,[{transform:'none'},{transform:target(k)}],4000)
   for(const r of all.slice(k-2,k+2))motion(r,[{filter:'none'},{filter:'brightness(1.85)'},{filter:'none'}],700,4400)
   if(!reduced)strip.animate([{transform:target(k)},{transform:target(me+(me>=k?1:0))}],{delay:7470,duration:1000,easing:'ease-in-out',fill:'forwards'})
  }
  return {el,all,k}
 }
 function scrollCut(e,n){
  if(!e||e.r!==2||!T.hasCut(e.i)||n%4||roundData.strokes||mode==='Minimal'||roundData.cut155===n)return
  const panel=list(field(e),true)
  if(panel.k<1)return
  roundData.cut155=n
  current=panel.el;mount(current,'CUT');expires=performance.now()+9150
 }
 function mount(el,title){
  const bug=/STREAK|MUST MAKE/.test(title),prox=title==='APPROACH PROXIMITY'
  const source=$(bug?'score':prox?'distance34':'tourButton')
  const r=source?.getBoundingClientRect()
  document.body.append(el)
  el.style.cssText='position:fixed;inset:auto;font-size:clamp(11px,1vw,15px);width:min(90vw,24em);text-align:left'
  if(bug&&r?.width){
   Object.assign(el.style,{left:r.left+'px',top:r.bottom+'px',width:r.width+'px'})
   motion(el,unfold)
  }else{
   Object.assign(el.style,{bottom:Math.max(12,r?.height?innerHeight-r.bottom:20)+'px',[prox?'left':'right']:prox?'2vw':'2vw'})
   if(r?.width){
    if(!prox)el.style.right=Math.max(5,innerWidth-r.right)+'px'
    else el.style.bottom=Math.max(10,innerHeight-r.top+6)+'px'
    if(title==='CUT')el.style.width=Math.max(212,r.width)+'px'
    const dest=el.getBoundingClientRect()
    if(!prox){
     source.classList.add('hidden155')
     el.cleanup=()=>source.classList.remove('hidden155')
    }
    motion(el,[{transform:'translate('+(r.left-dest.left)+'px,'+(r.top-dest.top)+'px) scale('+r.width/dest.width+','+r.height/dest.height+')',transformOrigin:'top left'},{transform:'none',transformOrigin:'top left'}],450)
   }else enter(el)
  }
  decorate(el,title)
 }
 function decorate(el,title){
  if(title==="SECOND ROUND"||title==="LEADERBOARD"||title==="CUT"||title==="TOUR UPDATE")return
  el.querySelectorAll(".row154").forEach((r,i)=>{
   if(title==='WIN PROBABILITY'){
    const bar=document.createElement('div')
    bar.style.cssText='position:absolute;inset:0 auto 0 0;background:#ffffff35;pointer-events:none;transform-origin:left;width:var(--v)'
    r.style.position='relative';r.prepend(bar);motion(bar,[{scale:'0 1'},{scale:'1'}],800)
   }else if(title.startsWith('PROJECTED')){
    const v=r.querySelector('strong'),to=Number(v.textContent),start=performance.now()
    if(!reduced)requestAnimationFrame(function count(t){if(!v.isConnected)return;const u=lim((t-start)/800);v.textContent=Math.round(to*u);if(u<1)requestAnimationFrame(count)})
    motion(r,[{opacity:0,transform:'translateY('+r.dataset.delta+'00%)'},{opacity:1,transform:'none'}],800)
   }else motion(r,slide,340,i*100)
  })
  if(el.querySelector('.foot154'))motion(el.lastChild,unfold,350,400)
  if(title==='BIRDIE STREAK'){
   const row=el.querySelector('.row154');row.replaceChildren()
   row.style.cssText='display:flex;justify-content:center;gap:.35em;padding:.45em;flex-wrap:wrap'
   let i=0
   for(const s of streak()){const c=document.createElement('span');c.textContent=s;c.style.cssText='border:2px solid currentColor;border-radius:50%;width:1.6em;line-height:1.6em;text-align:center';row.append(c);motion(c,[{scale:'0'},{scale:'1.2'},{scale:'1'}],280,300+i++*150)}
  }
 }
 function streak(){
  const a=[]
  for(let i=roundData.n-2;i>=0&&roundData.scores[i]===course.holes[i].par-1;i--)a.unshift(roundData.scores[i])
  return a
 }
 function restore(){current?.cleanup?.()}
 function delayRain(origin=$('tourButton')){
  const el=delay=document.createElement('dialog');el.id='delay154'
  const radar=card('WEATHER DELAY',[],venue.file+' • Simulated radar')
  const map=document.createElement('div');map.className='map154'
  for(const suffix of ['00','10','01','11']){
   const tile=new Image();tile.src='radar154/'+index+'-'+suffix+'.jpg';map.append(tile)
  }
  radar.firstChild.after(map);radar.lastChild.textContent='Esri World Imagery • Simulated radar'
  const skip=document.createElement('button');skip.textContent='Skip delay • Resume play'
  el.append(radar,skip);document.body.append(el)
  let seconds=15
  const timer=setInterval(()=>{status.textContent='Resuming in '+(--seconds)+'s • Moving '+bearing;if(!seconds)el.close()},1000)
  skip.onclick=()=>el.close()
  el.onclose=()=>{clearInterval(timer);el.remove();delay=null;stamp=performance.now();render()}
  const from=origin?.getBoundingClientRect()
  el.showModal()
  const to=el.getBoundingClientRect()
  if(from?.width)motion(el,[{translate:(from.left-to.left)+'px '+(from.top-to.top)+'px',scale:from.width/to.width+' '+from.height/to.height,transformOrigin:'top left'},{translate:'0 0',scale:'1',transformOrigin:'top left'}],650)
  const dir=Math.round(windDir*4/Math.PI+8)%8
  const bearing=['N','NE','E','SE','S','SW','W','NW'][(dir+8)%8]
  map.style.setProperty('--dx',Math.sin(windDir)*55+'%');map.style.setProperty('--dy',-Math.cos(windDir)*55+'%')
  const status=document.createElement('div');status.className='foot154';status.textContent='15 s delay • Moving '+bearing
  map.after(status)
 }
 let puttKey=""
 function tick(){
  if(!roundData||!hole||practice||document.hidden)return
  const e=event(),n=hole.hole,now=performance.now()
  if(phase!=='ready'||dialog.open||scouting||air140.active()||delay)restore()
  if(mode==='Off'||phase!=='ready'||dialog.open||scouting||air140.active()||delay){
   if(current){current.remove();current=null}
   return
  }
  if(n===1&&e&&!e.playoff&&!roundData.strokes&&firstFly!==e.seed+'/'+e.r&&mode!=='Minimal'){
   firstFly=e.seed+'/'+e.r
   if(!reduced){air140.startCut(false);return}
  }
  const key=[roundData.seed,e?.r,n,e?.playoff?.n].join('/')
  if(seen!==key){
   if(seen.split('/')[1]!==String(e?.r))previous=[]
   seen=key;clear()
   if(!roundData.strokes){
    teeCards(n,e)
    if(streak().length>=3)offer(8,'BIRDIE STREAK',[[pro.name,streak().length+' straight']])
   }
   pressure()
  }
  if(lie==='Green'&&puttKey!==key+'/'+roundData.strokes){
   puttKey=key+'/'+roundData.strokes
   if(!queue.some(x=>x.priority===11))pressure()
  }
  if(window.weather140.rain>.88&&rainAt!==roundData.seed&&!roundData.strokes){
   rainAt=roundData.seed;delayRain();return
  }
  if(current&&now>expires){restore();
   const el=current;current=null
   if(reduced)el.remove()
   else el.animate([{opacity:1,clipPath:'inset(0)'},{opacity:0,clipPath:'inset(90% 0 0)'}],{duration:200}).onfinish=()=>el.remove()
  }
  if(current)return
  if(pending.length&&!roundData.strokes&&e&&(!queue.length||queue[0].priority<8)){
   const [el,ms]=pending.shift();current=el
   mount(el,el.firstChild.textContent);expires=now+ms
   return
  }
  if(!queue.length||queue[0].priority<8)scrollCut(e,n)
  if(current||!queue.length)return
  const {args,priority}=queue.shift()
  $('air140')?.remove()
  if(args[0]==='TOUR UPDATE'&&e){current=list(field(e)).el;spotlight(current,args)}
  else current=card(...args)
  mount(current,args[0])
  if(args[0]==='YOUR LONGEST DRIVE TODAY'){
   const from=$('tourButton')?.querySelector('.mine80,.top81,.extra32')
   if(from)motion(current.children[1],[{scale:'1 .45',translate:'0 15px'},{scale:'1',translate:'0 0'}],510)
  }
  expires=priority===11?Infinity:now+(priority>=8?6000:4200)
 }
 function cancel(){pending=[];clear();restore();$('air140')?.remove()}
 return {tick,cancel,board,trace,shotEnd,between,history,get mode(){return mode}}
}
const base154=install24
install24=function(html,player){
 return base154(html,player)
 .replace('const air140=(()=>{',()=>television154.toString()+'\nconst tv154=television154()\nconst air140=(()=>{')
 .replace('step.onclick=tick\n  schedule()', 'step.onclick=tick\n  if(dialog.querySelector(".sim154"))timer=setTimeout(schedule,3000);else schedule()')
 .replace('function note(tag,title){','function note(tag,title){if(tv154.mode==="Off")return;')
 .replace('pace.remove()', 'tv154.between(true);pace.remove()')
 .replace('fade=lim(1-(clockShot()-air)/30)', 'fade=t<air?1:lim(1-(performance.now()-(shot.landed155??=performance.now())-2000)/450)')
 .replace(/const start=Math.max\(0,end-Math.round\(mix\(135,32,.*$/m,'const start=0')
 .replace('function act(){',"function act(){if(phase==='ready'&&!dialog.open&&!scouting)tv154.cancel();")
 .replace('function swing(error){','function swing(error){tv154.cancel();')
 .replace('function finish(){','function finish(){tv154.shotEnd();')
 .replace('for(let k=start+(3-start%3)%3;k<=end;k+=3)', 'for(let k=start;k<=end;k+=Math.max(3,Math.ceil(air/125)))')
 .replace('function track30(p,t){','function track30(p,t){tv154.trace(t);')
 .replace('if(fade>0&&end>1)',"if(tv154.mode!=='Off'&&fade>0&&end>1)")
 .replace('map();bug29()','map();bug29();tv154.board()')
 .replace('air140.settings();','air140.settings();tv154.between();')
 .replace('if(!walk)el.prepend(badge144("Presented by"))','if(!walk){el.prepend(badge144("Presented by"));const stat=tv154.history(n);if(stat)el.querySelector("section").append(stat)}')
 .replace('cut={walk,el,direction,start:performance.now()};el.lastChild.onclick=stop','cut={walk,el,direction,start:performance.now()};el.querySelector("button").onclick=stop')
 .replace("if(dialog.open)return\n if(!ac", "if(dialog.open||document.getElementById('delay154'))return\n if(!ac")
 .replace("function setup(restore){", "setInterval(()=>tv154.tick(),240);function setup(restore){")
}
