function landscape113(source,region){
 const profiles={
 0:['.88,1.01,.94','.51,.69,.327','.95,.91,.84','2.95','.103'],
 1:['.89,.96,1.07','.49,.63,.351','.87,.831,.723','3.52','.29'],
 4:['.91,1.02,.87','.481,.677,.304','.972,.935,.868','3.2','.68'],
 5:['1.12,.98,.79','.531,.664,.26','.929,.822,.661','4.08','1.19'],
 6:['.96,1.,.95','.47,.638,.314','.92,.86,.74','3.4','.79']
 }
 const [leaves,putt,sand,width,angle]=profiles[region]
 const understory=`
 {
  const points=[],colours=[],tex=[],centres=[],faces=[]
  for(const [x0,z0,root] of roots113){
   const key=Math.abs(Math.sin(x0*3.77+z0*6.91)*5823)%1
   if(key<${region===5?.53:.19}||points.length>425000)continue
   for(let j=0;j<${region===5?3:6};j++){
    const a=key*33+j*1.36,r=1.23+2.37*Math.abs(Math.sin(j*73+key*127))
    const x=x0+Math.cos(a)*r,z=z0+Math.sin(a)*r,q=sample(x,z)
    if(!isFinite(q.h)||Math.abs(q.h-root)>2.8||/Fairway|Green|Road|Water|Lake|Path|Tee|Bunker|Concrete|Bridge|Pond|Sand/i.test(q.name))continue
    const h=(.65+1.35*Math.abs(Math.cos(a*4.7)))*${region===5||region===1?.7:1},w=h*.91,b=points.length/3,y=q.h-h*.135
    const tile=${region===5?'4+((j+Math.floor(key*19))%4)':'Math.floor((key*13+j)%4)'}
    for(let m=0;m<4;m++){
     const sx=m===1||m===2?1:-1,t=m>1?1:0
     points.push(x+sx*w*.84,y+t*h,z+sx*w*.54);centres.push(x,y+h*.5,z,sx*w)
     tex.push(((tile%2)+(sx>0?.98:.02))*.5,(Math.floor(tile/2)+(t?.02:.98))*.25)
     const tone=t?.91:.29;colours.push(.83*tone,.95*tone,.72*tone,1)
    }
    faces.push(b,b+1,b+2,b,b+2,b+3)
   }
  }
  const vao=gl.createVertexArray()
  for(const [slot,data,n] of [[0,points,3],[1,colours,4],[2,tex,2],[4,centres,4]])attr(vao,slot,new Float32Array(data),n)
  gl.bindVertexArray(vao);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(faces),gl.STATIC_DRAW)
  parts.push({vao,n:faces.length,kind:2,trees:true});gl.bindVertexArray(null)
 }`
 return source.replace('let p=m.primitives[0]', `let p=m.primitives[0]
 if(/^Cypress medallions$/i.test(m.name)&&!window.native122)doc.accessors[p.indices].count=0;
 if(/^tee markers$/i.test(m.name)){
  const a=doc.accessors[p.indices],raw=view(a.bufferView),verts=floats(doc.accessors[p.attributes.POSITION])
  const refs=new (a.componentType===5125?Uint32Array:Uint16Array)(raw.buffer,raw.byteOffset,a.count)
  const tees=game.holes.map(h=>h.tees[0].xyz)
  const near=new Uint8Array(verts.length/3)
  for(let j=0;j<verts.length;j+=3){
   const x=verts[j],z=verts[j+2]
   for(const t of tees)if(Math.abs(x-t[0])<3.4&&Math.abs(z-t[2])<3.4&&Math.abs(verts[j+1]-t[1])<1.4){near[j/3]=1;break}
  }
  let end=0
  for(let j=0;j<refs.length;j+=3){
   if(near[refs[j]]&&near[refs[j+1]]&&near[refs[j+2]])continue
   refs[end++]=refs[j];refs[end++]=refs[j+1];refs[end++]=refs[j+2]
  }
  a.count=end
 }`)
 .replace('if(a.a<.37)discard;', 'if(a.a<.37||max(max(a.r,a.g),a.b)<.032)discard;')
 .replace('if(foliageTex.a<.39)discard;', 'if(foliageTex.a<.39||max(max(foliageTex.r,foliageTex.g),foliageTex.b)<.028)discard;')
 .replace('max(lip,wall*occlusion)*.72','max(lip,wall*occlusion)*.27')
 .replace('if(cut==5)rgb=mix(soil,sod,smoothstep(-.024,.068,-sandEdge+.071*grit));','if(cut==5)rgb=mix(pearl*.94,sod,smoothstep(.014,.099,-sandEdge+.025*grit));')
 .replace('comb*.98','comb*.22')
 .replace('const parts=doc.meshes.map','const roots113=[];const parts=doc.meshes.map')
 .replace('if(active&&parts[idx].kind===10)plant(', 'if(active&&parts[idx].kind===10)roots113.push([(arr[i]+arr[i+6])*.5,(arr[i+2]+arr[i+8])*.5,Math.min(arr[i+1],arr[i+7])]);if(active&&parts[idx].kind===10)plant(')
 .replace(/await Promise\.all\(\[0,1,2,3[^\n]*assets\[i\][^\n]*/,m=>m+'\n'+understory)
 .replace('centerWidth.w*tangent','centerWidth.w*(mode==2?1.31:1.095)*tangent')
 .replace('leaves*=vec3(.93,.965,1.01);','leaves*=vec3('+leaves+');')
 .replace('putting?.53:.86','putting?'+angle+':.86')
 .replace('putting?3.7:.485','putting?'+width+':.55')
 .replace('tone=vec3(.512,.662,.338);','tone=vec3('+putt+');')
 .replace('pattern=.022*band+.039*crosshatch','pattern=.039*band+.045*crosshatch')
 .replace('vec3(.949,.912,.847)','vec3('+sand+')')
 .replace('float ridge=sin(sweep*17.5);','float ridge=sin(sweep*17.5+.54*sin(sweep*.76));')
 .replace('rgb=base*(.22+.728*light)','rgb=vec3('+sand+')*(.22+.728*light)')
 .replace('float stripe=(.048+.038*dot','float stripe=(.059+.041*dot')

 .replace('+.09*(noise2(st*4.7)-.5)','+.025*(noise2(st*3.3)-.5)')
 .replace('smoothstep(.03,.71,abs(wetZone))','smoothstep(.015,1.06,abs(wetZone))')
 .replace('rgb*=1.-.12*waterEdge;', 'rgb=mix(rgb,vec3(.066,.095,.053)*(.82+.34*light),.41*waterEdge);rgb*=1.-.29*exp(-4.7*abs(wetZone));')
 .replace('(.009,.034)','(.007,.021)*mix(1.,.36,waterEdge)')
 .replace('lip*.52','lip*.32')
 .replace('.088));','.042));')
 .replace('vec3(.322,.256,.143)','vec3(.214,.163,.081)')
 .replace('(.39+.34*(1.-clamp(n.y','(.29+.34*(1.-clamp(n.y')
 .replace('vis*=1.-.173*localShade.r','vis*=1.-.27*localShade.r')
 .replace('(.22+.728*light)','(.194+.771*light)')
}