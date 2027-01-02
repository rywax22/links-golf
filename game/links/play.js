import * as T from './three.js'
import {OrbitControls} from './Orbit.js'
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),id=location.pathname.includes('Cavern')?'cv':location.pathname.includes('Aron')?'ar':location.pathname.includes('Dune')?'sh':'sa',park=id==='cv'||id==='ar',ar=id==='ar',sh=id!=='sa',path='links/'+id+'/',V=T.Vector3,PI=Math.PI
let seed=8291
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
export async function start(){await window.flagReady100;
const grass113=({"riv":[0.42,0.64,1.22,59,111,29,0.054,0.029],"qh":[1.02,0.8,1.47,58,108,30,0.045,0.04],"ht":[0.2,0.61,1.75,72,117,24,0.045,0.011],"rh":[-0.36,0.91,1.32,62,120,37,0.056,0.033],"mv":[0.75,0.72,1.6,65,114,24,0.064,0.027],"bh":[0.14,0.74,1.59,65,116,28,0.046,0.022],"ar":[-0.44,0.66,1.42,68,117,28,0.055,0.021],"cv":[0.61,0.78,1.52,62,108,28,0.061,0.031],"sa":[0.22,0.48,1.32,82,114,39,0.022,0.008],"sh":[-0.73,0.55,1.47,76,113,30,0.034,0.015],"el":[-0.21,0.81,1.84,64,115,31,0.062,0.033]})[id]
const screen=document.querySelector('#scene'),back=document.createElement('canvas')
screen.before(back);back.style.willChange='transform';screen.style.willChange='transform';back.style.pointerEvents='none'

const renderer=new T.WebGLRenderer({canvas:back,antialias:true,powerPreference:'high-performance'})
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6))
renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.shadowMap.type=T.PCFSoftShadowMap
const camera=new T.PerspectiveCamera(49,1,.08,8500),scene=new T.Scene(),controls=new OrbitControls(camera,renderer.domElement)
controls.screenSpacePanning=false;controls.maxPolarAngle=PI*.545;controls.maxDistance=7200;controls.minDistance=1.3
const sun=new T.DirectionalLight(0xfff1dc,2.82),sky=new T.HemisphereLight(0xd9ebff,0x9a996c,1.66)
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.04;sun.shadow.bias=-.00025
Object.assign(sun.shadow.camera,{left:-70,right:70,top:70,bottom:-70,near:1,far:360});sun.shadow.camera.updateProjectionMatrix()
scene.add(sun,sky,sun.target);scene.fog=new T.FogExp2(0xcddce3,.0015)
const pending79=[]
const loader=new T.TextureLoader(),json=async f=>{
 const zip=f==='site'||f==='planting'
 const r=await fetch(path+f+'.json'+(zip?'.bin':''))
 if(!r.ok)throw Error('Missing '+f)
 return zip?new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json():r.json()
},texture=f=>{let done;pending79.push(new Promise(r=>done=r));let t=loader.load("links/"+f,()=>{dirty=true;done()},undefined,done);t.colorSpace=T.SRGBColorSpace;return t}
let dirty=true
const [data,rakes,heights,plan,day,dusk,...maps]=await Promise.all([json('site'),json('rakes'),Promise.all([0,1].map(async i=>{const r=await fetch(path+'elevation'+i+'.bin',{cache:'no-cache'});if(!r.ok)throw Error('Missing elevation file');return r.blob()})).then(parts=>new Blob(parts)).then(async r=>new Int16Array(await new Response(r.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())),new T.ImageLoader().loadAsync(path+'plan.png'),...['sky.jpg','evening.jpg',...['cut','lie','cover',sh?'grain57':'grain'].map(n=>path+n+'.png'),'turf3.jpg','mary71.png',null,'sand3.jpg','path.jpg',null,'meadow62.png','fescue.jpg','rough53.jpg'].map(n=>n===null?new T.Texture():loader.loadAsync(n.includes('/')?n:'links/'+n))])
const {routes,w,h}=data,W=2*w,H=2*h
if(heights.length!==W*H)throw Error('Unexpected elevation grid')
for(let t of [day,dusk]){t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping}
scene.background=day
function ground(x,z){
 if(x>=0&&z>=0&&x*2<W-1&&z*2<H-1&&Number.isInteger(x*2)&&Number.isInteger(z*2))return heights[z*2*W+x*2]*.01
 let i=Math.min(W-1.001,Math.max(0,x*2)),j=Math.min(H-1.001,Math.max(0,z*2)),k=(j|0)*W+(i|0),u=i%1,v=j%1
 return ((heights[k]*(1-u)+heights[k+1]*u)*(1-v)+(heights[k+W]*(1-u)+heights[k+W+1]*u)*v)*.01
}
if(ar||id==='cv'){
 const ease100=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
 function patch100(x,z,r,fn){
  for(let j=Math.max(0,Math.floor(2*(z-r)));j<Math.min(H,2*(z+r));j++)
  for(let i=Math.max(0,Math.floor(2*(x-r)));i<Math.min(W,2*(x+r));i++){
   const k=j*W+i;heights[k]=Math.round(fn(i*.5-x,j*.5-z,heights[k]*.01)*100)
  }
 }
 if(ar){
  const [x,z]=routes[7].route.at(-1),y=ground(x,z)
  patch100(x,z,40,(dx,dz,h)=>h+(y+.012*dz+.005*dx-h)*ease100((39-Math.hypot(dx,dz))/21))
 }else{
  for(const r of routes){
   const [x,z]=r.route[0],y=ground(x,z),[a,b]=r.route[1],len=Math.hypot(a-x,b-z)
   for(const [u,v,fx,fz,l,w] of data.pads72){
    const d=((u-x)*(a-x)+(v-z)*(b-z))/len
    if(d<5||d>86||Math.abs((u-x)*(b-z)-(v-z)*(a-x))/len>23)continue
    const drop=ground(u,v)-y-.18
    if(drop<=0)continue
    patch100(u,v,Math.hypot(l,w)+13,(dx,dz,h)=>{
     const gap=Math.hypot(Math.max(0,Math.abs(dx*fx+dz*fz)-l),Math.max(0,Math.abs(dx*fz-dz*fx)-w))
     return h-drop*ease100(1-gap/Math.min(12,d*.48))
    })
   }
  }
 }
}
const bio89=await window.Biome89?.install({T,id,routes,w,h,W,H,heights,maps,ground,scene})
// Close narrow seams in native grass without altering tree shadows or hazard masks.
if(!bio89?.cfg.useEnhancedRough){
 const ctx=Object.assign(document.createElement('canvas'),{width:w,height:h}).getContext('2d',{willReadFrequently:true})
 ctx.drawImage(maps[2].image,0,0)
 const original=ctx.getImageData(0,0,w,h)
 ctx.filter='blur(2.2px)'
 ctx.drawImage(maps[2].image,0,0)
 const soft=ctx.getImageData(0,0,w,h).data
 for(let i=0;i<soft.length;i+=4){
  const density=original.data[i]*.28+soft[i]*.72
  original.data[i]=Math.max(0,Math.min(255,(soft[i]-18)*6))
 }
 // Join each tee island to the nearest reachable path with a mown walk.
 const read96=i=>{
  const c=Object.assign(document.createElement('canvas'),{width:W,height:H}).getContext('2d')
  c.drawImage(maps[i].image,0,0)
  return c.getImageData(0,0,W,H).data
 }
 const pads=read96(0),haz=read96(1)
 function clearWalk(x,z){
  let best=Infinity,end
  for(let j=Math.max(1,z-180);j<Math.min(H-1,z+181);j+=2)
  for(let i=Math.max(1,x-180);i<Math.min(W-1,x+181);i+=2){
   if(haz[(j*W+i)*4+1]<130)continue
   const d=Math.hypot(i-x,j-z)
   if(d>=best)continue
   let ok=true
   for(let t=1;t<d&&ok;t+=2){
    const k=4*(Math.round(z+(j-z)*t/d)*W+Math.round(x+(i-x)*t/d))
    if(haz[k]>90||haz[k+2]>101||pads[k+1]>95)ok=false
   }
   if(ok){best=d;end=[i,j]}
  }
  if(!end){
   // Walk around intervening hazards, then straighten each unobstructed leg.
   const start=z*W+x,q=[start],prev=new Map([[start,-1]])
   let finish
   for(let n=0;n<q.length&&n<180000;n++){
    const p=q[n]
    if(haz[p*4+1]>=127){finish=p;break}
    for(const step of [2,-2,W*2,-W*2,2*W+2,2*W-2,-2*W+2,-2*W-2]){
     const b=p+step,k=b*4
     if(prev.has(b)||b<0||b>=W*H||Math.abs(b%W-p%W)>2||haz[k]>90||haz[k+2]>101||pads[k+1]>95)continue
     prev.set(b,p);q.push(b)
    }
   }
   if(finish!==undefined){
    for(let p=finish;p!==-1;p=prev.get(p))mow96(p%W,Math.floor(p/W))
    return
   }
  }
  if(!end)return
  if(!best)return
  for(let t=0;t<=best;t++){
   const a=(x+(end[0]-x)*t/best)/2,b=(z+(end[1]-z)*t/best)/2
   mow96(a*2,b*2)
  }
  function mow96(px,pz){
   const a=px/2,b=pz/2
   for(let j=Math.max(0,Math.floor(b)-3);j<=Math.min(h-1,b+3);j++)
   for(let i=Math.max(0,Math.floor(a)-3);i<=Math.min(w-1,a+3);i++){
    const k=4*(j*w+i)
    original.data[k]=Math.min(original.data[k],255*Math.max(0,Math.hypot(i-a,j-b)-1.65))
   }
  }
 }
 for(let k=0;k<W*H;k++){
  if(pads[k*4+2]<128)continue
  const queue=[k];pads[k*4+2]=0
  let x=0,z=0
  for(let n=0;n<queue.length;n++){
   const a=queue[n];x+=a%W;z+=Math.floor(a/W)
   for(const b of [a-1,a+1,a-W,a+W])if(pads[4*b+2]>=128){pads[4*b+2]=0;queue.push(b)}
  }
  if(queue.length>12)clearWalk(Math.round(x/queue.length),Math.round(z/queue.length))
 }
 ctx.putImageData(original,0,0)
 maps[2].image=ctx.canvas;maps[2].needsUpdate=true
}
const at=([x,z],dy=0)=>new V(x,ground(x,z)+dy,z)
$('#loadMsg').textContent='Shaping greens and bunkers'
const uni={wet140:{value:0},scaleXZ:{value:new T.Vector2(w,h)},clockTime:{value:0}}
const names=['cutMap','lieMap','nativeMap','macroMap','grassMap','bentMap','rakeMap','sandMap','roadMap','wavesMap','detailMap','fescueMap','roughPhoto']
maps.forEach((t,i)=>{t.flipY=false;t.anisotropy=i<2||i===4||i===5?4:2;if(i>=4)t.wrapS=t.wrapT=T.RepeatWrapping;uni[names[i]]={value:t}})
if(!sh){
 const [roads,tar]=await Promise.all([loader.loadAsync(path+'streets59.png'),loader.loadAsync('links/architecture/asphalt_02.jpg')])
 roads.flipY=false;roads.anisotropy=4;tar.wrapS=tar.wrapT=T.RepeatWrapping;tar.anisotropy=4
 names.push('street59','tar59');uni.street59={value:roads};uni.tar59={value:tar}
}
const ponds64=await json('pond64')
const mirror64=new T.WebGLRenderTarget(512,288,{depthBuffer:true})
const reflectedCamera=new T.PerspectiveCamera()
const reflectedPV=new T.Matrix4()
const viewDir=new V(),viewUp=new V(),lastMirrorEye=new V(1e6,0,0),lastMirrorDir=new V()
const noMirror=uni.wavesMap.value
let mirrorTime=0,mirrorLight=null
uni.reflectedPV={value:reflectedPV}
uni.reflectionY={value:-9999}
uni.reflecting64={value:0}
function reflectPond(){
 const now=performance.now()
 camera.getWorldDirection(viewDir)
 if(mirrorLight===scene.background&&now-mirrorTime<300)return
 if(mirrorLight===scene.background&&lastMirrorEye.distanceToSquared(camera.position)<.4&&lastMirrorDir.dot(viewDir)>.9997)return
 mirrorTime=now
 lastMirrorEye.copy(camera.position)
 lastMirrorDir.copy(viewDir)
 mirrorLight=scene.background
 let level=-9999,best=240*240
 for(const [x,z,y] of ponds64){
  const dx=x-camera.position.x,dz=z-camera.position.z,d=dx*dx+dz*dz
  if(d>=best||y>=camera.position.y||dx*viewDir.x+dz*viewDir.z<.49*Math.sqrt(d))continue
  best=d;level=y
 }
 uni.reflectionY.value=level
 if(level===-9999)return
 reflectedCamera.copy(camera)
 reflectedCamera.position.y=2*level-camera.position.y
 viewUp.set(0,1,0).applyQuaternion(camera.quaternion)
 viewUp.y*=-1
 reflectedCamera.up.copy(viewUp)
 reflectedCamera.lookAt(reflectedCamera.position.clone().add(new V(viewDir.x,-viewDir.y,viewDir.z)))
 reflectedCamera.updateMatrixWorld()
 reflectedPV.multiplyMatrices(reflectedCamera.projectionMatrix,reflectedCamera.matrixWorldInverse)
 const target=renderer.getRenderTarget(),shadow=renderer.shadowMap.needsUpdate
 try{
  renderer.shadowMap.needsUpdate=false
  uni.reflecting64.value=1
  uni.wavesMap.value=noMirror
  renderer.setRenderTarget(mirror64)
  renderer.render(scene,reflectedCamera)
 }finally{
  renderer.setRenderTarget(target)
  renderer.shadowMap.needsUpdate=shadow
  uni.reflecting64.value=0
  uni.wavesMap.value=mirror64.texture
 }
}

const surface=new T.MeshLambertMaterial({side:T.DoubleSide})
// One connected canopy. Only the fine tips use separate geometry.
const meadow94= !bio89?.cfg.useEnhancedRough
surface.onBeforeCompile=s=>{
 Object.assign(s.uniforms,uni);bio89?.bind(s)
 s.vertexShader='varying vec3 pos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npos=position;')
 if(meadow94){
 s.vertexShader='uniform sampler2D nativeMap,cutMap,lieMap; uniform vec2 scaleXZ;\n'+s.vertexShader.replace('pos=position;',`
 pos=position;
 vec2 edgeUV=(position.xz+.25)/scaleXZ;
 vec3 c94=(128.-texture2D(cutMap,edgeUV).rgb*255.)/vec3(9.,20.,20.);
 vec3 l94=(128.-texture2D(lieMap,edgeUV).rgb*255.)/vec3(29.,32.,20.);
 vec3 gap94=min(c94,l94);
 float d94=min(gap94.x,min(gap94.y,gap94.z));
 float mass94=texture2D(nativeMap,(position.xz+.5)/scaleXZ).r;
 float dist94=distance(cameraPosition,position);
 float lift94=smoothstep(.09,.52,mass94)*smoothstep(.15,1.05,d94);
 transformed.y+=lift94*(.19+.04*sin(position.x*1.8+sin(position.z*2.2))+.04*cos(position.z*2.8-position.x))*
 smoothstep(.6,2.,dist94)*(1.-smoothstep(95.,205.,dist94));
 `)
 }
 s.fragmentShader='uniform mat4 reflectedPV; uniform float reflectionY,reflecting64; float hash64(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);} float noise64(vec2 p){vec2 f=fract(p);p=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash64(p),hash64(p+vec2(1,0)),f.x),mix(hash64(p+vec2(0,1)),hash64(p+1.),f.x),f.y);} varying vec3 pos; uniform vec2 scaleXZ;uniform float clockTime,wet140; uniform sampler2D '+names.join(',')+';\n'+s.fragmentShader.replace('#include <map_fragment>',`
 if(reflecting64>.5 && pos.y<reflectionY+.055)discard;
 vec2 p=pos.xz, uv=(p+.25)/scaleXZ;
 vec3 cut=(texture2D(cutMap,uv).rgb*255.-128.)/vec3(9.,20.,20.);
 vec3 lie=(texture2D(lieMap,uv).rgb*255.-128.)/vec3(29.,32.,20.);
 vec2 off71=.39/scaleXZ;
 vec2 side71=off71*vec2(-1.,1.);
 vec2 smooth71=(texture2D(lieMap,uv+off71).rg+texture2D(lieMap,uv-off71).rg+texture2D(lieMap,uv+side71).rg+texture2D(lieMap,uv-side71).rg)*.25;
 lie.xy=mix(lie.xy,(smooth71*255.-128.)/vec2(29.,32.),.55);
 vec3 nat=texture2D(nativeMap,(p+.5)/scaleXZ).rgb;
 vec3 grain=texture2D(macroMap,(p+.5)/scaleXZ).rgb;
 float aa=clamp(length(fwidth(p))*.45,.035,1.25);
 float t=texture2D(grassMap,p*.19).g, fine=texture2D(grassMap,p*.97).g;
 float m=texture2D(grassMap,p*.024).g, n=texture2D(grassMap,p.yx*.063).g;

 float ang=${park?'0.79':sh?'0.69':'0.87'};
 // A single mowing direction across adjoining landing areas prevents seams.
 
 vec2 dir=vec2(cos(ang),sin(ang));
 float stripe=dot(p,dir), crossStripe=dot(p,vec2(-dir.y,dir.x));
 float row=sin(1.13*stripe+.18*n);
 float across=sin(1.09*crossStripe+.18*m);
 float mow=(smoothstep(-.27,.27,row)-.5)*1.43+(smoothstep(-.24,.24,across)-.5)*.84;
 vec2 cutUV=mat2(.819,.574,-.574,.819)*p;
 vec3 meadow=texture2D(detailMap,p*.0093).rgb-.5;
 vec3 clump=texture2D(detailMap,p*.0441).rgb-.5;
 float blade=texture2D(detailMap,p*.158).b-.5;
 float wisps=meadow.r*.63+clump.g*.63+meadow.b*.55+clump.b*.85;
 float wear=(grain.r-.54)*.75+meadow.r*.29+clump.g*.18+(m-.5)*.29+(n-.48)*.22;
 float speck=blade*.6+clump.b*.61+(t-.5)*.57+(fine-.5)*.5;
 float swardBlend=clamp(.47+1.26*meadow.g+.83*clump.r+.55*(n-.5),0.,1.);
 vec2 turn=mat2(.6,.8,-.8,.6)*p;
 vec3 liveA=texture2D(roughPhoto,p*.31).rgb;
 vec3 liveB=texture2D(roughPhoto,turn*.206).rgb;
 vec3 cured=texture2D(fescueMap,turn*.365).rgb;
 vec3 leafColor=mix(liveA,liveB,swardBlend);
 float dry=smoothstep(.14,.95,nat.r+.19*(swardBlend-.5));
 ${park?"dry*=.78;":""}
 vec3 pasture=mix(vec3(.063,.134,.029),vec3(.123,.192,.046),swardBlend);
 vec3 straw=mix(vec3(.113,.155,.035),${sh?'vec3(.288,.251,.084)':'vec3(.251,.244,.074)'},swardBlend);
 vec3 fresh=pasture*clamp(.39+1.46*leafColor.g+.42*(liveA.r-liveB.r),.35,1.49);
 vec3 hay=straw*clamp(.26+1.34*cured.g+.35*(leafColor.g-.4),.36,1.55);
 float seedHeads65=smoothstep(.37,.82,nat.r)*(.57+.43*clump.g);
 hay*=1.+.22*blade+.14*meadow.r;
 vec2 stalkUV=vec2(dot(p,vec2(.87,.49)),dot(p,vec2(-.49,.87)));
 float wavelet=texture2D(detailMap,stalkUV*.081).g-.5;
 float fieldGrain=texture2D(fescueMap,stalkUV*vec2(.84,.29)+.13*wavelet).g-.5;
 hay*=1.+.38*fieldGrain+.21*wavelet;
 float reach67=smoothstep(24.,165.,distance(cameraPosition,pos));
 hay+=vec3(.036,.059,.022)*seedHeads65;
 hay=mix(hay,vec3(.274,.263,.085)*(1.+.39*wavelet+.21*clump.g+.17*fieldGrain),.48*reach67*seedHeads65);
 dry=max(dry,smoothstep(.34,.85,nat.r)*(.66+.25*reach67));
 vec3 turf=mix(fresh,hay,dry)*(1.+.32*wear+.12*wisps);
 float weather48=texture2D(detailMap,p*.63).b-.5; turf*=1.+.27*weather48+.13*sin(2.1*stripe)*meadow.r; float edge=cut.r;
 // Maryland grass, mowing pattern, sand and asphalt. Inputs in metres.
 vec3 sandColor;
 float bunkerDirt,bunkerSand;
 vec3 bunkerSod;
 vec3 path71;
 {
   vec2 st71=p;
   vec3 eye71=normalize(vViewPosition);
   vec3 n71=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));
   vec3 view71=eye71*mat3(viewMatrix);
   vec3 norm71=n71*mat3(viewMatrix);
   if(norm71.y<0.)norm71=-norm71;
   vec3 sun71=normalize(vec3(.83,1.04,-.37));
   float light71=max(dot(norm71,sun71),0.);
   float width71=length(fwidth(st71));
   float near71=1.-smoothstep(.08,.82,width71);
   float grain71=hash64(floor(st71*92.))-.5;
   float lawn71=texture2D(grassMap,st71*.31).g-.29;
   lawn71+=.61*(texture2D(grassMap,mat2(.82,.57,-.57,.82)*st71*.147).r-.36);
   float mot71=noise64(st71*.243)+noise64(st71*.77)-1.;
   float c113=cos(${grass113[0].toFixed(3)}),s113=sin(${grass113[0].toFixed(3)});
   vec2 lanes113=mat2(c113,s113,-s113,c113)*st71;
   float mow71=(.65*tanh(3.1*sin(lanes113.x*${grass113[2].toFixed(3)}))+.35*tanh(3.1*sin(lanes113.y*${grass113[2].toFixed(3)})))*(1.-smoothstep(.49,2.1,width71*${grass113[2].toFixed(3)}));
   float micro71=lawn71*.96+.068*mot71+grain71*.144;
   vec2 lanes71=lanes113;
   float track71=tanh(6.4*sin(lanes71.x*${grass113[1].toFixed(3)}+.11*sin(lanes71.y*.083)));
   float cross71=tanh(6.4*sin(lanes71.y*${grass113[1].toFixed(3)}));
   float angle71=dot(view71.xz,vec2(.841,-.541));
   float stripe71=${grass113[6].toFixed(3)}*track71*(.77+.49*angle71)+${grass113[7].toFixed(3)}*cross71*(.78-.52*angle71);
   float flecks71=noise64(st71*1.63)*.53+noise64(st71*.42)*.47-.5;
   float dry71=noise64(st71*.067+.12*mot71);
   float roll71=1.-clamp(dot(view71,norm71),0.,1.);
   float fw71=smoothstep(-aa,aa,edge);
   float secondary71=smoothstep(-1.55-aa,-1.55+aa,edge);
   float nap71=1.+near71*micro71*.79+.03*mot71+stripe71+.075*flecks71+.057*(dry71-.5)+(.012*mow71+.007*dot(view71,vec3(.75,0.,.65))*mow71);
   // Sample independent Maryland fairway and rough swatches with mirrored wrapping.
   vec2 patch71=1.-abs(2.*fract(lanes71*.017+.027*mot71)-1.);
   vec2 sample71=(patch71*92.+2.)/vec2(96.,192.);
   vec3 shortPhoto71=texture2D(bentMap,sample71).rgb;
   vec3 longPhoto71=texture2D(bentMap,sample71+vec2(0.,.5)).rgb;
   vec3 short71=mix(vec3(.159,.304,.062),shortPhoto71*shortPhoto71,.48)*nap71*nap71+vec3(.038,.042,.009)*pow(roll71,4.)*light71;
   turf=mix(turf,longPhoto71*longPhoto71,.44*(1.-dry));
   // Continuous native meadow under the blades, also visible above and beyond the cards.
   float clearance90=min(-max(cut.r,max(cut.g,cut.b)),-max(lie.r,max(lie.g,lie.b)));
   float field90=smoothstep(.07,.23,nat.r)*smoothstep(.09,.32,clearance90);
   vec2 flow90=stalkUV*vec2(.18,.68)+vec2(.18,.36)*wavelet;
   float streak90=texture2D(fescueMap,flow90).g-.5;
   vec3 mat90=mix(hay,straw,.44)*(1.+.39*streak90+.23*fieldGrain+.24*wavelet);
   
   vec2 lay95=stalkUV+vec2(.45,.7)*noise64(p*.39);
   float tuft95=noise64(lay95*vec2(2.,5.));
   float sun95=smoothstep(.15,.85,.64*noise64(p*.128)+.36*noise64(lay95*.74));
   float fiber95=texture2D(fescueMap,lay95*vec2(.59,2.1)).g-.5;
   mat90=mix(vec3(.145,.16,.035),vec3(.58,.37,.114),sun95)*
     (.78+.44*tuft95+.74*fiber95+.3*fieldGrain);
   turf=mix(turf,mat90,field90*smoothstep(.5,1.55,clearance90)*smoothstep(.18,.65,nat.r));
   turf*=1.+.62*micro71*near71+.082*flecks71;
   turf=mix(turf,vec3(.106,.242,.042)*(1.+near71*micro71*1.33+.055*mot71),secondary71);
   turf=mix(turf,short71,fw71)*(1.-.096*4.*fw71*(1.-fw71));
   float tee71=smoothstep(-aa,aa,cut.b);
   float lines71=tanh(sin(lanes71.y*2.52)*5.7);
   float cuts71=.038*tanh(5.*sin(dot(vec2(1.32,2.06),st71)))+.02*tanh(5.*sin(dot(vec2(2.06,-1.32),st71)));
   vec3 pad71=vec3(.165,.335,.06)*(1.+near71*1.42*micro71+.11*lines71+cuts71+.037*noise64(st71*5.));
   turf=mix(turf,vec3(.106,.227,.042)*(1.+micro71*near71),smoothstep(-.72-aa,-.72+aa,cut.b));
   ${park?`pad71=vec3(.163,.323,.056)*(1.+near71*1.24*micro71+.035*lines71+.024*mot71);
   pad71*=1.-.085*exp(-abs(cut.b-.33)*4.);
   `:''}
   turf=mix(turf,pad71,tee71)*(1.-.112*exp(-abs(cut.b)*16.));
   float gra71=texture2D(grassMap,st71*.68).r-.36;
   if(cut.g> -1.28-aa){
   float blades71=grain71*.084+.04*noise64(st71*78.)-.02;
   float spec71=.079*pow(max(0.,dot(view71,reflect(-sun71,norm71))),6.);
   float greenStripe71=(.048+.038*dot(view71,vec3(.7,0.,.7)))*mow71;
   float velvet71=1.+near71*(blades71+.37*gra71)+.018*mot71+greenStripe71+spec71;
   float flock71=noise64(st71*.09+.3*noise64(st71*.4))-.5;
   vec3 bend71=vec3(1.,1.015,1.026)*(1.+.018*noise64(st71*7.))*(1.+.039*(noise64(st71*2.3)-.5)+.022*(noise64(st71*.55)-.5));
   bend71*=velvet71*(vec3(1.)+vec3(.12,.076,-.037)*flock71);
   vec3 green71=vec3(${grass113[3].toFixed(3)},${grass113[4].toFixed(3)},${grass113[5].toFixed(3)})/255.*bend71*bend71+vec3(.035,.051,.014)*pow(roll71,3.)*light71;
   float sheen113=dot(view71.xz,vec2(c113,-s113));
   float velvet113=.048*near71*(lawn71+.48*gra71)+.025*flock71+.013*mot71;
   green71*=1.+velvet113+.019*flecks71+.044*mow71*sheen113+.046*track71+.023*cross71;
   green71*=vec3(.951,.987,.978);
   vec3 collar71=vec3(27.,64.,8.)/255.*bend71*bend71*(.94+micro71*near71);
   turf=mix(turf,collar71,smoothstep(-1.28-aa,-1.28+aa,cut.g));
   turf=mix(turf,green71,smoothstep(-aa,aa,cut.g));
   }
   float fine71=texture2D(sandMap,st71*.291).r-.392;
   float fleck71=texture2D(sandMap,st71.yx*1.041).r-.405;
   float sweep71=dot(st71,vec2(4.81,-4.25))+.66*noise64(st71*.54)+.09*noise64(st71*5.)+.76*sin(st71.y*.49)+.96*sin(st71.x*.64)+.16*mot71;
   float trail71=smoothstep(.80,.985,cos(sweep71));
   float comb71=(1.-smoothstep(.017,.066,width71))*.069*sin(sweep71*17.5)-.042*trail71;
   float grains71=(.935+near71*(.84*fine71+.34*fleck71+grain71*.11+comb71*.84)+mot71*.068)*(1.-.195*max(0.,1.-norm71.y));

   vec2 bankUV=uv;
   vec2 bankStep=vec2(.62)/scaleXZ;
   vec2 bankX=vec2(bankStep.x,0.);
   vec2 bankY=vec2(0.,bankStep.y);
   float bankCenter=texture2D(lieMap,bankUV).r;
   float bankAxial=texture2D(lieMap,bankUV-bankX).r+texture2D(lieMap,bankUV+bankX).r
                 +texture2D(lieMap,bankUV-bankY).r+texture2D(lieMap,bankUV+bankY).r;
   float bankDiagonal=texture2D(lieMap,bankUV-bankStep).r+texture2D(lieMap,bankUV+bankStep).r
                    +texture2D(lieMap,bankUV-bankX+bankY).r+texture2D(lieMap,bankUV+bankX-bankY).r;
   float bank71=((4.*bankCenter+2.*bankAxial+bankDiagonal)*(255./16.)-128.)/29.;
   float edge71=clamp(.53*fwidth(bank71),.008,.29);
   float lip=bank71;
   float rimWidth=${id==='ar'?'.103' : id==='sh'?'.12' : id==='sa'?'.08' : '.044'};
   float apron=1.-smoothstep(.28,${id==='ar'?'1.65' : id==='sh'?'2.65' : id==='sa'?'.73' : '.97'},-lip);
   vec3 crown=${id==='ar'?'vec3(.065,.121,.022)' : id==='sh'?'vec3(.24,.138,.052)' : id==='sa'?'vec3(.086,.134,.024)' : 'vec3(.046,.12,.027)'}*(1.+.64*micro71+.15*mot71);
   vec3 face=${id==='ar'?'vec3(.047,.034,.012)' : id==='sh'?'vec3(.124,.071,.026)' : id==='sa'?'vec3(.082,.052,.024)' : 'vec3(.05,.033,.011)'};
   float faceStart=-rimWidth;
   float floorStart=0.;
   
   ${id==='sa'?`
   // Horizontal turf courses wrap continuously around each pot.
   float jointPhase=pos.y*10.5+.083*mot71;
   float layer=abs(fract(jointPhase)-.5);
   float joint=(1.-smoothstep(.015,.16,layer))*(1.-smoothstep(.13,.55,fwidth(jointPhase)));
   float moss=noise64(st71*3.2)+grain71*.2;
   face=mix(vec3(.074,.045,.021),vec3(.092,.118,.026),smoothstep(.32,.88,moss-.75*lip));
   face*=.85+.13*cos(jointPhase*6.283)-.52*joint;
   faceStart=-.58;
   floorStart=.64;
   `:id==='sh'?`
   float straw=noise64(st71*1.48);
   lip+=.075*(straw-.5)+.035*grain71*near71;
   crown=mix(crown,vec3(.36,.214,.09),straw*.56);
   apron*=.75+.25*straw;
   `:''}

   float dirt71=smoothstep(faceStart-edge71,faceStart+edge71,lip);
   float sandEdge71=max(edge71,.055);
   float sand71=smoothstep(floorStart-sandEdge71,floorStart+sandEdge71,lip);
   // Let the warm soil tint fade through the first few centimetres of sand.
   float seam71=1.-smoothstep(floorStart,floorStart+.12,lip);
   float shadeDistance=max(0.,lip-floorStart);
   float occlusion=exp(-shadeDistance*4.7);
   vec3 smoothN=normalize(vNormal)*mat3(viewMatrix);
   float shadeSide=smoothstep(.0,.64,dot(smoothN.xz,vec2(.79,-.61)));
   float shade76=${id==='ar'?'.57' : id==='sh'?'.27' : id==='sa'?'.61' : '.42'}*(.3+.7*shadeSide)*exp(-shadeDistance*${id==='ar'?'1.06' : id==='sh'?'1.6' : id==='sa'?'1.28' : '1.3'});
   sandColor=${id==='ar'?'vec3(.63,.545,.47)' : id==='sh'?'vec3(.74,.59,.425)' : id==='sa'?'vec3(.39,.269,.16)' : 'vec3(.759,.678,.542)'}*(.91+.65*(grains71-.9)+.05*mot71);
   sandColor*=vec3(1.)-vec3(.26,.235,.19)*occlusion-vec3(1.,.91,.73)*shade76;
   sandColor*=mix(vec3(1.),vec3(.84,.79,.72),seam71);
   
   float bevel113=exp(-abs(lip-floorStart)*2.4);
   float rake113=sin(74.*lip+.45*mot71)*(1.-smoothstep(.015,.06,width71));
   float wind113=smoothstep(.04,.65,1.-abs(smoothN.y));
   sandColor*=vec3(1.)+vec3(.073,.056,.025)*mot71+vec3(.034*rake113-.13*bevel113+.085*wind113);
   sandColor=mix(sandColor,sandColor*vec3(.85,.77,.65),.58*bevel113);
   float stain114=1.-smoothstep(.02,.54,abs(lip-floorStart));
   sandColor*=1.+.083*grain71+.028*mot71-.15*stain114;
   sandColor=mix(sandColor,sandColor*vec3(.89,.79,.67),stain114);
   bunkerDirt=dirt71;
   bunkerSand=sand71;
   bunkerSod=face*(.93+.27*grain71+.2*mot71);
   turf=mix(turf,crown,apron*${id==='ar'?'.77' : id==='sh'?'.78' : id==='sa'?'.57' : '.63'});
   float rim71=clamp(.29-.218*lie.g,0.,.32);
   float tracks71=exp(-pow(abs(rim71-.151)*19.,2.));
   float grit71=hash64(floor(st71*94.))-.5;
   float pathNoise71=noise64(st71*.84);
   vec3 stones71=texture2D(roadMap,st71*.37).rgb;
   float joint71=(1.-smoothstep(.002,.01,abs(fract(lanes71.x*.35)-.5)))*(1.-smoothstep(.04,.15,aa));
   vec3 mix71=.365+.856*stones71+.081*tracks71+.078*pathNoise71+.095*grit71-.128*joint71;
   path71=vec3(135.,128.,112.)/255.*mix71*mix71;
   path71=mix(path71,vec3(.056,.062,.017),.52*smoothstep(.224,.291,rim71+.022*pathNoise71));
 }
 float lane59=smoothstep(-aa,aa,lie.g);
 ${park?'lane59*=1.-smoothstep(-.54,-.35,cut.b);':''}
 ${sh?'':`
 vec2 streetUV=(p-vec2(720.,960.)+.2)/1536.;
 float sdf59=(texture2D(street59,streetUV).r*255.-128.)/52.5;
 float town59=step(1480.,p.x)*step(2195.,p.y)+step(1730.,p.x)*step(2030.,p.y);
 lane59*=1.-min(1.,town59);
 float margin59=max(.084,aa*.7);
 float path59=smoothstep(-1.39-margin59,-1.39+margin59,sdf59);
 float curb59=p.y-2196.21-(p.x-1488.)*.009;
 float strip59=step(1487.,p.x)*step(p.x,1729.)*smoothstep(-aa,aa,curb59)*(1.-smoothstep(11.1-aa,11.1+aa,curb59));
 path59=max(path59,strip59);
 vec3 sidewalk59=vec3(.324,.316,.286)*(.89+.29*texture2D(roadMap,p*.27).r);
 vec2 joint59=abs(fract(p*vec2(1.07,.68))-.5);
 sidewalk59*=1.-.25*smoothstep(.477,.497,max(joint59.x,joint59.y))*(1.-smoothstep(.04,.18,aa));
 sidewalk59+=.135*exp(-abs(sdf59+.15)*8.);
 vec3 blacktop59=vec3(.094,.098,.105)*clamp(.38+texture2D(tar59,p*.18).r+.54*texture2D(tar59,cutUV*.67).r+.15*weather48,.61,1.45);
 blacktop59*=1.-.28*exp(-abs(sdf59-.14)*4.);
 turf=mix(turf,mix(sidewalk59,blacktop59,smoothstep(-margin59,margin59,sdf59)),path59);
 lane59*=1.-path59;
 `}
 ${sh?'':'turf=mix(sandColor*.86,turf,smoothstep(.36,.69,grain.b+.2*(n-.5)));'}
 ${bio89?.shader.split("vec3 face89")[0]||""}
 turf=mix(turf,path71,lane59);
 turf=mix(turf,bunkerSod,bunkerDirt);
 turf=mix(turf,sandColor,bunkerSand);
 ${bio89?.cfg.useLayeredBunkerLips?bio89.shader.slice(bio89.shader.indexOf("vec3 face89")).replaceAll("face89","finalFace89"):""}
 
 float raw114=lie.b;
 float filt114=(dot(vec4(texture2D(lieMap,uv+off71).b,texture2D(lieMap,uv-off71).b,texture2D(lieMap,uv+side71).b,texture2D(lieMap,uv-side71).b),vec4(63.75))-128.)/20.;
 float wet=raw114+clamp(.44*(filt114-raw114),-.062,.062)*smoothstep(0.,.13,abs(raw114));
 float edge114=clamp(.54*fwidth(wet),.024,.68);
 float moisture114=smoothstep(-1.34,-.21,wet);
 float clean114=1.-smoothstep(-.42,.06,max(max(max(cut.r,cut.g),cut.b),max(lie.r,lie.g)));
 float bars114=.55*clump.g+.25*blade+.20*meadow.r;
 float delta114=wet+.055*bars114;
 float rim114=smoothstep(-.54-edge114,-.04+edge114,delta114);
 vec3 clay114=vec3(${({ht:'.193,.14,.063',bh:'.234,.182,.111',qh:'.145,.124,.095',mv:'.101,.084,.047',rh:'.165,.139,.092'})[id]||'.146,.122,.072'})*(.82+.53*speck+.57*bars114);
 turf*=1.-clean114*moisture114*(.12+.1*wisps);
 turf=mix(turf,clay114,rim114*clean114);
 float waterMask114=smoothstep(-edge114,edge114,wet);
 vec3 water=vec3(0.);
 if(wet>-edge114){
   vec2 w=mat2(.953,.303,-.303,.953)*p*vec2(.94,3.52)+vec2(.15,.48)*clockTime;
   w.y+=1.8*noise64(p*.094);
   float calm114=.36+.64*smoothstep(.24,3.3,wet);
   float crest=sin(w.x*1.2+w.y*4.4+7.5*noise64(w*.68)-clockTime*.82);
   w+=vec2(.22,.41)*crest;
   vec3 ripple=normalize(vec3(.043*(noise64(w)-.5),1.,.065*(noise64(w+11.)-.5)));
   vec3 V=normalize(cameraPosition-pos);
   vec3 R=reflect(-V,ripple);
   float spec=pow(max(0.,dot(normalize(vec3(-.61,1.,.52)),R)),128.);
   float trees=1.-smoothstep(-.045,.17,R.y-.07*noise64(R.xz*13.));
   vec2 wave=vec2(noise64(w*.61),noise64(w+23.)-.25)+.33*vec2(noise64(w*1.7),noise64(w*.81));
   vec3 skyTint=mix(vec3(.37,.53,.68),vec3(.115,.254,.44),clamp(R.y*2.5,0.,1.));
   vec3 lakeSky=mix(skyTint,vec3(.141,.288,.213),trees);
   if(abs(pos.y-reflectionY)<.21&&reflecting64<.5){
    vec4 projected=reflectedPV*vec4(pos,1.);
    vec2 coord=projected.xy/projected.w*.5+.5+(wave-.61)*vec2(.009,.026)*calm114;
    vec2 border=min(coord,1.-coord);
    if(projected.w>0.)lakeSky=mix(lakeSky,texture2D(wavesMap,coord).rgb,smoothstep(.0,.045,min(border.x,border.y)));
   }
   water=mix(vec3(.029,.147,.121),lakeSky,.30+.51*pow(1.-abs(V.y),2.))+.37*spec+.016*noise64(w);
   float shallows113=1.-smoothstep(.1,4.5,wet);
   water=mix(water,water*vec3(.57,.92,.72)+vec3(.013,.027,.012),.68*shallows113);
   
   vec3 deep114=vec3(${({ht:'.016,.143,.256',bh:'.017,.116,.148',qh:'.008,.065,.048',mv:'.013,.062,.05',rh:'.018,.077,.101'})[id]||'.021,.095,.085'});
   float reflection114=pow(1.-clamp(V.y,0.,1.),3.);
   water=mix(water,deep114,.29-.17*reflection114);
   water=mix(water,lakeSky,.092+.17*reflection114);
   float shelf114=1.-smoothstep(.04,2.08+.85*bars114,wet);
   vec3 silt114=clay114*vec3(.59,.77,.81)+.23*deep114;
   water=mix(water,silt114,.54*shelf114);
   water*=1.-.31*nat.b-.32*exp(-max(0.,wet)*4.);
   float seam114=wet-.096-.045*crest;
   water+=vec3(.064,.073,.067)*(1.-smoothstep(.008,.056+edge114,abs(seam114)))*(.55+.42*crest)*(.03/(edge114+.01));
   water=mix(water,vec3(.19,.32,.45),smoothstep(185.,735.,length(cameraPosition-pos))*.46);
   
   water+=vec3(.094,.131,.101)*pow(abs(crest),17.)*(.12+.39*noise64(w*2.2));
 }
 
 
 
 float floor114=clean114*smoothstep(.19,.58,nat.b)*(1.-moisture114);
 vec3 humus114=vec3(${({riv:'.17,.117,.051',ht:'.146,.079,.033',bh:'.147,.106,.047',qh:'.098,.077,.031',mv:'.071,.077,.026',rh:'.109,.088,.036'})[id]||'.096,.09,.036'})*(1.+.61*wisps+.52*speck);
 turf=mix(turf,humus114,floor114*clamp(.47+.63*bars114,.18,.73));
 turf*=1.+.037*meadow.g+.028*clump.r;
 diffuseColor.rgb=max(vec3(.009),turf*(1.-nat.b*(.63+.13*clump.b)));
 `).replace('#include <opaque_fragment>',`float cloud140=noise64(pos.xz*.014+clockTime*vec2(.046,.018));
 outgoingLight*=1.-.16*smoothstep(.4,.72,cloud140)-.082*wet140;
 outgoingLight=mix(outgoingLight,water,waterMask114);
 #include <opaque_fragment>`)
}
const tiles=[],indices={}
function midpoint(a,b,c,d){
 return (9*(b+c)-a-d)*.0625
}
function fineHeight(x,z){
 const i=x*2,j=z*2
 if(i<1||j<1||i>=W-2||j>=H-2)return ground(x,z)
 const k=Math.floor(j)*W+Math.floor(i)
 const row=n=>i%1===0?heights[n]:midpoint(heights[n-1],heights[n],heights[n+1],heights[n+2])
 return .01*(j%1===0?row(k):midpoint(row(k-W),row(k),row(k+W),row(k+2*W)))
}
const mesh141=new Map()
function buildTile(tile,step){build147(tile,step,false).next()}
function* build147(tile,step,slice){
 const tag=tile.origin.join()+':'+step,hit=mesh141.get(tag)
 if(hit)mesh141.delete(tag)
 function retire(){
 if(tile.step){
  mesh141.set(tile.origin.join()+':'+tile.step,tile.geometry)
  if(mesh141.size>48){const oldest=mesh141.keys().next().value;mesh141.get(oldest).setIndex(null);mesh141.get(oldest).dispose();mesh141.delete(oldest)}
 }
 }
 if(hit){retire();
  if(!slice&&(tile.castShadow||step<=1))renderer.shadowMap.needsUpdate=true
  tile.geometry=hit;tile.step=step;tile.castShadow=step<=1;return
 }
 const [x,z]=tile.origin,N=64/step,L=N+1,a=new Float32Array((L*L+4*L)*3),idx=indices[step]?null:[]
 // Interior quarter-metre grids reuse four horizontally interpolated rows.
 // Compute the original bilinear normal heights in the same pass.
 const dense166=step===.25&&x*2>=1&&z*2>=1&&x*2+128<W-2&&z*2+128<H-2
 const samples166=dense166?new Float64Array(4*L):null
 const raw=step===.25?new Float64Array(L*L):null
 function row166(row){
  const from=(z*2+row)*W+2*x,dst=(row&3)*L
  for(let i=0;i<L;i+=2){
   const n=from+(i>>1)
   samples166[dst+i]=heights[n]
   if(i<N)samples166[dst+i+1]=midpoint(heights[n-1],heights[n],heights[n+1],heights[n+2])
  }
 }
 if(dense166){row166(-1);row166(0);row166(1)}
 let k=0
 for(let j=0;j<L;j++)for(let i=0;i<L;i++){
  if(slice&&i===0&&j%6===0)yield
  const u=x+i*step,v=z+j*step
  a[k++]=u
  if(dense166){
   const row=j>>1,off=(row&3)*L+i
   if(!i&&!(j&1))row166(row+2)
   a[k++]=.01*((j&1)?midpoint(samples166[((row-1)&3)*L+i],samples166[off],samples166[((row+1)&3)*L+i],samples166[((row+2)&3)*L+i]):samples166[off])
   const n=(z*2+row)*W+x*2+(i>>1)
   let h=heights[n]
   if(i&1)h=(h+heights[n+1])*.5
   if(j&1)h=(h+((i&1)?(heights[n+W]+heights[n+W+1])*.5:heights[n+W]))*.5
   raw[j*L+i]=h*.01
  }else a[k++]=step===.25?fineHeight(u,v):ground(u,v)
  a[k++]=v
  if(idx&&i<N&&j<N){let b=i+j*L;idx.push(b,b+L,b+1,b+1,b+L,b+L+1)}
 }
 // Sample each normal height once. Quarter-metre normals use the original bilinear field.
 const normals=new Float32Array(a.length)
 if(raw&&!dense166)for(let i=0;i<raw.length;i++){if(slice&&i%2048===0)yield;raw[i]=ground(a[i*3],a[i*3+2])}
 for(let i=0;i<L*L;i++){
 if(slice&&i%2048===0)yield
 const u=a[i*3],v=a[i*3+2]
 const dx=i%L>0&&i%L<N?(raw?raw[i-1]-raw[i+1]:a[i*3-2]-a[i*3+4]):ground(u-step,v)-ground(u+step,v)
 const dz=i>=L&&i<L*N?(raw?raw[i-L]-raw[i+L]:a[(i-L)*3+1]-a[(i+L)*3+1]):ground(u,v-step)-ground(u,v+step)
 const len=Math.sqrt(dx*dx+dz*dz+4*step*step)
 normals[i*3]=dx/len;normals[i*3+1]=step*2/len;normals[i*3+2]=dz/len
 }
 for(let e=0;e<4;e++)for(let i=0;i<L;i++){
 let b=[i,N*L+i,i*L,i*L+N][e],r=k/3,s=e<2?1:L
 a[k]=a[3*b];a[k+1]=a[3*b+1]-step*.95;a[k+2]=a[3*b+2]
 normals[k+1]=1;k+=3
 if(idx&&i<N)idx.push(b,r,b+s,b+s,r,r+1)
 }
 if(idx)indices[step]=L>255?new T.Uint32BufferAttribute(idx,1):new T.Uint16BufferAttribute(idx,1)
 let g=new T.BufferGeometry();g.setIndex(indices[step]);g.setAttribute('position',new T.BufferAttribute(a,3));g.setAttribute('normal',new T.BufferAttribute(normals,3));bio89?.rim?.(g,a)
 let low144=Infinity,high144=-Infinity
 for(let j=1;j<a.length;j+=3){if(slice&&j%49152===1)yield;low144=Math.min(low144,a[j]);high144=Math.max(high144,a[j])}
 retire()
 if(!tile.step&&tile.geometry)tile.geometry.dispose()
 if(!slice&&(tile.castShadow||step<=1))renderer.shadowMap.needsUpdate=true
 g.boundingBox=new T.Box3(new T.Vector3(x,low144,z),new T.Vector3(x+64,high144,z+64)).expandByScalar(.65)
 g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());tile.geometry=g;tile.step=step;tile.castShadow=step<=1;tile.receiveShadow=true
}
for(let z=0;z<h;z+=64)for(let x=0;x<w;x+=64){const tile=new T.Mesh(undefined,surface);tile.origin=[x,z];scene.add(tile);tiles.push(tile)}
// Batch distant, equal-resolution tiles without resampling their positions, normals or seams.
const groups141=new Map()
for(const tile of tiles){
 const tag=tile.origin.map(v=>Math.floor(v/256)).join()
 if(!groups141.has(tag))groups141.set(tag,{tiles:[],cache:new Map(),step:0})
 groups141.get(tag).tiles.push(tile)
}
function batchTerrain141(){
 for(const group of groups141.values()){
  const cells=group.tiles,level=cells[0].step
  const step=level>=4&&cells.length>1&&cells.every(t=>t.step===level&&!t.castShadow)?level:0
  if(step===group.step)continue
  if(group.step)group.cache.get(group.step).visible=false
  group.step=step
  for(const cell of cells)cell.visible=!step
  if(!step)continue
  if(!group.cache.has(step)){
   const geom=new T.BufferGeometry(),first=cells[0].geometry
   for(const [name,a] of Object.entries(first.attributes)){
    const size=a.array.length,buf=new a.array.constructor(size*cells.length)
    cells.forEach((t,i)=>buf.set(t.geometry.attributes[name].array,size*i))
    geom.setAttribute(name,new T.BufferAttribute(buf,a.itemSize,a.normalized))
   }
   const ix=first.index.array,n=first.attributes.position.count,merged=new Uint16Array(ix.length*cells.length)
   for(let i=0;i<cells.length;i++)for(let k=0;k<ix.length;k++)merged[i*ix.length+k]=ix[k]+i*n
   geom.setIndex(new T.BufferAttribute(merged,1))
   geom.computeBoundingSphere();geom.boundingSphere.radius+=.65
   const mesh=new T.Mesh(geom,surface)
   mesh.receiveShadow=true;mesh.matrixAutoUpdate=false;scene.add(mesh)
   group.cache.set(step,mesh)
  }
  group.cache.get(step).visible=true
 }
}
// Prioritize nearby terrain and retain the previous mesh while distant LODs build.
const waiting144=[]
function stream144(){
 if(!waiting144.length)return
 const end=performance.now()+(window.airborne147?.85:window.busy141?1.5:4)
 let changed=false
 do{
  const job=waiting144[waiting144.length-1]
  if(!job.work)job.work=build147(job.tile,job.step,true)
  if(job.work.next().done){waiting144.pop();changed=true}
 }while(waiting144.length&&performance.now()<end)
 if(changed)batchTerrain141()
}
function terrain(moving){
 // Finish partially built meshes across camera-cell boundaries.
 const active150=waiting144.at(-1)
 waiting144.length=0
 const base141=park?ground(camera.position.x,camera.position.z):0
 for(let tile of tiles){const [x,z]=tile.origin,d=Math.hypot(x+32-camera.position.x,z+32-camera.position.z,(camera.position.y-base141)*.73)
 let step=(!sh||ar)&&d<45?.25:d<130?.5:d<248?1:d<430?2:d<810?4:8
 if(step!==tile.step){
   if(moving&&tile.step&&(window.airborne147||settle147||d>110&&step>=.5))waiting144.push({tile,step,d,work:active150?.tile===tile&&active150.step===step?active150.work:null})
   else buildTile(tile,step)
  }}
 waiting144.sort((a,b)=>(b.d+(b.step>b.tile.step?240:0))-(a.d+(a.step>a.tile.step?240:0)))
}

const obj=new T.Object3D

// Partition after generation so the existing random stream and planting stay identical.
function cells79(rows,zIndex,span){
 const cells=new Map()
 for(const row of rows){
  const key=Math.floor(row[0]/span)+','+Math.floor(row[zIndex]/span)
  if(!cells.has(key))cells.set(key,[])
  cells.get(key).push(row)
 }
 return cells.values()
}
// Envelope includes upright, rotated and overhead billboard corners and slope displacement.
function envelope79(box,x,y,z,r,dy){
 box.min.x=Math.min(box.min.x,x-r);box.max.x=Math.max(box.max.x,x+r)
 box.min.y=Math.min(box.min.y,y-dy);box.max.y=Math.max(box.max.y,y+dy)
 box.min.z=Math.min(box.min.z,z-r);box.max.z=Math.max(box.max.z,z+r)
}
function batch(geo,mat,all79){
 if(geo.type==='BoxGeometry'&&mat.side===T.DoubleSide){
  const solid=mat.solid79||mat.clone();solid.onBeforeCompile=mat.onBeforeCompile;solid.customProgramCacheKey=mat.customProgramCacheKey
  solid.side=T.FrontSide;solid.shadowSide=T.DoubleSide;mat=solid
 }
 for(const arr of cells79(all79,2,256)){
 if(!arr.length)return
 const mesh=new T.InstancedMesh(geo,mat,arr.length)
 arr.forEach(([x,y,z,w,h,d,rot,col],i)=>{obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(0,rot,0);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,new T.Color(col))})
 mesh.castShadow=true;mesh.receiveShadow=true;mesh.computeBoundingSphere();mesh.matrixAutoUpdate=false;scene.add(mesh)
 }
}
const boxes=[],logs=[]
function box(x,y,z,w,h,d,c,rot=0){boxes.push([x,y,z,w,h,d,rot,c])}
// A vertical cutout turns around the trunk in the main, reflected and shadow cameras.
const region69=id
const pool69={el:[4,5,8,9],ar:[0,1,2,3,8,9],cv:[0,1,2,3,8,9],sa:[7],sh:[6]}[region69]
const [meadow65,...atlases66]=await Promise.all(['maryGrass.png',...[0,1,2,3,4].map(i=>i===(park?3:4)?'grove66'+i+'.png':null),...Array.from({length:10},(_,i)=>pool69.includes(i)?'wood69-'+i+'.png':null)].map(async file=>{
 if(!file)return null
 const image=await loader.loadAsync(new URL(/^(wood69-|grove66|maryGrass)/.test(file)?file.replace('.png','.webp'):file,import.meta.url).href)
 if(file.startsWith('wood69-')){
  const src=image.image,canvas=document.createElement('canvas')
  canvas.width=src.width;canvas.height=src.height
  const ctx=canvas.getContext('2d')
  ctx.drawImage(src,0,0)
  const rgba=ctx.getImageData(0,0,src.width,src.height),a=rgba.data
  for(let i=0;i<a.length;i+=4){
   const matte=Math.min(a[i],a[i+1],a[i+2])
   if(matte>130)a[i+3]*=Math.max(0,(192-matte)/62)
  }
  ctx.putImageData(rgba,0,0)
  image.image=canvas
  image.needsUpdate=true
 }
 image.colorSpace=T.SRGBColorSpace
 image.anisotropy=2
 return image
}))
const bounds66=[[[0.00846, 0.52537, 0.2221, 0.45096, 0.985], [0.23393, 0.51973, 0.17909, 0.46449, 0.771], [0.41939, 0.52649, 0.16516, 0.40586, 0.814], [0.59076, 0.5186, 0.18997, 0.4611, 0.824], [0.792, 0.52374, 0.20124, 0.45033, 0.894], [0.01184, 0.01691, 0.15502, 0.47442, 0.654], [0.17475, 0.02255, 0.23788, 0.4075, 1.168], [0.41883, 0.01804, 0.20237, 0.46787, 0.865], [0.6336, 0.02364, 0.1398, 0.43521, 0.642], [0.78636, 0.02255, 0.20575, 0.45209, 0.91]], [[0.01015, 0.52198, 0.18433, 0.46561, 0.792], [0.20349, 0.52649, 0.19222, 0.42954, 0.895], [0.40586, 0.51973, 0.18264, 0.46674, 0.783], [0.59245, 0.52311, 0.19786, 0.45321, 0.873], [0.79425, 0.52537, 0.19955, 0.45096, 0.885], [0.01015, 0.02818, 0.17813, 0.45772, 0.778], [0.19899, 0.03608, 0.18264, 0.40023, 0.913], [0.39121, 0.0372, 0.2018, 0.39797, 1.014], [0.59752, 0.02633, 0.18936, 0.45957, 0.824], [0.79538, 0.03382, 0.19842, 0.41714, 0.951]], [[0.01635, 0.51747, 0.17464, 0.45885, 0.761], [0.21421, 0.51747, 0.17121, 0.46449, 0.737], [0.40643, 0.51747, 0.18095, 0.46674, 0.775], [0.60259, 0.5186, 0.1894, 0.46561, 0.814], [0.80383, 0.53439, 0.1894, 0.41375, 0.916], [0.01015, 0.01353, 0.18151, 0.48027, 0.756], [0.21477, 0.01353, 0.17418, 0.47914, 0.727], [0.41206, 0.01353, 0.16967, 0.48253, 0.703], [0.6071, 0.01466, 0.17926, 0.47914, 0.748], [0.84329, 0.0124, 0.10936, 0.48365, 0.452]], [[0.00857, 0.56116, 0.18406, 0.39849, 1.155], [0.21029, 0.56116, 0.18104, 0.40227, 1.125], [0.40746, 0.55738, 0.18356, 0.40605, 1.13], [0.60716, 0.55612, 0.18205, 0.42119, 1.081], [0.80787, 0.55612, 0.18457, 0.41488, 1.112], [0.0116, 0.0517, 0.176, 0.44136, 0.997], [0.19818, 0.10971, 0.19818, 0.2623, 1.889], [0.40586, 0.07062, 0.18516, 0.39344, 1.177], [0.60968, 0.0517, 0.17751, 0.43001, 1.032], [0.80535, 0.07566, 0.18457, 0.36444, 1.266]], [[0.0116, 0.53216, 0.1765, 0.42875, 1.029], [0.21634, 0.53468, 0.17146, 0.42119, 1.018], [0.40494, 0.53468, 0.18709, 0.29634, 1.579], [0.60615, 0.53594, 0.18053, 0.42371, 1.065], [0.80888, 0.53468, 0.18003, 0.41866, 1.075], [0.00807, 0.04161, 0.18306, 0.39849, 1.149], [0.20676, 0.04918, 0.18759, 0.34532, 1.358], [0.40948, 0.04161, 0.18154, 0.41236, 1.101], [0.60666, 0.04161, 0.18306, 0.41362, 1.107], [0.80736, 0.04288, 0.18255, 0.4174, 1.094]]]
bounds66.push(...[[[0.00846,0.51333,0.19109,0.46525,0.821],[0.21477,0.51409,0.17418,0.47125,0.739],[0.40586,0.51297,0.18715,0.47351,0.79],[0.60541,0.51297,0.18377,0.47012,0.782],[0.80552,0.51409,0.18546,0.47351,0.783],[0.00451,0.02029,0.19278,0.45772,0.842],[0.21702,0.02029,0.17249,0.469,0.736],[0.40248,0.02029,0.1894,0.45772,0.828],[0.60598,0.02029,0.18207,0.45998,0.792],[0.79876,0.01972,0.19504,0.46055,0.847]],[[0.00902,0.51297,0.20406,0.47012,0.868],[0.22604,0.51297,0.15671,0.47012,0.667],[0.39515,0.51409,0.21533,0.47125,0.914],[0.6274,0.51297,0.15051,0.47463,0.634],[0.78861,0.51297,0.20237,0.47238,0.857],[0.00733,0.01917,0.20688,0.46336,0.893],[0.22379,0.01917,0.16065,0.4611,0.697],[0.38726,0.01917,0.2159,0.46674,0.925],[0.60992,0.01804,0.16911,0.47238,0.716],[0.78129,0.02029,0.21308,0.45772,0.931]],[[0.00846,0.51297,0.18433,0.47576,0.775],[0.21533,0.51635,0.17418,0.47125,0.739],[0.40812,0.51522,0.17813,0.47463,0.751],[0.60485,0.51522,0.177,0.47125,0.751],[0.79594,0.51522,0.19504,0.47351,0.824],[0.01015,0.0124,0.18433,0.47351,0.779],[0.21542,0.01466,0.17465,0.47238,0.739],[0.39459,0.01466,0.19899,0.47238,0.842],[0.60316,0.01466,0.17587,0.47238,0.745],[0.78805,0.01353,0.20293,0.47125,0.861]],[[0.01578,0.51071,0.1708,0.47576,0.718],[0.22604,0.51071,0.14825,0.47125,0.629],[0.41037,0.51071,0.17813,0.47125,0.756],[0.62345,0.51071,0.15727,0.47351,0.664],[0.81567,0.51071,0.16798,0.47125,0.713],[0.00902,0.00902,0.18433,0.47238,0.78],[0.21421,0.01015,0.17024,0.45885,0.742],[0.4115,0.00902,0.17029,0.47463,0.718],[0.60654,0.00902,0.1832,0.47351,0.774],[0.80947,0.00902,0.17756,0.47918,0.741]],[[0.0062,0.52875,0.18884,0.45434,0.831],[0.208,0.52988,0.18828,0.45096,0.835],[0.41094,0.52537,0.17249,0.46005,0.75],[0.59696,0.52875,0.20011,0.4566,0.877],[0.80891,0.52762,0.18377,0.45998,0.799],[0.00733,0.02593,0.18264,0.4566,0.8],[0.20124,0.02593,0.19955,0.45547,0.876],[0.41319,0.0248,0.17249,0.4611,0.748],[0.59752,0.02593,0.20124,0.45885,0.877],[0.80834,0.0248,0.18546,0.46223,0.802]],[[0.01184,0.50846,0.17418,0.4814,0.724],[0.21026,0.50846,0.17418,0.48253,0.722],[0.4053,0.50958,0.18489,0.47914,0.772],[0.60879,0.50859,0.17982,0.47788,0.753],[0.81229,0.50851,0.17306,0.48134,0.719],[0.00733,0.01466,0.18546,0.47576,0.78],[0.20744,0.01353,0.17644,0.47802,0.738],[0.40079,0.01466,0.19166,0.46447,0.825],[0.60992,0.01353,0.17531,0.46787,0.749],[0.80496,0.01353,0.18658,0.47576,0.784]],[[0.00789,0.52875,0.18828,0.44307,0.85],[0.21871,0.52537,0.15276,0.44983,0.679],[0.38839,0.52537,0.19053,0.45547,0.837],[0.58906,0.52649,0.18602,0.45321,0.821],[0.77959,0.52537,0.21195,0.4566,0.928],[0.0124,0.02368,0.18997,0.45166,0.841],[0.21702,0.02368,0.15445,0.45547,0.678],[0.38726,0.02368,0.19278,0.45772,0.842],[0.5947,0.02368,0.17531,0.4611,0.76],[0.77971,0.02368,0.21071,0.45885,0.918]],[[0.01015,0.52086,0.18997,0.45772,0.83],[0.21308,0.52086,0.15671,0.46336,0.676],[0.39121,0.52198,0.19786,0.46223,0.856],[0.60485,0.52198,0.19109,0.44081,0.867],[0.80947,0.52198,0.17869,0.45547,0.785],[0.00846,0.01917,0.20011,0.46223,0.866],[0.21139,0.02029,0.16911,0.4611,0.733],[0.38444,0.02255,0.20857,0.46223,0.902],[0.60541,0.0248,0.19109,0.43968,0.869],[0.80947,0.0248,0.17813,0.45547,0.782]],[[0.01127,0.51973,0.17813,0.45885,0.776],[0.20744,0.51973,0.18715,0.4566,0.82],[0.4115,0.51973,0.17756,0.45885,0.774],[0.60879,0.51973,0.17982,0.4611,0.78],[0.81229,0.51973,0.17531,0.46787,0.749],[0.00902,0.01804,0.18602,0.46449,0.801],[0.20688,0.02029,0.18884,0.45434,0.831],[0.40812,0.01804,0.18194,0.46787,0.778],[0.60767,0.02029,0.1832,0.46223,0.793],[0.81116,0.02029,0.17813,0.47351,0.752]],[[0.01015,0.51522,0.17306,0.47125,0.734],[0.2018,0.51522,0.19278,0.47238,0.816],[0.40699,0.51522,0.18489,0.45321,0.816],[0.60823,0.51635,0.18433,0.469,0.786],[0.80722,0.51522,0.1829,0.47125,0.776],[0.00733,0.01691,0.1832,0.47012,0.779],[0.20293,0.01691,0.1921,0.47012,0.817],[0.40079,0.01691,0.19222,0.45547,0.844],[0.6071,0.01804,0.18433,0.46223,0.798],[0.80496,0.01691,0.19109,0.47012,0.813]]])
function grove65(map,columns,rows,all79,shadow,bounds=null){
 if(bio89){
   all79=all79.filter(([x,z,width,height])=>bio89.keep([x,z,Math.max(width,height)]))
   if(shadow&&bio89.slots.treeSide){map=bio89.slots.treeSide.map;columns=rows=1;bounds=null;all79=all79.map(a=>{a=a.slice();a[4]=0;return a})}
 }
 for(const locations of cells79(all79,1,300)){
 const box79=new T.Box3()
 if(!locations.length)return
 const geometry=new T.PlaneGeometry()
 const cells=new T.InstancedBufferAttribute(new Float32Array(locations.length*3),3)
 geometry.setAttribute('cell65',cells)
 const rect=new T.InstancedBufferAttribute(new Float32Array(locations.length*4),4)
 geometry.setAttribute('rect66',rect)
 const material=new T.MeshBasicMaterial({map,alphaTest:.39,side:T.DoubleSide});if(bio89?.slots.treeSide?.map===map)material.alphaToCoverage=true
 const mesh=new T.InstancedMesh(geometry,material,locations.length)
 function facing(shader){
  shader.fragmentShader='varying vec2 localUV66;\n'+shader.fragmentShader
  shader.vertexShader='attribute vec3 cell65; attribute vec4 rect66; varying vec2 localUV66;\n'+shader.vertexShader
    .replace('#include <uv_vertex>',`#include <uv_vertex>
     vec2 tileUV=vec2(cell65.z<0.?1.-uv.x:uv.x,uv.y);
     localUV66=tileUV;
     vMapUv=rect66.xy+rect66.zw*mix(vec2(.004),vec2(.996),tileUV);`)
    .replace('#include <project_vertex>',`
     vec3 center=instanceMatrix[3].xyz;
     vec3 axis=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));
     vec3 vertex=center+axis*position.x*instanceMatrix[0][0]+vec3(0.,position.y*instanceMatrix[1][1],0.);
     vec4 mvPosition=viewMatrix*vec4(vertex,1.);
     gl_Position=projectionMatrix*mvPosition;`)
 }
 material.onBeforeCompile=shader=>{
  facing(shader)
  if(map===meadow65){
   shader.vertexShader='varying vec4 clump77;\n'+shader.vertexShader.replace('vec4 mvPosition=viewMatrix',`
    vec3 toEye77=cameraPosition-center;
    float aerial77=smoothstep(.07,.55,toEye77.y/max(.01,length(toEye77)));
    vec2 back77=vec2(axis.z,-axis.x);
    vec2 footprint77=axis.xz*position.x+back77*position.y;
    vec2 patchOffset77=footprint77*instanceMatrix[0][0];
    vec3 overhead77=center+vec3(patchOffset77.x,0.,patchOffset77.y);
    vertex=mix(vertex,overhead77,aerial77);
    float seed77=fract(dot(floor(center.xz*17.),vec2(.75487766,.56984029)));
    float angle77=seed77*41.31;
    vec2 spin77=vec2(cos(angle77),sin(angle77));
    clump77=vec4(2.*mat2(spin77.x,spin77.y,-spin77.y,spin77.x)*footprint77,seed77,aerial77);
     vec4 mvPosition=viewMatrix`)
   shader.fragmentShader='varying vec4 clump77;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',`
    if(clump77.w>.001){
     vec2 local77=clump77.xy;
     float kind77=floor(clump77.z*4.);
     float bend77=kind77<2.?0.:.26;
     local77.y+=bend77*(local77.x*local77.x-.17);
     local77.y*=kind77==0.?1.:1.13+.55*fract(clump77.z*8.7);
     float radius77=length(local77);
     float lobes77=local77.x*(local77.x*local77.x-3.*local77.y*local77.y);
     radius77+=bend77*clamp(lobes77,-.55,.55);
     float fringe77=smoothstep(.51,1.,radius77);
     float cover77=1.-fringe77*fringe77;
     if(radius77>1.&&clump77.w>.99)discard;
     diffuseColor.a*=mix(1.,cover77,clump77.w);
    }
    #include <alphatest_fragment>`)
  }
  shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    float top=localUV66.y;
    float edge66=min(localUV66.x,1.-localUV66.x);
    diffuseColor.a*=smoothstep(.0,.022,edge66);
    float canopy114=smoothstep(.09,.93,top+.14*(.5-localUV66.x));
    float flank114=smoothstep(.0,.31,edge66);
    diffuseColor.rgb*=mix(vec3(.31,.37,.42),vec3(1.10,1.085,1.),canopy114)*(.78+.24*flank114);
    diffuseColor.rgb*=1.12-.29*localUV66.x;`)
 }
 material.customProgramCacheKey=()=>map===meadow65?'meadow77':'tree69'
 if(shadow){
  mesh.castShadow=true
  mesh.customDepthMaterial=new T.MeshDepthMaterial({map,alphaTest:.4,depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
  mesh.customDepthMaterial.onBeforeCompile=facing
  mesh.customDepthMaterial.customProgramCacheKey=()=>'treeDepth69'
 }
 const matrix=new T.Matrix4()
 locations.forEach(([x,z,width,height,index,tint,mirror,base71],i)=>{
  cells.setXYZ(i,index%columns,rows-1-Math.floor(index/columns),mirror)
  const crop=bounds?bounds[index]:[(index%columns)/columns,(rows-1-Math.floor(index/columns))/rows,1/columns,1/rows]
  rect.setXYZW(i,...crop.slice(0,4))
  matrix.makeScale(width,height,width)
  matrix.setPosition(x,(base71??ground(x,z))+height*.464-.035,z)
  envelope79(box79,x,matrix.elements[13],z,Math.abs(width)*Math.SQRT1_2+.84,Math.abs(height)*.5+.01)
  mesh.setMatrixAt(i,matrix)
  mesh.setColorAt(i,tint)
 })
 mesh.matrixAutoUpdate=false;mesh.boundingSphere=box79.getBoundingSphere(new T.Sphere())
 scene.add(mesh)
 }
}
// Exterior woods use clamped boundary elevations and never enter the in-play tree list.
if(ar){
 let state=7117
 const r=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const edgeHeight=(x,z)=>ground(Math.min(w-1,Math.max(0,x)),Math.min(h-1,Math.max(0,z)))
 for(let side=0;side<4;side++){
  const length=side%2?h:w
  const point=(u,d)=>side===0?[u,-d]:side===1?[w+d,u]:side===2?[u,h+d]:[-d,u]
  const floor=[],tri=[],rows=[-1,8,35,80,140,235,390]
  const rise=(u,d)=>Math.max(0,d)*(.091+.036*Math.cos(u*.014+side)+.024*Math.sin(u*.04+d*.024))
  for(let i=0;i<=length/4;i++)for(let j=0;j<rows.length;j++){
   const d=rows[j],u=i*4+(2*i*4/length-1)*d,[x,z]=point(u,d)
   const k=floor.length/3
   floor.push(x,edgeHeight(x,z)+rise(u,d)-.54,z)
   if(i&&j)tri.push(k-8,k-7,k,k-8,k,k-1)
  }
  const apron=new T.BufferGeometry()
  apron.setAttribute('position',new T.Float32BufferAttribute(floor,3));apron.setIndex(tri)
  scene.add(new T.Mesh(apron,new T.MeshBasicMaterial({color:0x334527,side:T.DoubleSide})))
  const layers=[[],[],[],[]]
  for(const [d0,step] of [[6,8],[15,7],[29,8],[49,9],[75,10],[110,12],[154,13],[210,15],[275,16]]){
   for(let u=-d0;u<length+d0;u+=step*(.72+r()*.59)){
    const d=d0+r()*step,[x,z]=point(u,d),k=r()<.17?3:Math.floor(r()*3),ix=Math.floor(r()*10)
    const height=13+10*r()+3.8*Math.sin(u*.033+side)+Math.min(6,d*.04)
    const width=height*bounds66[k+5][ix][4]*(.97+.16*r())
    const shade=.61+.21*r()
    layers[k].push([x,z,width,height,ix,new T.Color(shade*.89,shade,shade*.92),r()<.5?1:-1,edgeHeight(x,z)+rise(u,d)-.75])
   }
  }
  layers.forEach((locations,i)=>grove65(atlases66[i+5],5,2,locations,false,bounds66[i+5]))
 }
}

// Regional habitat selection, independent of camera and render order.
function species69(x,z,h,seed,v){
 const patch=(Math.sin(x*.053+Math.cos(z*.09))+Math.cos(z*.041+x*.024))*.25+.5
 const pick=(seed*.66+patch*.34)
 let sheet
 if(region69==='sa')sheet=7
 else if(region69==='sh')sheet=6
 else {
  const wet=ponds64.some(([u,w,y])=>Math.abs(x-u)<28&&Math.abs(z-w)<28&&ground(x,z)<y+4)
  if(wet&&seed<.84)sheet=9
  else if(h<8.4)sheet=8
  else if(region69==='el')sheet=pick<.49?4:5
  else sheet=pick<.32?0:pick<.56?1:pick<.79?2:3
 }
 let slot=Math.floor(v*10)
 if(sheet===7&&h>10)slot=[0,1,2,5,6,7][Math.floor(v*6)]
 if(sheet===6&&h<7&&seed<.62)slot=[0,1,5,6][Math.floor(v*4)]
 return [sheet+5,slot]
}
function plant(group){
 const low=[],variants=atlases66.map(()=>[])
 for(const [x,z,height] of group){
  const seed=Math.abs(Math.sin(x*345.71+z*17.29)*43758.545)%1
  const variation=Math.abs(Math.sin(x*213.48-z*29.63)*34562.9)%1
  const flip=variation<.5?-1:1
  const tint=new T.Color().setRGB(.86+variation*.22,.83+.17*seed,.87+.18*variation)
  const species=Math.floor(variation*10)
  const aspect=.91+.18*(Math.abs(Math.sin(x*43+z*16)*619)%1)
  if(height<4&&seed<.81){
   const sheet=park?3:4
   const flower=park&&[0,1,3,5].includes(species)
   const size=height*(flower?.68:.91)
   const width=size*Math.min(2.5,bounds66[sheet][species][4])*aspect
   variants[sheet].push([x,z,width,size,species,tint,flip])
   continue
  }
  if(height<4){
   low.push([x,z,height*1.78,height,Math.floor(seed*4),tint,flip])
   continue
  }
  const [sheet,index]=species69(x,z,height,seed,variation)
  const ratio=bounds66[sheet][index][4]
  const width=height*Math.min(1.32,ratio)*aspect*(park?1.09:1.025)
  const shade=.81+.105*Math.sin(x*.09+z*.052)+.084*Math.sin(z*.19-x*.021)
  const drift114=.5+.5*Math.cos(x*.06+Math.sin(z*.032)*3.4)
  tint.multiply(new T.Color(.81+.31*drift114,.91+.075*seed,1.06-.31*drift114))
  variants[sheet].push([x,z,width,height,index,tint.multiplyScalar(shade),flip])
 }
 variants.forEach((plants,i)=>grove65(atlases66[i],5,2,plants,i>=5,bounds66[i]))
 grove65(meadow65,2,4,low,false)
}
if(park)data.trees=data.trees.filter(([x,z,h])=>{
  const a=ar?-1.04:.37,u=x-data.club[0],v=z-data.club[1],X=u*Math.cos(a)-v*Math.sin(a),Z=u*Math.sin(a)+v*Math.cos(a)
  return !(Math.abs(X)<16&&Z>0&&Z<70)
 })
if(id==='cv'){
 const run=[[715.48,585.0],[715.48,586.0],[715.48,587.0],[715.49,588.0],[715.5,589.0],[715.57,590.0],[715.8,591.0],[716.21,592.0],[716.7,593.0],[717.21,594.0],[717.72,595.0],[718.24,596.0],[718.79,597.0],[719.34,598.0],[719.8,599.0],[720.06,600.0],[720.16,601.0],[720.23,602.0],[720.46,603.0],[721.05,604.0],[721.95,605.0],[722.86,606.0],[723.54,607.0],[723.98,608.0],[724.28,609.0],[724.48,610.0],[724.55,611.0],[724.54,612.0],[724.51,613.0],[724.47,614.0],[724.42,615.0],[724.36,616.0],[724.3,617.0],[724.24,618.0],[724.18,619.0],[724.12,620.0],[724.06,621.0],[724.01,622.0],[724.0,623.0],[724.08,624.0],[724.24,625.0],[724.42,626.0],[724.62,627.0],[724.83,628.0],[725.09,629.0],[725.42,630.0],[725.78,631.0],[726.15,632.0],[726.46,633.0],[726.66,634.0],[726.74,635.0],[726.77,636.0],[726.77,637.0],[726.67,638.0],[726.43,639.0],[726.09,640.0],[725.72,641.0],[725.35,642.0],[724.98,643.0],[724.65,644.0],[724.48,645.0],[724.54,646.0],[724.79,647.0],[725.2,648.0],[725.79,649.0],[726.52,650.0],[727.26,651.0],[727.99,652.0],[728.7,653.0],[729.39,654.0],[730.05,655.0],[730.6,656.0],[730.9,657.0],[730.9,658.0],[730.75,659.0],[730.59,660.0],[730.56,661.0],[730.78,662.0],[731.19,663.0],[731.67,664.0],[732.15,665.0],[732.59,666.0],[732.96,667.0],[733.29,668.0],[733.57,669.0],[733.75,670.0],[733.72,671.0],[733.55,672.0],[733.28,673.0],[732.9,674.0],[732.4,675.0],[731.85,676.0],[731.24,677.0],[730.5,678.0],[729.62,679.0],[728.67,680.0],[727.73,681.0],[726.85,682.0],[726.06,683.0],[725.35,684.0],[724.64,685.0],[723.91,686.0],[723.14,687.0],[722.36,688.0],[721.57,689.0],[720.78,690.0],[719.98,691.0],[719.17,692.0],[718.35,693.0],[717.52,694.0],[716.71,695.0],[715.96,696.0],[715.29,697.0],[714.66,698.0],[714.05,699.0],[713.46,700.0],[712.95,701.0],[712.55,702.0],[712.21,703.0],[711.89,704.0],[711.57,705.0],[711.26,706.0],[710.94,707.0],[710.66,708.0],[710.42,709.0],[710.23,710.0],[710.05,711.0],[709.88,712.0],[709.71,713.0],[709.54,714.0],[709.36,715.0],[709.12,716.0],[708.75,717.0],[708.26,718.0],[707.82,719.0],[707.68,720.0],[707.92,721.0],[708.49,722.0],[709.25,723.0],[709.93,724.0],[710.45,725.0],[710.89,726.0],[711.22,727.0],[711.35,728.0],[711.3,729.0],[711.17,730.0],[711.04,731.0],[710.9,732.0],[710.78,733.0],[710.71,734.0],[710.69,735.0],[710.72,736.0],[710.83,737.0],[711.1,738.0],[711.51,739.0],[711.98,740.0],[712.45,741.0],[712.91,742.0],[713.36,743.0],[713.81,744.0],[714.25,745.0],[714.7,746.0],[715.16,747.0],[715.65,748.0],[716.2,749.0],[716.81,750.0],[717.43,751.0],[718.05,752.0],[718.63,753.0],[719.17,754.0],[719.67,755.0],[720.16,756.0],[720.67,757.0],[721.23,758.0],[721.89,759.0],[722.63,760.0],[723.37,761.0],[723.98,762.0],[724.37,763.0],[724.64,764.0],[724.82,765.0],[724.9,766.0],[724.85,767.0],[724.74,768.0],[724.6,769.0],[724.43,770.0],[724.13,771.0],[723.69,772.0],[723.17,773.0],[722.64,774.0],[722.12,775.0],[721.63,776.0],[721.18,777.0],[720.78,778.0],[720.48,779.0],[720.33,780.0],[720.27,781.0],[720.26,782.0],[720.31,783.0],[720.43,784.0],[720.57,785.0],[720.73,786.0],[720.92,787.0],[721.12,788.0],[721.33,789.0],[721.53,790.0],[721.73,791.0],[721.93,792.0],[722.1,793.0],[722.25,794.0],[722.39,795.0],[722.52,796.0],[722.61,797.0],[722.65,798.0],[722.64,799.0],[722.62,800.0],[722.6,801.0],[722.58,802.0],[722.57,803.0],[722.56,804.0],[722.57,805.0],[722.61,806.0],[722.65,807.0],[722.69,808.0],[722.73,809.0],[722.75,810.0],[722.76,811.0],[722.75,812.0],[722.75,813.0],[722.7,814.0],[722.54,815.0],[722.23,816.0],[721.85,817.0],[721.54,818.0],[721.29,819.0],[721.06,820.0],[720.78,821.0],[720.44,822.0],[720.1,823.0],[719.82,824.0],[719.6,825.0],[719.45,826.0],[719.42,827.0],[719.48,828.0],[719.57,829.0],[719.68,830.0],[719.83,831.0],[719.99,832.0],[720.16,833.0],[720.34,834.0],[720.51,835.0],[720.69,836.0],[720.84,837.0],[720.9,838.0],[720.82,839.0],[720.63,840.0],[720.42,841.0],[720.23,842.0],[720.16,843.0],[720.25,844.0],[720.44,845.0],[720.65,846.0],[720.87,847.0],[721.08,848.0],[721.3,849.0],[721.52,850.0],[721.74,851.0],[721.95,852.0],[722.15,853.0],[722.31,854.0],[722.43,855.0],[722.55,856.0],[722.66,857.0],[722.75,858.0],[722.77,859.0],[722.69,860.0],[722.55,861.0],[722.41,862.0],[722.3,863.0],[722.19,864.0],[722.13,865.0],[722.15,866.0],[722.31,867.0],[722.54,868.0],[722.81,869.0],[723.17,870.0],[723.7,871.0],[724.37,872.0],[725.09,873.0],[725.84,874.0],[726.63,875.0],[727.44,876.0],[728.25,877.0],[729.0,878.0],[729.61,879.0],[730.09,880.0],[730.51,881.0],[730.92,882.0],[731.33,883.0],[731.72,884.0],[732.09,885.0],[732.46,886.0],[732.83,887.0],[733.21,888.0],[733.62,889.0],[734.11,890.0],[734.67,891.0],[735.26,892.0],[735.8,893.0],[736.2,894.0],[736.4,895.0],[736.47,896.0],[736.52,897.0],[736.56,898.0],[736.61,899.0],[736.65,900.0],[736.71,901.0],[736.83,902.0],[737.02,903.0],[737.26,904.0],[737.52,905.0],[737.77,906.0],[738.04,907.0],[738.34,908.0],[738.71,909.0],[739.11,910.0],[739.52,911.0],[739.93,912.0],[740.34,913.0],[740.73,914.0],[741.11,915.0],[741.47,916.0],[741.84,917.0],[742.2,918.0],[742.57,919.0],[742.94,920.0],[743.31,921.0],[743.68,922.0],[744.03,923.0],[744.3,924.0],[744.47,925.0],[744.58,926.0],[744.62,927.0],[744.6,928.0],[744.53,929.0],[744.46,930.0],[744.42,931.0]],stones=[],sedges=[],heads=[],stems=[]
 let state=1463
 const random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 for(let i=3;i<run.length-4;i++){
  const [x,z]=run[i],s=(run[i+1][0]-run[i-1][0])/2
  for(const side of [-1,1]){
   const cluster=Math.sin(i*.42+side*2)+.65*Math.sin(i*.151+side)
   const point=d=>[x+side*d*Math.hypot(1,s),z]
   for(let j=0;j<(cluster>.2?5:1);j++){
    let [u,v]=point(.64+random()*.94)
    let t=random()-.5;u+=s*t;v+=t
    let size=.09+random()**2*(cluster>.2?.36:.15)
    stones.push([u,ground(u,v)-.03,v,size,size*(.5+random()*.5),size*(.68+random()*.76),random()*6.28,[0x797467,0x686450,0x545347,0x908675,0x655e53][Math.floor(random()*5)]])
   }
   if(cluster<-.62)continue
   let [u,v]=point(1.54+random()*.69)
   const flowers=cluster>.53,petal=[0xffe7a5,0xd1a3d1,0xfdf9ea,0xf7bc4b][Math.floor(i/9)%4]
   for(let j=0;j<12;j++){
    let X=u+random()*.56-.28,Z=v+random()*.77-.385,Y=ground(X,Z)
    const H=.13+random()*.34
    if(j%4===0)sedges.push([X,Z,H*2,H,4+j/4,new T.Color(.44,.63,.26),j===4?-1:1])
    if(flowers&&j%2){
     stems.push([X,Y+H*.55,Z,.005,H*1.1,.005,0,0x455021])
     heads.push([X,Y+H*1.1,Z,.064,.039,.062,j,petal])
    }
   }
  }
 }
 const stone=new T.IcosahedronGeometry(1,2),a=stone.attributes.position
 for(let i=0;i<a.count;i++){
  let x=a.getX(i),y=a.getY(i),z=a.getZ(i),k=1+.11*Math.sin(x*7+z*4+y*5)
  a.setXYZ(i,x*k+.17*y,Math.min(.73,y*k),z*k)
 }
 stone.computeVertexNormals()
 const mat=new T.MeshLambertMaterial()
 batch(stone,new T.MeshLambertMaterial({map:texture("stone.jpg"),color:0xeeeeee}),stones)
 grove65(meadow65,2,4,sedges,false)
 batch(new T.CylinderGeometry(.7,1,1,3),mat,stems)
 batch(new T.DodecahedronGeometry(1),mat,heads)
}
const groups=new Map()
const allTrees64=data.trees.concat(await json('planting')).filter(([x,z])=>sh||Math.hypot(x-1101,z-1904)>=18)
if(bio89){for(let i=allTrees64.length-1;i>=0;i--)if(!bio89.keep(allTrees64[i]))allTrees64.splice(i,1);if(bio89.cfg.useOuterNatureFill)Biome89.nature(bio89,allTrees64)}
for(let t of allTrees64){let key=Math.floor(t[0]/300)+','+Math.floor(t[1]/300);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t)}
const gardens=[]
const clubYaw=ar?-1.04:.37
if(park){
 const [x,z]=data.club
 function grow(u,v,h,t){
  gardens.push([x+u*Math.cos(clubYaw)+v*Math.sin(clubYaw),z-u*Math.sin(clubYaw)+v*Math.cos(clubYaw),h,t])
 }
 for(let i=0;i<52;i++)grow(rand()*99-49,-22-rand()*20,9+rand()*12,i%4)
 for(const sign of [-1,1])for(let i=0;i<18;i++)grow(sign*(44+rand()*9),rand()*28-11,6+rand()*10,1)
 for(let i=-31;i<=31;i++)if(Math.abs(i)>5)grow(i,ar?13:12,.8+rand()*1.35,4)
 if(!ar){grow(23,22,20,1);grow(-32,15,13,1)}
}else if(sh){
 for(let i=-32;i<=32;i++){
 if(Math.abs(i)<4)continue
 gardens.push([865+i,1104+.43*Math.sin(i*.62),.83+rand()*.73,5])
 if(i%2===0)gardens.push([865+i+.41,1103+.34*Math.sin(i),.46+rand()*.43,4])
 }
 for(let x of [827,903])for(let j=-3;j<4;j++)gardens.push([x+rand(),1117+j*3,3+rand()*3,6])
}else{
 for(let i=0;i<14;i++){
  const x=1504+i*16.9,z=2203.52+.009*(x-1490)
  for(const side of [-1,1])for(let j=-1;j<=1;j++)gardens.push([x+side*1.34+j*.45,z,.92+.34*rand(),4])
 }
 for(let i=0;i<39;i++)gardens.push([1478+rand()*14,2207+rand()*10,.66+rand()*2.19,5])
 for(let j=0;j<57;j++)gardens.push([1118+.45*j,1906+1.45*j,1.1+rand()*.96,4])
}
if(!sh){
 for(const [x,z,h] of [[1757,2167,9.7],[1754,2164,7.1],[1750,2168,5.8],[1720,2100,5.7],[1710,2095,8.4],[1792,2185,8.1],[1486,2214,6.8],[1490,2217,7.9],[1483,2219,4.5]]){
  gardens.push([x,z,h,1])
  for(let j=0;j<8;j++)gardens.push([x+Math.sin(j)*2,z+Math.cos(j)*2,.94+rand(),4])
 }
 for(const [x,z,size] of [[1812,2148,7.4],[1818,2154,6.2],[1809,2157,5.4],[1816,2164,8.9],[1785,2173,6.7]])gardens.push([x,z,size,1])
 for(const [x,z,size] of [[1752,2172,6],[1756,2170,7.3],[1749,2174,4.5],[1758,2168,5.6],[1719,2102,4.3]])gardens.push([x,z,size,1])
 for(let i=0;i<36;i++)gardens.push([1748+Math.sin(i)*.62,2157+i*.38,.63+.31*rand(),4])
}
plant(bio89?gardens.filter(bio89.keep):gardens)

const [fern114,reeds114,groves114,rocks114]=data.habitat114||[[],[],[],[]]
for(const t of groves114){
 const key=Math.floor(t[0]/300)+','+Math.floor(t[1]/300)
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(t)
}
allTrees64.push(...groves114)
for(let g of groups.values())plant(g)
{
 const sheet=park?3:4
 const under=fern114.map(([x,z,H,t],i)=>{
  const slot=park?t:6+t%4
  const height=H*(slot<6?.67:.92)
  const width=height*Math.min(bounds66[sheet][slot][4],2.1)
  return [x,z,width,height,slot,new T.Color(.62+.17*Math.sin(.21*x),.72+.13*Math.sin(.14*z),.56),i%2?1:-1]
 })
 grove65(atlases66[sheet],5,2,under,false,bounds66[sheet])
 grove65(meadow65,2,4,reeds114.map(([x,z,H,t],i)=>[x,z,H*(t>3?1.62:2.05),H,t,new T.Color(t>3?.85:.49,.74+.19*Math.sin(.14*x),.42),i%2?1:-1]),false)
 const palette={bh:[0xbba788,0x857666,0xa49682,0x9c9282],qh:[0xb1a089,0xb5a58f,0x92826b,0x837665],ht:[0x918579,0x756f69,0xa89a84,0x817f74]}[id]||[0x766d60,0x746957,0x807c6e,0x847c77]
 const shape=new T.IcosahedronGeometry(1,0)
 const vert=shape.attributes.position
 for(let i=0;i<vert.count;i++){
   const x=vert.getX(i),y=vert.getY(i),z=vert.getZ(i)
   vert.setXYZ(i,x+.14*y,Math.min(.74,y+.114*Math.sin(x*5+z*4)),z+.14*x)
 }
 shape.computeVertexNormals()
 batch(shape,new T.MeshLambertMaterial(),rocks114.map(([x,z,r,a],i)=>[x,ground(x,z)-.06,z,r*1.41,r*(.61+.16*Math.cos(i)),r*.91,a+.27*Math.sin(i*42),palette[i%4]]))
}
const roofs=[],posts=[],stone=0xd1c4a9,slate=0x49484a,glass=0x33414a,wood=0x67462d,cream=0xf1ebda
const atLocal=(x,z,a,u,v)=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)]
// A building is laid out in local metres with its facade facing +Z.
function frame(x,z,a,y=ground(x,z)){
 return (u,b,v,width,height,depth,color,list=boxes,turn=0)=>{
 let [X,Z]=atLocal(x,z,a,u,v);list.push([X,y+b,Z,width,height,depth,a+turn,color])
 }
}
function house(x,z,W,D,angle,levels,color,detail=false){
 const f=frame(x,z,angle),H=levels*3.1,roof=detail?slate:rand()<.4?0x534536:0x575959
 if(W>13&&levels>1){
   f(W*.28,H+D*.23,0,.86,Math.min(6,D*.44),1.12,0x946e59)
   f(W*.28,H+D*.23+Math.min(3,D*.22),0,1.03,.18,1.29,0x4b433e)
  }
  f(0,H/2-1,0,W,H+2,D,color);f(0,H,0,W+.4,.28,D+.4,cream)
 f(0,H-.08,0,W+.68,Math.min(4,D*.35),D+.62,roof,roofs)
 for(let side of [-1,1]){
 f(0,H-.19,side*(D/2+.27),W+.6,.14,.19,0x403d36)
 f(0,.16,side*(D/2+.056),W+.12,.38,.18,0x938779)
 for(let edge of [-1,1]){
 f(edge*(W*.5-.31),H/2,side*(D/2+.19),.115,H,.135,0x524a40)
 }
 if(!detail){
 for(let i=0;i<Math.floor(W/3);i++)for(let j=0;j<levels;j++){
 f(-W/2+1.6+3*i,1.65+j*3.1,side*(D/2+.048),1.43,1.76,.11,glass)
 }
 }
 }
 if(detail){
 for(let side of [-1,1]){
 for(let k=1;k<levels;k++)f(0,k*3.1,side*(D*.5+.14),W+.28,.14,.31,sh?cream:stone)
 for(let i=-1;i<=1;i+=2){
 f(i*W*.5,H*.5,side*(D*.5-.03),.32,H,.35,cream)
 for(let j=0;j<levels*5;j++)f(i*(W*.5-.18),j*.62+.31,side*(D*.5+.04),j%2?.46:.65,.54,.14,stone)
 }
 f(0,H-.43,side*(D*.5+.18),W+.25,.1,.21,cream)
 }
}
if(!detail)return
 const entrance=sh?0x20342f:0x2e3639
 for(let side of [-1,1]){
 f(0,1.29,side*(D/2+.26),1.92,2.62,.23,cream)
 f(0,1.23,side*(D/2+.405),1.58,2.46,.09,entrance)
 f(0,2.65,side*(D/2+.49),2.32,.19,1.03,cream)
 for(let l of [-1,1]){
 f(l*.38,1.64,side*(D/2+.46),.6,1.21,.05,glass)
 f(l*.38,.52,side*(D/2+.46),.58,.71,.05,0x46544e)
 f(l*.112,1.08,side*(D/2+.505),.057,.26,.1,0xc89f5b)
 }
 }
 if(sh||W!==38||D!==19)for(let sign of [-1,1])for(let i=0;i<Math.floor(D/3);i++)for(let j=0;j<levels;j++){
 let v=D*((i+.5)/Math.floor(D/3)-.5)
 f(sign*(W/2+.03),j*3.1+1.72,v,.16,1.97,1.51,cream)
 f(sign*(W/2+.13),j*3.1+1.72,v,.11,1.75,1.26,glass)
 f(sign*(W/2+.2),j*3.1+1.72,v,.07,1.75,.07,cream)
 }
 for(let sign of [-1,1])for(let i=1,count=Math.round(W/3);i<=count;i++){
 const u=W*((i-.5)/count-.5)
 for(let j=0;j<levels;j++){
 const y=j*3.1+1.72
 f(u,y,sign*(D/2+.05),1.55,1.95,.2,cream);f(u,y,sign*(D/2+.14),1.27,1.74,.11,glass)
 f(u,y,sign*(D/2+.21),.07,1.75,.05,cream)
 f(u,y-.96,sign*(D/2+.18),1.8,.118,.42,stone)
 f(u,y+.99,sign*(D/2+.14),1.73,.124,.35,cream)
 f(u,y-.37,sign*(D/2+.21),1.3,.042,.05,cream)
 if(sh&&W>12&&i%3!==0)for(let k of [-1,1])f(u+k*.98,y,sign*(D/2+.12),.41,1.9,.11,0x32473f)
 f(u,y+.22,sign*(D/2+.21),1.3,.075,.05,cream)
 }
 if(i%2){f(u,H+.72,sign*D*.37,1.7,1.57,2.3,color);f(u,H+1.5,sign*D*.37,1.98,.77,2.38,roof,roofs,PI*.5);f(u,H+.88,sign*(D*.37+1.16),1,1,.08,glass)}
 }
 f(W*.39,H+1.9,0,1.14,4.3,1.3,color);f(W*.39,H+4,0,1.34,.34,1.56,cream)
}
// Full-scale material pairs and hand-built detail, shared between the game and the review viewer.
const base49=new URL('architecture/',import.meta.url)
const load49=async f=>{const m=await loader.loadAsync(new URL(f,base49).href);m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=4;return m}
const material49=async (name,scale,tint,facade=false)=>{
 const stoneSurface=!sh&&name==='sandstone_brick_wall_01'
 const slateSurface=(!sh||park)&&name==='roof_slates_02'
 const photo=stoneSurface?'white_sandstone_bricks_03.jpg':slateSurface?'roof_slates_03.jpg':name+'_diff_2k.jpg'
 if(stoneSurface){tint=1.72;scale=3.2}
 if(slateSurface){tint=3.6;scale=2.7}
 const [albedo,normal]=await Promise.all([load49(photo),load49(name+'_nor_gl_2k.jpg')])
 renderer.initTexture(albedo);renderer.initTexture(normal)
 const m=new T.MeshStandardMaterial({roughness:.87,side:T.DoubleSide})
 m.onBeforeCompile=s=>{
  s.uniforms.skyReflection={value:day};s.uniforms.skin49={value:albedo};s.uniforms.bump49={value:normal}
  s.vertexShader='varying vec3 wp49,planeNormal; varying vec2 face49;\n'+s.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   vec4 w49=vec4(position,1.);
   #ifdef USE_INSTANCING
    w49=instanceMatrix*w49;
   #endif
   planeNormal=normal;
   #ifdef USE_INSTANCING
   planeNormal=mat3(instanceMatrix)*normal;
   #endif
   wp49=w49.xyz;face49=uv;
  `)
  s.fragmentShader='varying vec3 wp49,planeNormal; varying vec2 face49; uniform sampler2D skyReflection,skin49,bump49;\n'+s.fragmentShader.replace('#include <map_fragment>',`
   vec3 n49=normalize(planeNormal);
   vec3 tangent49=abs(n49.y)>.98?vec3(1.,0.,0.):normalize(cross(vec3(0.,1.,0.),n49));
   vec3 bi49=cross(n49,tangent49);
   vec2 u49=vec2(dot(tangent49,wp49),dot(bi49,wp49))/${scale.toFixed(2)};
   vec3 col49=texture2D(skin49,u49).rgb;
   vec3 norm49=texture2D(bump49,u49).rgb*2.-1.;
   float shade49=.95+.08*sin(wp49.x*.83+wp49.z*.52+wp49.y*.2);
   diffuseColor.rgb*=clamp(pow(max(col49,vec3(.025)),vec3(1.72))*${tint.toFixed(2)},vec3(.08),vec3(1.89))*shade49;
   ${park&&name==='roof_slates_02'?`
   vec2 shingle=u49*vec2(10.,13.);
   shingle.x+=.5*mod(floor(shingle.y),2.);
   float grain61=fract(sin(dot(floor(shingle),vec2(42.51,7.86)))*4925.);
   float ridges=smoothstep(.42,.5,max(abs(fract(shingle.x)-.5),abs(fract(shingle.y)-.5)));
   diffuseColor.rgb*=.78+(.67*(grain61-.5)-.34*ridges)*(1.-smoothstep(.18,.9,fwidth(shingle.y)));
   `:''}
   float pane49=0.;
   ${facade?`
   vec2 grid49=abs(fract(face49)-.5);
   float level49=floor(face49.y);
   float seed49=fract(sin(dot(floor(face49),vec2(4.48,9.18)))*312.7);
   vec2 aa49=max(fwidth(face49),vec2(.001));
   vec2 edge49=smoothstep(vec2(.289,.347)-aa49,vec2(.289,.347)+aa49,grid49);
   #ifdef USE_INSTANCING
   grid49=vec2(.5);
   #endif
   float frame49=(1.-max(edge49.x,edge49.y))*step(0.,face49.y);
   vec2 cut49=smoothstep(vec2(.228,.283)-aa49,vec2(.228,.283)+aa49,grid49);
   #ifdef USE_INSTANCING
   frame49=0.;
   #endif
   pane49=frame49*(1.-max(cut49.x,cut49.y))*smoothstep(.005,.022,grid49.x)*smoothstep(.004,.018,abs(fract(face49.y)-.565));
   vec3 eye49=normalize(wp49-cameraPosition);
   vec3 glass49=mix(vec3(.016,.029,.035),vec3(.154,.225,.299),smoothstep(-.07,.35,reflect(eye49,n49).y))*(.58+.7*seed49);
   vec3 reflection=reflect(eye49,n49);
   vec2 skyUV=vec2(atan(reflection.z,reflection.x)*.159155+.5,asin(clamp(reflection.y,-1.,1.))*.31831+.5);
   glass49=mix(glass49,texture2D(skyReflection,skyUV).rgb*.48,.48);
   glass49+=vec3(.12,.098,.071)*step(.17,grid49.x)*step(.37,seed49);
   glass49*=.62+.42*smoothstep(.19,.43,fract(face49.y));
   vec2 local=fract(face49);
   float drape=smoothstep(.13,.21,grid49.x+seed49*.04);
   float pleat=.45+.15*cos(local.x*135.);
   float slats=step(.59,seed49)*smoothstep(.58,.62,local.y)*(.41+.16*cos(local.y*136.));
   glass49=mix(glass49,vec3(.56,.48,.35),max(drape*pleat,slats));
   glass49*=.45+.55*smoothstep(.0,.065,.283-grid49.y);
   float recess=smoothstep(.24,.29,grid49.x)+smoothstep(.29,.35,grid49.y);
   vec3 surroundTint=mix(vec3(.41,.36,.27),vec3(.78,.72,.61),min(1.,recess));
   diffuseColor.rgb=mix(diffuseColor.rgb,surroundTint,frame49);
   diffuseColor.rgb*=1.-.28*step(.64,local.y)*step(local.y,.74)*step(grid49.x,.25);
   diffuseColor.rgb=mix(diffuseColor.rgb,glass49,pane49);
   diffuseColor.rgb*=.71+.29*smoothstep(.0,.32,face49.y);
   `:''}
  `).replace('#include <normal_fragment_maps>',`
   #include <normal_fragment_maps>
   normal=normalize(normal+mat3(viewMatrix)*(tangent49*norm49.x+bi49*norm49.y)*.58*(1.-pane49));
  `)
 }
 m.customProgramCacheKey=()=>name+':'+facade
 m.solid79=m.clone()
 return m
}
const [wall49,roof49,light49,brick49]=await Promise.all([
 material49(sh?'wood_planks_grey':'sandstone_brick_wall_01',sh?2.2:3.4,sh?4.6:3.2,true),
 material49('roof_slates_02',2.9,5.2),material49('grey_plaster_02',4.4,3.3,true),
 material49('red_sandstone_wall',3.6,4.3,true)])
if(!sh){
 // Flatten only the crossfall beneath the pavement, preserving the uphill grade.
 for(let i=1488*2;i<1734*2;i++){
  const center=2200.04+(i*.5-1491)*.0081
  const y=ground(i*.5,center)
  for(let j=4392;j<4424;j++){
   const d=j*.5-center
   const blend=Math.max(0,Math.min(1,(d+4)*1.6,(11-d)*.23))
   heights[j*W+i]=Math.round(heights[j*W+i]*(1-blend)+100*y*blend)
  }
 }
}
const city49=new Map()
const plans49=park?[]:await (await fetch(new URL(id+'.json',base49))).json()
function panel49(mat,tag,verts,uv,color){
 const key=tag+mat.uuid
 if(!city49.has(key))city49.set(key,{mat,p:[],u:[],c:[]})
 const {p,u,c}=city49.get(key)
 for(let i=1;i<verts.length-1;i++)for(let j of [0,i,i+1]){
 p.push(...verts[j]);u.push(...uv[j]);c.push(color.r,color.g,color.b)
 }
}
for(const rec of plans49){
 if(rec.custom||rec.name==='Hamilton Grand'||(!sh&&rec.id==='228938667'))continue
 if(!sh&&[263959962,263959966,263959967,1429535362,1429535363,1429535364,1429535368,1429535369,1429535370,1429535371,1429537715,1429556316,1429556317,1429556319,1429556320,263959953].includes(+rec.id))continue
 const ring=rec.ring,N=ring.length
 if(N<3)continue
 const x=ring.reduce((a,b)=>a+b[0],0)/N,z=ring.reduce((a,b)=>a+b[1],0)/N
 if(sh&&Math.hypot(x-583,z-582)<24)continue
 const y=ground(x,z),tag=Math.floor(x/220)+'/'+Math.floor(z/220)+'/'
 const numeric=+rec.id,small=['shed','garage','greenhouse','service','carport'].includes(rec.type)
 const town=!sh&&z>2180&&z<2240&&x>1440&&x<1800
 const count=Math.max(1,Math.min(6,rec.levels||(small?1:town?3:sh?1+numeric%2:2+numeric%2)))
 const H=count*3.25,base=y+H
 const shade=new T.Color((sh?[0x9a8870,0xb09776,0xe4ddce,0xb8ab97]:[0xd1baa0,0xe6d6b8,0xbaab97,0xceb59b,0xe6decd])[numeric%(sh?4:5)])
 const wall=sh?(numeric%3===1?light49:wall49):[wall49,light49,wall49,brick49,wall49,light49][numeric%6]
 const poly=ring.map(([u,v])=>new T.Vector2(u,v)),faces=T.ShapeUtils.triangulateShape(poly,[])
 let longest=0,bx=0,bz=0
 for(let j=0;j<N;j++){
  const [a,b]=ring[j],[c,d]=ring[(j+1)%N],l=Math.hypot(a-c,b-d)
  if(l>longest){longest=l;bx=(b-d)/l;bz=(c-a)/l}
 }
 const sides=ring.map(([u,v])=>bx*(u-x)+bz*(v-z)),lo=Math.min(...sides),hi=Math.max(...sides),mid=(lo+hi)/2
 const pitch=Math.min(.66,8/Math.max(1,hi-lo))
 const top=(p)=>base+.1+pitch*Math.max(0,(hi-lo)/2-Math.abs(p[2]-mid))
 const points=ring.map(([u,v],j)=>[u,v,sides[j]])
 function split(a,b){
  const t=(mid-a[2])/(b[2]-a[2]);return [a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1]),mid]
 }
 const crosses=(a,b)=>(a[2]-mid)*(b[2]-mid)<0
 for(let j=0;j<N;j++){
  let A=points[j],B=points[(j+1)%N],L=Math.hypot(B[0]-A[0],B[1]-A[1])
  if(L<.03)continue
  const angle=-Math.atan2(B[1]-A[1],B[0]-A[0]),u=(A[0]+B[0])/2,v=(A[1]+B[1])/2
  const cols=L<1.99||small?0:Math.round(L/3.06),bottom=Math.min(y-2,ground(A[0],A[1])-1,ground(B[0],B[1])-1)
  const edge=[A,...(crosses(A,B)?[split(A,B)]:[]),B]
  for(let t=1;t<edge.length;t++){
   const a=edge[t-1],b=edge[t],q=Math.hypot(a[0]-A[0],a[1]-A[1])/L*cols,r=Math.hypot(b[0]-A[0],b[1]-A[1])/L*cols
   panel49(wall,tag,[[a[0],bottom,a[1]],[b[0],bottom,b[1]],[b[0],top(b),b[1]],[a[0],top(a),a[1]]],[[q,(bottom-y)/3.25],[r,(bottom-y)/3.25],[r,(top(b)-y)/3.25],[q,(top(a)-y)/3.25]],shade)
  }
  if(L>1.9)box(u,base,v,L+.18,.22,.36,0x5e5750,angle)
  if(L>3.2&&!small){
   const trim=frame(u,v,angle,y)
   const front=(u-x)*Math.sin(angle)+(v-z)*Math.cos(angle)>0?1:-1
   trim(0,.19,0,L,.38,.29,0x79766c)
   trim(0,H-.23,front*.12,L,.1,.18,0x474642)
   trim(-L*.47,H*.49,front*.14,.093,H,.11,0x494744)
   if(!sh&&L>4.9){
    for(let level=1;level<=count;level++){
     trim(0,level*3.25-.19,front*.08,L,.156,.296,level===count?0x695c4d:0xc9b99e)
    }
    for(let col=0;col<cols;col++){
     const dx=L*((col+.5)/cols-.5)
     if(col%2===numeric%2&&numeric%3!==0){
      trim(dx,H+.61,0,1.63,1.47,1.69,stone)
      trim(dx,H+.65,front*.86,1.14,1.21,.115,cream)
      trim(dx,H+.65,front*.94,.96,1.04,.071,glass)
      trim(dx,H+1.31,0,2.12,.81,1.98,slate,roofs,PI/2)
     }
    }
   }
   if(L>=longest-.01){
    const stack=H+1.35
    trim(L*.28,stack,0,.88,3.52,.94,sh?0x996349:0x988576)
    trim(L*.28,stack+1.7,0,1.07,.22,1.1,stone)
    for(const p of [-.21,.21])trim(L*.28+p,stack+2.02,0,.13,.52,.13,0x8d543d,posts)
    if(!town){
     trim(0,1.24,front*.11,1.55,2.6,.34,cream)
     trim(0,1.15,front*.32,1.25,2.3,.12,numeric%2?0x283731:0x44312a)
     trim(0,2.65,front*.36,1.89,.17,1.04,slate)
     trim(0,1.84,front*.395,.94,.59,.05,glass)
    }
   }
   for(let col=0;col<cols;col++){
    const center=L*((col+.5)/cols-.5)
    for(let level=0;level<count;level++){
     const width=L/cols*.61
     trim(center,level*3.25+.49,0,width,.12,.37,sh?cream:stone)
     if(sh)for(const sign of [-1,1])trim(center+sign*width*.56,level*3.25+1.64,0,.33,2.04,.16,numeric%3?0x37473b:0x41464b)
    }
   }
  }
  if(town&&v<2214&&L>5.2&&Math.abs(B[0]-A[0])>.73*L){
   const streetFront=frame(u,v,angle,y)
   const side=Math.cos(angle)>0?-1:1
   const gableWidth=Math.min(5.6,L*.72)
   const center=L*.11
   if(numeric%3!==0){
    for(let tier=0;tier<9;tier++){
     const width=gableWidth*(1-tier*.105)
     streetFront(center,H+tier*.37,side*.18,width,.4,.43,shade)
     for(const edge of [-1,1])streetFront(center+edge*width*.5,H+tier*.37+.17,side*.2,.39,.14,.56,stone)
    }
    streetFront(center,H+1.17,side*.46,1.14,1.69,.15,cream)
    streetFront(center,H+1.17,side*.56,.91,1.49,.09,glass)
    streetFront(center,H+1.17,side*.64,.07,1.49,.05,cream)
   }
  }
  if(!town||L<2.7||v>2220||Math.abs(B[0]-A[0])<L*.6)continue
  const f=frame(u,v,angle,y)
  for(let k=0;k<cols;k++){
   const offset=L*((k+.5)/cols-.5)
   for(let level=0;level<count;level++){
    f(offset,.57+level*3.25,0,L/cols*.64,.14,.49,cream)
    f(offset,2.77+level*3.25,0,L/cols*.64,.14,.33,stone)
   }
   if(k%2===0){
    f(offset,H+.66,0,1.52,1.46,1.46,stone)
    f(offset,H+.7,0,1,1.05,1.55,glass)
    f(offset,H+.71,0,.05,1.09,1.57,cream)
    f(offset,H+1.33,0,1.76,.8,1.88,slate,roofs,PI/2)
   }
  }
  const outward=Math.cos(angle)>0?-1:1
  for(let k=0;k<cols;k++){
   const dx=L*((k+.5)/cols-.5)
   if(k===Math.floor(cols/2)){
    f(dx,1.38,outward*.17,1.78,2.78,.4,cream)
    f(dx,1.29,outward*.39,1.47,2.58,.12,0x193737)
    f(dx,2.22,outward*.47,1.21,.46,.075,glass)
    f(dx,2.85,outward*.26,2.24,.22,.77,stone)
    f(dx,.11,outward*.42,2.24,.22,.87,stone)
    for(let t of [-1,1])for(let h of [.55,1.45])f(dx+t*.32,h,outward*.47,.51,.76,.06,0x29473f)
   }else if(k%2===0&&L>5){
    let n=Math.min(count,2+numeric%2)
    f(dx,n*1.625,outward*.42,2.53,n*3.25,1.1,shade)
    for(let t=0;t<n;t++){
     for(let w of [-1,0,1]){
      f(dx+w*.77,t*3.25+1.63,outward*.99,.76,2.1,.12,cream)
      f(dx+w*.77,t*3.25+1.63,outward*1.08,.64,1.94,.11,glass)
      f(dx+w*.77,t*3.25+1.8,outward*1.14,.72,.08,.04,cream)
     }
     f(dx,t*3.25+.54,outward*.86,2.72,.17,.77,cream)
    }
    f(dx,n*3.25,outward*.53,2.82,.26,1.52,slate)
   }
  }
  for(let level=1;level<=count;level++)f(0,level*3.25-.18,outward*.11,L,.19,.42,stone)
  if(L>5){
   f(-L*.38,H+1.17,0,.84,3,.91,shade)
   for(let j of [-.23,.23])f(-L*.38+j,H+2.98,0,.13,.65,.13,0x8e563c,posts)
  }
 }
 const roofColor=new T.Color(sh?0x635d57:[0x494c53,0x555351,0x64636a,0x574843][numeric%4])
 for(const tri of faces)for(const sign of [-1,1]){
  const section=[]
  for(let j=0;j<3;j++){
   const a=points[tri[j]],b=points[tri[(j+1)%3]]
   if((a[2]-mid)*sign>=0)section.push(a)
   if(crosses(a,b))section.push(split(a,b))
  }
  panel49(roof49,tag,section.map(p=>[p[0],top(p),p[1]]),section.map(()=>[0,0]),roofColor)
 }
}
for(const {mat,p,u,c} of city49.values()){
 const geom=new T.BufferGeometry()
 for(let [key,list,n] of [['position',p,3],['uv',u,2],['color',c,3]])geom.setAttribute(key,new T.Float32BufferAttribute(list,n))
 geom.computeVertexNormals();mat.vertexColors=true
 const mesh=new T.Mesh(geom,mat);mesh.castShadow=mesh.receiveShadow=true;scene.add(mesh)
}
const pins=new T.Group();scene.add(pins)
const horizon=new T.Mesh(new T.SphereGeometry(6200,48,32),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,transparent:true,uniforms:{haze:{value:scene.fog.color}},
 vertexShader:'varying float elev;void main(){elev=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform vec3 haze; varying float elev;
 void main(){
 gl_FragColor=vec4(haze,(1.-smoothstep(-.012,.189,elev))*.98);
 #include <colorspace_fragment>
 }`
}))
horizon.renderOrder=-100;scene.add(horizon)
const surround=new T.MeshBasicMaterial()
surround.onBeforeCompile=s=>{
 s.uniforms.fieldMap=uni.detailMap
 s.vertexShader='varying vec2 beyond;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nbeyond=(modelMatrix*vec4(position,1.)).xz;')
 s.fragmentShader='varying vec2 beyond; uniform sampler2D fieldMap;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 cover=texture2D(fieldMap,beyond*.00068).rgb;
 vec3 inland=mix(vec3(.10,.16,.05),vec3(.34,.32,.13),cover.r*.7+cover.g*.3);
 float surf=${sh?'0.':'smoothstep(-7.,7.,max(beyond.x-1074.-max(0.,beyond.y)*.46,235.-beyond.x-abs(beyond.y)*.44))'};
 diffuseColor.rgb=mix(inland,vec3(.093,.222,.295),surf);
 `)
}
const sea=new T.Mesh(new T.PlaneGeometry(12000,12000),surround)
sea.rotation.x=-PI/2;sea.position.set(w/2,-.14,h/2);scene.add(sea)
function plaque(x,y,z,a,w,h,bg,lines,parent=scene){
 const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const g=c.getContext('2d')
 g.fillStyle=bg;g.fillRect(0,0,512,c.height);g.strokeStyle='#ebd8a5';g.lineWidth=4;g.strokeRect(6,6,500,c.height-12);g.textAlign='center';g.textBaseline='middle'
 for(const [label,sz,Y,col='#fff4d7'] of lines){g.fillStyle=col;g.font='bold '+sz+'px Georgia';g.fillText(label,256,c.height*Y,475)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 const s=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}));s.rotation.y=a;s.position.set(x,y,z);s.castShadow=true;parent.add(s);return s
}
if(park){
 const [x,z]=data.club,y=ground(x,z)+.31,f=frame(x,z,clubYaw,y)
 const trim=ar?0x493127:0xfff9eb,roof=ar?0x76452e:0x383e49
 const garden=[],walls=[],tex=[],faces=[]
 const local=(u,v)=>atLocal(x,z,clubYaw,u,v)
 const canvas=document.createElement('canvas');canvas.width=canvas.height=1024
 const ctx=canvas.getContext('2d')
 ctx.fillStyle=ar?'#dfceb1':'#bf9a81';ctx.fillRect(0,0,1024,1024)
 const count=ar?24:50
 for(let row=0;row<count;row++){
  const H=1024/count
  for(let u=-64;u<1024;){
   const w=ar?34+rand()*83:56,l=ar?u:u+(row%2)*28,t=row*H
   const tone=ar?32+rand()*34:29+rand()*16
   ctx.fillStyle='hsl('+(ar?20+rand()*22:7+rand()*13)+' '+(ar?16+rand()*19:40)+'% '+tone+'%)'
   ctx.beginPath()
   if(ar){
    for(let j=0;j<12;j++){
     const a=j*PI/6,q=.88+rand()*.12
     ctx.lineTo(l+w*.5+Math.sign(Math.cos(a))*Math.abs(Math.cos(a))**.46*q*(w*.5-1),t+H*.5+Math.sign(Math.sin(a))*Math.abs(Math.sin(a))**.46*q*(H*.5-1))
    }
   }else ctx.rect(l,t,w-2,H-2)
   ctx.closePath();ctx.fill();ctx.strokeStyle='rgba(44,24,13,.24)';ctx.stroke();u+=w
  }
 }
 const pix=ctx.getImageData(0,0,1024,1024)
 for(let j=0;j<pix.data.length;j+=4){const a=(rand()-.5)*44;for(let k=0;k<3;k++)pix.data[j+k]+=a}
 ctx.putImageData(pix,0,0)
 const map=new T.CanvasTexture(canvas);map.wrapS=map.wrapT=T.RepeatWrapping;map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 function masonry(shape,v,D){
  const g=new T.ExtrudeGeometry(shape,{depth:D,bevelEnabled:false}),p=g.attributes.position,n=g.attributes.normal
  for(let i=0;i<p.count;i++){
   const a=p.getX(i),b=p.getY(i),c=p.getZ(i)+v-D
   walls.push(a,b,c);tex.push((Math.abs(n.getX(i))>.75?c:a)/(ar?5.4:4.3),b/(ar?5.4:4.3))
  }
  g.dispose()
 }
 function wing(u,v,w,D,h,peak=0){
  const a=new T.Shape()
  a.moveTo(u-w/2,-3);a.lineTo(u+w/2,-3);a.lineTo(u+w/2,h)
  if(peak)a.lineTo(u,h+peak)
  a.lineTo(u-w/2,h);a.closePath();masonry(a,v,D)
  if(peak)f(u,h-.03,v-D/2-.12,D+.22,peak+.19,w+.47,roof,roofs,PI/2)
  else f(u,h,v-D/2,w+.45,ar?6.1:3.9,D+.86,roof,roofs)
 }
 function window61(u,h,v,w=1.49,H=2.05,s=3){
  f(u,h,v+.052,w+.19,H+.24,.16,trim)
  f(u,h,v+.153,w,H,.065,glass)
  for(let k=1;k<s;k++)f(u+w*(k/s-.5),h,v+.2,.047,H,.053,trim)
  for(let j=1;j<=3;j++)f(u,h+H*(j/4-.5),v+.205,w,.048,.067,trim)
  f(u,h-H/2-.15,v+.132,w+.37,.105,.39,ar?0xab9879:cream)
 }
 function chimney(u,v,h){
  f(u,h-3.4,v,1.46,6.8,1.16,0xa25539)
  f(u,h,v,1.69,.22,1.38,0x634638)
  for(let a of [-.38,.38])f(u+a,h+.26,v,.39,.45,.51,0x4b403b)
 }
 function bed(u,v,L){
  const [a,b]=local(u,v),Y=ground(a,b)
  f(u,Y-y+.08,v,L,.22,1.37,0x4a3626)
  for(let i=0;i<L*6;i++){
   const X=u-L/2+rand()*L,Z=v+rand()-.5,[A,B]=local(X,Z),r=.13+rand()*.24
   garden.push([A,Y+.28+rand()*.19,B,r,r,r,rand()*3,[0x52682b,0x304e20,0x782d31,0x687b38][i%4]])
   for(let j=0;j<4;j++)garden.push([A+.14*Math.sin(j*4),Y+.51+rand()*.24,B+.13*Math.cos(j*4),.051,.044,.049,i,[0xe59a74,0xe8d6aa,0xb52a48][i%3]])
  }
 }
 if(ar){
  wing(0,6,56,17,5.53)
  for(let i=-8;i<=8;i++){
   if(Math.abs(i)<2||Math.abs(i)>5)continue
   window61(i*3,2.07,6,2.42,2.42,5)
   const v=i%2?4.8:2.36,h=i%2?6.6:8.53
   f(i*3,h,v-1.04,1.65,2,2.13,trim)
   f(i*3,h+1,v-1,2.04,.54,2.58,roof,roofs,PI/2)
   window61(i*3,h,v+.07,1.23,1.47)
  }
  for(const [u,v,w,h,p] of [[-22,10,12,7.46,6.92],[14,9,7.5,6.44,4.23],[23,12,11.1,7.69,6.52]]){
   wing(u,v,w,17,h,p)
   window61(u,h+1.8,v,1.06,1.42,2)
   if(u!==23)for(const side of [-1,1])for(const level of [2,5.3])window61(u+side*w*.229,level,v,w*.18,2.17)
   else{
    f(u,4.17,v+.69,5.92,7.97,1.65,0xabaaa0)
    for(const level of [2,6.22])for(let j=-1;j<=1;j++)window61(u+j*1.92,level,v+1.55,1.74,2.89,3)
    for(let j=-2;j<=2;j++)f(u+j*1.13,4.12,v+1.61,.12,1.09,.16,cream)
    f(u,8.08,v+.81,6.21,1.06,2.41,0x948e7e,roofs)
   }
  }
  chimney(29,2,13.69);chimney(-15,-4,11.4)
  const entry=new T.Shape()
  entry.moveTo(-3.91,-2);entry.lineTo(-3.91,5.58);entry.lineTo(0,10.54);entry.lineTo(3.91,5.58);entry.lineTo(3.91,-2);entry.lineTo(1.95,-2);entry.lineTo(1.95,2.38);entry.absarc(0,2.38,1.95,0,PI,false);entry.lineTo(-1.95,-2);entry.closePath()
  masonry(entry,15.5,1.33)
  f(0,5.54,9.22,12.4,5.31,8.25,roof,roofs,PI/2)
  const stones=[]
  for(let j=0;j<17;j++){
   const angle=PI*(j+.5)/17,c=Math.cos(angle),s=Math.sin(angle)
   for(let [r,h] of [[1.96,0],[2.47,0]]){
    const e=PI/34-.006
    for(let q of [angle-e,angle+e])stones.push(Math.cos(q)*r,2.38+Math.sin(q)*r,15.54)
   }
  }
  const vous=new T.BufferGeometry()
  vous.setAttribute('position',new T.Float32BufferAttribute(stones,3))
  vous.setIndex(Array.from({length:17},(_,i)=>[4*i,4*i+2,4*i+1,4*i+1,4*i+2,4*i+3]).flat())
  vous.computeVertexNormals()
  const trimArch=new T.Mesh(vous,new T.MeshLambertMaterial({color:0xd6bd96,side:T.DoubleSide}))
  trimArch.position.set(x,y,z);trimArch.rotation.y=clubYaw;scene.add(trimArch)
  for(const a of [-1,1])for(let j=0;j<8;j++)f(a*2.2,.15+j*.3,15.53,.49,.286,.12,0xd0b794)
  window61(0,6.61,15.5,.75,1.29,2)
  for(const s of [-1,1]){
   f(s*3.4,2.55,10.17,.63,5.9,.66,trim)
   f(s*3.4,5.36,10.2,.53,.45,8.56,trim)
   f(s*.85,1.89,6.15,1.64,3.89,.3,trim)
   window61(s*.85,2.46,6.37,1.06,1.66)
   bed(s*15,20.4,19)
   const lamp=frame(...local(s*9,19),clubYaw)
   lamp(0,2.34,0,.091,4.68,.09,0x23493c,posts)
   lamp(0,4.34,0,1.61,.087,.093,0x264538)
   for(let j of [-.74,.74]){
    lamp(j,3.94,0,.34,.63,.34,0xffebbc);lamp(j,4.27,0,.49,.25,.49,0x254033,roofs)
    for(let k of [-.18,.18])lamp(j+k,3.94,0,.045,.66,.39,0x274737)
   }
  }
  f(0,-.24,17.5,56,.56,4.42,0x605c58)
  f(0,-.22,11.51,7.8,.53,10.1,0x615951)
 }else{
  wing(2,4,45,16,5.48)
  wing(-29,1,13,16,5.01,4.67)
  wing(-8,6,10,14,6.24,4.07)
  for(let i=-6;i<=6;i++)window61(i*3.1,2.12,i>=-4&&i<=-1?6:4,2.58,3.14,2)
  for(let i=-3;i<=1;i++)window61(i*3.52,6.06,i<-1?6:4,1.26,1.73,2)
  f(16,3.7,3,17,8.31,14,0xe0e1df)
  f(16,7.85,3,17.76,4.4,15.52,roof,roofs)
  for(let j=-2;j<=2;j++)window61(16+j*3.11,6.02,10,2.68,3.14,2)
  chimney(6.39,6.47,13.53);chimney(-5,1,10.3)
  f(0,3.76,7.9,59,.42,7.1,cream)
  for(let j=-8;j<=8;j++)f(j*3.55,1.57,11.22,.34,4.29,.34,cream)
  for(let j=-100;j<=100;j++)f(j*.291,4.51,11.24,.057,1.12,.06,cream)
  f(0,5.11,11.24,58.5,.11,.14,cream)
  for(let h=0;h<43;h++)f(-18,3.92+h*.081,12,7.64-h*.174,.089,.22,0xd6d8d8)
  f(-18,3.89,9.01,5.98,3.81,8.25,roof,roofs,PI/2)
  window61(-18,5.1,12.13,.91,1.51,2)
  for(let i=-11;i<=11;i++)f(-33+i*.53,3.81,7.88,.139,.26,7.11,cream)
  for(let i=-2;i<=2;i++)f(-33+i*2.71,1.61,11.09,.2,4.17,.2,cream)
  f(-11,-.52,16.75,22,1.14,9.28,0x936451)
  for(let j=-3;j<=3;j++){
   const u=-11+j*2.94
   f(u,.49,17,1.05,.13,1.12,0x78332a)
   f(u,1,16.47,1.04,1.07,.12,0x8a4537)
   for(let a of [-.45,.45])for(let b of [-.39,.39])f(u+a,.26,17+b,.059,.51,.058,0x342c25)
   if(j%2===0){
    f(u+.94,1.68,15.68,.065,3.29,.065,trim)
    for(let k=0;k<12;k++)f(u+.94,1.46+k*.16,15.68,.28-k*.019,.17,.28-k*.019,0x92785f,posts)
   }
  }
  bed(-11,21.51,22);bed(9,13.72,12)
  f(-11,-.69,22.36,22.5,1.47,.49,0x847464)
  for(let j=0;j<44;j++){
   const [a,b]=local(-21.8+j*.5,21.8)
   garden.push([a,y+.29,b,.34,.32,.32,j,j%3?0x465326:0x81884b])
   garden.push([a,y+.51,b,.13,.14,.14,j,j%2?0xa64845:0xd5a7cb])
  }
 }
 const facade61=new T.BufferGeometry()
 facade61.setAttribute('position',new T.Float32BufferAttribute(walls,3))
 facade61.setAttribute('uv',new T.Float32BufferAttribute(tex,2));facade61.computeVertexNormals()
 const shell=new T.Mesh(facade61,new T.MeshStandardMaterial({map,bumpMap:map,bumpScale:ar?.1:.045,roughness:.88,side:T.DoubleSide}))
 shell.position.set(x,y,z);shell.rotation.y=clubYaw;shell.castShadow=shell.receiveShadow=true;scene.add(shell)
 batch(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),garden)
 for(const [a,b,u,v,ang] of data.buildings)if(Math.hypot(a-x,b-z)>51&&u>6&&u<43&&v>4&&a>15&&b>15&&a<w-15&&b<h-15)house(a,b,u,v,-ang*PI/180,1,ar?0xb6a48b:0xa25539,Math.hypot(a-x,b-z)<250)
}else if(sh){
 const porch53=frame(865,1119,PI)
 for(const side of [-1,1])for(const x of [-27,-15,0,15,27]){
  const base=Math.abs(x)>20?3.35:6.39
  const width=x===0?6.7:4.9
  porch53(x,base+.63,8.46*side,width,1.47,3.53,0xb59d7f)
  porch53(x,base+1.36,8.45*side,4.22,2.1,width+.47,slate,roofs,PI/2)
  for(const k of [-1,0,1]){
   porch53(x+k*.94,base+.84,side*10.3,.93,1.45,.14,cream)
   porch53(x+k*.94,base+.84,side*10.4,.79,1.29,.09,glass)
   porch53(x+k*.94,base+.93,side*10.48,.81,.068,.06,cream)
  }
 }
 house(865,1119,43,19,PI,2,0x968367,true)
 for(let sign of [-1,1])house(865+sign*27,1119,16,17,PI,1,0xa18e74,true)
 const f=frame(865,1119,PI)
 for(let s of [-1,1]){
 f(0,.13,s*10,67,.53,5.6,cream);f(0,3.55,s*10,68,.28,6,cream)
 f(0,3.7,s*10,68,.86,6,slate,roofs)
 for(let i=-11;i<=11;i++)f(i*3,1.88,s*12.27,.23,3.4,.23,cream)
 for(let j=-105;j<=105;j++)if(Math.abs(j)>6)f(j*.31,.79,s*12.2,.086,.88,.086,cream)
 for(let t of [-1,1])f(17.65*t,1.26,12.2*s,31.5,.11,.15,cream)
 f(s*11,8,0,1.32,6.1,1.37,0x996348);f(s*11,11,0,1.65,.32,1.59,0x68432b)
 }
 for(let i=0;i<6;i++)f(0,.38-i*.15,12.7+i*.38,4+i*.42,.23,.54,stone)
 f(0,6.18,9.3,8.5,2.4,5.9,slate,roofs,PI/2)
 f(0,11,0,.065,8,.065,cream)
 for(let k=-10;k<=10;k++){
  for(let side of [-1,1]){
   f(k*3,3.25,side*12.28,.5,.2,.43,cream)
   f(k*3,.62,side*12.28,.4,.48,.38,cream)
   f(k*3,1.95,side*12.27,.17,2.76,.17,cream,posts)
   if(k%2===0)f(k*3,3.12,side*11,.125,.27,.125,0xe3b46e,posts)
  }
 }
 for(let k of [-1,1]){
 f(k*11,10.6,0,1.66,.22,1.8,0x88543e)
 for(let j=-1;j<=1;j++)f(k*11+j*.41,11.44,0,.165,.83,.165,0x935f45,posts)
 }
}else{
 // Old Town skyline, sandstone facade and corner towers
 const railPaint=new T.MeshLambertMaterial({color:0xf5f3e9}),railTransforms=[]
 // White timber rail beside The Links, with openings for the crossing and access.
 for(const [start,end] of [[1488,1579],[1584,1684],[1689,1724]]){
  const spans=Math.ceil((end-start)/2.25)
  for(let j=0;j<=spans;j++){
   const x=start+(end-start)*j/spans,z=2196.21+(x-1488)*.009
   const y=ground(x,z)
   box(x,y+.36,z,.088,.84,.088,0xf5f3e9)
   if(j===spans)continue
   const next=x+(end-start)/spans
   const height=ground(next,z+.02)
   const rail=new T.Object3D()
   rail.scale.set(next-x+.04,.094,.093)
   rail.position.set((x+next)/2,.72+(height+y)/2,z+.01)
   rail.rotation.z=Math.atan2(height-y,next-x)
   rail.updateMatrix()
   railTransforms.push(rail.matrix.clone())
  }
 }
 const rails=new T.InstancedMesh(new T.BoxGeometry(),railPaint,railTransforms.length)
 railTransforms.forEach((matrix,i)=>rails.setMatrixAt(i,matrix))
 rails.castShadow=true;scene.add(rails)
 const brick=0xa25539
 house(1762,2196,35,20,-PI/2,5,brick,true)
 house(1789,2199,31,18,PI,4,0xc6b593,true)
 const lodge=frame(1737,2170,-PI/2)
 lodge(0,.17,0,11.8,1.82,7.5,0xa19579)
 lodge(0,1.97,0,11.59,2.34,7.35,glass)
 for(let side of [-1,1]){
  for(let k=-6;k<=6;k++)lodge(k*.94,1.97,side*3.74,.094,2.25,.14,cream)
  for(let k=-4;k<=4;k++)lodge(side*5.87,1.97,k*.91,.12,2.25,.1,cream)
  lodge(0,2.81,side*3.78,11.79,.09,.15,cream)
  lodge(0,3.19,side*3.74,12.78,.24,.58,0x35362e)
 }
 const hip57=new T.BufferGeometry()
 hip57.setAttribute('position',new T.Float32BufferAttribute([-6.55,0,-4.46,6.55,0,-4.46,6.55,0,4.46,-6.55,0,4.46,-2.09,2.18,0,2.09,2.18,0],3))
 hip57.setIndex([0,4,1,1,4,5,3,2,4,2,5,4,0,3,4,1,5,2])
 const tile57=hip57.toNonIndexed();tile57.computeVertexNormals()
 const pavilion57=new T.Mesh(tile57,new T.MeshStandardMaterial({color:0x43484a,roughness:.76,side:T.DoubleSide}))
 pavilion57.rotation.y=-PI/2;pavilion57.position.set(1737,ground(1737,2170)+3.28,2170);pavilion57.castShadow=true;scene.add(pavilion57)
 lodge(0,3.21,0,13.15,.18,8.98,0x222c2b)
 lodge(0,3.08,0,13,.11,8.86,cream)
 lodge(0,5.46,0,4.42,.16,.22,0x343837)
 for(const u of [-5.8,-3.7,-1.82,1.82,3.7,5.8]){
  lodge(u,1.54,3.95,.16,3.08,.16,0x17372f)
  lodge(u,2.93,3.95,.32,.23,.32,cream)
  lodge(u,.51,4.2,1.49,.62,.44,0x273c31)
  for(let j=-4;j<=4;j++)lodge(u+j*.16,.86+.06*Math.cos(j*4),4.23,.16,.16,.19,j%3?0x4d692d:0xdba848)
 }
 plaque(1732.84,ground(1737,2170)+2.71,2170,-PI/2,3.55,.56,'#193128',[['ST ANDREWS LINKS',39,.5]])
 lodge(-3.6,4.84,-.4,.96,1.25,1.01,stone)
 const grand=frame(1762,2196,-PI/2)
 for(let floor=0;floor<=5;floor++){
  const h=floor*3.1
  grand(0,h+.15,10.27,35,.24,.65,0xb68058)
  grand(0,h-.05,10.32,35,.09,.66,0x664332)
 }
 for(let u of [-12,-8,-4,0,4,8,12]){
  grand(u,16.52,8.97,2.23,2.31,2.56,0xe7d5af)
  grand(u,16.5,10.3,1.57,1.83,.12,glass)
  grand(u,16.5,10.4,.095,1.88,.08,cream)
  grand(u,17.63,9.04,2.84,1.38,2.66,slate,roofs,PI/2)
 }
 // Octagonal sandstone turrets with lead caps and lanterns.
 const redStone=await load49('red_sandstone_wall_diff_2k.jpg')
 redStone.repeat.set(4,5)
 const turretStone=new T.MeshStandardMaterial({color:0xc7885c,map:redStone,bumpMap:redStone,bumpScale:.017,roughness:.83})
 const zinc=new T.MeshStandardMaterial({color:0xd3cfc3,metalness:.23,roughness:.48})
 const moulding55=new T.MeshStandardMaterial({color:0xd19361})
 const hotelBase=ground(1762,2196)
 for(const u of [-16,16]){
  const radius=u<0?2.75:2.21
  const roofLine=u<0?18.97:17.91
  function drum(bottom,top,height,y,mat){
   const geo=new T.CylinderGeometry(top,bottom,height,8,1,false,PI/8)
   const part=new T.Mesh(geo,mat)
   part.position.set(1752,hotelBase+y,2196+u)
   part.castShadow=part.receiveShadow=true
   scene.add(part)
  }
  drum(radius,radius,roofLine+2,roofLine/2-1,turretStone)
  for(let facet=-2;facet<=2;facet++){
   const a=-PI/2+facet*PI/4
   const bay=frame(1752,2196+u,a,hotelBase)
   const z=radius*.924
   for(let j=0;j<5;j++){
    const y=j*3.1+1.64
    bay(0,y,z+.04,1.39,2.24,.16,0xd5996d)
    bay(0,y,z+.14,1.16,2.05,.1,glass)
    bay(0,y,z+.23,.072,2.08,.073,0x564334)
    bay(0,y+.44,z+.23,1.21,.076,.08,0x564334)
    bay(0,y-1.14,z+.12,1.54,.16,.38,0xbd734a)
   }
   const roundel=new T.Mesh(new T.CircleGeometry(.46,24),new T.MeshStandardMaterial({color:0x463932}))
   roundel.position.set(1752+(z+.049)*Math.sin(a),hotelBase+roofLine-1.31,2196+u+(z+.049)*Math.cos(a))
   roundel.rotation.y=a;scene.add(roundel)
   const rim=new T.Mesh(new T.TorusGeometry(.48,.063,8,28),moulding55)
   rim.position.copy(roundel.position);rim.rotation.y=a;scene.add(rim)
   bay(0,roofLine-1.93,z+.09,1.16,.105,.16,0x995237)
  }
  for(const y of [3.1,6.2,9.3,12.4,15.5,roofLine-.11])drum(radius+.15,radius+.13,.21,y,turretStone)
  drum(radius+.26,radius+.2,.16,roofLine,zinc)
  drum(radius+.15,1.07,2.67,roofLine+1.4,zinc)
  drum(1.09,1.09,.83,roofLine+3.13,zinc)
  drum(1.24,.18,1.36,roofLine+4.2,zinc)
  drum(.065,.044,1.23,roofLine+5.11,zinc)
 }
 for(const x of [-11.9,11.9]){
  for(let k=0;k<11;k++){
   grand(x,15.65+k*.32,10.53,4.33-.37*k,.33,.48,brick)
  }
  grand(x,16.54,10.82,1.22,1.62,.09,glass)
  grand(x,16.54,10.9,.07,1.62,.04,cream)
 }
 const northFace=frame(1762,2178.5,PI,hotelBase)
 for(let i=0;i<=5;i++){
  northFace(0,i*3.1+.12,.21,20.3,.19,.5,0xb67a57)
  if(i<5)for(const u of [-6.4,-3.2,0,3.2,6.4]){
   northFace(u,i*3.1+.63,.25,1.95,.17,.49,0xdeaa81)
   northFace(u,i*3.1+2.85,.24,1.97,.17,.38,0xce8e64)
  }
 }
 for(let x of [-7,-3.5,0,3.5,7]){
  northFace(x,16.53,-1.39,2.29,2.21,3.12,0xe7dfce)
  northFace(x,16.55,.23,1.57,1.81,.15,glass)
  northFace(x,16.56,.33,.075,1.86,.06,cream)
  northFace(x,17.62,-1.38,3.55,1.21,2.58,slate,roofs,PI/2)
 }
 grand(0,1.95,10.92,5,4.12,1.54,0xad684a)
 grand(0,1.8,11.75,2.82,3.63,.18,0x392920)
 for(let j=-1;j<=1;j++)grand(j*1.47,1.8,11.93,.18,3.7,.21,0xe2bb86)
 for(let k=0;k<7;k++)grand(0,.64-k*.13,12+k*.31,4.3+k*.24,.19,.36,stone)
 for(let u of [-9,7,10])grand(u,18,0,1.51,5,1.76,brick)
 const ob=frame(1793,2150,0)
 ob(0,1.3,0,4.5,3.6,4.5,stone);ob(0,3.3,0,4.9,.46,4.9,cream)
 const sp=new T.Mesh(new T.CylinderGeometry(.54,1.02,13.4,4),new T.MeshLambertMaterial({color:stone}));sp.position.set(1793,ground(1793,2150)+10,2150);scene.add(sp)
 for(let [y,width,height] of [[.48,5.49,.95],[3.9,3.67,.74],[4.49,2.95,.46],[16.69,1.54,.35],[17.06,1.11,.43]])ob(0,y,0,width,height,width,stone)
 // R&A clubhouse. Local X follows the front elevation north to south.
 const clubBase=7.78
 const club=frame(1740.6,2123,-PI/2,clubBase)
 const ashlar=0xe0e1df,limestone=0xe4d7ba,lead=0x505153,brass=0xbe9858
 function clubMesh(geometry,mat,x,h,z){
  const mesh=new T.Mesh(geometry,mat)
  mesh.rotation.y=-PI/2
  mesh.position.set(1740.6-z,clubBase+h,2123+x)
  mesh.castShadow=mesh.receiveShadow=true
  scene.add(mesh)
  return mesh
 }
 const moulding=new T.MeshStandardMaterial({color:limestone,roughness:.85})
 function pediment(x,h,z,width,rise){
  const tri=new T.Shape()
  tri.moveTo(-width/2,0);tri.lineTo(0,rise);tri.lineTo(width/2,0);tri.closePath()
  clubMesh(new T.ExtrudeGeometry(tri,{depth:.36,bevelEnabled:false}),moulding,x,h,z)
  for(const side of [-1,1]){
   const trim=clubMesh(new T.BoxGeometry(Math.hypot(width/2,rise)+.26,.15,.54),moulding,x+side*width/4,h+rise/2,z+.22)
   trim.rotateZ(-side*Math.atan2(rise,width/2))
  }
  club(x,h,z+.24,width+.4,.18,.62,limestone)
 }
 function panes(x,y,z,width,height,count,rail=.55){
  club(x,y,z,width+.36,height+.34,.25,limestone)
  club(x,y,z+.14,width+.1,height+.12,.12,0x292f35)
  const pitch=width/count
  for(let i=0;i<count;i++){
   const dx=x-width/2+pitch*(i+.5)
   club(dx,y,z+.223,pitch-.082,height,.065,glass)
   club(dx,y+height*(rail-.5),z+.29,pitch,.074,.072,cream)
  }
  for(let i=0;i<=count;i++)club(x-width/2+pitch*i,y,z+.28,.092,height+.04,.1,cream)
  club(x,y-height/2-.12,z+.12,width+.53,.17,.49,limestone)
 }
 function balustrade(x,y,z,width){
  club(x,y,z,width,.14,.29,stone)
  club(x,y+.63,z,width+.05,.11,.32,cream)
  const n=Math.round(width/.244)
  for(let k=0;k<=n;k++){
   const u=x+width*(k/n-.5)
   if(k%9===0)club(u,y+.31,z,.21,.67,.26,limestone)
   else{
    club(u,y+.31,z,.057,.58,.057,limestone,posts)
    club(u,y+.24,z,.081,.18,.081,stone,posts)
   }
  }
 }
 club(0,3.65,0,39,11.7,21.6,ashlar)
 club(0,9.39,0,39.46,.36,22.1,limestone)
 club(0,9.54,-1.9,38.88,2.08,16.97,lead,roofs)
 for(const y of [.22,4.61,9.02])club(0,y,10.93,39.3,.16,.37,limestone)
 for(const x of [-19.02,-12.57,-6.84,-1.05,9.42,14.33,19.04]){
  club(x,4.76,10.91,.26,9.53,.29,ashlar)
  club(x,9.29,10.99,.51,.36,.49,limestone)
 }
 for(const x of [-14.04,-5.53]){
  panes(x,6.89,10.96,2.48,2.29,3,.72)
  club(x,10.38,7.32,6.39,2.06,5.63,ashlar)
  panes(x,10.52,10.19,5.86,1.52,6,.94)
  club(x,11.51,7.32,7.01,.22,6.46,cream)
  club(x,11.59,7.32,6.71,1.31,7.13,lead,roofs,PI/2)
  for(let k=0;k<6;k++)club(x,12.92+k*.135,10.09,.29-k*.03,.12,.29-k*.03,k%2?lead:cream,posts)
 }
 balustrade(-10.23,9.54,10.96,18.51)
 balustrade(11.87,9.54,10.96,4.7)
 panes(-14.04,2.08,10.98,2.31,3.81,3,.74)
 pediment(-14.04,4.04,11.02,3.13,.68)
 panes(-5.53,2.07,10.98,1.48,3.82,2,.76)
 for(const x of [-7.57,-3.45])panes(x,2.42,10.97,.88,2.7,1,.53)
 panes(11.78,6.46,11.02,3.26,3.14,3,.69)
 panes(12.29,2.13,11.02,1.92,3.56,1,.56)
 // Projecting five-light bay with an open first-floor loggia.
 const centerBay=4.08
 club(centerBay,2.88,12.29,9.64,7.66,3.21,limestone)
 club(centerBay,3.01,13.94,9.12,5.61,.13,0x434345)
 for(let j=-2;j<=2;j++){
  const x=centerBay+j*1.77
  panes(x,2.95,14.03,1.46,5.16,1,.67)
  club(x,.49,14.51,1.33,.26,.39,0x23543a)
  for(let k=-3;k<=3;k++)club(x+k*.169,.73+.068*Math.sin(k),14.54,.098,.2,.091,k%2?0x597139:0x385c2e,posts)
 }
 for(let k=0;k<6;k++){
  const x=centerBay+(k-2.5)*1.77
  club(x,2.96,14.34,.29,5.82,.37,limestone)
  club(x,5.79,14.35,.45,.19,.49,cream)
  club(x,7.01,14.03,.59,.88,.63,ashlar)
  club(x,8.21,14.03,.119,2.64,.119,cream,posts)
  for(const y of [7.41,9.38])club(x,y,14.03,.203,.17,.203,cream,posts)
 }
 for(const y of [5.97,6.64,9.59])club(centerBay,y,12.65,9.96,.18,3.62,limestone)
 club(centerBay,8.04,11.04,9.52,3.05,.29,0x292e33)
 for(let k=-2;k<=2;k++){
  panes(centerBay+k*1.77,7.96,11.22,1.19,2.25,1,.69)
  club(centerBay+k*1.77,7.37,14.04,1.55,.065,.065,lead)
  for(let j=-4;j<=4;j++)club(centerBay+k*1.77+j*.148,7,14.05,.024,.69,.03,lead)
 }
 pediment(centerBay,9.78,13.89,10.11,3.17)
 const archMat=new T.MeshStandardMaterial({color:0x35424d})
 clubMesh(new T.CircleGeometry(1.64,48,0,PI),archMat,centerBay,9.91,14.28)
 clubMesh(new T.TorusGeometry(1.69,.094,8,48,PI),moulding,centerBay,9.91,14.32)
 for(let j=-2;j<=2;j++){
  const h=Math.sqrt(2.66-(j*.58)**2)
  club(centerBay+j*.58,9.91+h/2,14.36,.07,h,.08,cream)
 }
 club(centerBay,10.65,14.35,2.94,.076,.082,cream)
 club(centerBay,13.63,13.92,.041,1.74,.041,lead,posts)
 club(centerBay,14.05,13.92,1.05,.048,.048,lead)
 // South clock pavilion.
 club(16.96,5.27,9.79,4.71,10.79,3.61,ashlar)
 for(const y of [5.38,10.08])club(16.96,y,11.61,4.99,.21,.44,limestone)
 pediment(16.96,10.23,11.53,4.85,1.71)
 club(16.96,4.36,11.64,.89,.88,.16,lead)
 const dial=document.createElement('canvas')
 dial.width=dial.height=512
 const ctx=dial.getContext('2d')
 ctx.translate(256,256)
 ctx.fillStyle='#4a2925';ctx.beginPath();ctx.arc(0,0,256,0,2*PI);ctx.fill()
 ctx.fillStyle='#f5d98c';ctx.font='bold 54px Georgia';ctx.textAlign='center';ctx.textBaseline='middle'
 for(const numeral of ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']){
  ctx.fillText(numeral,0,-196);ctx.rotate(PI/6)
 }
 for(const [rotation,length] of [[-1,119],[1.04,160]]){
  ctx.save();ctx.rotate(rotation);ctx.fillRect(-8,-length,16,length+23);ctx.restore()
 }
 const clockFace=new T.CanvasTexture(dial);clockFace.colorSpace=T.SRGBColorSpace
 clubMesh(new T.CircleGeometry(1.02,64),new T.MeshBasicMaterial({map:clockFace}),16.96,7.83,11.72)
 clubMesh(new T.TorusGeometry(1.067,.067,12,60),new T.MeshStandardMaterial({color:brass}),16.96,7.83,11.74)
 for(let side of [-1,1]){
  for(let j=0;j<6;j++){
   const v=-8.95+j*3.27
   for(const y of [2.58,6.89]){
    club(side*19.56,y,v,.24,2.71,1.89,limestone)
    club(side*19.74,y,v,.12,2.43,1.52,glass)
    club(side*19.84,y,v,.082,2.49,.08,cream)
    club(side*19.84,y+.37,v,.082,.08,1.54,cream)
   }
   if(side===1)for(const y of [2.53,6.51]){
    club(-16+j*6.23,y,-10.93,2.43,2.84,.28,limestone)
    club(-16+j*6.23,y,-11.11,2.09,2.49,.11,glass)
    club(-16+j*6.23,y,-11.2,.09,2.49,.09,cream)
   }
  }
  for(const y of [4.61,9.02])club(side*19.58,y,0,.36,.19,21.93,limestone)
 }
 for(const x of [-17,-10,-.89,9.53,18.29]){
  club(x,11.28,3.1,.85,3.9,1.05,ashlar)
  club(x,13.21,3.1,1.06,.19,1.23,stone)
  for(const sign of [-1,1])club(x+sign*.21,13.57,3.1,.12,.57,.12,lead,posts)
 }
 club(0,-.29,13.58,42,.68,6.36,stone)
 for(let i=0;i<9;i++)club(18.08,-i*.17,16.89+i*.34,4.79,.19,.39,limestone)
 for(let i=0;i<33;i++)club(-19.57+i*1.08,.49,16.49,.025,.93,.025,lead,posts)
 club(-2.29,.96,16.49,34.62,.037,.04,lead)
 for(let x of [-17.42,-10.71,-1.98,10.24,14.28]){
  for(let k=0;k<4;k++)club(x,.51+k*.11,14.93,2.01,.082,.068,0x3d3930)
  club(x,.46,15.13,2.03,.095,.49,0x463b30)
  for(const side of [-1,1])club(x+side*.79,.22,15.1,.079,.5,.29,lead)
 }
 // The museum is built into the rising bank behind the clubhouse.
 const museum=frame(1778,2079,-PI/2,6.45)
 const museumZinc=0x626f74, mullion=0x26343a
 museum(0,1.37,0,31.2,5.74,18.46,ashlar)
 museum(3.93,1.21,-26.91,21.91,5.84,35.62,ashlar)
 museum(3.93,4.14,-26.91,22.48,.31,36.21,museumZinc)
 museum(0,4.17,.06,32.41,.37,19.57,limestone)
 museum(0,5.73,-.31,29.53,3.04,16.2,glass)
 museum(0,7.32,.1,33.26,.25,20.82,museumZinc)
 museum(0,7.49,.08,32.91,.12,20.65,0x99a3a4)
 for(let panel=-14;panel<=14;panel++){
  museum(panel,5.71,7.91,.073,3.02,.18,mullion)
  museum(panel,7.6,.09,.043,.105,20.56,0x818d92)
 }
 for(const sign of [-1,1]){
  for(let k=-8;k<=7;k++)museum(sign*14.84,5.71,k,.155,3.1,.069,mullion)
  museum(sign*14.9,6.81,-.31,.18,.086,16.31,mullion)
  museum(sign*15.34,4.81,9.42,.049,1.08,.049,mullion,posts)
  museum(sign*15.66,2.43,4.41,.16,2.98,6.16,glass)
  for(let k=2;k<=7;k++)museum(sign*15.83,2.43,k,.14,3.07,.064,mullion)
 }
 museum(0,6.81,7.97,29.71,.08,.18,mullion)
 for(let k=-15;k<=15;k++){
  museum(k,4.85,9.63,.037,.99,.047,mullion)
  if(k%5===0) museum(k,5.71,9.73,.12,2.99,.12,museumZinc,posts)
 }
 museum(0,5.31,9.63,31.36,.058,.081,mullion)
 museum(0,2.08,9.34,14.2,4.13,.23,glass)
 for(let i=-6;i<=6;i++)museum(i,2.08,9.52,.092,4.17,.17,mullion)
 museum(0,3.66,9.51,14.3,.16,.28,mullion)
 museum(0,4.05,10.03,17.01,.22,2.01,museumZinc)
 plaque(1768.52,9.19,2089.9,-PI/2,6.17,1.17,'#273337',[['THE R&A',28,.28],['WORLD GOLF MUSEUM',35,.7]])
 for(let i=0;i<4;i++){
  museum(0,4.42,-19-5.43*i,5.08,.45,2.31,museumZinc)
  museum(0,4.69,-19-5.43*i,4.79,.14,1.94,glass)
 }

 const a=-Math.atan2(179,90)
 for(let i=-2;i<=2;i++){
 let [x,z]=atLocal(1149,1999,a,i*38,0)
 house(x,z,38,19,a,4+(i===0?1:0),0xb9ad99,true)
 const b=frame(x,z,a)
 for(let u=-16;u<=16;u+=4){
 for(let floor=0;floor<4;floor++){
 b(u,floor*3.1+1.6,-9.63,3.22,2.26,.12,0x546b76)
 b(u,floor*3.1+1.6,-9.75,.09,2.26,.09,cream)
 b(u,floor*3.1+.41,-9.82,3.42,.15,.31,stone)
 }}
 for(let j=1;j<5;j++){
 b(0,j*3.1,-10,38,.24,2.1,cream)
 b(0,j*3.1+.61,-11,38,1,.065,0x455660)
 b(0,j*3.1+1.15,-11,38,.063,.1,cream)
 for(let u=-18;u<=18;u+=2)b(u,j*3.1+.62,-11,.067,1.16,.1,cream)
 }
 }
 // Road Hole sheds and the green end wall seen from the tournament tee.
 const shed=frame(1113,1909,-2.34)
 shed(0,1.94,0,43,5.1,11.3,0x8c8172)
 for(let k=-2;k<=2;k++){
  shed(k*8.45,4.43,0,11.66,1.79,8.51,0x53615d,roofs,PI/2)
  for(let j of [-1,1]){
   shed(k*8.45+j*1.79,2.04,5.71,1.54,2.13,.17,0x222e2e)
   shed(k*8.45+j*1.79,.96,5.83,1.78,.16,.3,stone)
  }
 }
 shed(-10,2.14,6.18,24,5.54,.77,0x10271f)
 for(let j=0;j<32;j++)shed(-10,.02+j*.153,6.61,24,.021,.04,0x364d42)
 shed(-10,4.93,6.21,24.31,.15,1.02,0x54645a)
 const [signX,signZ]=atLocal(1113,1909,-2.34,-10,6.68)
 const signCanvas=document.createElement('canvas')
 signCanvas.width=1536;signCanvas.height=384
 const lettering=signCanvas.getContext('2d')
 lettering.fillStyle='#efece1';lettering.textAlign='center'
 lettering.font='106px Georgia';lettering.fillText('OLD COURSE HOTEL',768,151)
 lettering.font='62px Georgia';lettering.fillText('ST ANDREWS',768,236)
 lettering.font='36px Georgia';lettering.fillText('G O L F   R E S O R T   &   S P A',768,320)
 const signMap=new T.CanvasTexture(signCanvas);signMap.colorSpace=T.SRGBColorSpace
 const hotelSign=new T.Mesh(new T.PlaneGeometry(14.8,3.7),new T.MeshBasicMaterial({map:signMap,transparent:true,depthWrite:false}))
 hotelSign.position.set(signX,ground(1113,1909)+2.55,signZ);hotelSign.rotation.y=-2.34;scene.add(hotelSign)
 for(let end of [-1,1]){
  const wing=frame(...atLocal(1149,1999,a,end*95,0),a)
  for(let level=0;level<4;level++){
   wing(.16*end,level*3.1+.14,0,.64,.28,19.54,0xd8ceb9)
   for(let bay=-2;bay<=2;bay++){
    const height=level*3.1+1.59
    wing(.2*end,height,bay*3.55,.36,2.26,2.26,cream)
    wing(.4*end,height,bay*3.55,.12,2.08,2.06,glass)
    wing(.49*end,height,bay*3.55,.06,2.06,.073,cream)
    wing(.49*end,height+.39,bay*3.55,.06,.073,2.1,cream)
    wing(.45*end,height-1.12,bay*3.55,.45,.12,2.44,stone)
   }
  }
  for(let z of [-9.39,9.39])wing(.12*end,6.2,z,.65,12.45,.57,0xbeb29e)
  wing(.1*end,12.42,0,.75,.27,19.77,cream)
 }

 // The Links rises gradually from the burn toward Golf Place.
 // Cast iron benches and flowering planters on the town side.
 const blooms=[]
 const palette=[0x993650,0xbf3041,0xeb7758,0xf4e7c5,0xaf5479]
 for(let i=0;i<14;i++){
  const x=1504+i*16.9,z=2203.12+.009*(x-1490)
  for(const side of [-1,1]){
   for(let n=0;n<65;n++){
    const u=rand()*1.45-.725,v=rand()*.56-.28
    const radius=.035+.039*rand()
    blooms.push([x+side*1.34+u,ground(x,z)+.98+.2*rand()-.13*u*u,z+.4+v,radius,radius*.74,radius,rand()*PI,palette[(i+Math.floor(n/23))%palette.length]])
   }
  }
  if(i%2===0){
   const bench=frame(x+5,z+.78,PI,ground(x+5,z)+.25)
   for(const leg of [-.72,.72]){
    for(const d of [-.16,.16])bench(leg,.22,d,.066,.46,.066,0x262e2a)
    bench(leg,.63,-.21,.066,.67,.066,0x262e2a)
    bench(leg,.68,0,.064,.053,.53,0x262e2a)
    bench(leg,.53,.19,.064,.32,.066,0x262e2a)
   }
   for(let k=0;k<5;k++)bench(0,.46,k*.088-.17,1.75,.046,.079,0x76523b)
   for(let k=0;k<3;k++)bench(0,.66+k*.122,-.17,1.75,.105,.049,0x835d43)
  }
 }
 for(let i=0;i<14;i++){
  const x=1504+i*16.9,z=2203.12+.009*(x-1490),y=ground(x,z)
  for(let side of [-1,1]){
   box(x+side*.25,y+2.94,z,.55,.04,.04,0x222720)
   box(x+side*.46,y+2.72,z,.025,.44,.025,0x222720)
   box(x+side*.46,y+2.41,z,.36,.19,.36,0x473e34)
   for(let j=0;j<28;j++)blooms.push([x+side*.46+.24*Math.sin(j*7),y+2.48+.093*Math.cos(j*2),z+.21*Math.cos(j*7),.077,.082,.081,j,[0x425b22,0xcf364b,0xf7db87,0x506023,0xad4b81][j%5]])
  }
 }
 batch(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),blooms)
 for(const side of [-1,1]){
  grand(side*13.42,7.69,10.34,.37,15.4,.5,0xd29b74)
  grand(side*13.42,15.6,10.32,.62,.47,.69,0xf3cd9b)
  for(let floor=1;floor<=4;floor++){
   const y=floor*3.1
   grand(side*6.63,y+.28,10.85,6.95,.21,1.64,0xb5754f)
   grand(side*6.63,y+1.03,11.61,6.95,.07,.067,0x392e28)
   for(let i=-16;i<=16;i++)grand(side*6.63+i*.21,y+.64,11.61,.029,.77,.036,0x392e28)
  }
 }
 for(let k=-14;k<=14;k++)grand(k*.91,15.17,10.37,.23,.31,.47,0xe2b386)

 const row53=[
  [1497,1509,3,0],[1509,1523,3,1],[1523,1535,3,2],[1536,1558,3,3],
  [1558,1567,2,2],[1567,1579,3,0],[1581,1596,4,3],[1596,1613,4,1],
  [1613,1636,4,3],[1636,1646,3,2],[1646,1655,3,0],[1655,1663,2,2],
  [1663,1676,3,1],[1676,1686,3,0],[1687,1696,3,2],[1696,1706,2,1],
  [1706,1717,3,2],[1717,1729,2,2]
 ]
 const dressedStone=0xdbc9a5,iron=0x303432
 for(const [start,end,levels,style] of row53){
  const center=(start+end)*.5,width=end-start-.12
  const front=2206.5+(center-1497)*.009
  const datum=ground(center,front-3)+.258
  const facade=frame(center,front,PI,datum)
  const rock=[0xd2bc99,0xbca580,0xe8dfc9,0xd3b992][style]
  const storey=start>=1663?3.42:style===3?3.83:3.18+.29*Math.sin(start)
  const height=levels*storey
  const columns=Math.round(width/3.17)
  const pitch=width/columns
  const roofColor=style===2?0x585659:0x414043
  facade(0,height/2-1,-7.4,width,height+2,14.8,rock)
  facade(0,height,-7.4,width+.42,.26,15.2,dressedStone)
  facade(0,height,-7.4,width+.34,3.58,15.1,roofColor,roofs)
  facade(0,.12,.08,width,1.08,.29,0x736755)
  for(const side of [-1,1]){
   facade(side*(width/2-.16),height/2,.24,.093,height,.12,iron)
   facade(side*(width/2-.68),height+2.27,-7.4,1.05,5.04,1.62,rock)
   facade(side*(width/2-.68),height+4.78,-7.4,1.23,.25,1.83,dressedStone)
   for(const k of [-1,0,1])facade(side*(width/2-.68),height+5.16,k*.49-7.4,.127,.67,.127,0x925335,posts)
  }
  function sash(f,x,y,z,w,h){
   f(x,y,z,w+.28,h+.32,.24,dressedStone)
   f(x,y,z+.14,w+.08,h+.08,.11,0x332e29)
   f(x,y,z+.21,w,h,.05,glass)
   f(x,y,z+.25,.045,h,.05,cream)
   f(x,y+.13,z+.25,w,.06,.05,cream)
   f(x,y-h/2-.15,z+.1,w+.48,.13,.48,dressedStone)
  }
  if([1663,1676,1696,1717].includes(start)){
   const f=facade,navy=0x14223a,rule=start===1676,open=start===1696
   const door=(x,color)=>{
    f(x,1.56,.14,1.76,3.16,.38,dressedStone)
    f(x,1.49,.36,1.38,2.94,.12,iron)
    f(x,1.38,.45,1.21,2.37,.08,color)
    f(x,2.76,.46,1.13,.31,.06,glass)
    for(const a of [-.28,.28])for(let y of [.73,1.65,2.26]){
     f(x+a,y,.503,.48,y===2.26?.31:.75,.053,0x261f20)
     f(x+a,y,.538,.42,y===2.26?.25:.69,.034,color)
    }
    f(x,1.09,.58,.37,.087,.06,0xd4ac65)
    f(x+.47,1.28,.58,.076,.16,.07,0xe3ba6d)
    for(let j=0;j<3;j++)f(x,.11-j*.094,.66+j*.29,1.68,.17,.33,0x888179)
   }
   const rail=(x,y,z,w)=>{
    for(let j=0;j<=w/.17;j++)f(x-w/2+j*.17,y+.43,z,.026,.86,.03,iron)
    for(const h of [.13,.8,.89])f(x,y+h,z,w,.039,.05,iron)
   }
   const bay=(x,base,breadth)=>{
    for(let floor=base;floor<3;floor++){
     const y=floor*storey
     f(x,y+1.68,.62,breadth,3.42,1.32,rock)
     for(const side of [-1,1]){
      const a=side*.38, u=x+side*breadth*.24
      const face=frame(center-u,front-1.21,PI+a,datum)
      face(0,y+1.71,-.32,breadth*.528,3.42,.86,rock)
      sash(face,0,y+1.71,.16,breadth*.51-.36,2.36)
      for(const h of [0,3.24])face(0,y+h,.2,breadth*.54,.14,.49,iron)
     }
    }
   }
   f(0,height-.12,.18,width,.21,.41,iron)
   if(rule||start===1663){
    bay(rule?0:3.94,0,rule?3.65:3.41)
    if(rule)bay(-3.36,1,2.74)
    door(rule?-3.39:-.17,rule?0x94162a:0x14211e)
    for(let j=0;j<3;j++){
     const y=1.73+j*storey
     if(rule){
      for(let u of [2.36,3.24,4.12])sash(f,u,y,.08,.69,2.25)
     }else for(let u of [-4.41,-2.81,-.17,1.38]){
      if(!j&&u>-.2)continue
      sash(f,u,y,.12,1.14,2.14)
      f(u,y+.67,.4,1.15,.049,.048,cream)
      rail(u,y-1.08,.51,1.36)
     }
    }
    for(const u of (rule?[3.11]:[-3.42,3.35])){
     f(u,height+.69,-1.61,3.46,1.58,3.27,cream)
     sash(f,u,height+.77,.04,2.78,1.09)
     for(let j=-6;j<=6;j++)f(u+j*.28,height+1.71-.009*j*j,-1.63,.292,.15,3.91,slate)
    }
    if(rule){
     rail(1.48,0,2.37,6.87)
     f(1.4,.79,1.96,5.8,.38,.47,0x233221)
     for(let k=0;k<43;k++)f(-1.37+k*.13,1+.094*Math.cos(k*7),2.05,.126,.15,.21,[0x4d701e,0xe4b521,0xb82718,0x526528][k%4])
     plaque(center-.4,datum+.68,front-2.43,PI,2.59,.32,'#26252a',[['THE ST RULE CLUB',38,.5]])
    }
   }else{
    const wood=open?navy:0x49251d,span=open?4.88:width-.36,count=open?3:8
    f(0,1.54,.14,span,3.18,.23,wood)
    for(let j=0;j<count;j++){
     const u=span*((j+.5)/count-.5)
     f(u,1.45,.29,span/count-.095,2.37,.09,glass)
     f(u,2.35,.36,span/count,.06,.05,wood)
     if(!open)f(u,.28,.37,span/count-.07,.44,.09,wood)
    }
    if(open){
     for(const a of [-1,1]){
      door(a*3.91,navy)
      for(const x of [3.24,4.18])sash(f,a*x,5.06,.09,.77,2.02)
      f(a*2.61,3.31,.39,.086,6.62,.1,cream)
     }
     for(const u of [-1.13,0,1.13])sash(f,u,5.06,.09,.92,2.11)
     for(let k=0;k<25;k++)f(0,height+.067+k*.128,.16,4.35-.167*k,.14,.54,rock)
     f(0,height,-2.08,4.54,3.36,4.68,slate,roofs,PI/2)
     sash(f,0,height+1.09,.44,.58,1.46)
     plaque(center,datum+3.18,front-.44,PI,5.09,1.08,'#142239',[[window.eventName116,42,.5,'white']])
    }else{
     f(0,3.38,.54,width,.19,1.25,iron)
     rail(0,3.47,1.13,width)
     for(const x of [-4,0,4]){
      for(let j=-1;j<=1;j++)sash(f,x+j*.95,4.93,.13,.87,2.23)
      for(let j=-7;j<=7;j++)f(x+j*.2,6.23-.007*j*j,.42,.203,.21,.32,cream)
     }
     plaque(center,datum+2.62,front-.43,PI,4.15,.53,'#41221a',[['The Old Course Shop',43,.5]])
    }
   }
   continue
  }
  if(start===1687||start===1706){
   const x=start===1706?2.91:-2.82
   for(let j=0;j<3;j++){
    const y=j*storey
    facade(x,y+1.71,.55,2.99,3.42,1.16,rock)
    for(let k=-1;k<=1;k++)sash(facade,x+k*.88,y+1.81,1.18,.71,2.16)
    facade(x,y+.28,.67,3.12,.19,1.4,iron)
    facade(x,y+3.28,.67,3.17,.19,1.46,dressedStone)
   }
   facade(x,height,-2.08,6.41,2.63,3.48,slate,roofs,PI/2)
   for(let j=0;j<7;j++)facade(x,height+j*.34+.17,1.39,3.46-.48*j,.35,.27,rock)
   sash(facade,x,height+.79,1.57,.59,.92)
  }
  for(let floor=0;floor<levels;floor++){
   const y=floor*storey
   facade(0,y+storey-.22,.095,width,.15,.33,dressedStone)
   for(let col=0;col<columns;col++){
    const x=pitch*(col+.5)-width/2
    if(col===Math.floor(columns/2)&&floor===0){
     facade(x,1.46,.19,1.92,2.94,.56,dressedStone)
     facade(x,1.33,.49,1.49,2.67,.11,0x1f302c)
     for(const side of [-1,1])for(const h of [.66,1.58])facade(x+side*.33,h,.57,.53,.74,.06,0x3f4944)
     facade(x,2.36,.57,1.32,.42,.06,glass)
     facade(x,2.99,.38,2.16,.18,.99,slate)
     for(let k=0;k<3;k++)facade(x,.18-k*.13,.58+k*.26,2.13,.17,.42,stone)
    }else if((style===3||style===0)&&(col===0||col===columns-1)){
     facade(x,y+storey/2,.48,pitch*.88,storey,1.19,rock)
     for(let k=-1;k<=1;k++)sash(facade,x+k*.79,y+storey*.54,1.12,.61,2.04)
     facade(x,y+storey-.2,.84,pitch*.96,.24,1.12,dressedStone)
    }else sash(facade,x,y+storey*.54,.08,1.31,1.91)
   }
  }
  for(let col=style===2?1:0;col<columns;col+=style===3?1:2){
   const x=pitch*(col+.5)-width/2
   facade(x,height+.93,-1.78,1.94,2.14,3.93,rock)
   facade(x,height+1.96,-1.72,4.26,1.24,2.29,roofColor,roofs,PI/2)
   sash(facade,x,height+.98,.23,1.06,1.28)
  }
  // Fine iron ties, door lights and a projecting cornice on the street elevation.
  for(const side of [-1,1]){
   for(let y=1.13;y<height;y+=2.28)facade(side*(width/2-.16),y,.26,.19,.057,.21,0x343331)
  }
  const entry=pitch*(Math.floor(columns/2)+.5)-width/2
  for(const side of [-1,1]){
   facade(entry+side*.69,1.39,.59,.094,2.56,.12,0x273831)
   facade(entry+side*.93,1.31,.52,.15,2.62,.24,dressedStone)
   for(const y of [.48,1.27,1.91]){
    facade(entry+side*.31,y,.602,.54,.49,.087,0x1f2c2d)
    facade(entry+side*.31,y,.66,.44,.37,.045,style===2?0x284d54:0x334438)
   }
  }
  for(const side of [-1,1]){
   facade(entry+side*1.07,2.19,.57,.079,.39,.43,iron)
   facade(entry+side*1.07,2.23,.83,.167,.29,.17,0xe6d2a4)
   for(const h of [2.06,2.41])facade(entry+side*1.07,h,.83,.211,.063,.217,iron)
  }
  facade(entry,1.12,.696,.37,.084,.044,0xb69760)
  facade(entry-.52,1.39,.705,.087,.23,.085,0xb9995d)
  facade(entry,2.36,.644,.055,.42,.073,cream)
  for(const sign of [-1,1]){
   facade(entry+.92*sign,2.69,.53,.31,.19,.52,stone)
   facade(entry+.92*sign,2.85,.65,.39,.13,.65,dressedStone)
  }
  if(style===3||start===1663||start===1509){
   const balcony=width-1.12
   facade(0,storey,1.18,balcony,.24,1.89,dressedStone)
   facade(0,storey+.94,2.04,balcony,.076,.08,iron)
   facade(0,storey+.24,2.04,balcony,.061,.079,iron)
   const pickets=Math.ceil(balcony/.19)
   for(let k=0;k<=pickets;k++){
    const dx=(k/pickets-.5)*balcony
    facade(dx,storey+.57,2.04,k%8===0?.061:.026,.92,.043,iron)
    if(k%8===0)facade(dx,storey-.24,1.27,.22,.4,1.36,stone)
   }
   for(let side of [-1,1])facade(side*balcony*.5,storey+.94,1.34,.075,.08,1.43,iron)
  }
  if(style!==2){
   facade(0,height-.17,.39,width+.21,.137,.21,0x3b3931)
   for(let k=0;k<columns*3;k++)facade((k+.5)*pitch/3-width*.5,height-.34,.23,.155,.23,.42,dressedStone)
  }
  if(start===1581||start===1536||start===1676){
   const name=start===1581?'RUSACKS  ST ANDREWS':start===1536?'THE  NEW  GOLF  CLUB':'ST  RULE  CLUB'
   plaque(center-entry,datum+3.29,front-1.17,PI,4.3,.57,'#182b2b',[[name,30,.5,'#e7d9b1']])
  }

  // West-facing end walls are visible from the Road Hole.
  if([1497,1536,1581,1663,1687].includes(start)){
   const endWall=frame(start,front+7.4,-PI/2,datum)
   for(let k=0;k<13;k++){
    const w=14.82-k*1.09
    endWall(0,height+.325*k,0,w,.35,.57,rock)
    for(const side of [-1,1])endWall(side*w/2,height+.325*k+.16,0,.62,.103,.72,dressedStone)
   }
   for(let floor=0;floor<levels;floor++){
    const y=storey*floor
    endWall(0,y+storey*.5,.41,4.69,storey,1.61,rock)
    for(let k=-1;k<=1;k++)sash(endWall,k*1.31,y+storey*.54,1.24,.98,2.15)
    for(const side of [-1,1])sash(endWall,side*4.95,y+storey*.54,.29,1.42,1.96)
    endWall(0,y+storey-.11,.66,4.98,.19,1.71,dressedStone)
   }
   sash(endWall,0,height+1.46,.37,1.18,1.67)
  }
 }
 for(let i=0;i<14;i++){
  const x=1504+i*16.9,z=2203.12+.009*(x-1490)
  const lamp=frame(x,z,0)
  lamp(0,1.86,0,.06,3.75,.06,iron,posts)
  lamp(0,.41,0,.12,.83,.12,iron,posts)
  lamp(0,3.94,0,.29,.48,.29,0xe9dec2)
  for(const k of [-1,1])lamp(.15*k,3.94,0,.035,.51,.34,iron)
  lamp(0,4.39,0,.064,.27,.064,iron,posts)
  for(const h of [.83,3.52,3.64])lamp(0,h,0,.115,.092,.115,iron,posts)
  lamp(0,4.21,0,.45,.21,.46,iron,roofs)
  lamp(0,3.69,0,.39,.081,.4,iron)
  for(const side of [-1,1]){
   const planter=frame(x+side*1.34,z+.4,0,ground(x,z)+.245)
   planter(0,.26,0,1.69,.42,.67,0x494538)
   planter(0,.51,0,1.76,.09,.73,0x78664d)
  }
 }

 const wall=[[1258,2154],[1351,2191],[1410,2206],[1441,2212]]
 for(let i=1;i<wall.length;i++){
 let start=at(wall[i-1]),end=at(wall[i]),n=Math.ceil(start.distanceTo(end)/2),a=-Math.atan2(end.z-start.z,end.x-start.x)
 for(let j=0;j<n;j++){let {x,z}=start.clone().lerp(end,(j+.5)/n),b=frame(x,z,a);b(0,.32,0,2.07,1.48,.52,0x948778);b(0,1.1,0,2.07,.16,.61,stone)}
 }
 const b=frame(1453,2167.7,.55,Math.max(ground(1448,2171),ground(1458,2165)))
 const arch=new T.Shape()
 const crest=u=>.98-.029*u*u
 arch.moveTo(-6.2,-2.35)
 for(let i=-62;i<=62;i++)arch.lineTo(i*.1,crest(i*.1))
 arch.lineTo(6.2,-2.35);arch.lineTo(2.63,-2.35)
 for(let i=0;i<=48;i++){let t=i*PI/48;arch.lineTo(2.63*Math.cos(t),-1.21+1.685*Math.sin(t))}
 arch.lineTo(-2.63,-2.35);arch.closePath()
 const masonry=new T.ExtrudeGeometry(arch,{depth:2.25,bevelEnabled:true,bevelSegments:2,bevelThickness:.028,bevelSize:.028})
 masonry.translate(0,0,-1.125)
 const bridge=new T.Mesh(masonry,new T.MeshLambertMaterial({color:0xcabda3,map:texture('stone.jpg')}))
 bridge.material.map.wrapS=bridge.material.map.wrapT=T.RepeatWrapping
 bridge.material.map.repeat.set(.32,.32)
 bridge.castShadow=bridge.receiveShadow=true
 bridge.position.set(1453,Math.max(ground(1448,2171),ground(1458,2165)),2167.7);bridge.rotation.y=.55;scene.add(bridge)
 // Irregular parapet stones, radial arch ring and worn paving.
 const stones58=[],colors58=[],uv58=[]
 function rock58(x,y,z,w,h,d,a,id){
  const shade=new T.Color([0xada48c,0xc8bda7,0xaaa18b,0xbfb39d,0x9e9881][id%5])
  const g=new T.BoxGeometry(w,h,d,3,3,2).toNonIndexed(),v=g.attributes.position
  for(let j=0;j<v.count;j++){
   let u=v.getX(j),q=v.getY(j),r=v.getZ(j)
   const variation=Math.sin(u*52+q*74+r*35+id*13)
   const shrink=(Math.abs(u)>.48*w&&Math.abs(q)>.48*h)?.85:1
   u*=shrink;q=q*shrink+.018*variation;r+=.019*variation
   stones58.push(x+u*Math.cos(a)-q*Math.sin(a),y+q*Math.cos(a)+u*Math.sin(a),z+r)
   uv58.push(x+u+r,y+q+r);colors58.push(shade.r,shade.g,shade.b)
  }
  g.dispose()
 }
 for(const side of [-1,1]){
  for(let j=0;j<11;j++){
   const u=(j-5)*.713
   rock58(u,crest(u)+.152,side*.964,.715,.42+.06*Math.cos(j*13),.41,Math.atan(-.058*u),j)
  }
  for(let j=0;j<27;j++){
   const t=(j+.5)*PI/27
   rock58(2.79*Math.cos(t),-1.21+1.84*Math.sin(t),side*1.142,.022+PI/27*Math.hypot(2.79*Math.sin(t),1.84*Math.cos(t)),.334,.14,Math.atan2(1.84*Math.cos(t),-2.79*Math.sin(t)),j)
  }
 }
 for(let j=0;j<30;j++){
  const u=(j-14.5)*.409
  rock58(u,crest(u)+.029,0,.418,.09,1.61,Math.atan(-.058*u),j)
 }
 const stone58=new T.BufferGeometry()
 for(const [name,values,n] of [['position',stones58,3],['uv',uv58,2],['color',colors58,3]])stone58.setAttribute(name,new T.Float32BufferAttribute(values,n))
 stone58.computeVertexNormals()
 const blocks58=new T.Mesh(stone58,new T.MeshStandardMaterial({map:bridge.material.map,bumpMap:bridge.material.map,bumpScale:.075,vertexColors:true}))
 blocks58.castShadow=blocks58.receiveShadow=true;bridge.add(blocks58)
 // Shared corners wrap continuously around both banks, even through tight turns.
 const shoreline=[[1686.933,1946.468],[1686.448,1946.61],[1685.969,1946.712],[1685.47,1946.774],[1684.949,1946.847],[1684.431,1946.972],[1683.937,1947.139],[1683.445,1947.327],[1682.957,1947.586],[1682.545,1947.968],[1682.235,1948.427],[1682.003,1948.921],[1681.854,1949.447],[1681.787,1949.978],[1681.758,1950.486],[1681.71,1950.974],[1681.609,1951.449],[1681.468,1951.933],[1681.349,1952.448],[1681.29,1952.982],[1681.29,1953.519],[1681.35,1954.055],[1681.474,1954.577],[1681.634,1955.076],[1681.793,1955.572],[1681.958,1956.072],[1682.129,1956.565],[1682.283,1957.055],[1682.416,1957.54],[1682.505,1958.014],[1682.506,1958.483],[1682.429,1958.96],[1682.337,1959.461],[1682.273,1959.973],[1682.212,1960.47],[1682.108,1960.952],[1681.965,1961.438],[1681.834,1961.946],[1681.729,1962.457],[1681.608,1962.951],[1681.446,1963.442],[1681.268,1963.943],[1681.066,1964.438],[1680.797,1964.917],[1680.487,1965.405],[1680.175,1965.907],[1679.849,1966.404],[1679.505,1966.903],[1679.165,1967.41],[1678.806,1967.901],[1678.415,1968.383],[1678.029,1968.885],[1677.672,1969.401],[1677.309,1969.896],[1676.919,1970.377],[1676.536,1970.876],[1676.193,1971.387],[1675.863,1971.885],[1675.528,1972.377],[1675.221,1972.884],[1674.951,1973.397],[1674.696,1973.903],[1674.445,1974.406],[1674.195,1974.906],[1673.945,1975.407],[1673.694,1975.907],[1673.445,1976.407],[1673.194,1976.907],[1672.945,1977.407],[1672.694,1977.907],[1672.445,1978.407],[1672.194,1978.907],[1671.945,1979.407],[1671.694,1979.908],[1671.443,1980.411],[1671.19,1980.915],[1670.934,1981.422],[1670.661,1981.918],[1670.353,1982.399],[1670.024,1982.882],[1669.719,1983.386],[1669.451,1983.898],[1669.195,1984.405],[1668.943,1984.911],[1668.688,1985.42],[1668.425,1985.935],[1668.129,1986.446],[1667.767,1986.94],[1667.34,1987.423],[1666.871,1987.905],[1666.383,1988.395],[1665.887,1988.891],[1665.388,1989.389],[1664.889,1989.889],[1664.389,1990.389],[1663.889,1990.889],[1663.389,1991.389],[1662.889,1991.889],[1662.389,1992.389],[1661.889,1992.889],[1661.389,1993.389],[1660.889,1993.889],[1660.389,1994.389],[1659.889,1994.889],[1659.389,1995.389],[1658.889,1995.889],[1658.389,1996.389],[1657.889,1996.889],[1657.389,1997.388],[1656.891,1997.887],[1656.395,1998.383],[1655.903,1998.873],[1655.416,1999.345],[1654.924,1999.78],[1654.41,2000.165],[1653.876,2000.539],[1653.355,2000.958],[1652.861,2001.421],[1652.376,2001.902],[1651.889,2002.389],[1651.402,2002.875],[1650.916,2003.346],[1650.424,2003.78],[1649.91,2004.165],[1649.376,2004.539],[1648.855,2004.958],[1648.361,2005.421],[1647.876,2005.902],[1647.389,2006.389],[1646.902,2006.875],[1646.416,2007.346],[1645.924,2007.78],[1645.41,2008.165],[1644.876,2008.539],[1644.355,2008.959],[1643.861,2009.422],[1643.375,2009.903],[1642.885,2010.393],[1642.393,2010.885],[1641.903,2011.373],[1641.416,2011.845],[1640.924,2012.28],[1640.41,2012.665],[1639.876,2013.039],[1639.356,2013.458],[1638.863,2013.919],[1638.382,2014.396],[1637.906,2014.871],[1637.437,2015.326],[1636.971,2015.728],[1636.491,2016.035],[1635.996,2016.233],[1635.498,2016.354],[1634.997,2016.393],[1634.498,2016.301],[1634.025,2016.076],[1633.588,2015.755],[1633.194,2015.362],[1632.853,2014.913],[1632.568,2014.423],[1632.311,2013.916],[1632.057,2013.411],[1631.806,2012.908],[1631.555,2012.407],[1631.305,2011.905],[1631.052,2011.404],[1630.787,2010.899],[1630.471,2010.406],[1630.075,2009.96],[1629.604,2009.597],[1629.091,2009.339],[1628.584,2009.147],[1628.074,2008.984],[1627.527,2008.885],[1626.958,2008.895],[1626.407,2009.02],[1625.884,2009.237],[1625.393,2009.54],[1624.954,2009.93],[1624.594,2010.399],[1624.338,2010.911],[1624.146,2011.417],[1623.976,2011.92],[1623.85,2012.445],[1623.79,2012.981],[1623.79,2013.518],[1623.848,2014.052],[1623.968,2014.566],[1624.109,2015.049],[1624.21,2015.523],[1624.254,2016.004],[1624.252,2016.486],[1624.189,2016.962],[1624.02,2017.418],[1623.723,2017.832],[1623.316,2018.196],[1622.841,2018.555],[1622.349,2018.961],[1621.872,2019.408],[1621.402,2019.86],[1620.92,2020.284],[1620.414,2020.662],[1619.892,2021.024],[1619.391,2021.409],[1618.918,2021.793],[1618.447,2022.131],[1617.963,2022.401],[1617.474,2022.595],[1616.983,2022.708],[1616.487,2022.758],[1615.977,2022.786],[1615.45,2022.848],[1614.935,2022.967],[1614.45,2023.109],[1613.973,2023.21],[1613.485,2023.258],[1612.977,2023.286],[1612.45,2023.348],[1611.935,2023.467],[1611.45,2023.609],[1610.975,2023.71],[1610.49,2023.756],[1609.998,2023.768],[1609.5,2023.769],[1609.0,2023.769],[1608.5,2023.769],[1607.995,2023.771],[1607.478,2023.788],[1606.949,2023.848],[1606.434,2023.968],[1605.95,2024.109],[1605.475,2024.21],[1604.99,2024.256],[1604.498,2024.268],[1604.0,2024.269],[1603.5,2024.269],[1603.0,2024.269],[1602.5,2024.269],[1602.0,2024.269],[1601.5,2024.269],[1601.0,2024.269],[1600.495,2024.271],[1599.978,2024.288],[1599.449,2024.348],[1598.934,2024.468],[1598.45,2024.609],[1597.975,2024.71],[1597.49,2024.756],[1596.998,2024.768],[1596.5,2024.769],[1596.0,2024.769],[1595.5,2024.769],[1595.0,2024.769],[1594.5,2024.769],[1594.0,2024.769],[1593.5,2024.769],[1593.0,2024.769],[1592.5,2024.769],[1592.0,2024.769],[1591.5,2024.769],[1591.0,2024.769],[1590.495,2024.771],[1589.978,2024.788],[1589.449,2024.848],[1588.934,2024.968],[1588.45,2025.109],[1587.975,2025.21],[1587.49,2025.256],[1586.998,2025.268],[1586.5,2025.269],[1586.0,2025.269],[1585.5,2025.269],[1585.0,2025.269],[1584.5,2025.269],[1584.0,2025.269],[1583.5,2025.269],[1583.0,2025.269],[1582.502,2025.268],[1582.01,2025.256],[1581.525,2025.21],[1581.047,2025.108],[1580.561,2024.964],[1580.051,2024.834],[1579.537,2024.727],[1579.036,2024.599],[1578.544,2024.403],[1578.064,2024.132],[1577.611,2023.783],[1577.2,2023.37],[1576.835,2022.905],[1576.482,2022.414],[1576.078,2021.949],[1575.615,2021.547],[1575.114,2021.222],[1574.607,2020.954],[1574.107,2020.706],[1573.596,2020.481],[1573.078,2020.297],[1572.572,2020.132],[1572.074,2019.959],[1571.57,2019.793],[1571.07,2019.631],[1570.573,2019.459],[1570.071,2019.293],[1569.573,2019.133],[1569.072,2018.971],[1568.557,2018.835],[1568.045,2018.729],[1567.551,2018.609],[1567.062,2018.453],[1566.561,2018.289],[1566.06,2018.123],[1565.57,2017.923],[1565.083,2017.688],[1564.588,2017.442],[1564.091,2017.193],[1563.59,2016.943],[1563.091,2016.692],[1562.6,2016.437],[1562.14,2016.153],[1561.74,2015.809],[1561.435,2015.394],[1561.225,2014.921],[1561.046,2014.427],[1560.87,2013.931],[1560.707,2013.429],[1560.538,2012.921],[1560.354,2012.413],[1560.15,2011.888],[1559.879,2011.346],[1559.506,2010.829],[1559.063,2010.346],[1558.592,2009.87],[1558.111,2009.389],[1557.63,2008.908],[1557.154,2008.437],[1556.671,2007.994],[1556.156,2007.622],[1555.616,2007.351],[1555.093,2007.15],[1554.58,2006.976],[1554.055,2006.848],[1553.531,2006.775],[1553.031,2006.712],[1552.551,2006.609],[1552.066,2006.468],[1551.551,2006.348],[1551.022,2006.288],[1550.505,2006.271],[1550.003,2006.268],[1549.51,2006.256],[1549.025,2006.21],[1548.55,2006.109],[1548.066,2005.968],[1547.551,2005.848],[1547.022,2005.788],[1546.505,2005.771],[1546.0,2005.769],[1545.5,2005.769],[1545.0,2005.769],[1544.495,2005.771],[1543.978,2005.788],[1543.449,2005.848],[1542.934,2005.968],[1542.45,2006.109],[1541.975,2006.21],[1541.49,2006.256],[1540.998,2006.268],[1540.5,2006.269],[1539.999,2006.269],[1539.495,2006.271],[1538.978,2006.288],[1538.448,2006.348],[1537.931,2006.468],[1537.442,2006.613],[1536.953,2006.73],[1536.445,2006.835],[1535.935,2006.966],[1535.445,2007.112],[1534.953,2007.23],[1534.442,2007.336],[1533.926,2007.471],[1533.424,2007.634],[1532.917,2007.799],[1532.396,2007.986],[1531.879,2008.226],[1531.387,2008.514],[1530.925,2008.823],[1530.475,2009.107],[1530.002,2009.312],[1529.507,2009.397],[1529.014,2009.375],[1528.516,2009.32],[1528.01,2009.283],[1527.503,2009.271],[1527.001,2009.269],[1526.502,2009.268],[1526.01,2009.256],[1525.525,2009.21],[1525.05,2009.109],[1524.566,2008.968],[1524.051,2008.848],[1523.522,2008.788],[1523.005,2008.771],[1522.5,2008.769],[1522.0,2008.769],[1521.495,2008.771],[1520.978,2008.788],[1520.449,2008.848],[1519.933,2008.968],[1519.448,2009.109],[1518.968,2009.212],[1518.469,2009.273],[1517.951,2009.335],[1517.431,2009.422],[1516.906,2009.533],[1516.37,2009.695],[1515.85,2009.931],[1515.353,2010.208],[1514.844,2010.507],[1514.326,2010.867],[1513.865,2011.329],[1513.507,2011.849],[1513.223,2012.37],[1512.986,2012.896],[1512.796,2013.424],[1512.624,2013.936],[1512.423,2014.428],[1512.189,2014.916],[1511.943,2015.411],[1511.694,2015.908],[1511.445,2016.407],[1511.194,2016.907],[1510.945,2017.407],[1510.695,2017.906],[1510.445,2018.406],[1510.196,2018.903],[1509.949,2019.398],[1509.705,2019.894],[1509.482,2020.403],[1509.298,2020.919],[1509.135,2021.423],[1508.973,2021.925],[1508.847,2022.447],[1508.775,2022.969],[1508.712,2023.469],[1508.609,2023.95],[1508.467,2024.436],[1508.346,2024.95],[1508.274,2025.47],[1508.212,2025.97],[1508.108,2026.451],[1507.965,2026.937],[1507.834,2027.446],[1507.73,2027.954],[1507.611,2028.445],[1507.466,2028.935],[1507.334,2029.445],[1507.229,2029.956],[1507.109,2030.449],[1506.953,2030.937],[1506.79,2031.438],[1506.624,2031.937],[1506.427,2032.422],[1506.199,2032.906],[1505.979,2033.409],[1505.797,2033.923],[1505.631,2034.428],[1505.459,2034.927],[1505.293,2035.43],[1505.131,2035.931],[1504.959,2036.427],[1504.793,2036.931],[1504.631,2037.431],[1504.459,2037.927],[1504.293,2038.431],[1504.131,2038.931],[1503.959,2039.427],[1503.793,2039.931],[1503.631,2040.431],[1503.459,2040.927],[1503.293,2041.431],[1503.13,2041.932],[1502.958,2042.43],[1502.79,2042.937],[1502.623,2043.44],[1502.423,2043.929],[1502.188,2044.416],[1501.943,2044.911],[1501.694,2045.408],[1501.445,2045.907],[1501.194,2046.407],[1500.945,2046.907],[1500.695,2047.406],[1500.445,2047.906],[1500.196,2048.403],[1499.948,2048.901],[1499.703,2049.4],[1499.483,2049.911],[1499.304,2050.431],[1499.13,2050.937],[1498.924,2051.428],[1498.689,2051.916],[1498.443,2052.411],[1498.193,2052.909],[1497.943,2053.411],[1497.69,2053.915],[1497.434,2054.422],[1497.16,2054.919],[1496.852,2055.401],[1496.522,2055.885],[1496.215,2056.393],[1495.942,2056.909],[1495.668,2057.408],[1495.372,2057.891],[1495.078,2058.387],[1494.836,2058.91],[1494.635,2059.429],[1494.424,2059.928],[1494.185,2060.423],[1493.933,2060.925],[1493.66,2061.42],[1493.353,2061.9],[1493.024,2062.382],[1492.719,2062.886],[1492.451,2063.398],[1492.196,2063.904],[1491.944,2064.409],[1491.69,2064.915],[1491.434,2065.422],[1491.161,2065.918],[1490.853,2066.399],[1490.524,2066.882],[1490.219,2067.387],[1489.948,2067.901],[1489.682,2068.407],[1489.403,2068.903],[1489.087,2069.374],[1488.714,2069.832],[1488.328,2070.33],[1487.988,2070.866],[1487.678,2071.393],[1487.354,2071.896],[1487.013,2072.394],[1486.682,2072.902],[1486.35,2073.404],[1486.003,2073.906],[1485.658,2074.419],[1485.289,2074.915],[1484.876,2075.39],[1484.443,2075.87],[1484.034,2076.381],[1483.664,2076.911],[1483.281,2077.422],[1482.851,2077.911],[1482.388,2078.389],[1481.916,2078.866],[1481.457,2079.357],[1481.039,2079.876],[1480.665,2080.41],[1480.28,2080.924],[1479.845,2081.416],[1479.373,2081.903],[1478.883,2082.395],[1478.388,2082.89],[1477.89,2083.388],[1477.395,2083.883],[1476.904,2084.374],[1476.422,2084.86],[1475.959,2085.354],[1475.541,2085.873],[1475.171,2086.402],[1474.794,2086.906],[1474.374,2087.371],[1473.912,2087.79],[1473.417,2088.159],[1472.904,2088.504],[1472.4,2088.852],[1471.893,2089.189],[1471.378,2089.535],[1470.879,2089.918],[1470.4,2090.306],[1469.911,2090.664],[1469.409,2091.002],[1468.919,2091.34],[1468.438,2091.649],[1467.953,2091.907],[1467.463,2092.099],[1466.963,2092.227],[1466.449,2092.334],[1465.939,2092.464],[1465.454,2092.608],[1464.976,2092.71],[1464.491,2092.756],[1464.0,2092.766],[1463.509,2092.756],[1463.025,2092.71],[1462.549,2092.609],[1462.064,2092.467],[1461.549,2092.348],[1461.023,2092.286],[1460.514,2092.258],[1460.024,2092.209],[1459.544,2092.106],[1459.062,2091.953],[1458.565,2091.791],[1458.067,2091.63],[1457.572,2091.459],[1457.068,2091.292],[1456.567,2091.13],[1456.07,2090.958],[1455.563,2090.791],[1455.062,2090.624],[1454.578,2090.426],[1454.094,2090.198],[1453.59,2089.979],[1453.071,2089.795],[1452.565,2089.625],[1452.079,2089.427],[1451.595,2089.199],[1451.092,2088.979],[1450.576,2088.797],[1450.07,2088.631],[1449.571,2088.458],[1449.063,2088.29],[1448.56,2088.123],[1448.072,2087.923],[1447.588,2087.69],[1447.102,2087.449],[1446.619,2087.208],[1446.129,2086.974],[1445.609,2086.755],[1445.03,2086.608],[1444.448,2086.617],[1443.948,2086.726],[1443.485,2086.769],[1443.011,2086.655],[1442.533,2086.424],[1442.053,2086.135],[1441.582,2085.794],[1441.111,2085.41],[1440.613,2085.027],[1440.098,2084.671],[1439.602,2084.308],[1439.119,2083.916],[1438.616,2083.53],[1438.101,2083.174],[1437.609,2082.814],[1437.137,2082.431],[1436.65,2082.058],[1436.136,2081.739],[1435.608,2081.489],[1435.081,2081.299],[1434.572,2081.132],[1434.074,2080.959],[1433.57,2080.793],[1433.071,2080.633],[1432.571,2080.47],[1432.057,2080.335],[1431.546,2080.23],[1431.055,2080.111],[1430.564,2079.965],[1430.054,2079.834],[1429.544,2079.729],[1429.052,2079.61],[1428.566,2079.454],[1428.068,2079.292],[1427.57,2079.132],[1427.071,2078.97],[1426.557,2078.835],[1426.046,2078.73],[1425.555,2078.611],[1425.064,2078.465],[1424.555,2078.334],[1424.046,2078.229],[1423.554,2078.111],[1423.063,2077.965],[1422.553,2077.834],[1422.041,2077.728],[1421.548,2077.604],[1421.075,2077.424],[1420.599,2077.202],[1420.095,2076.994],[1419.561,2076.853],[1419.025,2076.789],[1418.506,2076.771],[1418.001,2076.769],[1417.5,2076.769],[1417.0,2076.769],[1416.5,2076.769],[1416.0,2076.769],[1415.5,2076.769],[1415.0,2076.769],[1414.5,2076.769],[1414.0,2076.769],[1413.499,2076.769],[1412.994,2076.771],[1412.477,2076.788],[1411.946,2076.849],[1411.424,2076.973],[1410.924,2077.135],[1410.42,2077.298],[1409.903,2077.482],[1409.396,2077.705],[1408.901,2077.948],[1408.408,2078.194],[1407.914,2078.445],[1407.418,2078.717],[1406.943,2079.053],[1406.526,2079.469],[1406.174,2079.929],[1405.846,2080.396],[1405.523,2080.873],[1405.228,2081.377],[1404.986,2081.898],[1404.798,2082.42],[1404.632,2082.928],[1404.458,2083.429],[1404.291,2083.935],[1404.124,2084.436],[1403.927,2084.921],[1403.699,2085.404],[1403.48,2085.907],[1403.297,2086.423],[1403.131,2086.928],[1402.959,2087.427],[1402.793,2087.93],[1402.631,2088.43],[1402.459,2088.926],[1402.294,2089.428],[1402.134,2089.925],[1401.974,2090.424],[1401.849,2090.947],[1401.788,2091.478],[1401.771,2091.994],[1401.768,2092.497],[1401.756,2092.99],[1401.71,2093.475],[1401.609,2093.95],[1401.469,2094.432],[1401.349,2094.947],[1401.288,2095.478],[1401.271,2095.995],[1401.269,2096.5],[1401.269,2097.0],[1401.269,2097.5],[1401.269,2098.0],[1401.269,2098.5],[1401.268,2098.998],[1401.256,2099.49],[1401.21,2099.975],[1401.109,2100.45],[1400.968,2100.932],[1400.849,2101.447],[1400.788,2101.977],[1400.771,2102.494],[1400.768,2102.996],[1400.756,2103.486],[1400.713,2103.966],[1400.632,2104.453],[1400.554,2104.976],[1400.554,2105.524],[1400.632,2106.047],[1400.713,2106.535],[1400.758,2107.02],[1400.787,2107.526],[1400.848,2108.051],[1400.968,2108.566],[1401.109,2109.05],[1401.21,2109.526],[1401.256,2110.01],[1401.27,2110.507],[1401.288,2111.022],[1401.348,2111.55],[1401.468,2112.066],[1401.609,2112.55],[1401.71,2113.027],[1401.758,2113.515],[1401.786,2114.023],[1401.848,2114.55],[1401.967,2115.065],[1402.109,2115.55],[1402.21,2116.025],[1402.256,2116.51],[1402.268,2117.003],[1402.271,2117.505],[1402.288,2118.022],[1402.348,2118.551],[1402.468,2119.066],[1402.609,2119.55],[1402.71,2120.025],[1402.756,2120.51],[1402.768,2121.002],[1402.769,2121.501],[1402.771,2122.005],[1402.788,2122.522],[1402.848,2123.051],[1402.968,2123.566],[1403.109,2124.05],[1403.21,2124.526],[1403.256,2125.01],[1403.27,2125.507],[1403.288,2126.022],[1403.348,2126.55],[1403.468,2127.066],[1403.609,2127.55],[1403.71,2128.027],[1403.758,2128.515],[1403.786,2129.023],[1403.848,2129.55],[1403.968,2130.066],[1404.109,2130.551],[1404.212,2131.031],[1404.274,2131.53],[1404.346,2132.05],[1404.467,2132.563],[1404.609,2133.048],[1404.71,2133.525],[1404.756,2134.009],[1404.768,2134.502],[1404.769,2135.0],[1404.769,2135.501],[1404.771,2136.005],[1404.788,2136.522],[1404.848,2137.051],[1404.968,2137.568],[1405.112,2138.057],[1405.23,2138.547],[1405.335,2139.055],[1405.466,2139.565],[1405.612,2140.055],[1405.73,2140.546],[1405.834,2141.054],[1405.965,2141.562],[1406.108,2142.047],[1406.21,2142.525],[1406.256,2143.01],[1406.27,2143.507],[1406.288,2144.022],[1406.348,2144.551],[1406.469,2145.069],[1406.613,2145.558],[1406.73,2146.048],[1406.836,2146.559],[1406.974,2147.079],[1407.148,2147.589],[1407.348,2148.111],[1407.613,2148.645],[1407.972,2149.148],[1408.393,2149.605],[1408.851,2150.027],[1409.356,2150.387],[1409.889,2150.652],[1410.408,2150.85],[1410.918,2151.023],[1411.444,2151.15],[1411.977,2151.212],[1412.495,2151.229],[1413.0,2151.231],[1413.505,2151.229],[1414.025,2151.211],[1414.562,2151.146],[1415.1,2151.003],[1415.613,2150.79],[1416.106,2150.548],[1416.603,2150.301],[1417.109,2150.045],[1417.63,2149.768],[1418.154,2149.434],[1418.659,2149.029],[1419.143,2148.575],[1419.622,2148.1],[1420.102,2147.62],[1420.58,2147.138],[1421.042,2146.645],[1421.46,2146.125],[1421.833,2145.593],[1422.215,2145.082],[1422.64,2144.6],[1423.098,2144.142],[1423.576,2143.719],[1424.076,2143.346],[1424.586,2143.002],[1425.079,2142.662],[1425.559,2142.355],[1426.04,2142.106],[1426.524,2141.929],[1427.009,2141.833],[1427.501,2141.841],[1427.994,2141.985],[1428.469,2142.272],[1428.924,2142.663],[1429.368,2143.108],[1429.788,2143.585],[1430.167,2144.093],[1430.538,2144.623],[1430.953,2145.14],[1431.406,2145.625],[1431.86,2146.098],[1432.285,2146.582],[1432.666,2147.092],[1433.038,2147.623],[1433.453,2148.139],[1433.906,2148.625],[1434.36,2149.098],[1434.785,2149.582],[1435.167,2150.092],[1435.539,2150.624],[1435.957,2151.143],[1436.416,2151.634],[1436.888,2152.111],[1437.351,2152.589],[1437.781,2153.078],[1438.166,2153.591],[1438.539,2154.124],[1438.958,2154.645],[1439.42,2155.138],[1439.898,2155.62],[1440.379,2156.102],[1440.847,2156.585],[1441.28,2157.077],[1441.665,2157.59],[1442.039,2158.124],[1442.457,2158.643],[1442.916,2159.134],[1443.388,2159.611],[1443.851,2160.089],[1444.281,2160.578],[1444.666,2161.091],[1445.039,2161.624],[1445.457,2162.143],[1445.916,2162.634],[1446.388,2163.111],[1446.851,2163.589],[1447.281,2164.078],[1447.666,2164.591],[1448.039,2165.124],[1448.458,2165.645],[1448.92,2166.138],[1449.398,2166.62],[1449.878,2167.102],[1450.347,2167.585],[1450.778,2168.074],[1451.159,2168.582],[1451.522,2169.104],[1451.923,2169.602],[1452.369,2170.052],[1452.852,2170.442],[1453.362,2170.759],[1453.894,2171.0],[1454.433,2171.159],[1454.956,2171.271],[1455.452,2171.396],[1455.929,2171.578],[1456.409,2171.803],[1456.909,2172.021],[1457.423,2172.203],[1457.928,2172.369],[1458.427,2172.541],[1458.932,2172.708],[1459.435,2172.871],[1459.937,2173.05],[1460.447,2173.233],[1460.951,2173.444],[1461.428,2173.735],[1461.894,2174.097],[1462.383,2174.47],[1462.894,2174.812],[1463.399,2175.147],[1463.901,2175.494],[1464.409,2175.835],[1464.9,2176.193],[1465.379,2176.582],[1465.874,2176.964],[1466.379,2177.311],[1466.866,2177.647],[1467.335,2177.99],[1467.774,2178.345],[1468.171,2178.738],[1468.546,2179.176],[1468.928,2179.638],[1469.311,2180.105],[1469.665,2180.59],[1470.002,2181.092],[1470.339,2181.581],[1470.649,2182.061],[1470.905,2182.542],[1471.094,2183.026],[1471.201,2183.511],[1471.233,2183.999],[1471.203,2184.482],[1471.107,2184.957],[1470.964,2185.44],[1470.834,2185.948],[1470.728,2186.461],[1470.602,2186.956],[1470.417,2187.437],[1470.187,2187.92],[1469.942,2188.412],[1469.693,2188.909],[1469.443,2189.411],[1469.19,2189.916],[1468.933,2190.422],[1468.656,2190.916],[1468.343,2191.395],[1468.016,2191.884],[1467.714,2192.395],[1467.44,2192.912],[1467.158,2193.412],[1466.844,2193.894],[1466.517,2194.383],[1466.214,2194.895],[1465.94,2195.414],[1465.66,2195.919],[1465.346,2196.408],[1465.01,2196.897],[1464.681,2197.394],[1464.351,2197.884],[1464.019,2198.379],[1463.715,2198.892],[1463.442,2199.409],[1463.168,2199.908],[1462.872,2200.391],[1462.578,2200.886],[1462.337,2201.409],[1462.137,2201.924],[1461.931,2202.414],[1461.703,2202.9],[1461.492,2203.408],[1461.339,2203.936],[1461.23,2204.453],[1461.11,2204.947],[1460.954,2205.435],[1460.791,2205.933],[1460.63,2206.432],[1460.458,2206.93],[1460.291,2207.436],[1460.124,2207.937],[1459.927,2208.421],[1459.699,2208.904],[1459.48,2209.407],[1459.297,2209.923],[1459.131,2210.428],[1458.959,2210.927],[1458.793,2211.43],[1458.631,2211.931],[1458.459,2212.428],[1458.292,2212.932],[1458.129,2213.435],[1457.95,2213.937],[1457.767,2214.447],[1457.556,2214.951],[1457.263,2215.43],[1456.899,2215.899],[1456.521,2216.394],[1456.164,2216.911],[1455.791,2217.411],[1455.377,2217.889],[1454.943,2218.369],[1454.535,2218.88],[1454.168,2219.406],[1453.793,2219.91],[1453.378,2220.388],[1452.944,2220.868],[1452.538,2221.376],[1452.175,2221.897],[1451.809,2222.396],[1451.415,2222.882],[1451.026,2223.388],[1450.665,2223.909],[1450.292,2224.411],[1449.878,2224.888],[1449.444,2225.368],[1449.038,2225.876],[1448.675,2226.397],[1448.309,2226.896],[1447.915,2227.382],[1447.526,2227.888],[1447.165,2228.409],[1446.792,2228.911],[1446.378,2229.388],[1445.944,2229.868],[1445.538,2230.376],[1445.175,2230.897],[1444.809,2231.396],[1444.415,2231.882],[1444.026,2232.388],[1443.665,2232.909],[1443.292,2233.411],[1442.878,2233.888],[1442.443,2234.369],[1442.035,2234.88],[1441.668,2235.406],[1441.293,2235.91],[1440.878,2236.388],[1440.444,2236.868],[1440.038,2237.376],[1439.675,2237.897],[1439.309,2238.396],[1438.915,2238.882],[1438.526,2239.388],[1438.165,2239.909],[1437.792,2240.411],[1437.378,2240.888],[1436.944,2241.368],[1436.538,2241.876],[1436.175,2242.397],[1435.809,2242.896],[1435.415,2243.382],[1435.027,2243.887],[1434.668,2244.405],[1434.298,2244.902],[1433.888,2245.355],[1433.44,2245.749],[1432.958,2246.052],[1432.452,2246.265],[1431.948,2246.444],[1431.46,2246.604],[1430.978,2246.709],[1430.491,2246.756],[1429.998,2246.768],[1429.5,2246.769],[1429.0,2246.769],[1428.5,2246.769],[1428.0,2246.769],[1427.5,2246.769],[1427.0,2246.769],[1426.495,2246.771],[1425.978,2246.788],[1425.449,2246.848],[1424.934,2246.968],[1424.45,2247.109],[1423.975,2247.21],[1423.49,2247.256],[1422.998,2247.268],[1422.5,2247.269],[1422.0,2247.269],[1421.5,2247.269],[1421.0,2247.269],[1420.5,2247.269],[1420.0,2247.269],[1419.5,2247.269],[1419.0,2247.269],[1418.5,2247.269],[1417.995,2247.271],[1417.478,2247.288],[1416.949,2247.348],[1416.434,2247.468],[1415.95,2247.609],[1415.475,2247.71],[1414.99,2247.756],[1414.498,2247.768],[1414.0,2247.769],[1413.5,2247.769],[1413.0,2247.769],[1412.5,2247.769],[1412.0,2247.769],[1411.5,2247.769],[1411.0,2247.769],[1410.5,2247.769],[1410.0,2247.769],[1409.495,2247.771],[1408.978,2247.788],[1408.449,2247.848],[1407.934,2247.968],[1407.45,2248.109],[1406.975,2248.21],[1406.49,2248.256],[1405.998,2248.268],[1405.5,2248.269],[1405.0,2248.269],[1404.5,2248.269],[1404.0,2248.269],[1403.5,2248.269],[1403.0,2248.269],[1402.5,2248.269],[1402.0,2248.269],[1401.495,2248.271],[1400.978,2248.288],[1400.449,2248.348],[1399.934,2248.468],[1399.45,2248.609],[1398.975,2248.71],[1398.49,2248.756],[1397.998,2248.768],[1397.5,2248.769],[1397.0,2248.769],[1396.5,2248.769],[1396.0,2248.769],[1395.5,2248.769],[1395.0,2248.769],[1394.5,2248.769],[1394.0,2248.769],[1393.5,2248.769],[1392.995,2248.771],[1392.478,2248.788],[1391.949,2248.848],[1391.434,2248.968],[1390.95,2249.109],[1390.475,2249.21],[1389.99,2249.256],[1389.498,2249.268],[1389.0,2249.269],[1388.5,2249.269],[1388.0,2249.269],[1387.5,2249.269],[1387.0,2249.269],[1386.5,2249.269],[1386.0,2249.269],[1385.5,2249.269],[1385.0,2249.269],[1384.495,2249.271],[1383.978,2249.288],[1383.449,2249.348],[1382.934,2249.468],[1382.45,2249.609],[1381.975,2249.71],[1381.49,2249.756],[1380.998,2249.768],[1380.5,2249.769],[1380.0,2249.769],[1379.5,2249.769],[1379.0,2249.769],[1378.5,2249.769],[1378.0,2249.769],[1377.5,2249.769],[1377.0,2249.769],[1376.5,2249.769],[1375.995,2249.771],[1375.478,2249.788],[1374.949,2249.848],[1374.434,2249.968],[1373.95,2250.109],[1373.475,2250.21],[1372.99,2250.256],[1372.498,2250.268],[1372.0,2250.269],[1371.498,2250.271],[1370.982,2250.29],[1370.448,2250.364],[1369.918,2250.536],[1369.414,2250.833],[1368.994,2251.318],[1368.817,2252.0],[1368.994,2252.682],[1369.414,2253.167],[1369.918,2253.464],[1370.448,2253.636],[1370.982,2253.71],[1371.498,2253.729],[1372.001,2253.731],[1372.505,2253.729],[1373.022,2253.712],[1373.551,2253.652],[1374.066,2253.532],[1374.55,2253.391],[1375.025,2253.29],[1375.51,2253.244],[1376.002,2253.232],[1376.5,2253.231],[1377.0,2253.231],[1377.5,2253.231],[1378.0,2253.231],[1378.5,2253.231],[1379.0,2253.231],[1379.5,2253.231],[1380.0,2253.231],[1380.5,2253.231],[1381.005,2253.229],[1381.522,2253.212],[1382.051,2253.152],[1382.566,2253.032],[1383.05,2252.891],[1383.525,2252.79],[1384.01,2252.744],[1384.502,2252.732],[1385.0,2252.731],[1385.5,2252.731],[1386.0,2252.731],[1386.5,2252.731],[1387.0,2252.731],[1387.5,2252.731],[1388.0,2252.731],[1388.5,2252.731],[1389.0,2252.731],[1389.505,2252.729],[1390.022,2252.712],[1390.551,2252.652],[1391.066,2252.532],[1391.55,2252.391],[1392.025,2252.29],[1392.51,2252.244],[1393.002,2252.232],[1393.5,2252.231],[1394.0,2252.231],[1394.5,2252.231],[1395.0,2252.231],[1395.5,2252.231],[1396.0,2252.231],[1396.5,2252.231],[1397.0,2252.231],[1397.505,2252.229],[1398.022,2252.212],[1398.551,2252.152],[1399.066,2252.032],[1399.55,2251.891],[1400.025,2251.79],[1400.51,2251.744],[1401.002,2251.732],[1401.5,2251.731],[1402.0,2251.731],[1402.5,2251.731],[1403.0,2251.731],[1403.5,2251.731],[1404.0,2251.731],[1404.5,2251.731],[1405.0,2251.731],[1405.5,2251.731],[1406.005,2251.729],[1406.522,2251.712],[1407.051,2251.652],[1407.566,2251.532],[1408.05,2251.391],[1408.525,2251.29],[1409.01,2251.244],[1409.502,2251.232],[1410.0,2251.231],[1410.5,2251.231],[1411.0,2251.231],[1411.5,2251.231],[1412.0,2251.231],[1412.5,2251.231],[1413.0,2251.231],[1413.5,2251.231],[1414.0,2251.231],[1414.505,2251.229],[1415.022,2251.212],[1415.551,2251.152],[1416.066,2251.032],[1416.55,2250.891],[1417.025,2250.79],[1417.51,2250.744],[1418.002,2250.732],[1418.5,2250.731],[1419.0,2250.731],[1419.5,2250.731],[1420.0,2250.731],[1420.5,2250.731],[1421.0,2250.731],[1421.5,2250.731],[1422.0,2250.731],[1422.5,2250.731],[1423.005,2250.729],[1423.522,2250.712],[1424.051,2250.652],[1424.566,2250.532],[1425.05,2250.391],[1425.525,2250.29],[1426.01,2250.244],[1426.502,2250.232],[1427.0,2250.231],[1427.5,2250.231],[1428.0,2250.231],[1428.5,2250.231],[1429.0,2250.231],[1429.505,2250.229],[1430.022,2250.212],[1430.551,2250.152],[1431.066,2250.032],[1431.551,2249.891],[1432.027,2249.79],[1432.515,2249.742],[1433.027,2249.713],[1433.564,2249.645],[1434.111,2249.496],[1434.642,2249.257],[1435.15,2248.94],[1435.63,2248.553],[1436.076,2248.103],[1436.477,2247.605],[1436.837,2247.088],[1437.209,2246.588],[1437.623,2246.111],[1438.057,2245.631],[1438.465,2245.12],[1438.832,2244.594],[1439.207,2244.09],[1439.622,2243.612],[1440.056,2243.132],[1440.462,2242.624],[1440.825,2242.103],[1441.191,2241.604],[1441.585,2241.118],[1441.974,2240.612],[1442.335,2240.091],[1442.708,2239.589],[1443.122,2239.112],[1443.556,2238.632],[1443.962,2238.124],[1444.325,2237.603],[1444.691,2237.104],[1445.085,2236.618],[1445.474,2236.112],[1445.835,2235.591],[1446.208,2235.089],[1446.622,2234.612],[1447.056,2234.132],[1447.462,2233.624],[1447.825,2233.103],[1448.191,2232.604],[1448.585,2232.118],[1448.974,2231.612],[1449.335,2231.091],[1449.708,2230.589],[1450.122,2230.112],[1450.557,2229.631],[1450.965,2229.12],[1451.332,2228.594],[1451.707,2228.09],[1452.122,2227.612],[1452.556,2227.132],[1452.962,2226.624],[1453.325,2226.103],[1453.691,2225.604],[1454.085,2225.118],[1454.474,2224.612],[1454.835,2224.091],[1455.208,2223.589],[1455.622,2223.112],[1456.056,2222.632],[1456.462,2222.124],[1456.825,2221.603],[1457.191,2221.104],[1457.585,2220.618],[1457.974,2220.112],[1458.334,2219.591],[1458.706,2219.091],[1459.118,2218.617],[1459.544,2218.145],[1459.938,2217.65],[1460.267,2217.132],[1460.542,2216.616],[1460.792,2216.111],[1461.018,2215.598],[1461.203,2215.079],[1461.368,2214.572],[1461.541,2214.074],[1461.707,2213.57],[1461.869,2213.069],[1462.041,2212.573],[1462.207,2212.069],[1462.37,2211.568],[1462.542,2211.07],[1462.709,2210.564],[1462.876,2210.063],[1463.073,2209.579],[1463.301,2209.096],[1463.52,2208.592],[1463.704,2208.076],[1463.87,2207.569],[1464.048,2207.067],[1464.23,2206.561],[1464.432,2206.066],[1464.696,2205.593],[1464.999,2205.113],[1465.287,2204.611],[1465.55,2204.102],[1465.803,2203.599],[1466.051,2203.101],[1466.296,2202.604],[1466.52,2202.093],[1466.705,2201.571],[1466.877,2201.061],[1467.079,2200.567],[1467.316,2200.074],[1467.569,2199.572],[1467.843,2199.076],[1468.155,2198.59],[1468.49,2198.103],[1468.819,2197.606],[1469.149,2197.115],[1469.481,2196.62],[1469.785,2196.107],[1470.06,2195.588],[1470.341,2195.089],[1470.655,2194.608],[1470.981,2194.121],[1471.281,2193.615],[1471.549,2193.103],[1471.803,2192.6],[1472.051,2192.101],[1472.296,2191.603],[1472.52,2191.092],[1472.705,2190.572],[1472.876,2190.063],[1473.076,2189.573],[1473.31,2189.088],[1473.552,2188.598],[1473.795,2188.105],[1474.018,2187.597],[1474.202,2187.081],[1474.365,2186.578],[1474.526,2186.077],[1474.651,2185.554],[1474.712,2185.023],[1474.729,2184.505],[1474.729,2183.995],[1474.714,2183.478],[1474.664,2182.95],[1474.577,2182.428],[1474.466,2181.905],[1474.304,2181.369],[1474.068,2180.848],[1473.79,2180.349],[1473.494,2179.836],[1473.157,2179.309],[1472.764,2178.81],[1472.363,2178.339],[1471.966,2177.851],[1471.541,2177.35],[1471.079,2176.862],[1470.602,2176.38],[1470.121,2175.899],[1469.64,2175.422],[1469.15,2174.963],[1468.637,2174.549],[1468.113,2174.194],[1467.603,2173.854],[1467.099,2173.507],[1466.591,2173.165],[1466.101,2172.807],[1465.621,2172.418],[1465.124,2172.036],[1464.613,2171.693],[1464.115,2171.363],[1463.625,2171.028],[1463.119,2170.723],[1462.611,2170.456],[1462.109,2170.207],[1461.597,2169.982],[1461.078,2169.797],[1460.571,2169.631],[1460.071,2169.458],[1459.564,2169.291],[1459.063,2169.124],[1458.577,2168.926],[1458.09,2168.696],[1457.582,2168.47],[1457.06,2168.271],[1456.551,2168.057],[1456.071,2167.764],[1455.601,2167.399],[1455.105,2167.02],[1454.583,2166.66],[1454.074,2166.278],[1453.583,2165.845],[1453.097,2165.373],[1452.605,2164.883],[1452.11,2164.388],[1451.612,2163.89],[1451.117,2163.395],[1450.627,2162.903],[1450.155,2162.416],[1449.72,2161.924],[1449.335,2161.41],[1448.961,2160.876],[1448.542,2160.355],[1448.08,2159.862],[1447.602,2159.38],[1447.121,2158.898],[1446.653,2158.415],[1446.22,2157.923],[1445.835,2157.41],[1445.461,2156.876],[1445.043,2156.357],[1444.584,2155.866],[1444.112,2155.389],[1443.649,2154.911],[1443.219,2154.422],[1442.834,2153.909],[1442.461,2153.376],[1442.043,2152.857],[1441.584,2152.366],[1441.112,2151.889],[1440.649,2151.411],[1440.219,2150.922],[1439.835,2150.41],[1439.462,2149.877],[1439.047,2149.361],[1438.594,2148.875],[1438.14,2148.402],[1437.715,2147.919],[1437.335,2147.41],[1436.965,2146.881],[1436.557,2146.369],[1436.122,2145.888],[1435.707,2145.41],[1435.332,2144.906],[1434.965,2144.38],[1434.557,2143.869],[1434.122,2143.388],[1433.707,2142.909],[1433.331,2142.404],[1432.96,2141.875],[1432.543,2141.357],[1432.086,2140.868],[1431.617,2140.395],[1431.149,2139.931],[1430.67,2139.492],[1430.155,2139.121],[1429.616,2138.851],[1429.094,2138.65],[1428.583,2138.477],[1428.056,2138.35],[1427.519,2138.29],[1426.982,2138.289],[1426.449,2138.337],[1425.928,2138.423],[1425.405,2138.534],[1424.869,2138.696],[1424.347,2138.933],[1423.843,2139.214],[1423.32,2139.523],[1422.781,2139.899],[1422.282,2140.37],[1421.828,2140.882],[1421.37,2141.39],[1420.886,2141.89],[1420.389,2142.389],[1419.891,2142.887],[1419.395,2143.383],[1418.906,2143.872],[1418.428,2144.353],[1417.975,2144.83],[1417.565,2145.303],[1417.186,2145.743],[1416.794,2146.117],[1416.36,2146.423],[1415.892,2146.69],[1415.408,2146.943],[1414.921,2147.186],[1414.442,2147.416],[1413.967,2147.597],[1413.487,2147.702],[1413.001,2147.733],[1412.514,2147.701],[1412.033,2147.595],[1411.564,2147.402],[1411.115,2147.132],[1410.71,2146.79],[1410.368,2146.384],[1410.097,2145.935],[1409.904,2145.464],[1409.792,2144.98],[1409.744,2144.491],[1409.732,2143.997],[1409.729,2143.495],[1409.712,2142.978],[1409.652,2142.449],[1409.532,2141.934],[1409.391,2141.45],[1409.29,2140.974],[1409.244,2140.49],[1409.23,2139.993],[1409.212,2139.478],[1409.152,2138.95],[1409.032,2138.434],[1408.891,2137.95],[1408.79,2137.474],[1408.742,2136.985],[1408.714,2136.477],[1408.652,2135.951],[1408.533,2135.436],[1408.391,2134.951],[1408.29,2134.474],[1408.242,2133.985],[1408.214,2133.477],[1408.152,2132.95],[1408.032,2132.434],[1407.891,2131.949],[1407.788,2131.469],[1407.726,2130.97],[1407.654,2130.45],[1407.533,2129.936],[1407.391,2129.45],[1407.288,2128.969],[1407.226,2128.47],[1407.154,2127.95],[1407.033,2127.436],[1406.891,2126.951],[1406.79,2126.475],[1406.744,2125.99],[1406.73,2125.493],[1406.712,2124.978],[1406.652,2124.45],[1406.533,2123.934],[1406.391,2123.45],[1406.29,2122.975],[1406.244,2122.49],[1406.232,2121.997],[1406.229,2121.495],[1406.212,2120.978],[1406.152,2120.449],[1406.032,2119.934],[1405.891,2119.45],[1405.79,2118.975],[1405.744,2118.49],[1405.732,2117.998],[1405.731,2117.499],[1405.729,2116.995],[1405.712,2116.478],[1405.652,2115.949],[1405.532,2115.434],[1405.391,2114.949],[1405.29,2114.473],[1405.242,2113.985],[1405.214,2113.477],[1405.152,2112.95],[1405.033,2112.435],[1404.891,2111.95],[1404.79,2111.474],[1404.744,2110.99],[1404.73,2110.493],[1404.712,2109.978],[1404.652,2109.45],[1404.532,2108.934],[1404.391,2108.45],[1404.29,2107.973],[1404.242,2107.485],[1404.214,2106.977],[1404.152,2106.45],[1404.033,2105.935],[1403.891,2105.45],[1403.79,2104.975],[1403.744,2104.49],[1403.732,2103.998],[1403.731,2103.5],[1403.731,2103.0],[1403.731,2102.5],[1403.731,2102.0],[1403.731,2101.5],[1403.731,2101.0],[1403.731,2100.5],[1403.731,2100.0],[1403.731,2099.5],[1403.731,2099.0],[1403.732,2098.502],[1403.744,2098.01],[1403.79,2097.525],[1403.891,2097.05],[1404.032,2096.567],[1404.152,2096.052],[1404.214,2095.524],[1404.242,2095.015],[1404.291,2094.525],[1404.394,2094.044],[1404.543,2093.56],[1404.7,2093.063],[1404.864,2092.569],[1405.04,2092.073],[1405.207,2091.569],[1405.369,2091.069],[1405.541,2090.573],[1405.707,2090.069],[1405.869,2089.569],[1406.041,2089.073],[1406.207,2088.569],[1406.37,2088.068],[1406.542,2087.57],[1406.709,2087.064],[1406.877,2086.562],[1407.076,2086.076],[1407.314,2085.602],[1407.577,2085.14],[1407.877,2084.711],[1408.242,2084.332],[1408.666,2083.989],[1409.118,2083.659],[1409.58,2083.349],[1410.058,2083.087],[1410.552,2082.881],[1411.057,2082.712],[1411.559,2082.548],[1412.045,2082.394],[1412.528,2082.288],[1413.029,2082.226],[1413.549,2082.154],[1414.063,2082.033],[1414.548,2081.891],[1415.025,2081.79],[1415.509,2081.744],[1416.002,2081.732],[1416.5,2081.731],[1417.0,2081.731],[1417.5,2081.731],[1418.0,2081.731],[1418.498,2081.732],[1418.991,2081.744],[1419.476,2081.791],[1419.954,2081.892],[1420.439,2082.036],[1420.947,2082.166],[1421.456,2082.271],[1421.948,2082.391],[1422.435,2082.546],[1422.934,2082.709],[1423.433,2082.87],[1423.928,2083.041],[1424.432,2083.208],[1424.933,2083.37],[1425.43,2083.542],[1425.937,2083.709],[1426.438,2083.876],[1426.922,2084.073],[1427.405,2084.301],[1427.908,2084.521],[1428.424,2084.703],[1428.929,2084.869],[1429.427,2085.041],[1429.932,2085.208],[1430.432,2085.37],[1430.93,2085.542],[1431.437,2085.709],[1431.938,2085.876],[1432.422,2086.073],[1432.905,2086.301],[1433.408,2086.521],[1433.924,2086.703],[1434.43,2086.869],[1434.929,2087.042],[1435.437,2087.209],[1435.938,2087.376],[1436.422,2087.574],[1436.906,2087.802],[1437.41,2088.021],[1437.929,2088.205],[1438.435,2088.375],[1438.922,2088.573],[1439.407,2088.802],[1439.912,2089.022],[1440.429,2089.206],[1440.937,2089.376],[1441.428,2089.577],[1441.916,2089.811],[1442.411,2090.057],[1442.908,2090.306],[1443.408,2090.556],[1443.908,2090.806],[1444.408,2091.056],[1444.908,2091.306],[1445.408,2091.556],[1445.907,2091.806],[1446.407,2092.055],[1446.904,2092.304],[1447.4,2092.551],[1447.895,2092.795],[1448.403,2093.019],[1448.921,2093.202],[1449.426,2093.367],[1449.928,2093.529],[1450.443,2093.665],[1450.954,2093.77],[1451.445,2093.889],[1451.936,2094.035],[1452.446,2094.166],[1452.956,2094.271],[1453.448,2094.39],[1453.934,2094.546],[1454.432,2094.708],[1454.93,2094.868],[1455.429,2095.03],[1455.943,2095.165],[1456.454,2095.27],[1456.945,2095.389],[1457.436,2095.535],[1457.945,2095.666],[1458.453,2095.77],[1458.943,2095.888],[1459.432,2096.032],[1459.949,2096.152],[1460.478,2096.212],[1460.995,2096.229],[1461.499,2096.231],[1462.0,2096.231],[1462.5,2096.231],[1463.0,2096.231],[1463.5,2096.231],[1464.0,2096.231],[1464.505,2096.229],[1465.022,2096.212],[1465.552,2096.152],[1466.069,2096.031],[1466.558,2095.887],[1467.047,2095.77],[1467.558,2095.664],[1468.074,2095.529],[1468.576,2095.366],[1469.084,2095.201],[1469.606,2095.012],[1470.129,2094.768],[1470.633,2094.466],[1471.119,2094.134],[1471.614,2093.806],[1472.125,2093.463],[1472.623,2093.08],[1473.106,2092.689],[1473.605,2092.324],[1474.13,2091.957],[1474.647,2091.54],[1475.14,2091.078],[1475.626,2090.596],[1476.117,2090.105],[1476.613,2089.609],[1477.112,2089.111],[1477.611,2088.611],[1478.109,2088.113],[1478.605,2087.617],[1479.096,2087.126],[1479.578,2086.64],[1480.041,2086.145],[1480.461,2085.624],[1480.835,2085.09],[1481.22,2084.576],[1481.655,2084.084],[1482.127,2083.597],[1482.615,2083.107],[1483.107,2082.615],[1483.597,2082.125],[1484.078,2081.639],[1484.541,2081.145],[1484.961,2080.624],[1485.334,2080.091],[1485.719,2079.578],[1486.149,2079.089],[1486.612,2078.611],[1487.083,2078.135],[1487.542,2077.648],[1487.967,2077.148],[1488.365,2076.659],[1488.769,2076.184],[1489.166,2075.676],[1489.51,2075.136],[1489.821,2074.608],[1490.145,2074.106],[1490.484,2073.611],[1490.808,2073.112],[1491.121,2072.619],[1491.419,2072.117],[1491.663,2071.591],[1491.864,2071.072],[1492.076,2070.572],[1492.315,2070.077],[1492.567,2069.575],[1492.84,2069.08],[1493.147,2068.601],[1493.476,2068.118],[1493.781,2067.613],[1494.051,2067.099],[1494.308,2066.588],[1494.565,2066.079],[1494.839,2065.582],[1495.147,2065.101],[1495.476,2064.618],[1495.781,2064.113],[1496.052,2063.598],[1496.31,2063.085],[1496.571,2062.571],[1496.858,2062.07],[1497.198,2061.594],[1497.578,2061.125],[1497.953,2060.635],[1498.277,2060.116],[1498.556,2059.595],[1498.831,2059.093],[1499.128,2058.61],[1499.422,2058.113],[1499.664,2057.59],[1499.864,2057.072],[1500.074,2056.576],[1500.311,2056.085],[1500.556,2055.591],[1500.805,2055.096],[1501.052,2054.599],[1501.297,2054.1],[1501.517,2053.589],[1501.696,2053.069],[1501.87,2052.563],[1502.076,2052.073],[1502.311,2051.584],[1502.557,2051.089],[1502.806,2050.592],[1503.055,2050.093],[1503.306,2049.593],[1503.555,2049.093],[1503.806,2048.593],[1504.055,2048.093],[1504.306,2047.593],[1504.555,2047.093],[1504.806,2046.593],[1505.055,2046.093],[1505.305,2045.594],[1505.555,2045.094],[1505.804,2044.597],[1506.051,2044.101],[1506.296,2043.604],[1506.519,2043.094],[1506.703,2042.578],[1506.868,2042.072],[1507.041,2041.573],[1507.207,2041.07],[1507.369,2040.569],[1507.541,2040.073],[1507.707,2039.569],[1507.869,2039.069],[1508.041,2038.573],[1508.207,2038.069],[1508.369,2037.569],[1508.541,2037.073],[1508.707,2036.569],[1508.869,2036.069],[1509.041,2035.573],[1509.207,2035.069],[1509.369,2034.569],[1509.541,2034.073],[1509.707,2033.569],[1509.869,2033.069],[1510.041,2032.573],[1510.207,2032.069],[1510.369,2031.57],[1510.541,2031.074],[1510.707,2030.572],[1510.866,2030.074],[1511.027,2029.574],[1511.153,2029.053],[1511.225,2028.531],[1511.288,2028.031],[1511.391,2027.55],[1511.533,2027.064],[1511.654,2026.55],[1511.726,2026.03],[1511.788,2025.53],[1511.892,2025.049],[1512.035,2024.563],[1512.166,2024.054],[1512.27,2023.546],[1512.389,2023.055],[1512.535,2022.564],[1512.666,2022.053],[1512.772,2021.54],[1512.898,2021.044],[1513.082,2020.563],[1513.313,2020.08],[1513.558,2019.588],[1513.806,2019.092],[1514.055,2018.593],[1514.305,2018.094],[1514.555,2017.594],[1514.804,2017.096],[1515.052,2016.598],[1515.299,2016.099],[1515.527,2015.588],[1515.726,2015.068],[1515.941,2014.567],[1516.24,2014.108],[1516.628,2013.703],[1517.071,2013.363],[1517.547,2013.095],[1518.037,2012.901],[1518.537,2012.773],[1519.051,2012.666],[1519.561,2012.536],[1520.047,2012.392],[1520.525,2012.29],[1521.01,2012.244],[1521.502,2012.232],[1522.0,2012.231],[1522.5,2012.231],[1523.0,2012.231],[1523.498,2012.232],[1523.99,2012.244],[1524.475,2012.29],[1524.95,2012.391],[1525.434,2012.532],[1525.95,2012.652],[1526.478,2012.712],[1526.993,2012.73],[1527.49,2012.744],[1527.975,2012.789],[1528.456,2012.882],[1528.958,2012.999],[1529.503,2013.056],[1530.056,2012.991],[1530.582,2012.844],[1531.101,2012.658],[1531.618,2012.419],[1532.11,2012.128],[1532.587,2011.834],[1533.076,2011.567],[1533.572,2011.317],[1534.059,2011.084],[1534.543,2010.898],[1535.04,2010.772],[1535.553,2010.666],[1536.064,2010.535],[1536.555,2010.389],[1537.046,2010.27],[1537.554,2010.166],[1538.062,2010.035],[1538.547,2009.892],[1539.024,2009.79],[1539.509,2009.744],[1540.003,2009.732],[1540.505,2009.729],[1541.022,2009.712],[1541.551,2009.652],[1542.066,2009.532],[1542.55,2009.391],[1543.025,2009.29],[1543.51,2009.244],[1544.002,2009.232],[1544.5,2009.231],[1545.0,2009.231],[1545.5,2009.231],[1546.0,2009.231],[1546.5,2009.231],[1546.998,2009.232],[1547.49,2009.244],[1547.975,2009.29],[1548.45,2009.391],[1548.935,2009.533],[1549.45,2009.652],[1549.977,2009.714],[1550.485,2009.742],[1550.974,2009.79],[1551.451,2009.891],[1551.937,2010.033],[1552.451,2010.154],[1552.972,2010.226],[1553.478,2010.29],[1553.973,2010.405],[1554.465,2010.6],[1554.953,2010.873],[1555.426,2011.22],[1555.874,2011.627],[1556.281,2012.075],[1556.629,2012.551],[1556.906,2013.046],[1557.118,2013.549],[1557.289,2014.06],[1557.457,2014.569],[1557.63,2015.068],[1557.793,2015.57],[1557.962,2016.078],[1558.145,2016.583],[1558.344,2017.102],[1558.605,2017.633],[1558.961,2018.13],[1559.391,2018.571],[1559.87,2018.955],[1560.38,2019.276],[1560.896,2019.548],[1561.403,2019.804],[1561.905,2020.054],[1562.404,2020.304],[1562.9,2020.551],[1563.396,2020.796],[1563.905,2021.019],[1564.422,2021.203],[1564.928,2021.368],[1565.426,2021.541],[1565.928,2021.707],[1566.427,2021.867],[1566.928,2022.029],[1567.443,2022.165],[1567.955,2022.271],[1568.448,2022.391],[1568.935,2022.546],[1569.433,2022.709],[1569.932,2022.87],[1570.43,2023.042],[1570.937,2023.21],[1571.44,2023.377],[1571.931,2023.578],[1572.421,2023.815],[1572.912,2024.07],[1573.38,2024.362],[1573.8,2024.718],[1574.168,2025.142],[1574.524,2025.605],[1574.926,2026.057],[1575.388,2026.456],[1575.89,2026.78],[1576.4,2027.05],[1576.899,2027.302],[1577.394,2027.548],[1577.886,2027.789],[1578.401,2028.003],[1578.938,2028.148],[1579.467,2028.225],[1579.968,2028.288],[1580.448,2028.39],[1580.933,2028.532],[1581.449,2028.652],[1581.978,2028.712],[1582.495,2028.729],[1583.0,2028.731],[1583.5,2028.731],[1584.0,2028.731],[1584.5,2028.731],[1585.0,2028.731],[1585.5,2028.731],[1586.0,2028.731],[1586.5,2028.731],[1587.005,2028.729],[1587.522,2028.712],[1588.051,2028.652],[1588.566,2028.532],[1589.05,2028.391],[1589.525,2028.29],[1590.01,2028.244],[1590.502,2028.232],[1591.0,2028.231],[1591.5,2028.231],[1592.0,2028.231],[1592.5,2028.231],[1593.0,2028.231],[1593.5,2028.231],[1594.0,2028.231],[1594.5,2028.231],[1595.0,2028.231],[1595.5,2028.231],[1596.0,2028.231],[1596.5,2028.231],[1597.005,2028.229],[1597.522,2028.212],[1598.051,2028.152],[1598.566,2028.032],[1599.05,2027.891],[1599.525,2027.79],[1600.01,2027.744],[1600.502,2027.732],[1601.0,2027.731],[1601.5,2027.731],[1602.0,2027.731],[1602.5,2027.731],[1603.0,2027.731],[1603.5,2027.731],[1604.0,2027.731],[1604.505,2027.729],[1605.022,2027.712],[1605.551,2027.652],[1606.066,2027.532],[1606.55,2027.391],[1607.025,2027.29],[1607.51,2027.244],[1608.002,2027.232],[1608.5,2027.231],[1609.001,2027.231],[1609.505,2027.229],[1610.022,2027.212],[1610.551,2027.152],[1611.066,2027.032],[1611.551,2026.891],[1612.027,2026.79],[1612.515,2026.742],[1613.023,2026.714],[1613.55,2026.652],[1614.065,2026.533],[1614.55,2026.391],[1615.027,2026.29],[1615.515,2026.242],[1616.024,2026.214],[1616.551,2026.152],[1617.068,2026.032],[1617.558,2025.887],[1618.048,2025.77],[1618.559,2025.664],[1619.079,2025.526],[1619.59,2025.351],[1620.114,2025.15],[1620.654,2024.88],[1621.166,2024.511],[1621.64,2024.079],[1622.104,2023.634],[1622.584,2023.213],[1623.093,2022.833],[1623.625,2022.46],[1624.145,2022.042],[1624.638,2021.58],[1625.119,2021.103],[1625.6,2020.622],[1626.074,2020.145],[1626.525,2019.664],[1626.925,2019.167],[1627.252,2018.648],[1627.494,2018.116],[1627.644,2017.57],[1627.715,2017.022],[1627.728,2016.48],[1627.679,2015.943],[1627.564,2015.434],[1627.433,2014.971],[1627.358,2014.543],[1627.357,2014.147],[1627.427,2013.789],[1627.649,2013.527],[1628.045,2013.52],[1628.401,2013.788],[1628.666,2014.187],[1628.908,2014.639],[1629.159,2015.12],[1629.419,2015.612],[1629.684,2016.105],[1629.946,2016.602],[1630.217,2017.109],[1630.539,2017.608],[1630.935,2018.065],[1631.392,2018.461],[1631.892,2018.782],[1632.4,2019.05],[1632.898,2019.301],[1633.392,2019.546],[1633.891,2019.78],[1634.424,2019.97],[1634.994,2020.051],[1635.553,2019.992],[1636.073,2019.856],[1636.586,2019.699],[1637.112,2019.509],[1637.642,2019.257],[1638.159,2018.932],[1638.649,2018.541],[1639.118,2018.116],[1639.593,2017.705],[1640.097,2017.33],[1640.626,2016.96],[1641.146,2016.541],[1641.64,2016.078],[1642.125,2015.597],[1642.615,2015.107],[1643.107,2014.615],[1643.597,2014.127],[1644.084,2013.655],[1644.576,2013.22],[1645.09,2012.835],[1645.624,2012.461],[1646.145,2012.042],[1646.639,2011.579],[1647.124,2011.098],[1647.611,2010.611],[1648.098,2010.125],[1648.584,2009.654],[1649.076,2009.22],[1649.59,2008.835],[1650.124,2008.461],[1650.645,2008.042],[1651.139,2007.579],[1651.624,2007.098],[1652.111,2006.611],[1652.598,2006.125],[1653.084,2005.654],[1653.576,2005.22],[1654.09,2004.835],[1654.624,2004.461],[1655.145,2004.041],[1655.64,2003.578],[1656.126,2003.096],[1656.617,2002.605],[1657.113,2002.109],[1657.612,2001.611],[1658.111,2001.111],[1658.611,2000.611],[1659.111,2000.111],[1659.611,1999.611],[1660.111,1999.111],[1660.611,1998.611],[1661.111,1998.111],[1661.611,1997.611],[1662.111,1997.111],[1662.611,1996.611],[1663.111,1996.111],[1663.611,1995.611],[1664.111,1995.111],[1664.611,1994.611],[1665.111,1994.111],[1665.611,1993.611],[1666.111,1993.111],[1666.611,1992.611],[1667.111,1992.111],[1667.611,1991.611],[1668.111,1991.112],[1668.609,1990.613],[1669.105,1990.117],[1669.594,1989.628],[1670.073,1989.144],[1670.529,1988.659],[1670.933,1988.155],[1671.267,1987.63],[1671.546,1987.108],[1671.803,1986.599],[1672.054,1986.095],[1672.305,1985.594],[1672.555,1985.093],[1672.806,1984.593],[1673.055,1984.093],[1673.306,1983.593],[1673.555,1983.093],[1673.806,1982.593],[1674.055,1982.093],[1674.306,1981.592],[1674.557,1981.089],[1674.81,1980.585],[1675.066,1980.078],[1675.339,1979.582],[1675.647,1979.101],[1675.976,1978.618],[1676.281,1978.114],[1676.549,1977.602],[1676.805,1977.096],[1677.057,1976.589],[1677.312,1976.082],[1677.571,1975.57],[1677.86,1975.068],[1678.202,1974.589],[1678.586,1974.116],[1678.966,1973.621],[1679.311,1973.107],[1679.647,1972.601],[1679.994,1972.099],[1680.335,1971.59],[1680.694,1971.099],[1681.085,1970.617],[1681.471,1970.115],[1681.828,1969.599],[1682.191,1969.104],[1682.581,1968.623],[1682.963,1968.125],[1683.306,1967.614],[1683.634,1967.119],[1683.966,1966.633],[1684.268,1966.128],[1684.513,1965.606],[1684.701,1965.084],[1684.865,1964.578],[1685.027,1964.075],[1685.153,1963.553],[1685.225,1963.031],[1685.288,1962.53],[1685.392,1962.049],[1685.535,1961.563],[1685.666,1961.055],[1685.77,1960.547],[1685.887,1960.058],[1686.03,1959.57],[1686.146,1959.048],[1686.187,1958.5],[1686.145,1957.95],[1686.025,1957.423],[1685.866,1956.924],[1685.706,1956.427],[1685.541,1955.926],[1685.37,1955.432],[1685.209,1954.934],[1685.047,1954.438],[1684.894,1953.957],[1684.791,1953.479],[1684.746,1952.994],[1684.747,1952.507],[1684.802,1952.017],[1684.939,1951.528],[1685.18,1951.05],[1685.546,1950.634],[1686.018,1950.353],[1686.531,1950.193],[1687.038,1950.06],[1687.525,1949.936],[1687.998,1949.883],[1688.468,1949.934],[1688.947,1950.052],[1689.449,1950.17],[1689.953,1950.269],[1690.442,1950.377],[1690.937,1950.493],[1691.478,1950.546],[1692.05,1950.443],[1692.593,1950.154],[1693.033,1949.677],[1693.25,1949.059],[1693.18,1948.441],[1692.901,1947.925],[1692.5,1947.545],[1692.034,1947.304],[1691.554,1947.128],[1691.067,1946.963],[1690.558,1946.827],[1690.048,1946.726],[1689.56,1946.611],[1689.071,1946.467],[1688.549,1946.349],[1688.0,1946.305],[1687.453,1946.35]]
 const xyz59=[],rgb59=[],uv59=[],idx59=[],count59=shoreline.length
 let length59=0,post59=0
 const rim59=shoreline.map(([x,z],j)=>{
  const [a,b]=shoreline[(j+count59-1)%count59],[c,d]=shoreline[(j+1)%count59]
  const angle=Math.atan2(d-b,c-a),nx=-Math.sin(angle),nz=Math.cos(angle)
  return {x,z,nx,nz,angle,h:ground(x,z)}
 })
 for(let i=0;i<=count59;i++){
  const point=rim59[i%count59],{x,z,nx,nz,angle}=point
  let y=0
  for(let k=-3;k<=3;k++)y+=rim59[(i+k+count59)%count59].h*(4-Math.abs(k))/16
  y=Math.max(y+.32,point.h+.18)
  if(i){
   const last=rim59[i-1]
   length59+=Math.hypot(last.x-x,last.z-z)
  }
  if(length59>=post59&&i<count59){
   frame(x,z,-angle,y)(0,-.51,0,.145,1.14,.298,0x51412e)
   post59+=1.64
  }
  for(const [off,h] of [[-.082,-1.26],[-.082,-.06],[-.115,-.06],[-.115,0],[.115,0],[.115,-.06],[.082,-.06],[.082,-1.26]]){
   const j=xyz59.length/3
   xyz59.push(x+nx*off,y+h,z+nz*off)
   uv59.push(length59,h+off*.036)
   if(i&&j%8)idx59.push(j-9,j-8,j,j-9,j,j-1)
  }
 }
 const profile59=new T.BufferGeometry()
 profile59.setAttribute('position',new T.Float32BufferAttribute(xyz59,3))
 profile59.setAttribute('uv',new T.Float32BufferAttribute(uv59,2))
 profile59.setIndex(idx59);profile59.computeVertexNormals()
 const timber59=new T.MeshStandardMaterial({color:0x846e54,side:T.DoubleSide,roughness:.91})
 timber59.onBeforeCompile=s=>{
  s.vertexShader='varying vec2 board59;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n board59=uv;')
  s.fragmentShader='varying vec2 board59;\n'+s.fragmentShader.replace('#include <color_fragment>',`
   #include <color_fragment>
   float t59=-board59.y;
   float phase59=fract((t59-.06)*6.);
   float seam59=smoothstep(.0,.09,min(phase59,1.-phase59)+fwidth(t59)*1.6);
   float wood59=sin(t59*258.+sin(board59.x*3.)*1.8+sin(t59*52.));
   diffuseColor.rgb*=t59<.059?1.32:(.64+.36*seam59)*(.96+.073*wood59+.07*sin(floor(t59*6.)*18.))*(1.-.47*smoothstep(.14,.56,t59));
  `)
 }
 const seawall59=new T.Mesh(profile59,timber59)
 seawall59.castShadow=seawall59.receiveShadow=true;scene.add(seawall59)

}
for(let [p,t] of data.bridges){
 if(id==='cv'){
  const A=at(p),B=at(t),yaw=-Math.atan2(B.z-A.z,B.x-A.x),length=Math.hypot(B.x-A.x,B.z-A.z),N=Math.ceil(length/.22)
  for(let i=0;i<N;i++){
   const m=A.clone().lerp(B,(i+.5)/N),f=frame(m.x,m.z,yaw,m.y)
   f(0,.045,0,length/N+.006,.13,2.62,i%3?0x967854:0x876c51)
   for(const side of [-1,1]){
    f(0,-.16,side*1.05,length/N+.01,.34,.2,wood)
    if(i%6===0||i===N-1){
     const post=Math.max(.38,m.y-ground(m.x,m.z)+.5)
     f(0,(1-post)/2,side*1.17,.14,post+1,.14,wood)
    }
    for(const y of [.5,.98])f(0,y,side*1.17,length/N+.01,.095,.14,0xb09673)
   }
  }
  continue
 }
 let A=at(p),B=at(t),mid=A.clone().lerp(B,.5);if(!sh&&Math.hypot(mid.x-1453,mid.z-2168)<14)continue
 let b=frame(mid.x,mid.z,-Math.atan2(B.z-A.z,B.x-A.x),Math.max(A.y,B.y)),L=A.distanceTo(B)+.55,n=Math.ceil(L/.23)
 for(let i=0;i<n;i++)b((i+.5)*L/n-L/2,.057,0,L/n-.009,.133,2.62,i%3?0x967854:0x876c51)
 for(let side of [-1,1]){
 b(0,-.195,side*1.01,L,.36,.24,wood)
 for(let i=0;i<=Math.ceil(L/1.7);i++)b(i*L/Math.ceil(L/1.7)-L/2,.22,side*1.18,.117,1.54,.117,wood)
 for(let y of [.45,.94])b(0,y,side*1.18,L+.18,.081,.15,0xb09673)
 }
}
for(let [x,z] of rakes){let b=frame(x,z,0);b(0,.07,0,1.48,.037,.037,0x456045);b(-.72,.054,0,.085,.09,.46,0x393732)}

const samplers=maps.slice(0,3).map(t=>{const c=document.createElement('canvas');c.width=t.image.width;c.height=t.image.height;let ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(t.image,0,0);return ctx})
const badge49=new T.CanvasTexture(window.crest109)
badge49.colorSpace=T.SRGBColorSpace;badge49.anisotropy=8
const enamel=new T.MeshStandardMaterial({color:sh?0x00294d:0x09203e,roughness:.26})
const gilt=new T.MeshStandardMaterial({color:sh?0xd2aa54:0xe5bb61,metalness:.32,roughness:.22})
const crestCanvas=document.createElement('canvas');crestCanvas.width=crestCanvas.height=512
const pen49=crestCanvas.getContext('2d')
pen49.fillStyle='#fffdf4';pen49.fillRect(0,0,512,512);window.fit116(pen49,window.marker116,sh?76:18,sh?76:138,sh?360:476,sh?360:236)
const crestMap=new T.CanvasTexture(crestCanvas);crestMap.colorSpace=T.SRGBColorSpace;crestMap.anisotropy=8
const crestMat=new T.MeshStandardMaterial({map:crestMap,roughness:.39})
const disk49=new T.CylinderGeometry(.162,.162,.086,48).rotateX(PI/2)
const round49=new T.CircleGeometry(.143,48),bead49=new T.TorusGeometry(.154,.008,8,48)
const shape49=new T.Shape()
shape49.moveTo(-.181,0);shape49.lineTo(-.181,.165);shape49.quadraticCurveTo(0,.385,.181,.165);shape49.lineTo(.181,0);shape49.closePath()
const arch49=new T.ExtrudeGeometry(shape49,{depth:.09,bevelSegments:3,bevelSize:.009,bevelThickness:.009}).translate(0,0,-.045)
const face49=new T.PlaneGeometry(.293,.145)
face49.attributes.uv.array.forEach((v,i,arr)=>{if(i%2)arr[i]=.5+(v-.5)*.495})
function monument49(x,y,z,a){
 if(window.place122(T,scene,x,y,z,a))return
 const group=new T.Group();group.position.set(x,y-.009,z);group.rotation.y=a
 function add(geom,mat,height,depth=0){
  const mesh=new T.Mesh(geom,mat);mesh.position.set(0,height,depth);mesh.castShadow=true;group.add(mesh);return mesh
 }
 add(new T.BoxGeometry(.39,.048,.17),enamel,.024)
 add(new T.BoxGeometry(.373,.011,.165),gilt,.053)
 if(sh){
  add(disk49,enamel,.194)
  for(let side of [-1,1]){
   add(bead49,gilt,.194,side*.044)
   add(round49,crestMat,.194,side*.045).rotation.y=side<0?PI:0
  }
 }else{
  add(arch49,enamel,.054)
  for(let side of [-1,1]){
   add(new T.BoxGeometry(.31,.16,.009),gilt,.154,side*.055)
   add(face49,crestMat,.154,side*.061).rotation.y=side<0?PI:0
   add(new T.SphereGeometry(.023,16,10),gilt,.274,side*.052)
  }
 }
 scene.add(group)
}
const signs63=[]
const emblem=window.eventName116.toUpperCase(),ink=sh?'#18332f':'#092853'
function panel63(x,y,z,a,w,h,width,height,paint){
 const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height
 const ctx=canvas.getContext('2d')
 ctx.textBaseline='middle';ctx.textAlign='center'
 const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const label=(s,x,y,size,color,max,font='Arial')=>{ctx.font='bold '+size+'px '+font;ctx.fillStyle=color;ctx.fillText(s,x,y,max)}
 paint(ctx,rect,label)
 const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}))
 mesh.position.set(x,y,z);mesh.rotation.y=a;scene.add(mesh)
 return tex
}
function sign63(x,z,a,i,r){
 const y=ground(x,z),b=frame(x,z,a),white=0xeef3f8,us=id==='sh'
 const [u,v]=atLocal(x,z,a,0,.048)
 signs63.push({u,v,a})
 if(us){
  b(-.69,.92,0,.19,2.17,.19,white)
  for(let j=0;j<3;j++)b(-.69,1.99+j*.038,0,.23+j*.035,.045,.23+j*.035,white)
  for(let j of [.51,1.07,1.6])b(-.54,j,0,.24,.028,.028,white)
  b(0,1.12,0,1.04,1.42,.085,white)
 }else{
  for(let j of [-.435,.435])b(j,.69,0,.066,1.72,.07,ar?0x09294a:white)
  b(0,1.08,0,1.04,1.34,.086,ar?0x09294a:white)
 }
 panel63(u,y+1.08,v,a,1.04,1.34,520,670,(g,rect,label)=>{
  const navy='#073363',red='#b81021',paper='#eef3f8',color=us?navy:ar?'#fff':'#193954'
  rect(0,0,520,670,navy);rect(10,10,500,650,ar?'#09294a':paper)
  window.fit116(g,window.crest109,30,12,460,134)
  label(emblem,260,178,39,color,455,'Georgia')
  ;['HOLE','PAR','YARDS'].forEach((s,j)=>{
   const Y=285+j*137
   if(j)rect(46,Y-69,428,4,color)
   g.textAlign='left';label(s,47,Y,72,color,190)
   g.textAlign='center';rect(335,Y-49,141,96,ar?'#17385a':'#e2ebf4')
   label([i+1,r.par,r.card][j],405,Y,70,color,134)
  })
 })
}
let updateBoard63=()=>{}
if(id==='sh'){
 const x=946,z=989,a=-1.94,b=frame(x,z,a),h=ground(x,z)
 b(0,2.92,0,10.5,4.2,.26,0x153444)
 for(let k of [-4.7,0,4.7])b(k,.6,0,.24,2,.24,0x163b39)
 const [u,v]=atLocal(x,z,a,0,.14)
 let draw
 const tex=panel63(u,h+2.92,v,a,10.46,4.16,2100,840,(g,rect,label)=>{
  draw=rows=>{
   const ink='#123759',teal='#28615c'
   rect(0,0,2100,840,'#f5f7f5')
   label('LINKS',145,67,57,ink,216)
   label(emblem,1050,69,79,ink,1440)
   label('TOUR',1940,69,48,ink,241)
   label('LEADERS',244,209,41,ink,310);label('HOLE',487,158,32,ink,86);label('PAR',487,210,32,ink,86)
   for(let i=0;i<18;i++){
    label(i+1,577+i*63,158,39,ink,54);label(routes[i].par,577+i*63,210,38,ink,52)
   }
   for(let k=0;k<4;k++)label('RD '+(k+1),1735+100*k,190,37,ink,83)
   for(let j=0;j<10;j++){
    const row=rows[j],y=247+58*j
    g.strokeStyle=teal;g.lineWidth=3
    g.strokeRect(13,y,517,51)
    if(row)label(row.p.name.toUpperCase(),270,y+27,37,ink,490)
    for(let i=0;i<18;i++){
     const k=547+i*63;g.strokeRect(k,y,54,51)
     if(row&&i<row.thru)label(routes[i].par+row.p.holes[row.round][i],k+27,y+27,35,ink,48)
     if(!rows.length&&j===5)label(emblem.padEnd(18)[i],k+27,y+27,40,ink,49)
    }
    for(let k=0;k<4;k++){
     g.strokeRect(1691+100*k,y,89,51)
     if(row&&row.rounds[k]!=null&&(k<row.round||row.thru===18))label(70+row.rounds[k],1735+100*k,y+27,35,ink,80)
    }
   }
  }
  draw([])
 })
 let stamp=''
 updateBoard63=()=>{
  const tour=window.Tour28,e=tour?.db.events[new URLSearchParams(location.search).get('career')]
  if(!e||e.i!==7)return
  const key=e.r+':'+e.field[0].holes[e.r-1].join()
  if(stamp===key)return
  stamp=key;draw(tour.rows(e).filter(t=>!t.p.out).slice(0,10).map(t=>({...t,round:e.r-1})));tex.needsUpdate=true
 }
}

for(const [i,r] of routes.entries()){
 const tee=at(r.route[0]),aim=at(r.route[1]),a=Math.atan2(tee.x-aim.x,tee.z-aim.z),f=frame(tee.x,tee.z,a)
 for(let side of [-1,1]){
 const [x,z]=atLocal(tee.x,tee.z,a,side*(window.model122?1.72:2.34),0),y=ground(x,z)
 monument49(x,y,z,a)
 }
 // Inside the left edge, beyond the marker and outside the swing.
 const [x,z]=atLocal(tee.x,tee.z,a,-3.20,-.95),y=ground(x,z)
 window.sign136(T,scene,x,y,z,a+Math.PI/4,i+1,r.par,r.card)
 if([1,5,9,13,16].includes(i)){
 let [xx,zz]=atLocal(tee.x,tee.z,a,-2,park?10.45:8),b=frame(xx,zz,a)
 for(let j=0;j<4;j++)b(0,.48,j*.13,1.98,.066,.115,wood)
 for(let j of [-.76,.76]){
  const [u,v]=atLocal(xx,zz,a,j,.21),foot=ground(u,v)-ground(xx,zz)-.09
  b(j,(.47+foot)/2,.21,.1,Math.max(.1,.47-foot),.42,0x283731)
 }
 for(let j=0;j<3;j++)b(0,.64+.135*j,.44,1.98,.11,.07,wood)
 }
 if(r.service&&(i%3===0||i%5===1)){
 const [sx,sz]=r.service,b=frame(sx,sz,a)
 if(i%3===0){
 b(0,.44,0,.74,.87,.6,wood);b(0,.9,0,.82,.085,.69,cream)
 b(0,1.23,0,.26,.58,.26,sh?0x315344:0x203459,posts)
 b(0,1.53,0,.28,.075,.28,cream,posts);b(0,1.16,.26,.07,.08,.14,cream)
 for(let j=-3;j<=3;j++)b(j*.097,.46,.305,.073,.72,.027,0x997551)
 }else{
 b(0,.42,0,.055,.94,.055,0x273332,posts);b(0,.92,0,.39,.31,.29,0x244339);b(0,1.09,0,.42,.046,.31,0x182b20);b(.04,1.17,0,.08,.16,.08,cream)
 }
 }
 const end=at(r.route.at(-1))
 const stick=new T.Mesh(new T.CylinderGeometry(.018,.021,2.26,8),new T.MeshLambertMaterial({color:0xfff6c6}));stick.position.copy(end);stick.position.y+=1.13;stick.castShadow=true;pins.add(stick)
 const flag=plaque(end.x+.256,end.y+2.07,end.z+.12,-.44,.57,.394,park?(ar?'#193557':'#195899'):sh?'#902e2a':i<9?'#f4d54a':'#f7f6ee',[[emblem,62,.24,sh?'white':ink],[String(i+1),179,.64,sh?'white':ink]],pins)
 flag.material.map.dispose()
 flag.material.map=new T.CanvasTexture(window.fabricCanvas100(i+1))
 flag.material.map.colorSpace=T.SRGBColorSpace;flag.material.map.anisotropy=4
 const cloth=flag.geometry=new T.PlaneGeometry(.57,.394,18,6),p=cloth.attributes.position

 cloth.computeVertexNormals()
}
const white=new T.MeshLambertMaterial(),roofGeom=new T.BufferGeometry()
roofGeom.setAttribute('position',new T.Float32BufferAttribute([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,-.5,1,0,.5,1,0],3))
roofGeom.setIndex([0,4,1,1,4,5,3,2,4,2,5,4,0,3,4,1,5,2]);roofGeom.computeVertexNormals()
const roofMat=new T.MeshLambertMaterial({side:T.DoubleSide,flatShading:true})
for(const m of [white,roofMat]){
 m.onBeforeCompile=s=>{
 s.uniforms.blocks=uni.detailMap; s.uniforms.windowSky={value:day}
 s.vertexShader='varying vec3 worldPlace;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nworldPlace=(instanceMatrix*vec4(position,1.)).xyz;')
 s.fragmentShader='varying vec3 worldPlace;uniform sampler2D blocks,windowSky;\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec3 fn=normalize(cross(dFdx(worldPlace),dFdy(worldPlace)));
 vec2 coord=vec2(dot(worldPlace.xz,normalize(vec2(fn.z,-fn.x)+.0001)),worldPlace.y);
 if(abs(fn.y)>.97)coord=worldPlace.xz;
 float g=texture2D(blocks,coord*.111).b-.5;
 float weather=texture2D(blocks,coord*.027).g-.5;
 float rowSize=${m===roofMat?'.22':sh?'.163':'.32'};
 vec2 cell=coord/vec2(${m===roofMat?'.31':sh?'.206':'.718'},rowSize);
 cell.x+=.5*mod(floor(cell.y),2.);
 float noise=fract(sin(dot(floor(cell),vec2(41.57,11.83)))*872.39);
 float fade=1.-smoothstep(.035,.29,fwidth(coord.y));
 vec2 seam=abs(fract(cell)-.5);
 float mortar=smoothstep(.431,.50,max(seam.x,seam.y));
 float shade=.97+.32*g+.29*weather+fade*(.27*(noise-.5)-.32*mortar-.15*fract(cell.y));
 if(distance(diffuseColor.rgb,vec3(.0331,.0529,.0685))<.007){
 vec3 refl=reflect(normalize(worldPlace-cameraPosition),fn);
 vec2 skySample=vec2(.5+atan(refl.z,refl.x)*.159155,.5+asin(clamp(refl.y,-1.,1.))*.31831);
 vec3 skyColor=texture2D(windowSky,skySample).rgb;
 float paneSeed=fract(sin(dot(floor(worldPlace.xz*.45),vec2(7.44,19.61)))*641.);
 float opening=smoothstep(-.19,.35,refl.y+weather*.1);
 vec3 reflected=mix(vec3(.048,.068,.079),skyColor*.52,opening);
 float drapes=smoothstep(.71,.94,paneSeed)*(.65+.35*cos(coord.x*31.));
 float blinds=step(.66,fract(worldPlace.y*.31))*step(paneSeed,.31)*(.55+.37*cos(worldPlace.y*62.));
 diffuseColor.rgb=reflected*(.71+.41*paneSeed)+vec3(.23,.196,.135)*(drapes+blinds);
 }else diffuseColor.rgb*=shade;
 `)
 }
}
const panes54=[],sandstone53=[],skinBoxes=[],redBoxes=[],trimBoxes=[],limestone=[]
for(let it of boxes){
 const [x,y,z,u,h,d,r,c]=it
 if((park||!sh)&&c===glass){panes54.push(it);continue}
 if(h>=1.34&&u>.73&&d>.68){
  if(!sh&&[0xe0e1df,0xd2bc99,0xbca580,0xd3b992].includes(c))sandstone53.push(it)
  else if(park&&c===0xe0e1df)trimBoxes.push(it);else if((!sh||park)&&c===0xa25539)redBoxes.push(it)
  else if(!sh&&c!==0x302c24)limestone.push(it);else skinBoxes.push(it)
 }else trimBoxes.push(it)
}
if(park||!sh){
 const glazing=new T.MeshBasicMaterial()
 glazing.onBeforeCompile=shader=>{
  shader.uniforms.skyImage={value:day}
  shader.vertexShader='varying vec3 coord54,norm54;varying vec2 pane54;varying float variation54;\n'+shader.vertexShader.replace('#include <project_vertex>',`
   #include <project_vertex>
   coord54=(instanceMatrix*vec4(position,1.)).xyz;
   norm54=normalize(mat3(instanceMatrix)*normal);
   pane54=uv;
   variation54=fract(sin(dot(instanceMatrix[3].xyz,vec3(.168,1.317,.231)))*1835.);
  `)
  shader.fragmentShader='varying vec3 coord54,norm54;varying vec2 pane54;varying float variation54;uniform sampler2D skyImage;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
   vec3 view54=normalize(coord54-cameraPosition);
   vec3 ray54=reflect(view54,norm54);
   vec2 equirect=vec2(atan(ray54.z,ray54.x)*.159155+.5,asin(clamp(ray54.y,-1.,1.))*.31831+.5);
   vec3 sky54=texture2D(skyImage,equirect).rgb;
   vec3 reflected54=mix(vec3(.067,.095,.055),sky54,smoothstep(-.095,.04,ray54.y));
   float curtains=smoothstep(.28+.13*variation54,.42+.08*variation54,abs(pane54.x-.5));
   float fold54=.52+.19*cos(91.*pane54.x);
   float blind54=step(.68,variation54)*smoothstep(variation54-.25,variation54-.23,pane54.y);
   vec3 room54=mix(vec3(.011,.021,.029),vec3(.41,.339,.23),curtains*fold54+blind54*(.45+.18*cos(137.*pane54.y)));
   float rim54=min(min(pane54.x,1.-pane54.x),min(pane54.y,1.-pane54.y));
   float fresnel54=.16+.41*pow(1.-abs(dot(view54,norm54)),3.);
   diffuseColor.rgb=mix(room54,reflected54,fresnel54)*(.44+.56*smoothstep(0.,.046,rim54));
  `)
 }
 batch(new T.BoxGeometry(),glazing,panes54)
}

const cube49=new T.BoxGeometry();cube49.setAttribute('uv',new T.BufferAttribute(new Float32Array(48),2))
batch(new T.BoxGeometry(),white,trimBoxes)
for(let geom of [cube49,roofGeom])geom.setAttribute('color',new T.BufferAttribute(new Float32Array(geom.attributes.position.count*3).fill(1),3))
batch(cube49,wall49,sandstone53);batch(cube49,light49,limestone);batch(cube49,wall49,skinBoxes);batch(cube49,brick49,redBoxes)
const pitchedRoof=roofGeom.toNonIndexed()
 pitchedRoof.computeVertexNormals()
 batch(sh&&!park?roofGeom:pitchedRoof,roof49,roofs);batch(new T.CylinderGeometry(.86,1,1,10),white,posts)
// Local blade clusters are generated only near the camera.
const blades=new T.Mesh(new T.BufferGeometry(),new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true}))
scene.add(blades)
// Build a continuous strip of seed heads. The root and silhouette are separate
// so each instance can follow its slope without the floating bases of a sprite.

// Same signed distance field as the water shader. Include filter borders, skirts and elevation.
const wetAreas79=[],frustum79=new T.Frustum(),vp79=new T.Matrix4()
let wet79=true
function scan79(lie){
 let low=Infinity,high=-Infinity
 for(let i=0;i<heights.length;i++){low=Math.min(low,heights[i]);high=Math.max(high,heights[i])}
 for(let z=0;z<h;z+=64)for(let x=0;x<w;x+=64){
  let wet=false
  scan:for(let j=z*2;j<Math.min(H,z*2+128);j++)
   for(let k=x*2;k<Math.min(W,x*2+128);k++)
    if(lie[4*(j*W+k)+2]>=86){wet=true;break scan}
  if(wet)wetAreas79.push(new T.Box3(new V(x-32,low*.01-10,z-32),new V(x+96,high*.01+10,z+96)))
 }
}
function waterVisible79(){
 camera.updateMatrixWorld()
 frustum79.setFromProjectionMatrix(vp79.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 wet79=wetAreas79.some(b=>frustum79.intersectsBox(b))
 if(!wet79)mirrorLight=null
 return wet79
}

async function warm79(renderer,scene,camera){
 const maps=new Set()
 function add(t){if(t?.isTexture&&!t.isRenderTargetTexture&&t.image?.width)maps.add(t)}
 scene.traverse(o=>{
  if(!o.material)return
  for(const m of [].concat(o.material)){
   for(const v of Object.values(m))add(v)
   for(const u of Object.values(m.uniforms||{}))add(u.value)
  }
 })
 for(const u of Object.values(uni))add(u.value);add(day);add(dusk)
 for(const t of maps)renderer.initTexture(t)
 if(renderer.compileAsync)await renderer.compileAsync(scene,camera)
 else renderer.compile(scene,camera)
 // Three lazily resolves uniforms and vertex bindings on the first draw.
 // Prime both framebuffer colour spaces before the chase camera uncovers new materials.
 const previous150=renderer.getRenderTarget()
 try{
  renderer.setRenderTarget(mirror64)
  await renderer.compileAsync(scene,camera)
 }finally{renderer.setRenderTarget(previous150)}
 // Resolve every caster variant on the loading screen. Three's normal
 // compileAsync does not compile the depth materials in the shadow pass.
 const culled150=[],ranges150=new Map(),depth150=new Map()
 try{
  scene.traverse(o=>{
   if(!o.isMesh||!o.castShadow)return
   // Shared depth materials otherwise switch shader variants as new
   // combinations of instancing, texture and sidedness enter the frustum.
   const m=o.material
   if(!o.customDepthMaterial&&!Array.isArray(m)&&!m.alphaTest&&!m.displacementMap){
    const key=[m.shadowSide??('s'+m.side),!!o.isInstancedMesh,!!o.instanceColor,!!m.map].join('/')
    if(!depth150.has(key))depth150.set(key,new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}))
    o.customDepthMaterial=depth150.get(key)
   }
   if(o.frustumCulled){culled150.push(o);o.frustumCulled=false}
   const g=o.geometry
   if(!ranges150.has(g)){
    ranges150.set(g,g.drawRange.count)
    g.drawRange.count=Math.min(g.drawRange.count,3)
   }
  })
  scene.updateMatrixWorld(true)
  drawShadow150()
  // Prime the actual MSAA pipeline too. Never display this loading pass.
  renderer.setScissor(0,0,1,1)
  renderer.setScissorTest(true)
  renderer.render(scene,camera)
  // The water reflection has a separate attachment format and pipeline.
  renderer.setRenderTarget(mirror64)
  renderer.setScissor(0,0,1,1)
  renderer.setScissorTest(true)
  renderer.render(scene,camera)
 }finally{
  renderer.setRenderTarget(previous150)
  renderer.setScissorTest(false)
  for(const o of culled150)o.frustumCulled=true
  for(const [g,n] of ranges150)g.drawRange.count=n
  renderer.shadowMap.needsUpdate=true
 }
 for(const program of renderer.info.programs){
  program.getUniforms()
  program.getAttributes()
 }
}
let meadowAtlas96,grass96=()=>0
function fescueClumps(){
 // The four meadow cells used on Maryland 11 occupy rows 2 and 3 in source UVs.
 // Dense, overlapping bent stems with a translucent fringe of seed heads.
 const canvas=document.createElement('canvas')
 canvas.width=1536;canvas.height=1024
 const pen=canvas.getContext('2d')
 let seed95=321
 const rand=()=> (seed95=Math.imul(1664525,seed95)+1013904223>>>0)/4294967296
 for(let k=0;k<4;k++){
  pen.save();pen.translate(k%2*768,(k>>1)*512)
  pen.beginPath();pen.rect(0,0,768,512);pen.clip()
  for(let i=0;i<2300;i++){
   const x=rand()*900-66,y=520-rand()*22
   const v=rand(),len=(.39+.48*rand()+.09*Math.sin(x*.025+k))*490
   const bend=55*Math.sin(x*.012+k)+115*rand()-58
   const end=x+bend,top=y-len
   pen.strokeStyle='hsl('+(36+rand()*23)+','+(32+rand()*30)+'%,'+(22+v*50)+'%)'
   pen.lineWidth=.6+rand()*1.85
   pen.beginPath();pen.moveTo(x,y);pen.quadraticCurveTo(x+bend*.18,y-len*.72,end,top);pen.stroke()
   if(len>350&&v>.48){
    pen.strokeStyle='rgba(255,227,157,.72)';pen.lineWidth=2.4
    pen.beginPath();pen.moveTo(end,top);pen.lineTo(end+bend*.095,top-17);pen.stroke()
   }
  }
  pen.restore()
 }
 meadowAtlas96=canvas;const texture=new T.CanvasTexture(canvas)
 texture.flipY=false
 texture.colorSpace=T.NoColorSpace
 texture.needsUpdate=true
 let state=6788
 const sample=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
 const material=new T.ShaderMaterial({
  uniforms:{meadow:{value:maps[2]},cuts:{value:maps[0]},hazards:{value:maps[1]},extent:{value:new T.Vector2(w,h)},grass:{value:texture},fogShade:{value:scene.fog.color}},
  side:T.DoubleSide,
  vertexShader:`
   attribute vec4 patch67;
   attribute vec4 shape67;
   varying vec2 bladeUV;
   varying float dist72;
   varying float tone72;
   varying vec2 cell72;
   varying float cover90; varying vec2 fieldXZ;
   void main(){
    vec3 base=patch67.xyz;
    float id95=float(gl_InstanceID%4);
    vec2 jitter95=fract(vec2(17.39,53.17)*fract(dot(base.xz,vec2(.311,.743))+id95*.361));
    vec2 off95=(vec2(mod(id95,2.),floor(id95*.5))+jitter95)*.5-.5;
    base.xz+=off95;
    base.y+=dot(off95,shape67.yz);
    dist72=distance(base,cameraPosition);
    float yaw=atan(viewMatrix[2][0],viewMatrix[0][0]);
    vec3 axis=vec3(cos(yaw),0.,sin(yaw));
    float spread=position.x*shape67.x;
    float slope=dot(axis.xz,shape67.yz);
    vec3 point=base+axis*spread;
    point.y+=spread*slope+patch67.w*(uv.y-.075);

    // Rooted strips stay upright. The continuous ground takes over from above.
    float elevation90=abs(cameraPosition.y-base.y)/max(.01,dist72);
    cover90=(1.-smoothstep(.42,.86,elevation90))*(1.-smoothstep(78.,190.,dist72));
    float gust95=sin(base.x*.72+sin(base.z*.49))*.16;
    point.xz+=vec2(.24+gust95,.08)*uv.y*patch67.w;
    fieldXZ=point.xz;
    float seed77=fract(dot(floor(base.xz*17.),vec2(.75487766,.56984029)));
    bladeUV=vec2(shape67.w<0.?1.-uv.x:uv.x,1.-uv.y);
    cell72=vec2(floor(fract(seed77*17.)*2.),2.+floor(fract(seed77*29.)*2.));
    tone72=.52+.31*sin(.32*base.x+.19*base.z)+.21*sin(.85*base.z-.47*base.x)+.13*(seed77-.5);
    gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
   }`,
  fragmentShader:`
   uniform sampler2D grass,meadow,cuts,hazards;
   uniform vec2 extent;
   uniform vec3 fogShade;
   varying vec2 bladeUV;
   varying float dist72;
   varying float tone72;
   varying vec2 cell72;
   varying float cover90; varying vec2 fieldXZ;
   void main(){
    float dither90=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
    if(cover90<=dither90||dist72<.56)discard;
    vec2 uvField=(fieldXZ+.25)/extent;
    vec3 cut=(texture2D(cuts,uvField).rgb*255.-128.)/vec3(9.,20.,20.);
    vec3 lie=(texture2D(hazards,uvField).rgb*255.-128.)/vec3(29.,32.,20.);
    float margin=-max(max(cut.r,max(cut.g,cut.b)),max(lie.r,max(lie.g,lie.b)));
    float density=texture2D(meadow,(fieldXZ+.5)/extent).r;
    float coverage=smoothstep(.09,.52,density)*smoothstep(.35,.83,margin);
    if(coverage<.015||1.-bladeUV.y>coverage+.025)discard;
    // Fill the sloping cut face in world coordinates, independent of card angle.
    if(coverage<.999){
     float h96=1.-bladeUV.y;
     vec3 edge96=mix(vec3(.24,.30,.095),vec3(.73,.61,.32),h96);
     float grain96=fract(52.982*fract(dot(floor(fieldXZ*88.),vec2(.06711,.00584))));
     gl_FragColor=vec4(mix(pow(edge96*(.8+.34*grain96),vec3(2.2)),fogShade,smoothstep(40.,415.,dist72)*.57),1.);
     #include <colorspace_fragment>
     return;
    }
    vec2 coord95=(vec2(cell72.x,cell72.y-2.)+vec2(.04+.92*bladeUV.x,.005+.99*bladeUV.y))*.5;
    vec4 a=texture2D(grass,coord95);
    float edge95=smoothstep(0.,.22,min(bladeUV.x,1.-bladeUV.x));
    if(a.a*edge95<.32+.09*dither90)discard;
    float shade95=1.-smoothstep(.15,.96,bladeUV.y);
    vec3 root95=vec3(.25,.29,.095);
    vec3 crown95=mix(vec3(.49,.51,.24),vec3(.90,.69,.39),tone72);
    vec3 leaf=mix(root95,crown95,shade95)*(.36+1.03*a.g);
    gl_FragColor=vec4(mix(pow(max(vec3(0.),leaf),vec3(2.2)),fogShade,smoothstep(40.,415.,dist72)*.57),1.);
    #include <colorspace_fragment>
   }`
 })
 const capacity=Infinity
 // Restrict planting to the mapped native rough and sample only once per course.
 let mask=samplers[2].getImageData(0,0,w,h).data
 let cut=samplers[0].getImageData(0,0,2*w,2*h).data
 let lie=samplers[1].getImageData(0,0,2*w,2*h).data
 const tiles=new Map(),herbs=[]
 // Independent samples in each cell, staggered in both axes.
 for(let row=2;row<h-2;row++)for(let col=2;col<w-2;col++){
  const m=(row*w+col)*4, density=Math.max(mask[m],mask[m+4],mask[m-4],mask[m+w*4],mask[m-w*4])/255
  if(density<.12||bio89?.cfg.useEnhancedRough)continue
  const x=col+.5,z=row+.5
  const u=(Math.round(z*2)*W+Math.round(x*2))*4
  if(cut[u]>138||cut[u+1]>149||cut[u+2]>149||lie[u]>158||lie[u+1]>161||lie[u+2]>149)continue
  const key=(row>>6)*100+(col>>6)
  if(!tiles.has(key))tiles.set(key,[])
  tiles.get(key).push(x,z,density)
  if(Math.max(cut[u],cut[u+1],cut[u+2],lie[u],lie[u+1],lie[u+2])>77||density<.98){
   tiles.get(key).push(x+.23,z-.23,density,x-.23,z+.23,density)
  }
  if(density>.94&&sample()<.023&&cut[u]<111&&cut[u+1]<89&&cut[u+2]<88&&lie[u]<69&&lie[u+1]<64&&lie[u+2]<85){
   const patch=Math.sin(x*.33+z*.07)+Math.cos(z*.45-x*.11)
   if(patch>.52)herbs.push([x,z,.65+.31*sample(),4])
  }
 }
 if(herbs.length)plant(herbs)
 scan79(lie)
 // Retain a small sampling window for the player and the ball.
 let ox=-999,oz=-999,grid
 grass96=(x,z)=>{
  if(!meadow94||!Number.isFinite(x+z))return 0
  if(!grid||x<ox||z<oz||x>=ox+14||z>=oz+14){
   ox=Math.floor(x)-7;oz=Math.floor(z)-7
   grid=samplers.map((ctx,i)=>{const r=i===2?1:2;return ctx.getImageData(ox*r,oz*r,16*r,16*r).data})
  }
  function read(i,c){
   const r=i===2?1:2,u=(x-ox)*r,v=(z-oz)*r,a=u%1,b=v%1,k=4*((v|0)*16*r+(u|0))+c,d=grid[i],n=64*r
   return (d[k]*(1-a)+d[k+4]*a)*(1-b)+(d[k+n]*(1-a)+d[k+n+4]*a)*b
  }
  const gap=Math.min((128-read(0,0))/9,(128-read(0,1))/20,(128-read(0,2))/20,(128-read(1,0))/29,(128-read(1,1))/32,(128-read(1,2))/20)
  return .62*Math.min(1,Math.max(0,(gap-.35)/.48),Math.max(0,(read(2,0)-36)/98))
 }
 mask=cut=lie=null
 const chunks=[]
 for(const [key,tile] of tiles){
  const size=tile.length/3,box=new T.Box3()
  const geometry=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry())
  const positions=new T.InstancedBufferAttribute(new Float32Array(size*4),4,false,4)
  const shapes=new T.InstancedBufferAttribute(new Float32Array(size*4),4,false,4)
  geometry.setAttribute('patch67',positions);geometry.setAttribute('shape67',shapes)
  for(let count=0,i=0;i<tile.length;i+=3,count++){
    const X=tile[i],Z=tile[i+1],density=tile[i+2]
    state=(Math.imul(X*128,73856093)^Math.imul(Z*128,19349663))>>>0
    const u=X,v=Z
    const height=(.91+.09*sample()+.085*Math.sin(.43*u+.23*v))*(.73+.31*density)
    const tint=.65*density+.25*sample()+.08*Math.sin(.34*u+.13*v)
    positions.setXYZW(count,u,ground(u,v)-.04,v,height)
    shapes.setXYZW(count,1.13+.19*density+sample()*.21,(ground(u+1,v)-ground(u-1,v))*.5,(ground(u,v+1)-ground(u,v-1))*.5,sample()<.5?tint:-tint)
    const r=shapes.getX(count)*Math.SQRT1_2+.01
    envelope79(box,u,positions.getY(count)+height*.425,v,r,height*.5+r*Math.hypot(shapes.getY(count),shapes.getZ(count))+.01)
  }
  geometry.boundingSphere=box.getBoundingSphere(new T.Sphere())
  const mesh=new T.Mesh(geometry,material)
  mesh.visible=false;scene.add(mesh)
  meadow150.push(mesh)
  chunks.push({mesh,size:size*4,x:(key%100)*64+32,z:Math.floor(key/100)*64+32})
 }
 tiles.clear()
 let lastX=-1000,lastZ=-1000
 return function update(x,z){
  if(Math.hypot(x-lastX,z-lastZ)<16)return
  lastX=x;lastZ=z
  chunks.sort((a,b)=>((a.x-x)**2+(a.z-z)**2)-((b.x-x)**2+(b.z-z)**2))
  let left=capacity
  for(const c of chunks){
   const dx=c.x-x,dz=c.z-z
   c.mesh.visible=left>0&&dx*dx+dz*dz<=260*260
   if(c.mesh.visible){
    c.mesh.geometry.instanceCount=Math.min(left,c.size)
    left-=c.mesh.geometry.instanceCount
   }
  }
 }
}
const meadow150=[]
const updateFescue67=fescueClumps()
const rough89=bio89?.cfg.useEnhancedRough?Biome89.rough(bio89,meadow65):null

function pool141(){
 let data=new Float32Array(65536),n=0
 return {reset(){n=0;return this},push(...v){
  if(n+v.length>data.length){const larger=new Float32Array(data.length*2);larger.set(data);data=larger}
  for(let i=0;i<v.length;i++)data[n++]=v[i]
 },point(x,y,z){if(n+3>data.length){const larger=new Float32Array(data.length*2);larger.set(data);data=larger}data[n++]=x;data[n++]=y;data[n++]=z},attribute(){return new T.BufferAttribute(data.slice(0,n),3)}}
}
const positions141=pool141(),colors141=pool141()
// Budget the moving camera's grass rebuild. Only publish a complete mesh.
let pending143
function step143(){
 if(pending143&&pending143.next().done)pending143=null
}
function* detail(moving){

 updateFescue67(camera.position.x,camera.position.z)
 let {x,y,z}=camera.position
 blades.visible=y-ground(x,z)<24
 if(!blades.visible)return
 let X=Math.round(x)-36,Z=Math.round(z)-36
 const [cut,lie,rough]=samplers.map((c,i)=>{let s=i===2?1:2;return c.getImageData(X*s,Z*s,72*s,72*s).data})
 const verts=positions141.reset(),colors=colors141.reset()
 let seed=84045
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 let deadline=performance.now()+(window.airborne147?.6:1.5)
 for(let k=0;k<47000;k++){
 if(moving&&(k&127)===0&&performance.now()>deadline){yield;deadline=performance.now()+(window.airborne147?.6:1.5)}
 const a=rand()*72,b=rand()*72,i=((b*2|0)*144+(a*2|0))*4,j=((b|0)*72+(a|0))*4
 if(bio89?.onPath(X+a,Z+b))continue
 if(lie[i+2]>101&&lie[i+2]<(id==='cv'?113:127)&&cut[i+1]<95&&lie[i]<108&&lie[i+1]<100){
 let H=.08+rand()*.24
 for(let m=0;m<16;m++){
 let xx=X+a+rand()*.23,zz=Z+b+rand()*.23,yy=ground(xx,zz)-.052
 verts.push(xx,yy,zz,xx+.014,yy,zz,xx+.13*rand()-.038,yy+H*(.74+rand()*.54),zz+.13*rand()-.065)
 colors.push(.043,.066,.016,.07,.098,.018,.29,.34,.075)
 }
 continue
 }
 if(lie[i]>(id==="sh"?104:96)||lie[i+1]>122||lie[i+2]>(id==='cv'?107:116)||cut[i+1]>109||cut[i+2]>102||cut[i]>119)continue
 const duneEdge=id==='sh'&&lie[i]>46&&cut[i]<108
 const density=duneEdge?.51+.35*Math.abs(Math.sin((X+a)*1.7+(Z+b)*.81)):Math.min(.96,rough[j]/255*1.13)
 const rootX=X+a,rootZ=Z+b
 const wind=.42*Math.sin(rootX*.74+rootZ*.34)+.28*Math.cos(rootZ*.93)
 const tuft=.52+.25*Math.sin(rootX*1.31+wind)+.23*Math.cos(rootZ*1.85+rootX*.61)
 const height=(.06+.36*density**1.28)*(.68+.42*tuft)*(.78+.45*rand())
 const distance=Math.hypot(x-rootX,z-rootZ)
 const count=distance<13?(density>.32?14:9):density>.36?6:3
 const tint=.61+rand()*.43+.14*tuft
 const red=(.061+(duneEdge?.48:.294)*density)*tint,green=(.132+.121*density)*tint,blue=(.021+.062*density)*tint
 for(let n=0;n<count;n++){
  const spread=.16+.29*density,u=rootX+(rand()-.5)*spread,t=rootZ+(rand()-.5)*spread,g=ground(u,t)-.028
  const l=rand()*6.28,dx=Math.sin(l),dz=Math.cos(l)
  const length=height*(1.+.33*density)*(.65+.57*rand())*(park?1+.31*density:1),width=.005+density*.005
  const leanX=length*(.24+.57*wind+.32*dz),leanZ=length*(.11-.32*dx)
  const midX=u+leanX*.26,midZ=t+leanZ*.26,midY=g+length*.59
  const tip=[u+leanX,g+length,t+leanZ]
  const left=[u-width*dx,g,t-width*dz],right=[u+width*dx,g,t+width*dz]
  if(density>.35&&distance<24&&n%5===0){
   const s=.006,h=.059*density
   verts.push(tip[0]-s,tip[1],tip[2],tip[0]+s,tip[1],tip[2],tip[0]+leanX*.15,tip[1]+h,tip[2]+leanZ*.15)
   colors.push(.34,.27,.09,.39,.32,.11,.74,.61,.31)
  }
  if(distance<15&&density>.18){
   const bend=[midX,midY,midZ],edge=[midX+width*dx,midY,midZ+width*dz]
   verts.point(left[0],left[1],left[2]);verts.point(right[0],right[1],right[2]);verts.point(bend[0],bend[1],bend[2]);verts.point(right[0],right[1],right[2]);verts.point(bend[0],bend[1],bend[2]);verts.point(edge[0],edge[1],edge[2]);verts.point(bend[0],bend[1],bend[2]);verts.point(edge[0],edge[1],edge[2]);verts.point(tip[0],tip[1],tip[2])
   for(const f of [.35,.43,.94,.43,.94,1,.94,1,1.54])colors.point(red*f,green*f,blue*f)
  }else{
   verts.point(left[0],left[1],left[2]);verts.point(right[0],right[1],right[2]);verts.point(tip[0],tip[1],tip[2])
   for(const f of [.39,.55,1.42])colors.point(red*f,green*f,blue*f)
  }
 }
 }
 blades.geometry.dispose();blades.geometry=new T.BufferGeometry()
 blades.geometry.setAttribute('position',verts.attribute());blades.geometry.setAttribute('color',colors.attribute())
}


// The movable pin is the only animated caster in this layer. The game draws
// its ball and player separately. Cache both packed color and depth, so a
// pole hidden by terrain still fails the same depth test on a pin-only update.
const moving79=new T.Scene()
const depth79=[T.BackSide,T.DoubleSide].map(side=>new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side}))
const copies79=pins.children.map((p,i)=>{
 const m=new T.Mesh(p.geometry,depth79[i%2])
 m.matrixAutoUpdate=false;moving79.add(m);return m
})
let lastPin79='',backup79=null
// Use the same light set for moving and stationary depth programs. No
// framebuffer readback or static-map copies while the shot is in motion.
const depthPass150=new T.Scene()
depthPass150.onAfterRender=()=>{
 renderer.shadowMap.needsUpdate=true
 renderer.shadowMap.render([sun],scene,camera)
}
function drawShadow150(){
 const clear=renderer.autoClear
 try{
  renderer.autoClear=false
  renderer.shadowMap.needsUpdate=false
  renderer.render(depthPass150,camera)
 }finally{renderer.autoClear=clear}
}
let flightShadow147=false
function updatePin79(){
 // In flight the pin stays fixed. Let the scene pass draw it into the shadow map
 // directly, without reading framebuffer state back or blitting the static map.
 if(window.airborne147||(flightShadow147&&window.busy141)){
  flightShadow147=true
  if(renderer.shadowMap.needsUpdate){
   scene.updateMatrixWorld()
   drawShadow150()
  }
  return
 }
 if(flightShadow147){
  flightShadow147=false
  renderer.shadowMap.needsUpdate=true
 }

 const stamp=[pins.visible,...pins.position.toArray(),...pins.children.map(p=>+p.visible)].join(',')
 const rebuild=renderer.shadowMap.needsUpdate||!sun.shadow.map
 if(!rebuild&&lastPin79===stamp)return
 const target=renderer.getRenderTarget(),clear=renderer.autoClear
 const gl=renderer.getContext()
 function copy(from,to){
  renderer.setRenderTarget(from)
  const fb=gl.getParameter(gl.FRAMEBUFFER_BINDING)
  renderer.setRenderTarget(to)
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,fb)
  const w=from.width,h=from.height
  gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST)
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING))
 }
 try{
  if(rebuild){
   const visible=pins.visible
   pins.visible=false
   try{
    scene.updateMatrixWorld()
    renderer.shadowMap.needsUpdate=true
    drawShadow150()
   }finally{pins.visible=visible}
   if(!backup79)backup79=sun.shadow.map.clone()
   copy(sun.shadow.map,backup79)
  }else copy(backup79,sun.shadow.map)
  pins.updateMatrixWorld(true)
  copies79.forEach((m,i)=>{
   m.visible=pins.visible&&pins.children[i].visible
   m.matrix.copy(pins.children[i].matrixWorld);m.matrixWorldNeedsUpdate=true
  })
  renderer.setRenderTarget(sun.shadow.map)
  renderer.autoClear=false
  renderer.render(moving79,sun.shadow.camera)
  lastPin79=stamp
 }finally{
  renderer.autoClear=clear
  renderer.setRenderTarget(target)
 }
}

const cup=new T.Mesh(new T.CircleGeometry(.054,36),new T.MeshBasicMaterial({color:0x171816,side:T.DoubleSide}))
scene.add(cup);cup.rotation.x=-PI/2
let key='',last=new V(-1000,0,0),night=null,current=0
renderer.shadowMap.autoUpdate=false
controls.dispose()
function drift140(t){
 const weather=window.weather140
 if(!weather)return
 if(scene.backgroundRotation)scene.backgroundRotation.y=t*.000004
 scene.fog.density=.0015+.005*weather.fog+.0017*weather.rain
 uni.clockTime.value=t/1000
 uni.wet140.value=weather.wet
}
// Tight bounds for flat tiles. Restore visibility before any reflection or shadow pass.
const hidden141=[]
function mainPass141(){
 if(!renderer.shadowMap.needsUpdate||window.airborne147){
  for(const tile of tiles){
   if(tile.visible&&!tile.castShadow&&!frustum79.intersectsBox(tile.geometry.boundingBox)){
    hidden141.push(tile);tile.visible=false
   }
  }
 }
 // Frustum spheres for instanced meadow geometry include all displaced corners.
 if(window.airborne147)for(const mesh of meadow150){
  if(!mesh.visible)continue
  const b=mesh.geometry.boundingSphere
  if(b&&camera.position.distanceToSquared(b.center)>(192+b.radius)**2){mesh.visible=false;hidden141.push(mesh)}
 }
 try{renderer.render(scene,camera)}
 finally{for(const tile of hidden141)tile.visible=true;hidden141.length=0}
}
window.layer141=true;let painted=0
let settle147=false
function idleWater(t){
 if(!window.busy141&&!document.hidden)stream144()
 if(pending143&&!window.busy141&&!document.hidden)step143()
 if(document.hidden||window.busy141||t-painted<110||document.querySelector('dialog[open]')){requestAnimationFrame(idleWater);return}
 if((!document.hidden&&current&&t-painted>355)||wet79&&!document.hidden&&((park&&current&&t-painted>112)||(current&&t-painted>165&&(sh?[5,6,7]:[1,2,7,11,17,18]).includes(current)))){
  drift140(t);mainPass141();painted=t
 }
 requestAnimationFrame(idleWater)
}
await renderer.compileAsync(moving79,sun.shadow.camera);await Promise.all(pending79);await warm79(renderer,scene,camera)
requestAnimationFrame(idleWater)
let flag166,hole166,px166,py166,pz166
function render({eye,target,fov,golden,hole,flagVisible,seconds,dpr},pos){
 step143()
 if(window.busy141)stream144()
 if(back.style.transform!==screen.style.transform)back.style.transform=screen.style.transform
 const now=[...eye,...target,fov,golden,hole,flagVisible,dpr,innerWidth,innerHeight,...pos].join()
 if(key===now&&!dirty&&!(settle147&&!window.busy141)&&(window.busy141||performance.now()-painted<350))return
 key=now;dirty=false;rough89?.(eye,target)
 if(back.width!==Math.floor(innerWidth*dpr)||back.height!==Math.floor(innerHeight*dpr)){renderer.setPixelRatio(dpr);renderer.setSize(innerWidth,innerHeight,false)}
 camera.position.fromArray(eye);camera.lookAt(...target);camera.aspect=innerWidth/innerHeight;camera.near=.04;camera.fov=fov;camera.updateProjectionMatrix()
 const moving143=current===hole&&night===golden&&window.busy141
 if(current!==hole||last.distanceTo(camera.position)>29||night!==golden||(!window.busy141&&settle147)){
 settle147=!!window.airborne147
 if(hole===18)updateBoard63();current=hole;last.copy(camera.position);night=golden
 terrain(moving143)
 if(!window.airborne147)batchTerrain141()
 pending143=detail(moving143)
 if(!window.airborne147)step143()
 scene.background=golden?dusk:day;sky.intensity=golden?1.36:1.66;sun.color.setHex(golden?0xffba77:0xfff4dc)
 scene.fog.color.setHex(golden?0xe1baa1:0xcddce3)
 // The shadow camera spans 140 m. Anchor it to the course rather than the ball's altitude.
 if(!moving143||!window.airborne147||Math.hypot(last.x-sun.target.position.x,last.z-sun.target.position.z)>49){
  sun.target.position.copy(last)
  if(window.airborne147)sun.target.position.y=ground(last.x,last.z)
  sun.position.copy(sun.target.position).add(golden?new V(-131,52,48):new V(-77,127,63))
  renderer.shadowMap.needsUpdate=true
 }
 }
 if(hole166!==hole||flag166!==flagVisible||px166!==pos[0]||py166!==pos[1]||pz166!==pos[2]){
  hole166=hole;flag166=flagVisible;[px166,py166,pz166]=pos
 const offset=new V().fromArray(pos).sub(at(routes[hole-1].route.at(-1)))

 pins.position.copy(offset);pins.children.forEach((m,i)=>m.visible=!!flagVisible&&Math.floor(i/2)===hole-1)
 cup.position.fromArray(pos);cup.position.y=ground(pos[0],pos[2])+.012
 }
 // Never schedule a second full scene pass on a shadow rebuild
 // if the previous pond reflection can still be reprojected.
 const reuseMirror151=window.airborne147&&renderer.shadowMap.needsUpdate&&mirrorLight===scene.background
 updatePin79();horizon.position.copy(camera.position);painted=performance.now()
 drift140(painted);if(waterVisible79()&&!reuseMirror151){reflectPond();uni.clockTime.value=painted/1000}
 mainPass141()
}
const cutContext=samplers[0]

 // Cache a small patch of the same cut texture used by the terrain.
 let patchX=-100,patchZ=-100,patch
 function onCut(x,z,channel){
  const u=x*2,v=z*2,i=Math.floor(u),j=Math.floor(v)
  if(!patch||i<patchX||j<patchZ||i>=patchX+63||j>=patchZ+63){
   patchX=i-31
   patchZ=j-31
   patch=cutContext.getImageData(patchX,patchZ,64,64).data
  }
  const k=((j-patchZ)*64+i-patchX)*4+channel
  const a=u-i,b=v-j
  return (patch[k]*(1-a)+patch[k+4]*a)*(1-b)+(patch[k+256]*(1-a)+patch[k+260]*a)*b>=128
 }
let x142=-1e5,z142=-1e5,data142
function path142(x,z){
 if(bio89?.onPath?.(x,z))return true
 const a=Math.round(2*x),b=Math.round(2*z)
 if(a<x142||b<z142||a>=x142+96||b>=z142+96){
  x142=a-48;z142=b-48;data142=samplers[1].getImageData(x142,z142,96,96).data
 }
 return data142[((b-z142)*96+a-x142)*4+1]>128&&!onCut(x,z,2)
}
return {render,path142,onCut,grass96,atlas96:meadowAtlas96,obstacles:allTrees64.filter(t=>t[2]>4),ground,w,h}
}
