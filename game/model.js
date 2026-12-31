const outfits118=[],pending120=[]
function outfit120(i){
 if(!pending120[i])pending120[i]=(async()=>{
  const response=await fetch('kit'+i+'.bin')
  if(!response.ok)throw Error('Outfit unavailable. Please reload.')
  const o=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).json()
  const pic=new Image()
  pic.src='data:image/jpeg;base64,'+o.t
  await pic.decode()
  o.t=null;o.pic=pic;outfits118[i]=o
 })().catch(e=>{pending120[i]=null;throw e})
 return pending120[i]
}
