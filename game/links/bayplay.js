import * as T from './three.js'
import {OrbitControls} from './Orbit.js'
const $=s=>document.querySelector(s),q=new URLSearchParams(location.search),id='bh',park=true,ar=false,sh=true,path='links/bh/',V=T.Vector3,PI=Math.PI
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
sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.085;sun.shadow.bias=-.00035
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
const [data,rakes,heights,plan,day,dusk,...maps]=await Promise.all([json('site'),json('rakes'),Promise.all([0,1].map(i=>fetch(path+'elevation'+i+'.bin',{cache:'no-cache'}).then(r=>r.blob()))).then(parts=>new Blob(parts)).then(async r=>new Int16Array(await new Response(r.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())),new T.ImageLoader().loadAsync(path+'plan.png'),...['sky.jpg','evening.jpg',...['cut','lie','cover','grain'].map(n=>path+n+'.png'),'turf3.jpg','mary71.png',null,'sand3.jpg','path.jpg',null,'meadow62.png','fescue.jpg','rough53.jpg'].map(n=>n===null?new T.Texture():loader.loadAsync(n.includes("/")?n:"links/"+n))])
const {routes,w,h}=data,W=2*w,H=2*h
if(heights.length!==W*H)throw Error('Unexpected elevation grid')
for(let t of [day,dusk]){t.colorSpace=T.SRGBColorSpace;t.mapping=T.EquirectangularReflectionMapping}
scene.background=day
function ground(x,z){
 if(x>=0&&z>=0&&x*2<W-1&&z*2<H-1&&Number.isInteger(x*2)&&Number.isInteger(z*2))return heights[z*2*W+x*2]*.01
 let i=Math.min(W-1.001,Math.max(0,x*2)),j=Math.min(H-1.001,Math.max(0,z*2)),k=(j|0)*W+(i|0),u=i%1,v=j%1
 return ((heights[k]*(1-u)+heights[k+1]*u)*(1-v)+(heights[k+W]*(1-u)+heights[k+W+1]*u)*v)*.01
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
 ctx.putImageData(original,0,0)
 maps[2].image=ctx.canvas;maps[2].needsUpdate=true
}
const at=([x,z],dy=0)=>new V(x,ground(x,z)+dy,z)
$('#loadMsg').textContent='Shaping greens and bunkers'
const uni={wet140:{value:0},scaleXZ:{value:new T.Vector2(w,h)},clockTime:{value:0}}
const names=['cutMap','lieMap','nativeMap','macroMap','grassMap','bentMap','rakeMap','sandMap','roadMap','wavesMap','detailMap','fescueMap','roughPhoto']
maps.forEach((t,i)=>{t.flipY=false;t.anisotropy=i<2||i===4||i===5?4:2;if(i>=4)t.wrapS=t.wrapT=T.RepeatWrapping;uni[names[i]]={value:t}})
if(!sh){
 const [roads,tar]=await Promise.all([loader.loadAsync(path+'streets59.png'),loader.loadAsync('architecture/asphalt_02.jpg')])
 roads.flipY=false;roads.anisotropy=4;tar.wrapS=tar.wrapT=T.RepeatWrapping;tar.anisotropy=4
 names.push('street59','tar59');uni.street59={value:roads};uni.tar59={value:tar}
}
const ponds64=await json('pond64')
const mirror64=new T.WebGLRenderTarget(768,432,{depthBuffer:true})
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
 if(mirrorLight===scene.background&&now-mirrorTime<180)return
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
  renderer.shadowMap.needsUpdate=shadow
  uni.reflecting64.value=1
  uni.wavesMap.value=noMirror
  renderer.setRenderTarget(mirror64)
  renderer.render(scene,reflectedCamera)
 }finally{
  renderer.setRenderTarget(target)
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
   short71*=1.-.055*exp(-abs(edge-.88)*3.)+.019*sin(1.38*stripe)+.014*cos(crossStripe*.65);
   turf=mix(turf,short71,fw71)*(1.-.096*4.*fw71*(1.-fw71));
   // Continuous cubic interpolation of signed boundaries on the half-metre grid.
   vec2 phase118=fract(uv*scaleXZ*2.-.5),inv118=1.-phase118;
   vec2 low118=inv118*inv118*inv118/6.,high118=phase118*phase118*phase118/6.;
   vec2 group118=low118+(4.-6.*phase118*phase118+3.*phase118*phase118*phase118)/6.;
   vec2 a118=uv-(phase118+low118/group118)*.5/scaleXZ;
   vec2 b118=uv+(inv118+high118/(1.-group118))*.5/scaleXZ;
   #define CUBIC118(M) mix(mix(texture2D(M,b118),texture2D(M,vec2(a118.x,b118.y)),group118.x),mix(texture2D(M,vec2(b118.x,a118.y)),texture2D(M,a118),group118.x),group118.y)
   vec3 edgeSample118=CUBIC118(lieMap).rgb*255.-127.5;
   lie.g=edgeSample118.g/32.;
   cut.g=(CUBIC118(cutMap).g*255.-127.5)/20.;
   cut.b=(CUBIC118(cutMap).b*255.-127.5)/20.;
   #undef CUBIC118
   float teeAA118=clamp(.58*fwidth(cut.b),.035,.83);
   float tee71=smoothstep(-teeAA118,teeAA118,cut.b);
   float lines71=tanh(sin(lanes71.y*2.52)*5.7);
   float cuts71=.038*tanh(5.*sin(dot(vec2(1.32,2.06),st71)))+.02*tanh(5.*sin(dot(vec2(2.06,-1.32),st71)));
   vec3 pad71=vec3(.165,.335,.06)*(1.+near71*1.42*micro71+.11*lines71+cuts71+.037*noise64(st71*5.));
   turf=mix(turf,vec3(.106,.227,.042)*(1.+micro71*near71),smoothstep(-.72-teeAA118,-.72+teeAA118,cut.b));
   ${park?`pad71=vec3(.163,.323,.056)*(1.+near71*1.24*micro71+.035*lines71+.024*mot71);
   pad71*=1.-.085*exp(-abs(cut.b-.33)*4.);
   `:''}
   turf=mix(turf,pad71,tee71)*(1.-.043*exp(-abs(cut.b)*7.));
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
   green71*=1.-.044*exp(-abs(cut.g-.56)*4.)+.013*cos(cut.g*6.28)*exp(-abs(cut.g)*.56);
   green71*=1.+.018*meadow.r+.026*clump.g;
   
   vec3 collar71=vec3(27.,64.,8.)/255.*bend71*bend71*(.94+micro71*near71);
   turf=mix(turf,collar71,smoothstep(-1.28-aa,-1.28+aa,cut.g));
   turf=mix(turf,green71,smoothstep(-aa,aa,cut.g));
   }
   // Isotropic, distance-filtered sand grain without repeating furrows.
   float bank71=edgeSample118.r/29.;
   float edge71=clamp(.60*fwidth(bank71),.034,.50);
   sandColor=vec3(0.);bunkerSod=vec3(0.);bunkerDirt=0.;bunkerSand=0.;
   if(bank71> -1.){
   float coarse118=noise64(st71*3.74)-.5;
   float fine118=noise64(mat2(.8,.6,-.6,.8)*st71*32.7)-.5;
   float grains71=.94+.037*coarse118+.028*mot71
    +.13*fine118*(1.-smoothstep(.012,.044,width71))
    +.14*grain71*(1.-smoothstep(.006,.024,width71));

   float lip=bank71;
   float rimWidth=${id==='ar'?'.103' : id==='sh'?'.12' : id==='sa'?'.08' : '.085'};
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
   float sandEdge71=max(edge71,.034);
   float sand71=smoothstep(floorStart-sandEdge71,floorStart+sandEdge71,lip);
   // Let the warm soil tint fade through the first few centimetres of sand.
   float seam71=1.-smoothstep(floorStart,floorStart+.12,lip);
   float shadeDistance=max(0.,lip-floorStart);
   float occlusion=exp(-shadeDistance*4.7);
   vec3 smoothN=normalize(vNormal)*mat3(viewMatrix);
   float shadeSide=smoothstep(.0,.64,dot(smoothN.xz,vec2(.79,-.61)));
   float shade76=${id==='ar'?'.57' : id==='sh'?'.27' : id==='sa'?'.61' : '.42'}*(.3+.7*shadeSide)*exp(-shadeDistance*${id==='ar'?'1.06' : id==='sh'?'1.6' : id==='sa'?'1.28' : '1.3'});
   sandColor=${id==='ar'?'vec3(.63,.545,.47)' : id==='sh'?'vec3(.74,.59,.425)' : id==='sa'?'vec3(.39,.269,.16)' : 'vec3(.864,.808,.685)'}*(.91+.65*(grains71-.9)+.05*mot71);
   sandColor*=vec3(1.)-vec3(.26,.235,.19)*occlusion-vec3(1.,.91,.73)*shade76;
   sandColor*=mix(vec3(1.),vec3(.84,.79,.72),seam71);
   
   float bevel113=exp(-abs(lip-floorStart)*2.4);
   float wind113=smoothstep(.04,.65,1.-abs(smoothN.y));
   sandColor*=vec3(1.)+vec3(.073,.056,.025)*mot71+vec3(-.09*bevel113+.085*wind113);
   sandColor=mix(sandColor,sandColor*vec3(.85,.77,.65),.58*bevel113);
   float stain114=1.-smoothstep(.02,.54,abs(lip-floorStart));
   sandColor*=1.+.034*grain71*(1.-smoothstep(.006,.026,width71))+.021*mot71-.095*stain114;
   sandColor=mix(sandColor,sandColor*vec3(.89,.79,.67),stain114);
   bunkerDirt=dirt71;
   bunkerSand=sand71;
   bunkerSod=face*(.93+.27*grain71+.2*mot71);
   turf=mix(turf,crown,apron*${id==='ar'?'.77' : id==='sh'?'.78' : id==='sa'?'.57' : '.63'});
   }
   // Two scales of fine aggregate with a darkened edge.
   path71=vec3(0.);
   vec2 dx150=dFdx(p),dy150=dFdy(p);
   if(lie.g>.36-aa){
   float edge85=max(0.,lie.g-.36);
   
   vec3 base85=textureGrad(roadMap,p*.22,dx150*.22,dy150*.22).rgb;
   float dust85=noise64(p*.58)*.066+noise64(p*.12)*.047;
   float grain85=(hash64(floor(p*116.))-.5)*(1.-smoothstep(.035,.08,aa));
   mat2 rot150=mat2(.41,.26,-.26,.41);vec3 aggregate118=textureGrad(roadMap,rot150*p,rot150*dx150,rot150*dy150).rgb;
   path71=vec3(.298,.301,.29)*(.61+.36*base85+.21*aggregate118+dust85+grain85*.15);
   float border85=1.-smoothstep(.015,.14,edge85+grain85*.035);
   path71*=1.-.21*border85;path71*=.967+.066*noise64(p*.31);
   if(distance(p,vec2(403.,1683.))<64.){
    vec2 brick85=mat2(-.882,.472,-.472,-.882)*p/vec2(.29,.145);
    brick85.x+=mod(floor(brick85.y),2.)*.5;
    vec2 b85=abs(fract(brick85)-.5);
    float mortar85=smoothstep(.435,.495,max(b85.x,b85.y));
    path71=vec3(.31,.255,.207)*(.91+dust85+(.25*(hash64(floor(brick85))-.5)-.34*mortar85)*(1.-smoothstep(.03,.126,aa)));
   }
 }
 }
 float lane59=smoothstep(.36-aa,.36+aa,lie.g);
 lane59*=1.-smoothstep(-aa-.025,aa+.025,cut.b);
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
 turf=mix(turf,vec3(.123,.092,.038)*(1.+wisps+speck),.52*smoothstep(.28,.57,nat.b));
 turf=mix(turf,path71,lane59);
 turf=mix(turf,bunkerSod,bunkerDirt);
 turf=mix(turf,sandColor,bunkerSand);
 ${bio89?.cfg.useLayeredBunkerLips?bio89.shader.slice(bio89.shader.indexOf("vec3 face89")).replaceAll("face89","finalFace89"):""}
 
 float raw114=lie.b;
 float filt114=(dot(vec4(texture2D(lieMap,uv+off71).b,texture2D(lieMap,uv-off71).b,texture2D(lieMap,uv+side71).b,texture2D(lieMap,uv-side71).b),vec4(63.75))-128.)/20.;
 float wet=raw114+clamp(.37*(filt114-raw114),-.045,.045);
 float edge114=clamp(.54*fwidth(wet),.024,.68);
 float moisture114=smoothstep(-1.34,-.21,wet);
 float clean114=1.-smoothstep(-.42,.06,max(max(max(cut.r,cut.g),cut.b),max(lie.r,lie.g)));
 float bars114=.55*clump.g+.25*blade+.20*meadow.r;
 float delta114=wet+.055*bars114;
 float rim114=smoothstep(-.54-edge114,-.04+edge114,delta114);
 vec3 clay114=vec3(${({ht:'.193,.14,.063',bh:'.234,.182,.111',qh:'.145,.124,.095',mv:'.101,.084,.047',rh:'.165,.139,.092'})[id]||'.146,.122,.072'})*(.82+.53*speck+.57*bars114);
 turf*=1.-clean114*moisture114*(.12+.1*wisps);
 turf=mix(turf,clay114,rim114*clean114);
 float cutBank117=clean114*(1.-smoothstep(.04,.39,-wet));
 float root117=1.-smoothstep(.02,.105+edge114,abs(wet+.035));
 float sedge117=smoothstep(.21,.78,noise64(p*.23)+.21*fieldGrain);
 vec3 sod117=mix(vec3(.052,.086,.018),vec3(.123,.153,.033),sedge117);
 sod117*=.94+.36*blade+.2*speck;
 turf=mix(turf,sod117,.66*cutBank117);
 turf*=1.-.31*root117*clean114;
 float waterMask114=smoothstep(-edge114,edge114,wet);
 turf*=1.-.09*clean114*(1.-smoothstep(.04,.19,abs(wet+.31)));
 vec3 water=vec3(0.);
 if(wet>-edge114){
   vec2 w=mat2(.953,.303,-.303,.953)*p*vec2(.94,3.52)+vec2(.15,.48)*clockTime;
   w.y+=1.8*noise64(p*.094);
   float calm114=.18+.64*smoothstep(.24,4.3,wet);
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
    vec2 coord=projected.xy/projected.w*.5+.5+(wave-.61)*vec2(.006,.016)*calm114;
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
   float fade117=smoothstep(.05,1.65,wet);
   water=mix(water,silt114,.32*shelf114);
   vec3 shallows117=mix(deep114*.68,vec3(.067,.108,.055),.38*sedge117);
   water=mix(shallows117,water,.47+.53*fade117);
   water=mix(water,deep114,.14+.1*noise64(p*.041));
   water*=.94+.065*noise64(p*.19)+.016*crest;
   water*=1.-.31*nat.b-.32*exp(-max(0.,wet)*4.);
   float seam114=wet-.033-.015*crest;
   water+=vec3(.064,.073,.067)*(1.-smoothstep(.008,.056+edge114,abs(seam114)))*(.55+.42*crest)*(.014/(edge114+.01));
   water=mix(water,vec3(.19,.32,.45),smoothstep(185.,735.,length(cameraPosition-pos))*.46);
   
   water+=vec3(.094,.131,.101)*pow(abs(crest),17.)*(.12+.39*noise64(w*2.2));
 }
 
 
 
 float floor114=clean114*smoothstep(.19,.58,nat.b)*(1.-moisture114);
 vec3 humus114=vec3(${({riv:'.17,.117,.051',ht:'.146,.079,.033',bh:'.147,.106,.047',qh:'.098,.077,.031',mv:'.071,.077,.026',rh:'.109,.088,.036'})[id]||'.096,.09,.036'})*(1.+.61*wisps+.52*speck);
 turf=mix(turf,humus114,floor114*clamp(.47+.63*bars114,.18,.73));
 turf*=1.+(.037*meadow.g+.028*clump.r)*(1.-bunkerSand);
 diffuseColor.rgb=max(vec3(.009),turf*(1.-nat.b*(.63+.13*clump.b)));
 `).replace('#include <opaque_fragment>',`// Keep cast shadows while compressing small fluctuations in the lit sand.
 float sun118=dot(outgoingLight/max(sandColor,vec3(.01)),vec3(.33333));
 if(bunkerSand>0.){
 float shade118=1.;
 #if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS > 0
 if(receiveShadow){
  DirectionalLightShadow ds118=directionalLightShadows[0];
  shade118=getShadow(directionalShadowMap[0],ds118.shadowMapSize,ds118.shadowIntensity,ds118.shadowBias,ds118.shadowRadius,vDirectionalShadowCoord[0]);
 }
 #endif
 vec3 light118=mix(vec3(.47,.49,.52),vec3(.944,.917,.897),shade118);
 outgoingLight=mix(outgoingLight,sandColor*light118,bunkerSand);
 }
 float cloud140=noise64(pos.xz*.014+clockTime*vec2(.046,.018));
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
const reuse121=new Map()
function buildTile(tile,step){build147(tile,step,false).next()}
function* build147(tile,step,slice){
 const tag=tile.origin.join()+':'+step,hit=reuse121.get(tag)
 if(hit)reuse121.delete(tag)
 function retire(){
 if(tile.step){
  reuse121.set(tile.origin.join()+':'+tile.step,tile.geometry)
  if(reuse121.size>64){const first=reuse121.keys().next().value;reuse121.get(first).setIndex(null);reuse121.get(first).dispose();reuse121.delete(first)}
 }
 }
 if(hit){retire();tile.geometry=hit;tile.step=step;if(!slice&&step<=1)renderer.shadowMap.needsUpdate=true;return}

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
 g.boundingSphere=g.boundingBox.getBoundingSphere(new T.Sphere());tile.geometry=g;tile.step=step;tile.castShadow=false;tile.receiveShadow=true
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
 const base121=park?ground(camera.position.x,camera.position.z):0
 for(let tile of tiles){const [x,z]=tile.origin,d=Math.hypot(x+32-camera.position.x,z+32-camera.position.z,(camera.position.y-base121)*.73)
 let step=d<53?.25:d<151?.5:d<260?1:d<430?2:d<810?4:8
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
const region69='el'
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
  if(wet&&seed<.46)sheet=9
  else if(h<8.4)sheet=8
  else if(region69==='el')sheet=pick<.68?4:5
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
  let species=Math.floor(variation*10)
  if(height<4){
   const grove113=Math.abs(Math.sin(Math.floor(x/10)*71+Math.floor(z/9)*123)%1)
   const mix113={bh:[9,9,6,8,4],riv:[6,2,8,7,9],ht:[9,6,8,4,6],mv:[4,0,6,7,8],qh:[8,6,4,9,8],rh:[8,4,6,8,7]}[id]
   if(seed<.74)species=mix113[Math.min(4,Math.floor(grove113*5))]
   tint.multiplyScalar(.71+.29*variation)
  }
  if(id==='rh'&&height>5){
    const patch117=Math.cos(x*.077+z*.095)+Math.sin(z*.174-x*.044)
    if(patch117>1.22&&variation<.36)tint.multiply(new T.Color(1.51,.87,.39))
    else tint.multiply(new T.Color(.83,.97,.95))
  }
  if(id==='bh')tint.multiply(new T.Color(1.09,1.03,.83))
  if(id==='qh'&&height>6&&variation<.25)tint.multiply(new T.Color(.77,.89,.94))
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
  const width=height*Math.min(1.32,ratio)*aspect*1.08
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

 
 if(data.stone113?.length){
  const stoneColours={riv:[0x97846a,0xc6ae88],ht:[0x918979,0x77776a],qh:[0x68645a,0x8e8677],bh:[0xb3a489,0xc4b8a1],mv:[0x706857,0x878070],rh:[0x727575,0x969281]}
  batch(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),data.stone113.map(([u,v,r],i)=>[u,ground(u,v)-r*.18,v,r*1.16,r*.72,r*.85,i*2.4,stoneColours[id][i%2]]))
 }
 if(data.bank113?.length){
  const rushes=data.bank113.map(([x,z,h],i)=>[x,z,h*1.97,h,h<.64?2+i%2:4+i%3,new T.Color(.65+.16*Math.sin(x*.34),.81,.48),i%2?1:-1])
  grove65(meadow65,2,4,rushes,false)
 }
 const groups=new Map()
const allTrees64=data.trees.concat(await json('planting')).filter(([x,z])=>sh||Math.hypot(x-1101,z-1904)>=18)
if(bio89){for(let i=allTrees64.length-1;i>=0;i--)if(!bio89.keep(allTrees64[i]))allTrees64.splice(i,1);if(bio89.cfg.useOuterNatureFill)Biome89.nature(bio89,allTrees64)}
for(let t of allTrees64){let key=Math.floor(t[0]/300)+','+Math.floor(t[1]/300);if(!groups.has(key))groups.set(key,[]);groups.get(key).push(t)}
const gardens=[]
const clubYaw=2.65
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

// Graded banks use clusters of bent blades with dark roots and fine seed tips.
if(data.shore117){
 const vertices=[],colors=[]
 for(let i=0;i<19;i++){
  const a=i*2.4,r=.28*Math.sqrt(i/19),x=r*Math.sin(a),z=r*Math.cos(a),h=.56+.41*Math.sin(19*i)**2,w=.012+.013*(i%3)
  const tip=[x*1.52+.15,h,z*1.47],left=[x-w*Math.cos(a),-.10,z+w*Math.sin(a)],right=[2*x-left[0],-.10,2*z-left[2]]
  const mid=[x*1.18+.036,h*.62,z*1.22],L=[mid[0]-.66*w*Math.cos(a),mid[1],mid[2]+.66*w*Math.sin(a)],R=[2*mid[0]-L[0],mid[1],2*mid[2]-L[2]]
  for(const v of [left,right,L,L,right,R,L,R,tip]){
   vertices.push(...v);const f=.41+.68*v[1];colors.push(f,f*.99,f*.83)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 const mat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 const colors117={ht:[0xa68b3a,0xb99943,0x8c852f],qh:[0x678237,0x81913b,0x48682a],rh:[0xa59358,0x788746,0x627f38],bh:[0xabb14a,0x839538,0x60843b]}[id]
 const stands=data.shore117.map(([x,z,h],i)=>[x,ground(x,z),z,h+.22,h,h+.22,2.39*i,colors117[i%3]])
 for(const patch of cells79(stands,2,76)){
  if(!patch.length)continue
  const mesh=new T.InstancedMesh(geo,mat,patch.length)
  patch.forEach(([x,y,z,w,h,d,a,c],i)=>{
    obj.position.set(x,y,z);obj.rotation.set(0,a,0);obj.scale.set(w,h,d);obj.updateMatrix()
    mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,new T.Color(c))
  })
  mesh.computeBoundingSphere()
  mesh.onBeforeRender=()=>{mesh.count=camera.position.distanceTo(mesh.boundingSphere.center)>mesh.boundingSphere.radius+175?0:patch.length}
  scene.add(mesh)
 }
}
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
// Repeated bays are drawn at full resolution once, then instanced on all four elevations.
const hips85=[], walls85=[[],[],[],[]],shrubs85=[]
function elevation85(style){
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=512
 const c=canvas.getContext('2d')
 let seed=71+style
 const next=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function fade(x,y,w,h,a,b){let g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,a);g.addColorStop(1,b);rect(x,y,w,h,g)}
 rect(0,0,1024,512,'#fffdfa')
 for(let i=0;i<130000;i++)rect(next()*1024,next()*512,1.6,1.4,'#543f2d13')
 if(style===2)for(let y=0;y<512;y+=27)fade(0,y,1024,6,'#72695855','#fff0')
 for(let j=0;j<2;j++){
  let x=j*512+256,W=[242,304,198,360][style],u=x-W/2,y=91,H=style===3?375:288
  rect(u-13,y-13,W+33,H+41,'#352e2666')
  rect(u-15,y-15,W+30,H+30,'#fffffa')
  rect(u-6,y-6,W+12,H+12,'#453c31')
  fade(u,y,W,H,'#13222c',j?'#58717b':'#829499')
  for(let k=0;k<74;k++){
   let a=u+next()*W,b=y+H*.53+next()*H*.33
   rect(a,b,Math.min(u+W-a,23),y+H-b,'#152a2680')
  }
  for(let a of [0,1])for(let k=0;k<8;k++)rect(u+(a?W-6-k*6:k*6),y,6,H,k%2?'#f9eee450':'#ede4cd39')
  if(j&&style!==3)for(let b=y;b<y+110;b+=7)rect(u,b,W,4,'#fff5dc77')
  const trim=style===3?'#483d33':'#eeeae1'
  for(let a=1;a<(style===3?4:2);a++)rect(u+W*a/(style===3?4:2)-4,y,8,H,trim)
  rect(u,y+H*(style===3?.19:.48),W,7,trim)
  if(style===0||style===2)for(let a of [u-76,u+W+20]){
   rect(a,y-8,56,H+16,style?'#3c5049':'#5e574b')
   for(let b=y;b<y+H;b+=9)rect(a+6,b,44,3,'#151e21aa')
  }
  fade(u-24,y+H+14,W+48,18,'#39221180','#39221100')
  rect(u-24,y+H+5,W+48,11,'#fffef6')
 }
 fade(0,0,1024,118,'#20180fb0','#291f1000')
 fade(0,458,1024,54,'#32281000','#32281060')
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;t.anisotropy=4
 const mat=new T.MeshLambertMaterial({map:t})
 mat.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <uv_vertex>','#include <uv_vertex>\nvMapUv.x*=max(1.,floor(length(instanceMatrix[0].xyz)/3.55+.5))*.5;')}
 return mat
}
function house(x,z,W,D,angle,levels,color){
 const f=frame(x,z,angle),style=Math.floor(rand()*4),H=levels*3.22
 const roof={riv:[0x934b31,0xb26441,0xae6846,0x89422b],ht:[0x777b7b,0x86594a,0x616969,0x716355],qh:[0x4a4541,0x5f5b56,0x393d41,0x685444],mv:[0x493d31,0x5b5148,0x433931,0x4a4441],rh:[0x4d5559,0x43484d,0x635653,0x393f43],bh:[0x875b4a,0xa76952,0x756b60,0x805343]}[id][style]
 const trim=0xfff8e9,timber=0x4b3b2f
 f(0,H/2-1,0,W,H+2,D,color)
 f(0,H,0,W+1.12,.24,D+1.12,trim)
 const rise=Math.min(4,Math.min(W,D)*.237)
 f(0,H+.12,0,Math.max(W,D)+1.26,rise,Math.min(W,D)+1.26,roof,hips85,W<D?PI/2:0)
 for(let k=0;k<4;k++){
  const a=angle+k*PI/2,L=k%2?D:W,R=(k%2?W:D)/2
  const side=frame(x,z,a)
  for(let j=0;j<levels;j++)side(0,j*3.22+1.61,R+.035,L,3.22,1,color,walls85[style])
  side(0,H-.14,R+.42,L+.9,.11,.17,timber)
  side(0,.06,R+.06,L,.23,.14,0xa49681)
  for(const sign of [-1,1])side(sign*(L/2-.13),H/2,R+.08,.26,H,.18,trim)
  if(levels>1)side(0,3.22,R+.12,L+.2,.18,.25,trim)
  if(k%2===1&&levels>1&&L>15&&Math.hypot(x-630,z-1730)<150){
   const bays=Math.round(L/3.55)
   for(let j=0;j<bays;j+=2){
    const X=(j+.5)*L/bays-L/2
    side(X,3.19,R+.74,3.32,.19,1.52,trim)
    side(X,4.28,R+1.43,3.29,.08,.09,timber)
    for(let v=-1.56;v<1.6;v+=.26)side(X+v,3.73,R+1.43,.043,1.07,.043,timber)
    for(let sign of [-1,1])side(X+1.58*sign,4.28,R+.74,.08,.08,1.45,timber)
    if(j%4===0){
     side(X,H+.23,R-.95,4.19,.5,3.47,color)
     side(X,H+.46,R-.95,3.7,.95,4.55,roof,roofs,PI/2)
     side(X,H+.42,R+.89,4.55,.12,.19,trim)
    }
   }
  }
  if(k%2||L<10)continue
  const bays=Math.round(L/3.55),wide=style===3||L>26
  const span=wide?L-.8:Math.min(8,L*.48),mid=bays%2||wide?0:L/bays/2
  side(mid,.08,R+.91,span,.22,2,0xc4b49e)
  side(mid,2.96,R+.95,span+.48,.22,2.28,trim)
  side(mid,3.07,R+.95,span+.57,.81,2.4,roof,hips85)
  const count=Math.ceil(span/4)
  for(let j=0;j<=count;j++){
   const u=mid+span*(j/count-.5)
   side(u,1.5,R+1.72,.23,2.9,.23,trim)
   side(u,.44,R+1.72,.39,.88,.39,stone)
   side(u,2.76,R+1.72,.39,.22,.39,trim)
  }
  side(mid,1.35,R+.09,1.94,2.7,.08,trim)
  side(mid,1.28,R+.15,1.73,2.49,.08,timber)
  for(let sign of [-1,1]){
   side(mid+sign*.425,1.61,R+.225,.68,1.53,.08,glass)
   side(mid+sign*.12,1.07,R+.29,.045,.33,.055,0xe0b46c)
   if(!wide)for(let j=0;j<3;j++){
    const [X,Z]=atLocal(x,z,a,sign*(L*.35+j*.64),R+.62)
    shrubs85.push([X,ground(X,Z)+.47,Z,.88,.64,.8,0,0x3b5929])
   }
  }
 }
 if(W>=12&&D>8&&levels>=2){
   const fascia=id==='rh'||id==='ht'?0xffffff:0xece0cb
   const paint=id==='riv'?0x2d4f42:id==='bh'?0x3f6762:id==='rh'?0x34483f:0x394044
   for(const sign of [-1,1]){
    f(0,H-.29,sign*(D/2+.36),W+.76,.13,.18,fascia)
    f(sign*(W/2-.3),H/2,D/2+.23,.10,H,.13,paint)
   }
   if(id==='ht'||id==='bh'||id==='riv'){
    const span=Math.min(12,W*.69)
    f(0,3.2,D/2+1,span,.22,2,fascia)
    f(0,4.23,D/2+1.94,span,.095,.085,paint)
    for(let j=-span/2;j<=span/2+.01;j+=span/16)f(j,3.72,D/2+1.94,.063,1,.072,fascia)
    for(const side of [-1,1])f(side*(span/2-.13),1.58,D/2+1.79,.17,3.19,.17,fascia)
   }else{
    for(const side of [-1,1]){
     f(side*W*.26,H+rise*.62,0,.82,rise+.87,1.06,0x91644b)
     f(side*W*.26,H+rise*1.12+.45,0,.99,.17,1.19,0x574e44)
    }
   }
  }
  if(W>14&&style!==3&&levels<2)f(-W*.28,H+rise*.5,0,.84,rise+.87,1.02,0xc3ab92)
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
{
 const [x,z]=data.club, y=ground(x,z)+.10
 const f=frame(x,z,clubYaw,y)
 const beds85=[]
 for(let i=0;i<64;i++){
  const u=651+i*.62,v=1663+(u-651)*.49
  beds85.push([u,v,1.2+.4*Math.sin(i*.32),4])
 }
 plant(beds85)
 const brown=0x443024, ivory=0xf6ebd1, tile=0x766e64
 // Cast bronze in the flower garden beside the lodge.
const monument=new T.Group()
const [mx,mz]=atLocal(...data.club,clubYaw,13,25)
monument.position.set(mx,ground(mx,mz),mz)
monument.rotation.y=clubYaw-.21
scene.add(monument)
const bronze=new T.MeshStandardMaterial({color:0x405a54,metalness:.46,roughness:.54})
function casting(geo,at,mat=bronze){
 const mesh=new T.Mesh(geo,mat)
 mesh.position.set(...at);mesh.castShadow=true;monument.add(mesh)
 return mesh
}
function segment78(a,b,r,s){
 const start=new V(...a),end=new V(...b)
 const axis=end.clone().sub(start)
 const m=casting(new T.CylinderGeometry(s,r,axis.length(),14),start.lerp(end,.5).toArray())
 m.quaternion.setFromUnitVectors(new V(0,1,0),axis.normalize())
}
function form78(at,x,y,z,tilt=0){
 const m=casting(new T.SphereGeometry(1,18,13),at)
 m.scale.set(x,y,z);m.rotation.z=tilt
}
casting(new T.CylinderGeometry(1.19,1.26,.31,48),[0,.125,0],new T.MeshLambertMaterial({color:0xb4a183}))
casting(new T.CylinderGeometry(.94,.99,.085,48),[0,.32,0])
for(const [ankle,knee,hip] of [[[-.45,.49,.03],[-.32,1.09,0],[-.15,1.64,0]],[[.59,.54,-.14],[.19,1.04,.17],[.16,1.63,0]]]){
 form78([ankle[0],.435,ankle[2]+.095],.138,.086,.24)
 segment78(ankle,knee,.098,.136);form78(knee,.133,.135,.13);segment78(knee,hip,.134,.185)
}
form78([0,1.64,0],.32,.25,.234)
segment78([0,1.66,0],[.19,2.32,0],.24,.322)
form78([.18,2.3,0],.42,.2,.25,-.13)
segment78([.17,2.33,0],[.22,2.59,.05],.13,.105)
form78([.23,2.7,.08],.159,.207,.17,.18)
form78([.25,2.81,.083],.175,.133,.178)
form78([.271,2.768,.236],.152,.027,.13)
for(const [shoulder,elbow,hand] of [[[-.125,2.27,.05],[.225,2.53,.35],[.45,2.987,.21]],[[.42,2.35,0],[.761,2.671,.055],[.54,3.063,.19]]]){
 segment78(shoulder,elbow,.126,.083);form78(elbow,.09,.092,.092);segment78(elbow,hand,.096,.052);form78(hand,.075,.09,.068)
}
segment78([.82,3.15,.18],[-1.11,2.603,-.24],.02,.011)
form78([-1.12,2.593,-.25],.105,.076,.067)

const flowers=[],riprap=[],trunks=[]
 for(const [a,b,u,v,ang] of data.buildings){
  if(Math.hypot(a-x,b-z)<72||u<6||u>80||v<4||a<14||b<14||a>w-14||b>h-14)continue
  const level=rand()<.26||u>=30?2:1
  house(a,b,u,v,-ang*PI/180,level,[0xead6bb,0xf6ede2,0xd0b191,0xcebbac][Math.floor(rand()*4)])
 }
 // Long lodge wings, stone piers and recessed glazing.
 for(const [u,width,depth,stories] of [[-33,36,18,1],[0,31,20,1],[31,31,16,2]]){
  const ht=stories*3.36+1.24
  f(u,ht/2-1,0,width,ht+2,depth,0xd1b995)
  f(u,ht,0,width+1.65,.34,depth+2.5,ivory)
  f(u,ht+.13,0,width+2,3.1,depth+2.7,tile,roofs)
  for(let j=0;j<stories;j++){
   for(let a=u-width/2+1.7;a<u+width/2-1;a+=3.35){
    f(a,1.7+j*3.45,depth/2+.1,3.19,2.88,.24,brown)
    for(let b of [-.74,.74])f(a+b,1.69+j*3.45,depth/2+.24,1.39,2.64,.05,glass)
    f(a,2.55+j*3.45,depth/2+.29,3,.06,.07,ivory)
   }
   if(j){
    f(u,3.55,depth*.5+1.3,width,.29,2.65,ivory)
    f(u,4.52,depth*.5+2.41,width,.09,.09,brown)
    for(let i=0;i<width;i+=.19)f(u-width/2+i,4.03,depth*.5+2.4,.033,.95,.033,brown)
   }
  }
 }
 // Return walls, projecting courtyard bays and stone balcony supports.
 for(const [u,width,depth,stories] of [[-33,36,18,1],[0,31,20,1],[31,31,16,2]]){
  const H=stories*3.36+1.24
  for(let j=0;j<stories;j++){
   f(u,j*3.36+1.68,-depth/2-.08,width,3.36,1,ivory,walls85[3],PI)
   for(let sign of [-1,1])f(u+sign*(width/2+.05),j*3.36+1.68,0,depth,3.36,1,ivory,walls85[1],sign*PI/2)
  }
  f(u,H-.31,depth/2+.57,width+.7,.23,.4,brown)
  for(let i=-width/2+.25;i<width/2;i+=3.35){
   f(u+i,H/2,depth/2+.41,.33,H,.34,brown)
   if(stories===2){
    f(u+i,H/2,depth/2+2.1,.53,H,.59,0xcfbb9f)
    for(let j=0;j<32;j++)f(u+i,.13+j*.238,depth/2+2.42,.5,.224,.07,[0xab9172,0xd6c1a4,0x958276][j%3])
   }
  }
 }
 for(let u of [-39,-25,23,38]){
  f(u,u<0?5.24:8.6,5,6.7,1.09,8,brown)
  f(u,u<0?5.76:9.14,5,8,1.4,7.8,tile,roofs,PI/2)
  f(u,u<0?5.72:9.1,9,7.8,.14,.2,ivory)
 }
 for(let i=-3;i<=3;i++){
  const a=i*1.91
  f(a,4.12,20.12,.07,.47,.07,brown)
  f(a,3.85,20.12,.17,.18,.17,0xffdf97,posts)
 }
 for(let sign of [-1,1]){
  const beam=new T.Mesh(new T.BoxGeometry(9.38,.25,.27),new T.MeshLambertMaterial({color:0xe3d1ae}))
  const [bx,bz]=atLocal(x,z,clubYaw,4.36*sign,22.91)
  beam.position.set(bx,y+6.29,bz);beam.rotation.order='YXZ';beam.rotation.y=clubYaw;beam.rotation.z=-sign*.313
  beam.castShadow=beam.receiveShadow=true;scene.add(beam)
  for(let i=0;i<23;i++){
   const [X,Z]=atLocal(x,z,clubYaw,sign*(15.9+i*1.18),14+.35*Math.sin(i))
   shrubs85.push([X,ground(X,Z)+.52,Z,1.05,.81,.87,0x365327])
  }
 }
 f(0,.01,14,31,.24,13,0xa69780)
 f(0,4.65,14,17,.34,13,brown)
 f(0,4.8,14,17.6,2.85,13.6,0x675344,roofs,PI/2)
 for(let side of [-1,1]){
  for(let v of [11,15,19.5]){
   const u=side*7.33
   f(u,2.32,v,.95,4.65,.95,0xb6a28b)
   for(let k=0;k<21;k++){
    for(let m=-1;m<=1;m++){
     const c=[0xb79b76,0xd3bb98,0x907965,0xd3c4a4][Math.floor(rand()*4)]
     f(u+m*.34,.19+.21*k,v+.48,.326,.2,.08+rand()*.10,c)
     f(u+.49*side,.19+.21*k,v+m*.34,.13,.203,.324,c)
    }
   }
   f(u,3.42,v+.63,.31,.48,.18,0xffcd74)
   f(u,3.7,v+.63,.42,.08,.27,brown)
  }
 }
 for(let i=-7;i<=7;i++)f(i,4.38,14,.14,.24,13,brown)
 f(0,5.99,22.91,.23,2.6,.2,ivory)
 f(0,4.85,22.91,17,.17,.2,ivory)
 for(let k=0;k<8;k++){
  const a=k*PI/4
  f(14+3.08*Math.sin(a),7.23,6+3.08*Math.cos(a),2.6,2.45,.24,ivory,boxes,a)
  f(14+3.22*Math.sin(a),7.23,6+3.22*Math.cos(a),2.09,1.64,.12,glass,boxes,a)
 }
 f(14,8.46,6,4.25,1.54,4.25,tile,posts)
 f(14,9.66,6,.19,1.57,.19,ivory,posts)
 // Patio seating and beds of flowers.
 for(let u of [-12,-5,0,5,12])for(let v of [12.8,17.5]){
  f(u,.89,v,.84,.1,.84,0x674830,posts)
  f(u,.49,v,.13,.85,.13,brown,posts)
  for(let j=0;j<4;j++){
   const a=j*PI/2,X=u+1.22*Math.sin(a),Z=v+1.22*Math.cos(a)
   f(X,.55,Z,.72,.16,.7,0x40624e,boxes,a)
   f(X+.33*Math.sin(a),.95,Z+.33*Math.cos(a),.72,.8,.11,0x284535,boxes,a)
   f(X,.32,Z,.54,.46,.5,brown,boxes,a)
  }
 }
 const [cx,cz]=atLocal(x,z,clubYaw,-18,21)
 const cy=ground(cx,cz)
 box(cx,cy+1.92,cz,.17,3.84,.17,0x154838)
 // Architectural finish in local metres. All solids share the course's instanced materials.
{
 const linen=0xfffbed, pine=0x254838, graphite=0x343738, bronze=0x97643d, iron=0x2d3536
 const terrace114=(u,v,w,deck,trim,paint)=>{
   f(u,deck-.12,v,w,.24,3.68,trim)
   for(const rise of [.15,1.04])f(u,deck+rise,v+1.77,w,.09,.1,paint)
   const n=Math.ceil(w/.29)
   for(let i=0;i<=n;i++)f(u-w/2+w*i/n,deck+.54,v+1.77,.048,1.05,.05,paint)
   for(let j=0;j<=Math.ceil(w/3.3);j++){
    let a=u+w*(j/Math.ceil(w/3.3)-.5)
    f(a,deck*.5-.65,v+1.62,.26,deck+1.3,.26,trim)
    f(a,deck+1.11,v+1.77,.18,.14,.18,paint)
   }
 }
 const gable114=(u,v,e,w,rise,roof,paint)=>{
  f(u,e,v,w+1,.26,4.1,paint)
  f(u,e+.12,v,4.2,rise,w+1,roof,roofs,PI/2)
  for(let j=0;j<28;j++)f(u,e+.12+(j+.5)*rise/28,v+2.12,w*(1-(j+.5)/28),rise/28+.01,.09,paint)
 }
 const cupola114=(u,v,base,w,trim,cap)=>{
  f(u,base+.87,v,w,2.35,w,trim)
  for(let i=0;i<4;i++)for(let j=-1;j<=1;j++){
   let a=i*PI/2,s=j*w*.258
   f(u+s*Math.cos(a)+Math.sin(a)*w*.502,base+1.05,v-s*Math.sin(a)+Math.cos(a)*w*.502,w*.193,1.4,.09,0x324046,boxes,a)
  }
  f(u,base+2.12,v,w+.55,.22,w+.55,trim)
  f(u,base+2.23,v,w+.97,1.8,w+.97,cap,hips85)
  f(u,base+4.53,v,.07,1.42,.07,bronze)
 }
 const windows114=(start,n,z,bottom,span,trim)=>{
  for(let j=0;j<n;j++){
   const a=start+(j+.5)*span/n,L=span/n
   f(a,bottom+1.45,z,L-.2,2.72,.16,trim)
   f(a,bottom+1.45,z+.09,L-.4,2.48,.05,0x283836)
   f(a,bottom+1.45,z+.145,.065,2.53,.075,trim)
   f(a,bottom+2.03,z+.145,L-.4,.056,.075,trim)
  }
 }
 if(id==='qh'){
  // Deep white portico, paired brick chimney stacks and copper lantern.
  gable114(0,15,8.16,15.2,3.24,graphite,linen)
  for(const a of [-7.15,-4.39,-1.63,1.63,4.39,7.15]){
   f(a,3.98,16.45,.42,8.14,.42,linen,posts)
   f(a,.42,16.45,.97,.97,.97,linen)
   for(const b of [.99,7.65,7.89])f(a,b,16.45,1.03,.2,1.03,linen)
  }
  for(let j=0;j<6;j++)f(0,.54-.145*j,16.87+j*.42,15.75,.28,.62,0xd0bda4)
  for(let a of [-13,13,-24,24]){
   f(a,8.26,0,1.28,6,1.67,0x98503b)
   f(a,11.18,0,1.55,.21,1.93,0x583627)
  }
  cupola114(0,1,9.65,3.28,linen,0x3a5c53)
  for(const a of [-22,22]){
    f(a,3,5.6,11,7,4,linen)
    windows114(a-5.48,4,7.66,0,10.96,linen)
    windows114(a-5.48,4,7.66,3.22,10.96,linen)
    gable114(a,6.2,6.64,11,2.4,graphite,linen)
  }
 }
 if(id==='rh'){
  // Wide glazed gable ends, fieldstone piers and outdoor dining terrace.
  for(const a of [-20,20]){
   f(a,3,7,14,7.2,9,0xd5d2bf)
   windows114(a-6.97,6,11.6,.05,13.94,linen)
   windows114(a-6.97,6,11.6,3.25,13.94,linen)
   gable114(a,10,6.6,14.4,3.72,0x303a41,linen)
   for(let j=-3;j<4;j++){
    const height=2.64-.63*Math.abs(j)
    f(a+j*1.43,6.91+height/2,12.25,1.31,height,.1,0x354851)
   }
   terrace114(a,13.42,14.4,3.26,0x9e9485,iron)
   for(let p of [-6.6,6.6])f(a+p,3,14.82,.75,7.38,.75,0xb8a994)
  }
  f(0,7.21,5.1,19,1.66,8.7,linen)
  f(0,8.05,5.1,20.5,3.01,9.6,0x354452,hips85)
  windows114(-8.92,8,9.57,5.14,17.84,linen)
 }
 if(id==='ht'){
  terrace114(0,11.24,34,3.25,linen,linen)
  terrace114(0,11.24,34,6.48,linen,linen)
  f(0,7.84,0,28,3.25,17,linen)
  windows114(-14,10,8.65,6.42,28,linen)
  f(0,9.52,0,30,3.61,19.8,0x4b5455,hips85)
  cupola114(0,0,12.6,3.71,linen,0x586866)
  for(let j=-5;j<=5;j++){
   f(j*3.2,4.6,12.92,.28,9.8,.3,linen)
   f(j*3.2,9.23,12.92,.51,.29,.51,linen)
  }
  f(0,9.43,10.71,35,.27,5.5,linen)
  f(0,9.58,10.71,35.6,1.65,6.45,0x53605f,hips85)
  for(const a of [-24,24]){
   terrace114(a,6.2,15.5,3.23,linen,linen)
   f(a,5,3.2,15.6,3.68,3,linen)
   windows114(a-7.46,5,4.76,3.35,14.92,linen)
   f(a,6.83,-1.7,17.4,3.19,20,0x525a5a,hips85)
  }
  // Breakwater restaurant, roof deck, and lantern glazing.
  const g=frame(350,233,-.15)
  g(0,3.29,7.91,22,.25,3.74,linen)
  g(0,6.6,7.91,22.7,1.62,4.37,0x607476,hips85)
  for(let j=-5;j<=5;j++)g(j*2.1,2.65,9.51,.26,7.84,.26,linen)
  g(0,4.24,9.54,22,.12,.1,linen)
  const [L,M]=data.light,B=ground(L,M)
  for(let j=0;j<12;j++){
   const a=j*PI/6
   box(L+1.93*Math.sin(a),B+28,M+1.93*Math.cos(a),.12,2.82,.12,0xf7f1e1,a)
  }
  box(L,B+32,M,.083,2.07,.083,0xe0d5bb)
 }
 if(id==='riv'){
  // Arcade with recessed arch openings and a stepped stucco parapet.
  for(let j=-4;j<=4;j++){
   const a=3.12*j
   for(let t=0;t<24;t++){
    const u=(t+.5)/12-1
    const H=1.7-1.39*Math.sqrt(1-u*u)
    f(a+1.415*u,6.31-H/2,13.49,.121,H,.23,0xeed6af)
   }
   f(a+1.56,2.7,13.49,.32,7.05,.41,0xead2a8)
   f(a,3.34,13.53,2.86,.2,.56,0x82482b)
  }
  for(const sign of [-1,1]){
   const a=23.3*sign
   f(a,3.09,5.6,12.3,7.27,5.4,0xf2dfbe)
   windows114(a-5.85,4,8.36,3.35,11.7,0xd3b086)
   windows114(a-5.85,4,8.36,.05,11.7,0xd3b086)
   f(a,6.64,2,13.8,2.57,14.94,0xa94928,hips85)
   f(a,3.22,9.27,12.75,.51,2.43,0x974027)
   f(a,4.02,10.49,12.69,.12,.085,iron)
   for(let i=-24;i<=24;i++)f(a+i*.26,3.68,10.49,.042,.74,.045,iron)
  }
  f(-12,10.02,4,5.93,.24,5.93,0xae693f)
  f(-12,12.68,4,6.22,.19,6.22,0xe4c1a1)
 }
 if(id==='mv'){
  for(let sign of [-1,1]){
   f(29*sign,3.15,10.4,35,.28,3.42,0xc4ad88)
   for(let j=0;j<11;j++){
    const a=sign*(13+j*3.28)
    f(a,2.88,11.7,.53,6.2,.52,0xa48a6a)
    f(a,5.76,11.7,.74,.28,.67,0xf8e4bd)
    f(a,2.1,11.84,.32,4.2,.43,pine)
   }
   windows114(29*sign-16.3,10,9.57,3.06,32.6,bronze)
   f(29*sign,6.43,9,36,2.19,7.46,0x493b2e,hips85)
   f(sign*41,7.75,0,1.4,5.19,1.8,0xd6c39f)
  }
  f(8,4.1,14,3.25,8.2,.28,0x624030)
  f(8,8.26,14.46,4.31,1.2,2.67,0x4a3629,hips85)
  f(8,19.92,11,.1,1.08,.1,bronze)
 }
 if(id==='bh'){
  for(const a of [-29,-18,21,33]){
    f(a,1.93,10.48,8.36,.24,3.04,pine)
    f(a,2.05,10.48,8.42,.82,3.08,0x225849,hips85)
    for(const b of [-3.96,3.96])f(a+b,.64,11.85,.14,2.72,.14,linen)
  }
  for(let a of [-12,-5,5,12]){
   f(a,1.91,17.5,.058,2.25,.058,bronze,posts)
   f(a,2.93,17.5,3.06,.79,3.06,a>0?0xeae5ce:pine,hips85)
  }
 }
 // Low garden beds on the clubhouse side of the clock.
 const shrubs=[],blossoms=[]
 for(let side of [-1,1])for(let i=0;i<86;i++){
  let u=side*(9.85+.152*i),v=18.93+.74*Math.cos(.49*u)+.43*Math.sin(731*i)
  const [a,b]=atLocal(x,z,clubYaw,u,v)
  const H=.6+.41*Math.sin(u*.42)**2
  shrubs.push([a,b,H*1.93,H,6+i%4,new T.Color(.63,.76,.48),i%2?1:-1])
  if(i%3===0)blossoms.push([a,b+.44,.92,.56,[0,1,3,4,5][(Math.floor(i/16)+2)%5],new T.Color(.96,.83,.8),1])
 }
 grove65(atlases66[3],5,2,shrubs.concat(blossoms),false,bounds66[3])
}
// Distant headlands beyond the playable map. Irregular ridge heights and canopies
// give each course a skyline without adding playable or collidable geometry.
if(id==='ht'||id==='riv'){
 const sea114=id==='ht'
 const n=430,positions=[],indices=[],lights=[],rim=[],rimIndex=[]
 const ridgeColor=new T.Color(sea114?0x304f51:0x686e49)
 for(let j=0;j<=n;j++){
  const a=j*PI*2/n,s=Math.sin(a),c=Math.cos(a)
  const K=sea114?0:1
  const ridge=sea114?7+4*Math.cos(7*a)+2.4*Math.sin(19*a):95+29*Math.cos(a*7)+15*Math.sin(a*16)+7*Math.cos(a*43)
  const D=sea114?750+42*Math.sin(a*8):1460+40*Math.sin(a*7)
  const X=sea114?305:848,Z=sea114?460:726
  for(let k=0;k<=4;k++){
   const r=D+(k-2)*(K?111:19)
   const y=k===0||k===4?-8:ridge*(k===2?1:k===1?.48:.83)
   const m=positions.length/3
   positions.push(X+r*s,y,Z+r*c)
   const light=.8+.08*k+.09*Math.sin(a*47)+.03*Math.cos(a*159)
   lights.push(ridgeColor.r*light,ridgeColor.g*light,ridgeColor.b*light)
   if(k&&j)indices.push(m-6,m-5,m,m-6,m,m-1)
  }
  if(sea114&&(s<-.18||c<-.33)){
   for(let i=0;i<3;i++){
    const b=a+2*PI*i/(n*3),H=(sea114?7:16)*(1+.34*Math.sin(117*b)+.22*Math.sin(j*13+i*3))
    rim.push([X+D*Math.sin(b),Z+D*Math.cos(b),H*1.54,H,(j+i)%10,new T.Color(.44,.55,.51),i===1?1:-1,ridge-2])
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(lights,3))
 geo.setIndex(indices)
 const shape=new T.Mesh(geo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide}))
 if(!sea114){
  shape.material.fog=false
  const base=geo.attributes.color
  for(let i=0;i<base.count;i++)base.setXYZ(i,.21+.68*base.getX(i),.25+.68*base.getY(i),.26+.68*base.getZ(i))
 }
 scene.add(shape)
 if(sea114)grove65(atlases66[9],5,2,rim,false,bounds66[9])
}

 const clock=new T.Group();scene.add(clock);clock.rotation.y=clubYaw;clock.position.set(cx,cy+3.85,cz)
 for(let i=0;i<2;i++){
  const disk=new T.Mesh(new T.CircleGeometry(i?.78:.94,48),new T.MeshBasicMaterial({color:i?0xfce6a3:0x154838,side:T.DoubleSide}))
  disk.position.z=i*.02;clock.add(disk)
 }
 for(let i=0;i<14;i++){
  const a=i<12?i*PI/6:i===12?1.06:-1.05
  const hand=new T.Mesh(new T.BoxGeometry(.052,i<12?.11:.57,.04),new T.MeshBasicMaterial({color:0x20382e}))
  hand.rotation.z=a;hand.position.set(-Math.sin(a)*(i<12?.69:.265),Math.cos(a)*(i<12?.69:.265),.04)
  clock.add(hand)
 }
 for(let i=0;i<1100;i++){
  const u=rand()*7-3.5,v=(rand()-.5)*2.3
  const [X,Z]=atLocal(x,z,clubYaw,(i%2?18:-18)+u,21+v)
  const a=ground(X,Z)
  flowers.push([X,a+.16,Z,.21,.21,.21,0,0x345826],[X,a+.32+rand()*.12,Z,.105,.09,.1,0,[0xcd2935,0xf5ce4c,0xfaf3e5,0x704290][Math.floor(rand()*4)]])
 }
 batch(new T.IcosahedronGeometry(1,0),new T.MeshLambertMaterial(),flowers)
 for(const [u,v,l] of data.rocks){
  for(let j=0;j<7;j++){
   const a=u+rand()*1.5-.75,b=v+rand()*1.48-.74
   const r=.13+rand()*.29
   riprap.push([a,Math.max(l-.09,ground(a,b))-.035,b,r,r*(.54+.36*rand()),r*.79,rand()*PI,[0x887e70,0xb4ad99,0xb4a388,0xe0d6be,0x756957][Math.floor(rand()*5)]])
  }
 }
 // 114 uses contoured fieldstone at the lake edge.
 const leaf=[],rgb=[]
 for(const [u,v,height] of [...data.palms,[648,1664,11],[652,1666,9],[682,1693,10],[688,1695,12],...[-42,-37,25,29,40].map(a=>[...atLocal(x,z,clubYaw,a,14),11+rand()*6])]){
  if(bio89&&!bio89.keep([u,v,height]))continue
  const top=ground(u,v)+height*.8
  trunks.push([u,top-height*.41,v,.19,height*.82,.19,0,0x695139],[u,top-.58,v,.37,1.48,.37,0,0x604622])
  for(let i=0;i<21;i++){
   const az=i*2.4+rand()*.23,dx=Math.sin(az),dz=Math.cos(az),size=1.65+rand()*1.7
   const slope=1.46-i*.15
   const point=(t,q)=>[u+size*t*dx+q*dz,top+Math.sin(t*PI)*1.07+t*slope,v+size*t*dz-q*dx]
   for(let j=0;j<7;j++){
    const t=j/7,m=.39*Math.sin((t+.05)*PI)
    leaf.push(...point(t,-m),...point(t,m),...point(t+1/7,0),...point(t,.0),...point(t+1/7,-m),...point(t+1/7,m))
    for(let k=0;k<6;k++)rgb.push(.053+.055*t,.11+.124*t,.017+.014*t)
   }
  }
 }
 batch(new T.CylinderGeometry(.87,1,1,9),new T.MeshLambertMaterial(),trunks)
 const foliage=new T.BufferGeometry()
 foliage.setAttribute('position',new T.Float32BufferAttribute(leaf,3))
 foliage.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 foliage.computeVertexNormals()
 const crowns=new T.Mesh(foliage,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}))
 crowns.castShadow=true;scene.add(crowns)
}
for(let [p,t] of data.bridges){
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
const umbrella=document.createElement('canvas')
umbrella.width=umbrella.height=512
const g78=umbrella.getContext('2d')
g78.fillStyle='#fffcf3';g78.fillRect(0,0,512,512)
g78.drawImage(window.crest109,0,0,512,512)
const badge49=new T.CanvasTexture(umbrella)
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
  if(!e||e.i!==6)return
  const key=e.r+':'+e.field[0].holes[e.r-1].join()
  if(stamp===key)return
  stamp=key;draw(tour.rows(e).filter(t=>!t.p.out).slice(0,10).map(t=>({...t,round:e.r-1})));tex.needsUpdate=true
 }
}

const emblem=window.eventName116.toUpperCase(),ink=sh?'#18332f':'#092853'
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
 const flag=plaque(end.x+.256,end.y+2.07,end.z+.12,-.44,.57,.394,park?(ar?'#193557':'#134c38'):sh?'#902e2a':i<9?'#f4d54a':'#f7f6ee',[[emblem,62,.24,sh?'white':ink],[String(i+1),179,.64,sh?'white':ink]],pins)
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

const hip85=new T.BufferGeometry()
hip85.setAttribute('position',new T.Float32BufferAttribute([-.5,0,-.5,.5,0,-.5,.5,0,.5,-.5,0,.5,-.26,1,0,.26,1,0],3))
hip85.setIndex([0,4,1,1,4,5,3,2,4,2,5,4,0,3,4,1,5,2])
const pitches85=hip85.toNonIndexed();pitches85.computeVertexNormals()
batch(pitches85,roof49,hips85)
walls85.forEach((instances,j)=>batch(new T.PlaneGeometry(),elevation85(j),instances))
plant(shrubs85.map(([x,y,z,w,h])=>[x,z,h*2.25,4]))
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
// Keep static structures in world space between frames.
scene.updateMatrixWorld(true)
scene.matrixAutoUpdate=false
for(const child of scene.children){
 if(child===pins||child===cup||child===horizon||child===sun||child===sun.target||child.isLight)continue
 if(child.isMesh&&child.geometry===undefined)continue
 if(child.isMesh&&child.material===surface)child.matrixAutoUpdate=false
}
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
 return data142[((b-z142)*96+a-x142)*4+1]>139&&!onCut(x,z,2)
}
return {render,path142,onCut,grass96,atlas96:meadowAtlas96,obstacles:allTrees64.filter(t=>t[2]>4),ground,w,h}
}
