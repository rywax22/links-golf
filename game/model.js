const outfits118=[],pending120=[]
function outfit120(i){
 if(!pending120[i])pending120[i]=new Promise((resolve,reject)=>{
 const script=document.createElement('script')
 script.src='kit'+i+'.js'
 script.onerror=()=>reject(Error('Missing outfit file '+script.src))
 script.onload=async()=>{
 try{
 const o=outfits118[i],pic=new Image()
 pic.src='data:image/jpeg;base64,'+o.t;await pic.decode()
 o.t=null;o.pic=pic;resolve()
 }catch(e){reject(e)}
 }
 document.head.append(script)
 })
 return pending120[i]
}