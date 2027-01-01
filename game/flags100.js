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
 const m=mesh122.clone();m.position.set(x,y-.003,z);m.rotation.y=yaw+(/truck/i.test(model.name)?Math.PI/2:0);scene.add(m);return true
}
window.fit116=(g,image,x,y,w,h)=>{
 const scale=Math.min(w/image.width,h/image.height),a=image.width*scale,b=image.height*scale
 g.drawImage(image,x+(w-a)/2,y+(h-b)/2,a,b)
}
const signLogo136=pack115.signLogos[i]?await load(pack115.signLogos[i]):event
window.board136=(...args)=>window.signFace138(pack115,i,signLogo136,...args)
const sign=window.signModel138=pack115.signModels[i]
let shell138
window.sign136=(T,scene,x,y,z,a,n,par,yards)=>{
 const key='yardage-'+n
 if(scene.getObjectByName(key))return
 const group=new T.Group();group.name=key;group.rotation.y=a;group.position.set(x,y-.012,z)
 if(!shell138){
  const pos=[],rgb=[],{vertices:v,faces:f}=sign
  for(let j=0;j<f.length;j+=4){
   const c=new T.Color(f[j+3])
   for(let k=0;k<3;k++){
    const q=3*f[j+k]
    pos.push(v[q]/1000,v[q+1]/1000,v[q+2]/1000);rgb.push(c.r,c.g,c.b)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  shell138=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.56,metalness:.08}))
  shell138.castShadow=true
 }
 group.add(shell138.clone())
 const [cx,bottom,w,h,depth]=sign.panel.map(x=>x*.001)
 const map=new T.CanvasTexture(window.board136(n,par,yards));map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}))
 face.position.set(cx,bottom+h/2,depth);group.add(face);scene.add(group)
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