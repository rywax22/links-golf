Biome89.lips=function(e){
 const {W,H,heights,lie,cut,cfg,routes}=e
 const size=Math.min(.8,Math.max(.4,cfg.bunkerLipHeightMeters))
 for(let i=W+1;i<heights.length-W-1;i++){
  const k=i*4,d=(lie[k]-128)/29
  if(d< -3||cut[k+1]>=120||cut[k+2]>=110||lie[k+2]>100)continue
  let face=.6
  if(d<.5){
   let best=Infinity
   for(const r of routes){
    const [x,z]=r.route.at(-1),a=x-i%W/2,b=z-(i/W|0)/2,l=a*a+b*b
    if(l>=best)continue
    best=l
    const m=lie[k-4]-lie[k+4],n=lie[k-W*4]-lie[k+W*4]
    face=.71+.29*(a*m+b*n)/(Math.sqrt(l*(m*m+n*n))||1)
   }
  }
  heights[i]+=Math.round(100*(size*face*Math.exp(-(((d+.48)/(1.34-face*.62))**2))-.22*Math.min(1,Math.max(0,d/2))**2))
 }
}

// A cyclic pair keeps the seam continuous when a triangle crosses the first edge.
Biome89.rimCoordinates=function(e){
 const segments=new Map()
 for(const bunker of window.eastCourse?.bunkers||[]){
  const ring=bunker.polygon,edges=[]
  let length=0
  ring.forEach(([x,z],i)=>{
   const [a,b]=ring[(i+1)%ring.length],d=Math.hypot(a-x,b-z)
   if(!d)return
   const edge={x,z,u:(a-x)/d,v:(b-z)/d,d,start:length}
   edges.push(edge);length+=d
   for(let j=Math.floor((Math.min(z,b)-3)/4);j<=Math.floor((Math.max(z,b)+3)/4);j++)
    for(let k=Math.floor((Math.min(x,a)-3)/4);k<=Math.floor((Math.max(x,a)+3)/4);k++){
     const id=j*8192+k
     if(!segments.has(id))segments.set(id,[])
     segments.get(id).push(edge)
    }
  })
  for(const edge of edges)edge.freq=2*Math.PI*Math.max(1,Math.round(length/3))/length
 }
 return (geometry,p)=>{
  const uv=new Float32Array(p.length/3*2)
  for(let j=0,i=0;i<p.length;i+=3,j+=2){
   const x=p[i],z=p[i+2],list=segments.get(Math.floor(z/4)*8192+Math.floor(x/4))
   let dist=10,phase=0
   if(list)for(const s of list){
    const a=x-s.x,b=z-s.z,t=Math.min(s.d,Math.max(0,a*s.u+b*s.v))
    const d=(a-s.u*t)**2+(b-s.v*t)**2
    if(d<dist){dist=d;phase=s.freq*(s.start+t)}
   }
   uv[j]=Math.cos(phase);uv[j+1]=Math.sin(phase)
  }
  geometry.setAttribute('rim89',new e.T.BufferAttribute(uv,2))
 }
}
