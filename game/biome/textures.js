Biome89.canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d',{willReadFrequently:true})
Biome89.prepare=async function(T,input,cutout){
 const image=input.isTexture?input.image:typeof input==='string'?await new T.ImageLoader().loadAsync(input):input
 const {width:w,height:h}=image
 if(!w||!h)throw Error('Empty image')
 const ctx=this.canvas(w,h)
 ctx.drawImage(image,0,0)
 const pixels=ctx.getImageData(0,0,w,h),d=pixels.data,L=new Uint8Array(w*h)
 let count=0
 for(let i=0;i<d.length;i+=4){
  const v=Math.max(d[i],d[i+1],d[i+2])
  if(cutout&&v<36)d[i+3]*=Math.max(0,(v-7)/29)
  if(d[i+3]>100)count++
  L[i/4]=(.21*d[i]+.72*d[i+1]+.07*d[i+2])*d[i+3]/255
 }
 if(!count)throw Error('Empty mask')
 if(cutout){
  const filled=Uint8Array.from(L,v=>v>0)
  for(let pass=0;pass<5;pass++){
   const prev=filled.slice()
   for(let j=0;j<L.length;j++)if(!prev[j])for(const k of [j-w,j+w,j-1,j+1]){
    if(prev[k]&&Math.abs(k%w-j%w)<=1){d.set(d.subarray(k*4,k*4+3),j*4);filled[j]=1;break}
   }
  }
 }
 ctx.putImageData(pixels,0,0)
 const normal=new Uint8Array(w*h*4)
 for(let i=0;i<L.length;i++){
  const x=i%w,a=L[x?i-1:i+w-1]-L[x<w-1?i+1:i-w+1],b=L[(i-w+L.length)%L.length]-L[(i+w)%L.length],s=127/Math.hypot(a,b,180)
  normal.set([128+s*a,128+s*b,128+s*180,255],4*i)
 }
 const map=new T.CanvasTexture(ctx.canvas),height=new T.DataTexture(L,w,h,T.RedFormat),bump=new T.DataTexture(normal,w,h)
 for(const tex of [map,height,bump]){
  tex.flipY=false;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter
  if(!cutout)tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.needsUpdate=true
 }
 return {map,height,bump}
}
