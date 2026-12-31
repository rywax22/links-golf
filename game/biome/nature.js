Biome89.nature=function(e,trees){
 const {T,cfg,w,h,eligible,maps,ground,scene,slots}=e,rules=cfg.naturalCoverageRules
 let state=7801
 const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 const canopy=[],wooded=rules.treeLineDensity>.45
 for(let z=6;z<h;z+=9)for(let x=6;x<w;x+=9){
  const a=x+rand()*8,b=z+rand()*8
  if(!eligible(a,b,false)||Math.sin(a*.074)+Math.sin(b*.113)+Math.sin(.031*(a+b))<.7)continue
  if(rand()<rules.treeLineDensity*.54&&e.clear(a,b,12))trees.push([a,b,8+rand()*8,1])
  else if(rand()<rules.vegetationDensity*.35)for(let j=0;j<4;j++){
   const X=a+rand()*3,Z=b+rand()*3
   if(eligible(X,Z,false))trees.push([X,Z,.55+rand()*.72,4])
  }
 }
 const c=Biome89.canvas(w,h);c.drawImage(maps[2].image,0,0)
 const pixels=c.getImageData(0,0,w,h),d=pixels.data
 for(const [x,z,size] of trees){
  const radius=size*.52
  if(wooded&&size>4&&slots.canopy)canopy.push([x,z,size])
  for(let j=Math.max(0,Math.floor(z-radius));j<Math.min(h,z+radius);j++)for(let i=Math.max(0,Math.floor(x-radius));i<Math.min(w,x+radius);i++){
   const k=(j*w+i)*4+2,v=1-((i-x)**2+(j-z)**2)/(radius*radius)
   if(v>0)d[k]=Math.max(d[k],v*(58+rand()*58))
  }
 }
 c.putImageData(pixels,0,0);maps[2].image=c.canvas;maps[2].needsUpdate=true
 if(canopy.length){
  const g=new T.PlaneGeometry(1,1,6,6),p=g.attributes.position
  for(let i=0;i<p.count;i++)p.setZ(i,.2-.65*(p.getX(i)**2+p.getY(i)**2))
  g.rotateX(-Math.PI/2);g.computeVertexNormals()
  const mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial({map:slots.canopy.map,alphaTest:.45,alphaToCoverage:true}),canopy.length)
  canopy.forEach(([x,z,s],i)=>mesh.setMatrixAt(i,new T.Matrix4().makeScale(s,s,s).setPosition(x,ground(x,z)+s*.76,z)))
  mesh.computeBoundingSphere();scene.add(mesh)
 }
}
