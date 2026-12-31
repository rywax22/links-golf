Biome89.install=async function(e){
 const {id,T,maps,W,H,heights,ground}=e,cfg=CourseBiomeConfig[id]
 if(!cfg||!this.flags.some(f=>cfg[f]))return null
 e.cfg=cfg
 const slots=e.slots={}
 const active={grassSide:cfg.useEnhancedRough,roughMat:cfg.useEnhancedRough,lipSod:cfg.useLayeredBunkerLips,sand:cfg.useLayeredBunkerLips,cartPath:cfg.useCartPathSpline,ground:cfg.useOuterNatureFill,scrub:cfg.useOuterNatureFill,treeSide:cfg.useOuterNatureFill,canopy:cfg.useOuterNatureFill}
 await Promise.all(Object.entries(cfg.textureSlots).map(async ([k,source])=>{
  if(source&&active[k])try{slots[k]=await this.prepare(T,source,['grassSide','treeSide','canopy'].includes(k))}catch{}
 }))
 if(slots.roughMat)maps[11]=slots.roughMat.map
 addEventListener('pagehide',ev=>{if(!ev.persisted)for(const slot of Object.values(slots))for(const tex of Object.values(slot))tex.dispose()},{once:true})
 const contexts=maps.slice(0,3).map((map,i)=>{const c=this.canvas(i===2?W/2:W,i===2?H/2:H);c.drawImage(map.image,0,0);return c})
 const pixels=contexts.map(c=>c.getImageData(0,0,c.canvas.width,c.canvas.height))
 const [cut,lie,nat]=pixels.map(p=>p.data)
 Object.assign(e,{cut,lie})
 const index=(x,z)=>4*(Math.round(x*2)+Math.round(z*2)*W)
 const corridors=[]
 e.routes=e.routes.map(r=>{
  const a=r.route[0],b=r.route.at(-1),x=b[0]-a[0],z=b[1]-a[1],length=Math.hypot(x,z)
  corridors.push([a[0],a[1],x/length,z/length,length])
  return cfg.useStraightCorridor?{...r,route:[a,b]}:r
 })
 const R=Math.min(40,Math.max(32,cfg.fairwayWidthMeters))/2,B=Math.max(10,cfg.clearBufferMeters)
 e.clear=(x,z,r)=>!corridors.some(([a,b,u,v,l])=>{
  const along=(x-a)*u+(z-b)*v
  return along>=-15-r&&along<=l+10+r&&Math.abs((x-a)*v-(z-b)*u)<R+B+r
 })
 if(cfg.useStraightCorridor){
  for(let k=0;k<cut.length;k+=4)cut[k]=0
  for(const [a,b,u,v,l] of corridors){
   const x0=Math.max(0,Math.floor(2*(Math.min(a,a+u*l)-R-4))),x1=Math.min(W,2*(Math.max(a,a+u*l)+R+4))
   for(let j=Math.max(0,Math.floor(2*(Math.min(b,b+v*l)-R-4)));j<Math.min(H,2*(Math.max(b,b+v*l)+R+4));j++)for(let i=x0;i<x1;i++){
    const k=(j*W+i)*4,x=i/2-a,z=j/2-b,t=x*u+z*v,d=Math.abs(x*v-z*u)
    if(d>R+4||t<10||t>l||cut[k+1]>=125||cut[k+2]>=110||lie[k]>=105||lie[k+2]>=105)continue
    const margin=Math.min(R-d,t-16,l-t)
    cut[k]=Math.max(cut[k],128+margin*9)
    heights[k/4]+=Math.max(0,Math.round(5*(1-(d/R)**2)*Math.min(1,(t-10)/8,(l-t)/12)))
   }
  }
  contexts[0].putImageData(pixels[0],0,0);maps[0].image=contexts[0].canvas;maps[0].needsUpdate=true
 }
 if(cfg.useLayeredBunkerLips){this.lips(e);e.rim=this.rimCoordinates(e)}
 const paths=new Set()
 e.stamp=(x,z,r)=>{for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)if(i*i+j*j<=4*r*r+5)paths.add(index(x+i/2,z+j/2))}
 e.blocked=(x,z)=>{
  const k=index(x,z)
  return x<2||z<2||x>W/2-2||z>H/2-2||lie[k]>43||lie[k+2]>62||cut[k]>47||cut[k+1]>38||cut[k+2]>50
 }
 e.onPath=(x,z)=>paths.has(index(x,z))
 if(cfg.useCartPathSpline){
  for(let k=1;k<lie.length;k+=4)lie[k]=0
  this.paths(e)
  contexts[1].putImageData(pixels[1],0,0);maps[1].image=contexts[1].canvas;maps[1].needsUpdate=true
 }
 const rules=cfg.naturalCoverageRules,slope=Math.tan(rules.maxVegetatedSlopeDegrees*Math.PI/180)
 e.eligible=(x,z,rough)=>{
  const k=index(x,z),a=nat[4*(Math.floor(x)+Math.floor(z)*e.w)]/255
  if(e.blocked(x,z)||paths.has(k)||paths.has(index(x+.7,z))||paths.has(index(x-.7,z))||paths.has(index(x,z+.7))||paths.has(index(x,z-.7))||lie[k+1]>83||Math.hypot(ground(x+.5,z)-ground(x-.5,z),ground(x,z+.5)-ground(x,z-.5))>slope)return false
  if(cfg.useStraightCorridor&&!e.clear(x,z,1))return false
  return (!rules.preserveNaturalOpenings||a>.12)&&a>(rough?.33:.19)+.09*Math.sin(x*.57+Math.sin(z*.3))+.06*Math.cos(z*.7)
 }
 e.keep=([x,z,s])=>(!cfg.useStraightCorridor||e.clear(x,z,s*.8))&&!paths.has(index(x,z))
 const color=k=>'vec3('+new T.Color(cfg[k]).toArray().map(x=>x.toFixed(5)).join(',')+')'
 const wind=new T.Vector2(...cfg.windDirectionVec2).normalize()
 e.shader=`
 float outside89=1.-smoothstep(-1.,.0,max(max(cut.r,max(cut.g,cut.b)),max(lie.r,max(lie.b,lie.g))));
 vec2 direction89=vec2(${wind.x.toFixed(6)},${wind.y.toFixed(6)});
 vec2 a89=vec2(dot(p,direction89),dot(p,vec2(-direction89.y,direction89.x)));
 vec2 b89=mat2(.8,.6,-.6,.8)*a89;
 ${cfg.useOuterNatureFill?`
 float soil89=texture2D(${slots.ground?'soilMap89':'roughPhoto'},a89*.23).g+texture2D(${slots.ground?'soilMap89':'roughPhoto'},b89*.061).g;
 float slope89=abs(normalize(cross(dFdx(pos),dFdy(pos))).y);
 turf=mix(turf,${color('rootBaseHex')}*(.46+.68*soil89),outside89*mix(.23,.91,1.-smoothstep(.0,.09,slope89-${Math.cos(rules.maxVegetatedSlopeDegrees*Math.PI/180).toFixed(6)})));
 ${slots.scrub?'turf=mix(turf,texture2D(scrubMap89,b89*.19).rgb,outside89*nat.r*.35);':''}`:''}
 ${cfg.useEnhancedRough?`
 float drift89=noise64(p*.13)+.45*noise64(p*.42);
 float blade89=texture2D(fescueMap,a89*vec2(.29,.91)).g+texture2D(fescueMap,b89*.087).g;
 turf=mix(turf,mix(${color('roughTintDryHex')},${color('roughTintLushHex')},smoothstep(.24,1.2,drift89))*(.52+.5*blade89),outside89*smoothstep(.18,.61,nat.r+drift89*.16));`:''}
 ${cfg.useLayeredBunkerLips?`
 vec3 face89=texture2D(${slots.lipSod?'lipMap89':'roughPhoto'},vec2(atan(arc89.y,arc89.x+.00001)/6.2831853,pos.y*3.)).rgb;
 turf=mix(turf,face89*${color('rootBaseHex')}*1.75,bunkerDirt*(1.-bunkerSand));
 turf=mix(turf,${color('sandTintHex')}*(.69+.39*texture2D(${slots.sand?'sandMap89':'sandMap'},b89*.66).g),bunkerSand*.65);`:''}`
 e.bind=s=>{
  if(e.rim){
   s.vertexShader='attribute vec2 rim89; varying vec2 arc89;\n'+s.vertexShader.replace('void main() {','void main() { arc89=rim89;')
   s.fragmentShader='varying vec2 arc89;\n'+s.fragmentShader
  }
  for(const [key,name] of [['lipSod','lipMap89'],['ground','soilMap89'],['sand','sandMap89'],['scrub','scrubMap89']])if(slots[key]){
   s.uniforms[name]={value:slots[key].map};s.fragmentShader='uniform sampler2D '+name+';\n'+s.fragmentShader
  }
 }
 return e
}
