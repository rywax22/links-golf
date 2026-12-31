window.flagReady100=(async()=>{
const i=base115.courses.indexOf(decodeURIComponent(location.pathname.split('/').pop()).replace('.html',''))
window.eventName116=pack115.events[i]
const load=async src=>{const im=new Image();im.src=src;await im.decode();return im}
const event=await load(logo115(i)),im=pack115.flags[i]?await load(pack115.flags[i]):event
const marker=pack115.markers[i]?await load(pack115.markers[i]):event
window.crest109=event
const model=window.model122=pack115.teeModels[i]
window.native122=i===0&&model?.name==='Cypress medallion'&&model.vertices.concat(model.faces).reduce((h,n)=>(Math.imul(h,31)+n)>>>0,0)===3364777006
let mesh122
window.place122=(T,scene,x,y,z,yaw)=>{
 if(!model)return false
 if(!mesh122){
  const pos=[],rgb=[],{vertices:v,faces:f}=model
  for(let j=0;j<f.length;j+=4){
   const c=new T.Color(f[j+3])
   for(let k=0;k<3;k++){
    const n=f[j+k]*3
    pos.push(v[n]/1000,v[n+1]/1000,v[n+2]/1000);rgb.push(c.r,c.g,c.b)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  mesh122=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.46,metalness:.14}))
  mesh122.castShadow=true
 }
 const m=mesh122.clone();m.position.set(x,y-.003,z);m.rotation.y=yaw;scene.add(m);return true
}
window.fit116=(g,image,x,y,w,h)=>{
 const scale=Math.min(w/image.width,h/image.height),a=image.width*scale,b=image.height*scale
 g.drawImage(image,x+(w-a)/2,y+(h-b)/2,a,b)
}
const signLogo136=pack115.signLogos[i]?await load(pack115.signLogos[i]):event
window.board136=(number,par,yards)=>{
 const canvas=document.createElement('canvas');canvas.width=480;canvas.height=640
 const g=canvas.getContext('2d'),white='#ffffff'
 const [bg,accent,layout]=pack115.signs[i]
 const fill=(x,y,w,h,color)=>{g.fillStyle=color;g.fillRect(x,y,w,h)}
 const text=(s,x,y,size,color=white,font='Arial',weight=700,width=412)=>{
  g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.font=weight+' '+size+'px '+font;g.fillText(s,x,y,width)
 }
 const logo=(x,y,w,h)=>fit116(g,signLogo136,x,y,w,h)
 const strip='PAR '+par+'     '+yards+' YARDS'
 fill(0,0,480,640,bg)
 if(layout==='open'){
  fill(14,210,452,331,accent)
  if(pack115.signLogos[i])logo(48,26,384,164)
  else{logo(25,33,124,141);text('THE',270,65,49,white,'Georgia');text('OPEN',274,136,86,white,'Georgia')}
  text(number,240,390,321,'#da292c','Georgia')
  text(strip,240,587,39,white,'Georgia')
 }else if(layout==='coast'){
  const grad=g.createLinearGradient(0,0,0,640);grad.addColorStop(0,bg);grad.addColorStop(1,accent);fill(0,0,480,640,grad)
  if(pack115.signLogos[i])logo(55,29,370,123)
  else{g.save();g.beginPath();g.arc(111,91,49,0,Math.PI*2);g.clip();fill(60,40,102,102,white);for(let j=0;j<9;j++){g.beginPath();g.ellipse(94,38+12*j,69,11,-.09,0,Math.PI);g.strokeStyle=bg;g.lineWidth=5;g.stroke()}g.restore();text('AT&T',287,95,85)}
  text(number,240,330,298,white,'Arial',500);text('PAR '+par,240,523,44);text(yards+' YARDS',240,579,44)
 }else if(layout==='table'){
  fill(9,12,462,616,white);fill(9,12,462,11,accent)
  logo(41,38,398,155)
  ;['HOLE','PAR','YARDS'].forEach((label,j)=>{
   const y=270+134*j;fill(28,y-67,424,3,bg);fill(288,y-50,163,100,'#e8edf1')
   text(label,148,y,53,bg,'Arial',900,212);text([number,par,yards][j],368,y,67,bg,'Arial',800,151)
  })
 }else{
  const serif=layout==='classic',rail=layout==='rail',light=layout==='light'
  const font=serif?'Georgia':'Arial'
  if(light)fill(0,0,480,525,white)
  else if(rail){fill(0,0,24,640,accent);fill(24,0,456,184,white)}
  else{fill(22,22,436,163,white);fill(22,185,436,8,accent)}
  logo(50,32,380,141)
  if(serif){g.strokeStyle=accent;g.lineWidth=4;g.strokeRect(9,9,462,622)}
  if(layout==='split'){fill(0,205,480,319,accent);fill(0,205,20,319,bg)}
  text(number,rail?252:240,373,288,light?bg:white,font,serif?500:700)
  fill(41,521,398,6,accent)
  text(strip,240,583,39,white,font)
 }
 return canvas
}
window.sign136=(T,scene,x,y,z,a,n,par,yards)=>{
 const group=new T.Group();group.rotation.y=a;group.position.set(x,y,z);scene.add(group)
 const [bg,,style]=pack115.signs[i],post=style==='table'?'#f5f6f8':bg
 const box=(u,v,w,h,d,color)=>{
  const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshLambertMaterial({color}))
  m.position.set(u,v,0);group.add(m)
 }
 if(style==='table'){box(.66,.91,.12,2.23,.12,post);for(const v of [.64,1.62])box(.565,v,.16,.025,.03,post)}
 else if(style==='coast'){box(0,.17,1.13,.66,.15,'#c6ab85');for(let j=0;j<5;j++)box(0,.08*j,1.13,.008,.155,'#887253')}
 else box(0,.17,.18,.84,.10,post)
 box(0,1.16,1.11,1.47,.085,post)
 const map=new T.CanvasTexture(window.board136(n,par,yards));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=new T.Mesh(new T.PlaneGeometry(1.08,1.44),new T.MeshBasicMaterial({map}))
 face.position.set(0,1.16,.045);group.add(face)
}
window.style136=pack115.signs[i][2];
window.marker116=marker;window.logs121=i===5;window.custom121=!!pack115.markers[i]
window.fabricCanvas100=n=>{
 const c=document.createElement('canvas');c.width=768;c.height=512
 const g=c.getContext('2d');g.fillStyle=[4,5,9,13].includes(i)?'#ffda36':'#fff';g.fillRect(0,0,768,512)
 if(pack115.flags[i]){
   g.fillStyle=i===9?'#ffdf12':i===13?'#ffdf12':'white';g.fillRect(0,0,768,512)
   window.fit116(g,im,0,0,768,512)
   if(pack115.numbered?.[i]){
    g.textAlign='center';g.fillStyle=i===9?'#061d52':'#ce3437'
    g.font=i===9?'bold 265px Arial':'bold 118px Georgia'
    g.fillText(String(n),i===9?563:149,i===9?353:134)
   }
   return c
 }
 g.fillStyle='#153b34';g.fillRect(0,0,19,512)
 const number=(i===9||i===13)&&!pack115.flags[i],scale=Math.min((number?416:pack115.flags[i]?740:580)/im.width,(pack115.flags[i]?512:415)/im.height)
 g.drawImage(im,(number?255:390)-im.width*scale/2,256-im.height*scale/2,im.width*scale,im.height*scale)
 if(number){g.font='bold 196px Arial';g.textAlign='center';g.fillText(String(n),603,322,255)}
 return c}
})()