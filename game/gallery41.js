window.gallery41=()=>{const T=window.THREE41;const notes=['Faceted crystal • Monterey Peninsula','Cut crystal on walnut • Scottsdale','Silver and gold • Citrus Bay','Gold swing figure • Marsh Landing','Silver clubhouse • Magnolia National','Chesapeake Cup • Maryland colors and black-eyed Susans','Silver cup • Aron Valley','American Open Trophy • Sterling silver cup and winged figure','Silver jug • Champion Golfer of the Year','Motor Championship • Cavern Valley','Silver Season Cup • Eastern Lake']
const ren=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true})
ren.setSize(720,650,false)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(26,720/650,.01,100)
const studio=document.createElement('canvas');studio.width=1024;studio.height=512
const ctx=studio.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512)
;['#fefef7','#99a9b9','#19222e','#f1e5cc','#4a3529','#121211'].forEach((v,i)=>grad.addColorStop(i/5,v));ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512)
for(const [x,w,c] of [[20,93,'#fff'],[140,64,'#100d0a'],[222,9,'#fff'],[299,135,'#fff'],[450,66,'#070912'],[612,14,'#fff'],[717,83,'#fff'],[857,110,'#111']]){
 ctx.fillStyle=c;ctx.fillRect(x,54,w,309)
}
const env=new T.CanvasTexture(studio);env.mapping=T.EquirectangularReflectionMapping;env.colorSpace=T.SRGBColorSpace;scene.environment=env
const key=new T.DirectionalLight(0xfff6dc,3.2);key.position.set(4,6,5);scene.add(key,new T.HemisphereLight(0xfff5e1,0x97879b,1.5))
const rim=new T.DirectionalLight(0xd5efff,4);rim.position.set(-4,4,-2);scene.add(rim)
const pi=Math.PI,V=T.Vector3
const mat=(color,metalness=.88,roughness=.19,opt={})=>new T.MeshStandardMaterial({color,metalness,roughness,envMapIntensity:1.55,...opt})
const au=mat(0xffbd40),ag=mat(0xf1f4ff),dark=mat(0x162023,.5,.32),oak=mat(0x672e14,.27,.35),red=mat(0xbb1928,.35),ivory=mat(0xfff3cc,.28),glass=mat(0xbfeaff,.66,.085,{flatShading:true,transparent:true,opacity:.72,side:T.DoubleSide}),edge=mat(0xe3fafb,.72,.11)
let group
function mesh(g,m,x=0,y=0,z=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);group.add(o);return o}
const box=(x,y,z,w,h,d,m)=>mesh(new T.BoxGeometry(w,h,d),m,x,y,z)
const cyl=(r,y,h,m,x=0,z=0,n=64,top=r)=>mesh(new T.CylinderGeometry(top,r,h,n),m,x,y,z)
function ball(x,y,z,r,m,sy=1,sz=1){let o=mesh(new T.SphereGeometry(r,28,20),m,x,y,z);o.scale.set(1,sy,sz);return o}
function ring(r,y,t,m){mesh(new T.TorusGeometry(r,t,10,72),m,0,y).rotation.x=pi/2}
function lathe(points,m,n=72){return mesh(new T.LatheGeometry(points.map(([r,y])=>new T.Vector2(r,y)),n),m)}
function rod(a,b,r,m,r2=r){
 const A=new V(...a),B=new V(...b),v=B.clone().sub(A),o=cyl(r,0,v.length(),m,0,0,16,r2)
 o.position.copy(A.lerp(B,.5));o.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());return o
}
function line(points,t,m){mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a=>new V(...a))),36,t,9,false),m)}
function label(str,w,y,z,c='#192223',x=0){
 const canvas=document.createElement('canvas');canvas.width=768;canvas.height=152
 const pen=canvas.getContext('2d');pen.fillStyle=c;pen.textAlign='center';pen.font='bold 104px Georgia';pen.fillText(str,384,111,730)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 mesh(new T.PlaneGeometry(w,w*.2),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),x,y,z)
}
function plinth(r,h,m,trim,str){
 cyl(r,h/2,h,m);ring(r,.035,.028,trim);ring(r,h-.02,.025,trim);cyl(r*.94,h+.028,.07,m)
 box(0,h/2,r,r*1.09,h*.58,.032,trim);label(str,r*1.03,h*.47,r+.018)
}
function crystal(){
 lathe([[0,0],[.81,0],[.81,.1],[.67,.19],[.41,.24],[.18,.42],[.18,.66],[.34,.8],[.49,.87],[.62,1.03],[.74,1.34],[.77,1.66],[.69,1.97],[.53,2.22],[.51,2.34],[.74,2.48],[.74,2.55],[.68,2.55],[.46,2.35],[.49,2.2],[.69,1.66],[.55,1.1],[0,.87]],glass,30)
 for(const [r,y] of [[.8,.1],[.5,.24],[.21,.47],[.28,.72],[.51,2.28],[.73,2.54]])ring(r,y,.021,edge)
 for(let j=0;j<24;j++){
  const a=j*pi/12
  for(let k of [-1,1])line([[.49,.875,0],[.664,1.14,.17],[.76,1.43,.37],[.768,1.64,.51]].map(([r,y,p])=>[r*Math.cos(a+p*k),y,r*Math.sin(a+p*k)]),.009,edge)
  rod([.23*Math.cos(a),.36,.23*Math.sin(a)],[.73*Math.cos(a),.15,.73*Math.sin(a)],.01,ag)
 }
 label('COAST',.69,1.93,.737,'#ffffff');label(window.pack115.events[0].toUpperCase(),.85,1.77,.794,'#ffffff')
}
function phoenix(){
 plinth(.82,.44,oak,au,window.pack115.events[1].toUpperCase())
 cyl(.61,.58,.17,oak);ring(.61,.66,.024,au)
 const outline=new T.Shape()
 outline.moveTo(-.42,.69);outline.lineTo(-.96,1.82);outline.lineTo(-.88,2.19);outline.quadraticCurveTo(0,3.03,.88,2.19);outline.lineTo(.96,1.82);outline.lineTo(.42,.69);outline.closePath()
 mesh(new T.ExtrudeGeometry(outline,{depth:.31,bevelSegments:2,bevelSize:.064,bevelThickness:.06}),glass,0,0,-.155)
 for(let k of [-1,1])for(let j=0;j<6;j++){
  rod([k*(.08+j*.05),.69,.219],[k*(.59+.066*j),1.23+j*.141,.219],.013,edge)
 }
 label('VO',1.18,1.94,.221,'#15563e');label(window.pack115.events[1].toUpperCase(),1.24,1.62,.223,'white')
 for(let i=0;i<18;i++){let a=i*pi/9;ball(.67*Math.sin(a),.27,.67*Math.cos(a),.019,au)}
}
function players(){
 plinth(.78,.39,dark,au,window.pack115.events[4].toUpperCase())
 const limb=(a,b,c,r)=>{rod(a,b,r,au,r*.75);ball(...b,r*.77,au);rod(b,c,r*.74,au,r*.44)}
 limb([-.08,1.47,0],[-.14,1.02,.11],[-.28,.54,0],.163)
 limb([.11,1.47,0],[.03,1.05,.09],[.49,.665,-.05],.16)
 ball(-.32,.519,.07,.155,au,.44,1.1);ball(.5,.58,-.03,.146,au,.42).rotation.z=1.05
 ball(0,1.48,0,.246,au,.74,.74)
 const trunk=ball(.12,1.8,0,.276,au,1.52,.68);trunk.rotation.z=.34
 rod([.22,2,0],[.33,2.25,0],.091,au)
 ball(.32,2.34,.036,.151,au,1.22);ball(.318,2.436,.026,.166,au,.63);ball(.214,2.42,.08,.185,au,.113,.84)
 limb([.05,2,.07],[.39,2.14,.32],[.68,2.38,.08],.109)
 limb([.415,1.97,-.04],[.724,2.11,-.05],[.71,2.4,.06],.105)
 ball(.704,2.398,.066,.087,au,1.22)
 rod([.855,2.48,.16],[-.922,1.81,-.344],.014,au)
 ball(-.93,1.79,-.35,.1,au,.57,.8)
}
function masters(){
 plinth(1.57,.38,dark,ag,window.pack115.events[5].toUpperCase())
 cyl(1.48,.49,.11,ag);box(0,.9,0,2.4,.7,1.12,ag)
 for(let j=-5;j<=5;j++)for(let z of [-.57,.57])for(let y of [.74,1.06]){
  let x=j*.2;box(x,y,z,.096,.184,.026,dark);box(x,y,z*1.034,.011,.184,.012,ag);box(x,y,z*1.034,.096,.013,.012,ag)
 }
 for(let side of [-1,1]){
  for(let j=-6;j<=6;j++)cyl(.021,.9,.71,ag,j*.187,side*.77,12)
  box(0,1.252,side*.71,2.48,.048,.31,ag);box(0,.902,side*.71,2.48,.036,.31,ag)
  for(let j=-23;j<=23;j++)box(j*.051,1,side*.81,.007,.15,.007,ag)
  box(0,1.08,side*.81,2.4,.016,.018,ag)
  box(0,1.425,side*.33,2.61,.08,.84,ag).rotation.x=side*.4
  box(.91*side,1.57,0,.105,.41,.15,ag)
 }
 cyl(.22,1.66,.26,ag,0,0,8);cyl(.285,1.87,.18,ag,0,0,8,.03)
 rod([0,1.95,0],[0,2.27,0],.009,ag);box(.123,2.2,0,.246,.124,.018,ag)
 for(let j=0;j<4;j++)box(0,.515+j*.04,1.05-j*.061,.58,.07,.14,ag)
}
function maryland(){
 plinth(.82,.39,dark,au,window.pack115.events[7].toUpperCase())
 lathe([[0,.44],[.56,.44],[.56,.55],[.29,.66],[.156,.88],[.16,1.13],[.33,1.29],[.58,1.42],[.74,1.62],[.81,2.25],[.89,2.41],[.83,2.42],[.75,2.24],[.68,1.65],[0,1.32]],au)
 for(const k of [-1,1])line([[k*.814,2.26,0],[k*1.18,2.44,0],[k*1.18,2.08,0],[k*.75,1.74,0]],.061,au)
 for(let j=0;j<24;j++){
  const a=pi*j/12
  for(let k=0;k<2;k++){
   const m=j%12<6?((j+k)%2?dark:au):((j+k)%2?red:ivory)
   const panel=mesh(new T.CylinderGeometry(.794+k*.024,.77+k*.024,.194,6,1,true,a,pi/12),m,0,1.84+k*.194)
  }
 }
 for(let [r,y] of [[.77,1.745],[.825,2.135],[.887,2.406],[.21,1.05]])ring(r,y,.024,au)
 for(let i=0;i<13;i++){const a=i*2*pi/13;ball(.201*Math.sin(a),1.69+.201*Math.cos(a),.832,.057,au,1.97,.46).rotation.z=-a}
 ball(0,1.69,.859,.139,dark,1,.48)
}
function wanamaker(){
 plinth(.73,.28,dark,ag,window.pack115.events[9].toUpperCase())
 lathe([[0,.28],[.58,.28],[.54,.39],[.25,.53],[.24,.69],[.64,.89],[.79,1.36],[.86,1.85],[.9,1.98],[.77,2.05],[.56,2.16],[.21,2.21],[0,2.28]],ag)
 for(const k of [-1,1])line([[.82*k,1.86,0],[1.31*k,2.1,0],[1.45*k,1.85,0],[1.29*k,1.49,0],[.68*k,.99,0]],.069,ag)
 for(const [r,y] of [[.51,.39],[.27,.65],[.81,1.48],[.88,1.93],[.87,2.02],[.56,2.16]])ring(r,y,.027,ag)
 ball(0,2.32,0,.11,ag);label('PRO',.47,1.27,.789)
}
function western(){
 plinth(.7,.29,dark,ag,window.pack115.events[14].toUpperCase())
 lathe([[0,.28],[.52,.28],[.49,.39],[.15,.59],[.17,.88],[.5,1.14],[.61,1.94],[.68,2.23],[.61,2.23],[.5,1.64],[0,1.2]],ag)
 for(const k of [-1,1])line([[.62*k,2,0],[.97*k,2.29,0],[1.07*k,2,0],[.83*k,1.62,0],[.49*k,1.23,0]],.05,ag)
 for(const y of [2.21,2.26])ring(.675,y,.021,ag)
 ring(.18,.72,.035,au);label('WESTERN',.69,1.78,.61)
}
function fedex(){
 cyl(.95,.19,.38,ag,0,0,3,.76).rotation.y=pi
 cyl(.971,.03,.06,dark,0,0,3).rotation.y=pi
 label('Season Cup',.72,.201,.494)
 ball(0,.692,0,.36,ag)
 for(let i=0;i<12;i++)for(let j=0;j<21;j++){
  const a=(j+i%2*.5)*pi*2/21,b=(i-5.5)*.206
  ball(.343*Math.cos(b)*Math.sin(a),.692+.343*Math.sin(b),.343*Math.cos(b)*Math.cos(a),.028,ag)
 }
 lathe([[0,1],[.32,1],[.28,1.13],[.365,1.3],[.72,1.48],[.87,1.78],[.92,2.23],[.938,2.32],[.88,2.31],[.846,1.8],[.71,1.53],[.33,1.39],[0,1.36]],ag)
 for(let k of [-1,1])line([[k*.9,2.16,0],[k*1.18,2.42,0],[k*1.46,2.32,0],[k*1.29,1.89,0],[k*.68,1.45,0],[k*.35,1.26,0]],.048,ag)
 ring(.92,2.31,.025,ag);ring(.32,1,.027,ag);label('Season Cup',.919,1.959,.924)
}
function nationalCup(){
 plinth(.72,.25,dark,ag,window.pack115.events[11].toUpperCase())
 lathe([[0,.28],[.53,.28],[.5,.36],[.23,.47],[.18,.64],[.39,.71],[.55,.86],[.61,1.05],[.59,1.68],[.64,1.85],[.69,1.93],[.63,2.02],[.4,2.15],[.14,2.21],[0,2.23]],ag)
 for(let [r,y] of [[.51,.36],[.22,.57],[.59,1.04],[.61,1.72],[.68,1.93],[.55,2.08]])ring(r,y,.023,ag)
 for(let k of [-1,1]){
 line([[.59*k,1.71,0],[.91*k,1.96,0],[1.02*k,1.72,0],[.88*k,1.32,0],[.52*k,.9,0]],.052,ag)
 ball(.89*k,1.91,0,.074,ag)
 line([[0,2.42,0],[.11*k,2.53,0],[.22*k,2.64,0]],.027,ag)
 for(let i=0;i<5;i++)rod([.07*k,2.46,0],[(.13+i*.026)*k,2.64-i*.048,-.07],.021,ag,.003)
 }
 cyl(.13,2.32,.28,ag,0,0,32,.042);ball(0,2.5,0,.057,ag)
 label(window.pack115.events[11].toUpperCase(),.7,1.48,.608);label('CHAMPIONSHIP',.52,1.31,.604)
}
function jug(){
 plinth(.62,.32,dark,ag,window.pack115.events[13].toUpperCase())
 for(let j=0;j<3;j++){cyl(.58-.055*j,.39+.1*j,.096,ag);ring(.58-.055*j,.44+.1*j,.011,dark)}
 lathe([[0,.63],[.4,.63],[.23,.74],[.17,.92],[.2,1.01],[.34,1.14],[.37,1.32],[.23,1.56],[.15,1.83],[.147,2.13],[.19,2.35],[.25,2.43],[.16,2.49],[0,2.5]],ag)
 for(let [r,y] of [[.37,.68],[.19,.93],[.34,1.17],[.35,1.38],[.16,1.84],[.19,2.32],[.24,2.43]])ring(r,y,.019,ag)
 line([[.18,2.31,0],[.38,2.42,0],[.57,2.27,0],[.54,1.97,0],[.31,1.68,0],[.22,1.61,0]],.037,ag)
 line([[-.12,2.26,0],[-.27,2.4,0],[-.43,2.47,0],[-.54,2.44,0]],.067,ag)
 ball(0,2.54,0,.063,ag);ball(.25,2.49,0,.04,ag)
 label(window.pack115.events[13].toUpperCase(),.41,1.3,.375)
}
function palmer(){
 plinth(.81,.44,oak,au,window.pack115.events[3].toUpperCase())
 lathe([[0,.47],[.68,.47],[.68,.55],[.38,.65],[.18,.88],[.18,1.1],[.59,1.28],[.79,1.61],[.85,2.08],[.9,2.15],[.81,2.15],[.72,1.65],[.42,1.4],[0,1.38]],ag)
 ring(.87,2.13,.037,au);ring(.21,.92,.045,au)
 for(let sign of [-1,1])line([[sign*.82,2,0],[sign*1.18,2.17,0],[sign*1.22,1.88,0],[sign*.71,1.51,0]],.05,au)
 ball(0,1.76,.81,.23,au,1,.25)
}
for(const [i,n] of [[2,'Pacific Palisades'],[6,'Hilton Head Island'],[8,'Charlotte'],[10,'Dublin'],[12,'Cromwell']])notes.splice(i,0,'Commemorative trophy • '+n)
function signature109(i){
 return ()=>{
 cyl(.75,.12,.24,oak);cyl(.69,.28,.09,dark);ring(.67,.34,.02,au)
 box(0,.16,.735,.63,.126,.025,au)
 if(i===1){
 for(let n=0;n<8;n++)cyl(.37-.02*n,.45+n*.19,.19,n%2?red:ivory,0,0,8,.35-.02*n)
 cyl(.32,1.93,.08,dark);cyl(.19,2.1,.31,glass);cyl(.29,2.32,.17,ag,0,0,8,.04)
 }else if(i===4){
 rod([0,.31,0],[0,1.95,0],.045,ag)
 for(let j=0;j<8;j++){let a=j*pi/4;rod([0,1.98,0],[Math.cos(a)*.98,1.55,Math.sin(a)*.98],.025,ag)}
 cyl(1,1.76,.46,red,0,0,8,.08);ball(0,2.03,0,.075,ag)
 }else{
 const m=i===2?glass:ag
 lathe([[.01,.34],[.55,.38],[.25,.54],[.13,.93],[.18,1.05],[.49,1.24],[.68,1.59],[.74,2.02],[.69,2.02],[.6,1.62],[.01,1.22]],m,i===2?9:64)
 ring(.72,2.02,.035,au)
 for(let s of [-1,1])line([[s*.68,1.88,0],[s*1.05,1.97,0],[s*.93,1.51,0],[s*.42,1.24,0]],.034,i===3?au:ag)
 if(i===3){cyl(.72,2.12,.18,ag,0,0,64,.24);ball(0,2.31,0,.13,au)}
 if(i===2)ball(0,2.04,0,.32,ag)
 }
 }
}
const models=[crystal,phoenix,signature109(0),palmer,players,masters,signature109(1),maryland,signature109(2),wanamaker,signature109(3),nationalCup,signature109(4),jug,western,fedex].map(fn=>{
 group=new T.Group();fn()
 const bounds=new T.Box3().setFromObject(group),size=bounds.getSize(new V())
 group.position.sub(bounds.getCenter(new V()))
 const frame=new T.Group();frame.add(group);frame.scale.setScalar(2.43/Math.max(size.y,size.x*.88));scene.add(frame)
 return frame
})
let current=0
function draw(i,x=-.15,y=.135){
 current=i;models.forEach((g,j)=>g.visible=i===j)
 models[i].rotation.set(y,x,0,'XYZ');camera.position.set(0,0,6.35);camera.lookAt(0,0,0);ren.render(scene,camera)
}
const cache=[]
function photo(i){if(!cache[i]){draw(i);cache[i]=ren.domElement.toDataURL('image/png')}return cache[i]}
function show(i,host){host.append(ren.domElement);draw(i)}
let origin
const cv=ren.domElement
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);const r=models[current].rotation;origin=[e.clientX,e.clientY,r.y,r.x]}
cv.onlostpointercapture=()=>origin=null
cv.onpointermove=e=>{if(origin)draw(current,origin[2]+(e.clientX-origin[0])*.013,Math.max(-1,Math.min(1,origin[3]+(e.clientY-origin[1])*.01)))}

return {show,photo,notes}}