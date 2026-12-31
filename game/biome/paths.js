// Compute offsets in the local frame, then sample a centripetal spline in metres.
Biome89.paths=function(e){
 const {T,routes,cfg,ground,scene,maps,blocked,stamp}=e
 const material=new T.MeshStandardMaterial({map:e.slots.cartPath?.map||maps[8],roughness:.96,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1})
 material.onBeforeCompile=s=>s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
 float cross89=abs(vMapUv.x-.5)*3.3;
 diffuseColor.rgb*=.9-.13*exp(-pow(abs(cross89-.73)*6.,2.));
 diffuseColor.a*=1.-smoothstep(1.29,1.65,cross89);`)
 for(const [i,r] of routes.entries()){
  const base=new T.CatmullRomCurve3(r.route.map(([x,z])=>new T.Vector3(x,0,z))),len=base.getLength(),n=Math.ceil(len/10)
  const width=cfg.fairwayWidthMeters/2+cfg.clearBufferMeters+3
  function trace(side){
   let cost=0,points=[],last=width
   for(let j=0;j<=n;j++){
    const p=base.getPointAt(j/n),t=base.getTangentAt(j/n)
    let best=Infinity,pick
    for(let d=width;d<=width+52;d+=2){
     const q=p.clone().addScaledVector(new T.Vector3(-t.z,0,t.x),side*d)
     const score=d+Math.abs(last-d)*2+(blocked(q.x,q.z)?1000:0)
     if(score<best){best=score;pick=q}
    }
    last=pick.distanceTo(p);points.push(pick);cost+=best
   }
   const p=base.getPointAt(1),t=base.getTangentAt(1)
   for(let j=1;j<=6;j++){
    const a=j*Math.PI/10,pt=p.clone().addScaledVector(t,width*Math.sin(a)).addScaledVector(new T.Vector3(-t.z,0,t.x),side*width*Math.cos(a))
    if(blocked(pt.x,pt.z))cost+=1000
    points.push(pt)
   }
   const [x,z]=routes[(i+1)%routes.length].route[0],end=points.at(-1)
   cost+=Math.hypot(x-end.x,z-end.z)
   const exit=end.clone().lerp(new T.Vector3(x,0,z),Math.min(.45,13/Math.max(1,Math.hypot(x-end.x,z-end.z))))
   if(!blocked(exit.x,exit.z))points.push(exit)
   return {cost,points}
  }
  const a=trace(1),b=trace(-1),curve=new T.CatmullRomCurve3((a.cost<b.cost?a:b).points)
  curve.arcLengthDivisions=1600
  const length=curve.getLength(),N=Math.ceil(length/.42),verts=[],uv=[],indices=[]
  for(let j=0;j<=N;j++){
   const p=curve.getPointAt(j/N),t=curve.getTangentAt(j/N)
   stamp(p.x,p.z,1.65)
   for(let k=0;k<=8;k++){
    const d=(k/8-.5)*3.3,x=p.x-t.z*d,z=p.z+t.x*d,l=j*9+k
    verts.push(x,ground(x,z)+.02,z);uv.push(k/8,j*length/N/3.3)
    if(k&&j)indices.push(l-10,l,l-1,l-10,l-9,l)
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(indices);geo.computeVertexNormals();geo.computeBoundingSphere()
  const path=new T.Mesh(geo,material);path.receiveShadow=true;scene.add(path)
 }
}
