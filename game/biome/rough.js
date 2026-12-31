Biome89.rough=function(e,grass){
 const {T,scene,cfg,maps,ground,w,h,eligible}=e
 const wind=new T.Vector2(...cfg.windDirectionVec2).normalize()
 const mat=new T.ShaderMaterial({
  uniforms:{sideMap:{value:e.slots.grassSide?.map||grass},matMap:{value:maps[11]},wind89:{value:wind},dry:{value:new T.Color(cfg.roughTintDryHex)},lush:{value:new T.Color(cfg.roughTintLushHex)},clock:{value:0},goal:{value:new T.Vector3()},single:{value:!!e.slots.grassSide}},
  side:T.DoubleSide,alphaToCoverage:true,
  vertexShader:`attribute float layer;uniform vec2 wind89;uniform float clock;
  varying vec2 tex;varying vec3 wp;varying float level;
  void main(){
   level=layer;tex=uv;wp=position;
   wp.xz+=wind89*.029*sin(dot(position.xz,wind89)*1.4+clock)*max(uv.y,layer);
   gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
  }`,
  fragmentShader:`uniform sampler2D sideMap,matMap;uniform vec2 wind89;uniform vec3 dry,lush,goal;uniform bool single;
  varying vec2 tex;varying vec3 wp;varying float level;
  void main(){
   vec3 eye=normalize(cameraPosition-wp);
   float d=min(distance(cameraPosition,wp),distance(goal,wp));
   float aerial=smoothstep(.13,.75,abs(eye.y)),fade=1.-smoothstep(22.,35.,d);
   float dice=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   vec2 p=vec2(dot(wp.xz,wind89),dot(wp.xz,vec2(-wind89.y,wind89.x)));
   vec4 a=texture2D(matMap,p*vec2(.29,.91));
   if(level<0.){
    if(dice>fade*(1.-aerial))discard;
    a=texture2D(sideMap,single?tex:tex*vec2(.49,.24)+vec2(.006,.505));
    if(a.a<.44)discard;
   }else if(dice>fade*aerial||a.g<.18+.43*level)discard;
   vec3 tint=mix(dry,lush,.5+.25*sin(p.x*.38)+.25*sin(p.y*.65));
   gl_FragColor=vec4(tint*(.54+.78*a.g+.23*max(level,tex.y)+.18*max(0.,dot(-eye,normalize(vec3(.7,1.,.3))))),1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 })
 const groups=new Map()
 const budget=2500
 function chunk(x,z,count,limit){
  const v=[],u=[],l=[],ix=[]
  function quad(x,z,level){
   const start=l.length
   for(const [a,b] of [[0,0],[1,0],[1,1],[0,1]]){
    const along=level<0?b*cfg.roughHeightMeters*1.28:(b-.5)*.83
    const X=x+(a-.5)*1.19*wind.y+along*wind.x,Z=z-(a-.5)*1.19*wind.x+along*wind.y
    v.push(X,ground(X,Z)+cfg.roughHeightMeters*(level<0?b:level),Z);u.push(a,b);l.push(level)
   }
   ix.push(start,start+1,start+2,start,start+2,start+3)
  }
  for(let j=0;j<32;j+=.75)for(let i=0;i<32;i++){
   const X=x+i,Z=z+j
   if(l.length>=limit*4*(count+1)||!eligible(X,Z,true))continue
   quad(X,Z,-1)
   for(let k=1;k<=count;k++)quad(X,Z,k/cfg.roughLayerCount)
  }
  const geo=new T.BufferGeometry()
  for(const [name,data,n] of [['position',v,3],['uv',u,2],['layer',l,1]])geo.setAttribute(name,new T.Float32BufferAttribute(data,n))
  geo.setIndex(ix);geo.computeBoundingSphere()
  const mesh=new T.Mesh(geo,mat);mesh.userData.count=count;scene.add(mesh);return mesh
 }
 return (eye,target)=>{
  mat.uniforms.clock.value=performance.now()*.001;mat.uniforms.goal.value.fromArray(target)
  const jobs=new Map()
  for(const [a,y,b] of [eye,target]){
   for(let x=Math.floor((a-35)/32)*32;x<a+35;x+=32)for(let z=Math.floor((b-35)/32)*32;z<b+35;z+=32){
    if(x<0||z<0||x>=w||z>=h)continue
    const d=Math.hypot(Math.max(0,Math.abs(x+16-a)-16),Math.max(0,Math.abs(z+16-b)-16),Math.max(0,y-ground(a,b)-4))
    const key=x+','+z
    if(d<35&&(!jobs.has(key)||d<jobs.get(key).d))jobs.set(key,{x,z,d})
   }
  }
  for(const [key,m] of groups)if(!jobs.has(key)||m.userData.count!==(jobs.get(key).d<22?cfg.roughLayerCount:2)){scene.remove(m);m.geometry.dispose();groups.delete(key)}
  let remaining=budget
  for(const m of groups.values())remaining-=m.geometry.attributes.position.count/(4*(1+m.userData.count))
  for(const [key,{x,z,d}] of [...jobs].sort((a,b)=>a[1].d-b[1].d))if(!groups.has(key)&&remaining>0){
   const m=chunk(x,z,d<22?cfg.roughLayerCount:2,remaining)
   remaining-=m.geometry.attributes.position.count/(4*(1+m.userData.count))
   groups.set(key,m)
  }
 }
}
