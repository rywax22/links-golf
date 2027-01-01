const proKey="links.career.v1",defaults20={model:"Pro",name:"",country:"",shirt:"#ffffff",pants:"#caba99",cap:"#f8f5ee",skin:"#d59c80",fit:1,pattern:"Plain",tempo:1,stock137:''}
let pro={...defaults20}
try{Object.assign(pro,JSON.parse(localStorage.getItem(proKey)))}catch{}
pro={hair105:0,hairColor:'#382820',shoe105:'#f4f4ef',shorts105:false,...pro}
pro.fit=1
if(!pro.market129){
 Object.assign(pro,{market129:true,shirt:'#ffffff',pattern:'Plain',shirt118:-1,brand107:-1,shoe118:-1,glove118:-1,pants:'#caba99',cap:'#f8f5ee',shoe105:'#f4f4ef',gloveColor118:'#ffffff',outfit118:0,pants129:-1})
}
pro.model='Tour';pro.shorts105=false;pro.outfit118=[0,1,2].includes(pro.outfit118)?pro.outfit118:0;if(!Number.isInteger(pro.hair105)||pro.hair105<0||pro.hair105>7)pro.hair105=0
const shade20=k=>[1,3,5].map(i=>parseInt(pro[k].slice(i,i+2),16)/255)
async function makePlayer(canvas){
const gl=canvas.getContext('webgl2'),prog=gl.createProgram()
for(let [type,src] of [[gl.VERTEX_SHADER,`in vec3 a,n,c,rest118;
uniform bool body119;
uniform vec4 joints119[45];
uniform mat3 frame119;
uniform float build119;
out vec3 bind118;uniform float sunset;uniform vec3 eye,f,r,u,groundOrigin;
uniform bool shadowPass;
uniform vec4 terrain26[157];
float level26(int i){return terrain26[i/4][i%4];}
out vec3 world137;out vec3 rgb;out vec3 mat;void main(){
vec3 pos=a,N=n,C=c;bind118=a;
if(body119){
 int i=int(rest118.x)*3,j=int(rest118.y)*3;
 vec4 A=mix(joints119[i],joints119[j],rest118.z);
 vec4 B=mix(joints119[i+1],joints119[j+1],rest118.z);
 vec4 D=mix(joints119[i+2],joints119[j+2],rest118.z);
 float fit=1.+build119*sin(5.236*clamp(a.y-.02,0.,.6))*(1.-smoothstep(.19,.26,abs(a.x)));
 vec4 pt=vec4(a.x*fit,a.y,(a.z+.035)*fit-.035,1.);
 pos=groundOrigin+frame119*vec3(dot(A,pt),dot(B,pt),dot(D,pt));
 if(!shadowPass)N=normalize(frame119*vec3(dot(A.xyz,n),dot(B.xyz,n),dot(D.xyz,n)));
 C=vec3(c.xy,50.);
}
if(shadowPass){
 pos.xz+=(pos.y-groundOrigin.y)*mix(vec2(-.798,.356),vec2(-2.885,1.09),sunset);
 vec2 cell=clamp((pos.xz-groundOrigin.xz)*2.+vec2(18.,10.),0.,23.99);
 int ix=int(cell.y)*25+int(cell.x);
 vec2 t=fract(cell);
 pos.y=mix(mix(level26(ix),level26(ix+1),t.x),mix(level26(ix+25),level26(ix+26),t.x),t.y)+.012;
}
world137=pos;vec3 d=pos-eye;float z=dot(f,d);gl_Position=vec4(dot(d,r),dot(d,u),z-.30,z);
if(shadowPass){mat=vec3(1.);rgb=vec3(1.);return;}
float sun=max(0.,dot(N,normalize(mix(vec3(.83,1.04,-.37),vec3(.9,.312,-.34),sunset))));
mat=C;rgb=mix(vec3(1.),vec3(1.105,.928,.743),sunset)*(C.b>2.?vec3(1.):C.b<0.?vec3(.95):C)*(.56+.474*sun+.18*N.y+.047*max(0.,dot(N,normalize(vec3(-.8,.4,.6)))))+vec3(.061)*pow(1.-abs(dot(N,normalize(d))),3.);
}`],[gl.FRAGMENT_SHADER,`in vec3 world137;uniform vec3 eye;uniform vec4 crowns137[8];uniform int count137;in vec3 rgb;in vec3 mat;in vec3 bind118;uniform int look118;uniform vec3 polo20,trouser20,cap20,skin20;uniform vec3 hair106;uniform vec3 shoes105;uniform int design20;uniform sampler2D cloth,original119;uniform bool shadowPass;uniform float opacity;out vec4 col;void main(){if(shadowPass){col=vec4(1.);return;}
 vec3 ray=world137-eye;
 for(int k=0;k<count137;k++){
  vec3 to=crowns137[k].xyz-eye;
  float t=clamp(dot(ray,to)/max(.001,dot(ray,ray)),0.,1.);
  if(length(ray*t-to)<crowns137[k].w)discard;
 }
 vec3 p=fract(gl_FragCoord.xyx*.1031);p+=dot(p,p.yzx+33.33);float grain=fract((p.x+p.y)*p.z);vec3 base=mat.z<0.?texture(cloth,vec2((mat.x>1.5?mat.x-1.:mat.x)*.5,mat.y)).rgb:vec3(1.);float localY=-mat.z-2.;
 if(mat.z>49.){
 vec3 q=bind118;
 float x=abs(q.x),y=q.y,z=q.z;
 base=texture(original119,mat.xy).rgb;
 float l=dot(base,vec3(.299,.587,.114));
 // The original cap and fabric are neutral, unlike skin, eyebrows and hair.
 float clothMask=(1.-smoothstep(.098,.19,base.r-base.b))*smoothstep(.21,.48,l);
 bool arm=x>.18+max(0.,.36-y)*.34&&y>-.2;
 bool cap=y>.764;
 bool shoe=y<-.841;
 bool glove=false;
 bool top=arm||y>(look118==0?.135:.036);
 vec2 stamp=vec2(2.);float slot=0.;
 if(cap){
 base=mix(base,cap20*min(1.16,l*1.046),clothMask*smoothstep(.31,.55,l));
 if(z>.05&&z<.155&&y>.884)stamp=vec2(q.x/.095,(.912-y)/.055);slot=1.;
 }else if(shoe){
 base=shoes105*clamp(.16+1.04*l,.17,1.22);
 if(x>.173)stamp=vec2(-sign(q.x)*(z+(look118==2?.001:.026))/.149,(-.895-y)/.052);slot=2.;
 }else if(top){
 float stripe=design20==1?.34*smoothstep(.8,.95,cos(148.*y)):design20==3?.4*smoothstep(.85,.93,cos(241.*q.x)*cos(280.*y)):design20==4?.22*smoothstep(.85,.93,cos(310.*y)):0.;
 vec3 fabric=mix(polo20,vec3(.97),stripe)*clamp(l*(look118==0?1.05:look118==1?1.53:1.28),.2,1.36);
 if(design20==2&&y<.37)fabric*=.72;
 float coverage=clothMask;
 if(!arm&&y<.56&&y>.21)coverage=1.;
 if(arm&&look118!=0)coverage=1.;
 if(!arm&&y>.568&&y<.766&&base.r-base.b<.176&&l>.48)coverage=1.;
 if(!arm&&y<.23){base=mix(trouser20*clamp(.42+l*.93,.3,1.32),base,smoothstep(.135,.17,y));coverage=look118==0?smoothstep(.64,.83,l):smoothstep(.52,.602,l);}
 base=mix(base,fabric,coverage);
 if(z>.016)stamp=vec2((q.x-.082)/.056,(.493-y)/.048);
 }else if(y<=.135)base=trouser20*clamp(.42+l*.93,.3,1.32);
 if(y>.53||arm)base*=mix(vec3(1.),skin20/vec3(.835,.612,.502),smoothstep(.105,.26,texture(original119,mat.xy).r-texture(original119,mat.xy).b));
 if(max(abs(stamp.x),abs(stamp.y))<.5){
 vec2 logoUV=vec2((slot+stamp.x+.5)*.25,.9+stamp.y*.2);
 float ink=textureLod(cloth,logoUV,clamp(8.35-log2(max(1.,gl_FragCoord.w*110.)),1.,5.)).r;
 ink*=1.-smoothstep(.455,.496,max(abs(stamp.x),abs(stamp.y)));
 base=mix(base,vec3(dot(base,vec3(.333))>.55?.055:.985),ink);
 }
 }else if(mat.z>44.){
 float ink=texture(cloth,vec2((3.+mat.x)*.25,.8+mat.y*.2)).r;
 base=mix(vec3(.952),vec3(.065),ink);
 }
 col=vec4(base*rgb*(.984+.032*grain),opacity);}`]]){
 let s=gl.createShader(type);gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));gl.attachShader(prog,s)
}
gl.linkProgram(prog)
let vao=gl.createVertexArray(),buf=gl.createBuffer(),ib=gl.createBuffer()
gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib)
;['a','n','c','rest118'].forEach((k,i)=>{let j=gl.getAttribLocation(prog,k);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,3,gl.FLOAT,false,48,12*i)})
gl.bindVertexArray(null)
let data=new Float32Array(3100000),idx=new Uint32Array(2100000),count,num,F,B,O,shadowCount
const skin=[.806,.551,.397],tan=[.66,.407,.259],white=[.975,.976,.945],shoe=[.88,.9,.88],navy=[.106,.16,.214],belt=[.071,.086,.102],green=[.064,.317,.288],silver=[.659,.706,.746],hair=[.145,.096,.071]
let X=[1,0,0],Z=[0,0,1],Y=up
function world([x,y,z]){return [O[0]+x*F[0]+z*B[0],O[1]+y,O[2]+x*F[2]+z*B[2]]}
function vert(p,n,c){
 let j=count++*12
 data[j]=O[0]+p[0]*F[0]+p[2]*B[0];data[j+1]=O[1]+p[1];data[j+2]=O[2]+p[0]*F[2]+p[2]*B[2]
 data[j+3]=n[0]*F[0]+n[2]*B[0];data[j+4]=n[1];data[j+5]=n[0]*F[2]+n[2]*B[2]
 data[j+6]=c[0];data[j+7]=c[1];data[j+8]=c[2]
}
function loft(o,axis,lateral,rows,col,N=20){
 let h=unit(axis),u=unit(add(lateral,h,-dot(lateral,h))),v=cross(u,h),base=count
 for(let j=0;j<rows.length;j++){
 let [t,a,b,c]=rows[j],pt=add(o,h,t),lo=rows[max(0,j-1)],hi=rows[min(rows.length-1,j+1)]
 for(let i=0;i<N;i++){
 let sn=sin(i*PI*2/N),cs=cos(i*PI*2/N),slope=((hi[1]-lo[1])*cs*cs+(hi[2]-lo[2])*sn*sn)/(hi[0]-lo[0]||.0001)
 vert(add(add(pt,u,a*cs),v,b*sn),unit(add(add(mul(u,cs),v,sn*a/(b||.001)),h,-slope)),c||col)
 if(j){let x=base+(j-1)*N+i,y=base+(j-1)*N+(i+1)%N
 idx[num++]=x;idx[num++]=y;idx[num++]=x+N;idx[num++]=x+N;idx[num++]=y;idx[num++]=y+N}
 }}
}
function oval(o,a,b,c,col,axis=Y,side=X){
 let rows=[];for(let i=-5;i<=5;i++){let ang=i*.314159;rows.push([b*sin(ang),a*cos(ang),c*cos(ang)])}loft(o,axis,side,rows,col,16)
}
function link(a,b,r,s,c,aspect=1){
 let d=sub(b,a),h=hypot(...d)
 loft(a,d,abs(d[0])>.85*h?Z:X,[[0,0,0],[.008,r,r*aspect],[.36*h,r*.99,r*aspect],[.87*h,s*1.04,s*aspect],[h,s,s*aspect],[h+.005,0,0]],c,14)
}

const diffuse=gl.createTexture()
function bindTex(){let old=gl.TEXTURE0;gl.activeTexture(gl.TEXTURE0);let prev=typeof levels!=='undefined'&&levels?null:gl.getParameter(gl.TEXTURE_BINDING_2D);gl.bindTexture(gl.TEXTURE_2D,diffuse);return ()=>{gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,prev);gl.activeTexture(old)}}
const avatarVAO=gl.createVertexArray(),bodyV=gl.createBuffer(),bodyI=gl.createBuffer(),photo=gl.createTexture()
gl.bindVertexArray(avatarVAO);gl.bindBuffer(gl.ARRAY_BUFFER,bodyV);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,bodyI)
;['a','n','c','rest118'].forEach((k,i)=>{let j=gl.getAttribLocation(prog,k);gl.enableVertexAttribArray(j);gl.vertexAttribPointer(j,i===2?2:3,gl.FLOAT,false,44,[0,12,24,32][i])})
gl.bindVertexArray(null)
let loaded=-1,bodyCount=0
const bytes119=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):new Uint8Array(decode(s))
await outfit120(pro.outfit118)
const marks=await Promise.all((window.pack115.apparel||[]).map(async url=>{
 if(!url)return null
 const pic=new Image();pic.src=url;try{await pic.decode();return pic}catch{return null}
}))
let last118=''
function dress118(pic){
 const items=[pro.shirt118??0,pro.brand107??5,pro.shoe118??2,pro.glove118??pro.shirt118??0]
 const key=[pro.outfit118,...items].join('/')
 if(last118===key)return
 last118=key
 const sheet=document.createElement('canvas');sheet.width=2048;sheet.height=2560
 const ctx=sheet.getContext('2d');ctx.fillRect(0,0,2048,2560);
 items.forEach((id,i)=>{
 if(id===-1)return
 const image=marks[id]
 if(image){let h=Math.min(422,(i===1?574:i===2?1206:498)*image.height/image.width),w=Math.min(422,(i===1?307:i===2?148:357)*image.width/image.height);ctx.drawImage(image,512*i+256-w/2,2304-h/2,w,h)}
 else{
 ctx.save();ctx.translate(512*i+256,2304);ctx.fillStyle='white'
 const marks=['M-142 75L0-155 142 75 0-9Z','M-164-103L-75-18 0-138 75-18 164-103 122 89H-122Z','M-175 21L-60-58 0 8 170-76 12 104Z','M-144 85L-91-95 0-32 91-95 144 85 0 24Z','M-160 73Q-93-160 0-73Q93-160 160 73Q0-20-160 73','M-165-90H165L94-15H26L-20 129H-97L-46-15Z','M0-146L150 83H-150ZM0-47L-53 44H53Z','M-154-85L0-28 154-85 0 113Z','M-174-60H174L98-8H-98ZM-80 19H80L0 102Z','M-160 28L-70-95 0-6 70-95 160 28 70-14 0 89-70-14Z']
 ctx.fill(new Path2D(marks[id]||marks[0]),'evenodd');ctx.restore()
 }
 })
 gl.activeTexture(gl.TEXTURE0);const old=gl.getParameter(gl.TEXTURE_BINDING_2D)
 gl.bindTexture(gl.TEXTURE_2D,diffuse);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sheet);gl.generateMipmap(gl.TEXTURE_2D);gl.bindTexture(gl.TEXTURE_2D,old)
}
// Sole contact heights sampled from each full-resolution shoe at 33 pivot angles.
const soles120=[[0.090837, 0.096627, 0.103564, 0.110386, 0.117153, 0.124372, 0.131454, 0.138313, 0.144927, 0.151375, 0.158128, 0.164596, 0.170891, 0.176892, 0.183052, 0.189349, 0.195452, 0.201218, 0.206712, 0.211885, 0.216731, 0.221233, 0.225363, 0.229154, 0.232573, 0.235618, 0.238263, 0.240514, 0.242368, 0.243789, 0.244754, 0.245241, 0.245222], [0.091412, 0.097247, 0.103332, 0.109552, 0.115982, 0.122711, 0.129532, 0.136723, 0.143736, 0.150714, 0.157578, 0.164353, 0.170867, 0.177172, 0.183233, 0.189045, 0.194591, 0.199855, 0.20481, 0.209406, 0.213677, 0.217673, 0.221304, 0.224574, 0.227481, 0.230072, 0.232295, 0.234164, 0.23566, 0.2368, 0.237494, 0.237719, 0.23745], [0.091718, 0.095433, 0.101152, 0.107423, 0.113836, 0.120699, 0.128136, 0.135559, 0.142754, 0.150022, 0.157096, 0.163887, 0.170476, 0.176813, 0.182974, 0.18888, 0.195024, 0.200924, 0.206545, 0.211801, 0.216684, 0.221277, 0.225542, 0.229409, 0.232894, 0.236035, 0.238823, 0.241189, 0.243167, 0.244708, 0.245819, 0.246473, 0.246671]]
const bones=[]
function landmark104(i,leg=false){
 const sign=i>=8?1:-1,m=pro.outfit118,z=[-.045,-.04,-.019][m]
 if(i===0)return [0,.04,z]
 if(i===1)return [0,.54,z]
 if(i===2)return [0,.68,.0]
 return [[.193*sign,.533,z],[[.316,.355,.338][m]*sign,.297,[-.071,-.047,-.02][m]],[[.427,.478,.459][m]*sign,.084,[-.02,.022,.036][m]],[.099*sign,.035,z],[.132*sign,-.456,z],[.166*sign,-.85,z-.022]][(i-3)%5+(leg?1:0)]
}
function bone(i,a,b,q,r,l=X){
 if(i<13){
  if(i===0||i===1){a=landmark104(0);b=i===0?add(a,Y,.25):landmark104(1)}
  else if(i===2){a=landmark104(2);b=add(a,Y,.25)}
  else{const leg=(i-3)%5>=2;a=landmark104(i,leg);b=(i-3)%5===4?add(a,Y,.1):landmark104(i+1,leg)}
 }
 function axes(d,x){let y=unit(d),z=unit(cross(x,y));return [cross(y,z),y,z]}
 let source=axes(sub(b,a),X),target=axes(sub(r,q),l)
 target[1]=mul(target[1],dist3(r,q)/dist3(b,a))
 let mat=[0,1,2].map(k=>[0,1,2].map(j=>target.reduce((s,t,h)=>s+t[k]*source[h][j],0)))
 bones[i]=mat.flatMap((row,k)=>[...row,q[k]-dot(row,a)])
}
function skinBody(){
 const id=pro.outfit118,pic=outfits118[id].pic;dress118(pic)
 if(loaded===id)return
 const o=outfits118[id]
 gl.bindVertexArray(avatarVAO);gl.bindBuffer(gl.ARRAY_BUFFER,bodyV)
 gl.bufferData(gl.ARRAY_BUFFER,o.vertices121??=bytes119(o.g),gl.STATIC_DRAW)
 const tris=o.indices121??=bytes119(o.i);bodyCount=tris.byteLength/4
 gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,tris,gl.STATIC_DRAW)
 o.g=o.i=null;gl.bindVertexArray(null)
 gl.activeTexture(gl.TEXTURE1);const previousPhoto=gl.getParameter(gl.TEXTURE_BINDING_2D);gl.bindTexture(gl.TEXTURE_2D,photo)
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,pic);gl.generateMipmap(gl.TEXTURE_2D)
 gl.bindTexture(gl.TEXTURE_2D,previousPhoto);gl.activeTexture(gl.TEXTURE0);loaded=id
}
// Hands use a common frame attached to the grip, including the curled fingers.
function hold119(palm,wrist,d,rad,lead){
 const color=lead?white:shade20('skin'),tangent=unit(cross(d,rad))
 const at=(y,r,t=0)=>add(add(add(palm,d,y),rad,r),tangent,t)
 const cuff=unit(sub(wrist,palm))
 link(add(wrist,cuff,.022),at(-.012,.029),.031,.032,color)
 oval(wrist,.033,.029,.032,color,cuff,abs(cuff[0])<.8?X:Z)
 if(lead)link(add(wrist,cuff,.008),add(wrist,cuff,.023),.035,.035,[.83,.845,.85])
 oval(at(0,.03),.022,.048,.038,color,d,rad)
 for(let k=0;k<4;k++){
  let y=(k-1.5)*.0185
  const arc=a=>at(y,.024*cos(a),.024*sin(a))
  for(let j=0;j<6;j++){
   const p=arc(.5+j*.58),q=arc(1.08+j*.58)
   oval(blend(p,q,.5),.0097,.014,.0095,color,unit(sub(q,p)),d)
  }
 }
 oval(at(.024,.009,-.023),.012,.032,.012,color,unit(add(d,rad,-.41)),tangent)
 if(lead){
  const start=count
  for(let j=0;j<=8;j++)for(let i=0;i<=8;i++){
   let x=i/8-.5,y=j/8-.5
   vert(at(y*.032,.031+.022*Math.sqrt(1-(x*.96)**2-(y*.67)**2),x*.036),rad,[x+.5,y+.5,45])
   if(i&&j){let n=start+j*9+i;for(const l of [-10,-9,0,-10,0,-1])idx[num++]=n+l}
  }
 }
}
// A walking stride has a planted half-cycle and a shorter, lifted recovery.
function stride140(t){
 const period=1.1,step=t/period,phase=step*PI*2
 const axis=a=>[cos(a),0,sin(a)],hips=axis(.11*cos(phase)),side=axis(-.14*cos(phase))
 const waist=[.029*sin(phase),.943-.021*cos(phase*2),0]
 const shoulder=add(waist,[.012*sin(phase),.533,.045])
 bone(0,null,null,waist,add(waist,Y,.24),hips)
 bone(1,null,null,waist,shoulder,side)
 const neck=add(shoulder,[0,.13,.024])
 bone(2,null,null,neck,add(neck,[0,.246,.041]),X)
 for(let s of [-1,1]){
  const j=s>0?8:3,q=(step+(s>0?0:.5))%1,lift=max(0,-sin(q*2*PI))
  const v=q<.5?.32-1.28*q:-.32+.64*(.5-.5*cos((q-.5)*2*PI))
  const foot=[s*.128,0,v],pos=world(foot),y=height(pos[0],pos[2])-O[1]
  foot[1]=(isFinite(y)?lim(y,-.14,.14):0)+.092*lift+soles120[pro.outfit118][0]
  const thigh=add(waist,hips,s*.097),knee=add(blend(thigh,foot,.51),[0,0,.09+.14*lift])
  bone(j+2,null,null,thigh,knee,hips);bone(j+3,null,null,knee,foot)
  bone(j+4,null,null,foot,add(foot,Y,.094),axis(-s*.06))
  const root=add(shoulder,side,s*.193),arm=cos(phase)*s
  const elbow=add(root,[s*.071,-.297,-.047-.082*arm])
  const wrist=add(elbow,[s*.024,-.269,.087-.093*arm])
  bone(j,null,null,root,elbow,side);bone(j+1,null,null,elbow,wrist,side)
  const palm=add(wrist,[0,-.071,.02]),dir=unit([0,-.2,-1])
  hold119(palm,wrist,dir,[s,0,0],s>0)
  if(s<0){
   const tip=add(palm,dir,.84)
   link(add(palm,dir,-.12),add(palm,dir,.13),.015,.012,belt)
   link(add(palm,dir,.13),tip,.008,.006,[.56,.6,.62])
   link(tip,add(tip,X,-.102),.021,.026,[.37,.42,.44])
  }
 }
 skinBody()
}
function model(t,power){
 const pose=window.portrait20||window.walk140?null:window.pose142
 const club142=pose?.old??club
 const drop142=phase==='flight'&&shot?.miss142?lim((time-.31)/.59)**2:0
 if(window.walk140)return stride140(window.walk140.t)
 const put=club142===13,chip=style==='Chip'||style==='Bump',pitch=style==='Pitch'||style==='Flop',short=put||chip
 const L=put?.69:chip?.78:club142<3?1.005:.936-.015*(club142-3),stance=put?.163:chip?.149:club142>8?.191:.235
 const sw=t*(put?.016+.129*sqrt(power*min(1,puttRange/6)):chip?.088+.195*power:pitch?.25+.39*power:(.56+.44*power)*(style==='Stinger'?.73:style==='Knockdown'?.84:1))
 const load=max(0,-sw),finish=max(0,sw),transition=short?0:phase==='flight'?1:phase==='swing'?lim((time-swingTiming()[0]+.115)/(swingTiming()[1]+.115))**2*(3-2*lim((time-swingTiming()[0]+.115)/(swingTiming()[1]+.115))):0,
 recovery=finish*finish,turn=(pose?.look||0)*.24-(pose?.lift||0)*.33+(short?sw*(chip?.64:.46):sw*1.49+transition*.24*(1-abs(sw))+.13*finish+.245*recovery),
 shift=short?.01*sw:.097*finish-.023*load+.072*transition
 const horiz=k=>[cos(k),0,-sin(k)]
 const sand137=typeof lie!=='undefined'&&lie==='Sand'&&!put
 const open137=(style==='Flop'?.58:sand137?.38:0)
 function floor137(x,z){
  const q=world([x,0,z]),h=height(q[0],q[2])-O[1]
  return isFinite(h)?h:0
 }
 function pad137(sign){
  const half=stance+(open137?.062:0),x=sign*half*cos(open137)-(club142<3?.134:put?.047:.023),z=-L-sign*half*sin(open137)
  const dx=lim((floor137(x+.068,z)-floor137(x-.068,z))/.136,-.85,.85)
  const dz=lim((floor137(x,z+.18)-floor137(x,z-.075))/.255,-.85,.85)
  let h=-Infinity
  for(const u of [-.049,.049])for(const v of [-.068,.055,.185])h=max(h,floor137(x+u,z+v)-u*dx-v*dz)
  return {foot:[x,h-(sand137?.016:0),z],normal:unit([-dx,1,-dz])}
 }
 const front137=pad137(1),back137=pad137(-1),rise137=(front137.foot[1]+back137.foot[1])*.5
 const grade137=lim((front137.foot[1]-back137.foot[1])/(2*stance),-.52,.52)
 const crouch137=(sand137?.046:0)+.042*abs(grade137)
 const hips=horiz(short?turn*.28:turn*(.435-.055*load)+transition*transition*.64*(1-.23*finish)+.23*recovery+open137*.77),hip=[shift-(club142<3?.115:put?.04:.021),.948+rise137-crouch137-.018*load-.027*sin(PI*transition)+.041*finish,-L-(put?.056:.009)]
 const spine=unit([-.03-.48*grade137+.08*finish-.084*transition*(1-recovery),1,(put?.68:.49)+crouch137+.24*lim(rise137,-.3,.3)-.335*recovery-(pose?.lift||0)*.19-(pose?.look||0)*.085-(pose?.breath||0)*1.4]),shoulder=add(hip,spine,.537+(pose?.breath||0))
 const side=unit(add(horiz(turn+open137*.38),spine,-dot(horiz(turn+open137*.38),spine)+(short?.028:.085)*(1-lim(abs(sw)*2))))
 const neck=add(shoulder,spine,.129),base=[-.024,.039,-.161],chest=[-.024,.546,-.17]
 // Track the rendered ball in stance space. Hold address through contact,
 // then ease into the flight line independently of the length of the swing.
 let gaze=unit([.06,-.85,1])
 if(!put && phase==='flight' && shot?.track?.length && !window.portrait20){
  const frame=lim(clockShot(),0,shot.track.length-1),i=Math.floor(frame)
  const target=blend(shot.track[i],shot.track[min(i+1,shot.track.length-1)],frame-i)
  const delta=sub(target,world(add(neck,Y,.13)))
  const line=unit([dot(delta,F),delta[1],dot(delta,B)])
  const yaw=lim(Math.atan2(line[0],line[2]),-.25,1.85)
  const pitch=lim(Math.asin(lim(line[1],-1,1)),-.94,.46)
  const q=lim((time-.035)/(chip?.26:.35))
  gaze=unit(blend(gaze,[sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)],q*q*(3-2*q)))
 }
 if(pose&&!put)gaze=unit(blend(gaze,[.94,-.14,.34],pose.look))
 if(drop142)gaze=unit(blend(gaze,[.76,-.61,.22],drop142))
 const face=window.portrait20?unit([0,-.08,1]):gaze,across=unit(cross(Y,face)),headUp=cross(face,across)
 bone(0,base,add(base,Y,.25),hip,add(hip,unit(blend(Y,spine,.32)),.239),hips)
 bone(1,base,chest,hip,shoulder,side)
 bone(2,[-.024,.69,-.156],[-.024,.935,-.156],neck,add(neck,headUp,.25),across)
 let rest=[put?.008:club142>=9?.082:.025,put?.786:.817,-L*.559],grip,d,roll
 // Contact point on the surface of a 42.7 mm ball, measured along the face normal.
 let loftAngle=[10,15,19,22,25,28,32,36,40,45,50,55,59,3][club142]*PI/180
 let sn=sin(loftAngle),cs=cos(loftAngle)
 let settle=phase==='flight'?0:phase==='swing'?lim((swingTiming()[0]+swingTiming()[1]-time)*11):1
 let gap=settle*(club142===0&&lie==='Tee'?.122:club142<3?.043:put?.012:.019)
 let tip=[-R*cs-gap,R*(1-sn)+teeLift(),0],shaft=sub(tip,rest),radius=hypot(...shaft)
 let axisHead=unit([0,shaft[2],-shaft[1]])
 function rotateHead(v){
  let q=add(add(mul(v,cos(roll)),cross(axisHead,v),sin(roll)),axisHead,(1-cos(roll))*dot(axisHead,v))
  let wrap=short?0:.33*recovery*recovery
  return [cos(wrap)*q[0]+sin(wrap)*q[2],q[1],cos(wrap)*q[2]-sin(wrap)*q[0]]
 }
 if(put){
  roll=sw*1.15;grip=add(rest,[.65*sin(roll),.65*(1-cos(roll)),0])
 }else{
  let a=sw*(2.12+.25*recovery)
  let cock=lim((abs(sw)-.18)/.64);cock=cock*cock*(3-2*cock)
  let hinge=sw*(chip?.18:2.04)*cock*(2-cock)
  if(!short&&phase==='swing'&&transition>0)hinge-=.66*sin(PI*load)*transition
  if(!short)hinge+=.61*recovery
  grip=add(rest,[.624*sin(a)+shift-.059*transition*(1-recovery),(.53+.057*load+.033*finish)*(1-cos(a)),(.296-.060*load+.119*recovery)*(cos(a)-1)])
  if(!short){
   grip=add(grip,[-.139,.086,-.036],load*(1-.38*transition))
   const f=lim((finish-.59)/.41),wrap=f*f*(3-2*f)
   grip=blend(grip,add(add(add(shoulder,side,.293),frontFinish(),.208),Y,.236),wrap)
   function frontFinish(){return unit(cross(side,spine))}
  }
  roll=a+hinge
 }
 if(pose){
  roll+=pose.roll-1.67*pose.lift
  grip=add(grip,[-.25*pose.lift+.14*pose.roll,.31*pose.lift+.15*abs(pose.roll)+.45*pose.breath,-.095*pose.lift])
 }
 if(drop142&&!short){
  grip=blend(grip,add(add(add(shoulder,side,.08),front31Drop(),.46),Y,-.32),drop142)
  roll=mix(roll,5.99,drop142)
 }
 function front31Drop(){return unit(cross(side,spine))}
 d=rotateHead(unit(shaft))
 // Keep the hands within the lead arm's reach through the turn.
 const front31=unit(cross(side,spine))
 const take31=lim(load*1.54),fold31=take31*take31*(3-2*take31)
 if(!short&&load>0){
  const root=add(shoulder,side,.184)
  const hand=add(grip,d,-.04),ray=sub(hand,root)
  const reach=dist3(root,hand)
  const desired=mix(reach,.699,1-(1-fold31)**3)
  grip=add(grip,unit(ray),desired-reach)
 }
 // Keep both hands together and limit overextension through the finish.
 if(!short&&finish>.06){
  for(const sign of [-1,1]){
   const ray=sub(add(grip,d,-sign*.04),add(shoulder,side,.184*sign))
   grip=add(grip,unit(ray),-max(0,hypot(...ray)-.685))
  }
 }
 let end=add(grip,d,radius)
 for(let sign of [-1,1]){
 let lead=sign>0,j=lead?8:3,{foot,normal}=lead?front137:back137
 let pivot=lead?0:short?0:lim(.09*transition+1.05*finish*finish) 
 const sole=soles120[pro.outfit118],idx=min(31,Math.floor(pivot*32))
 const lift=lead?sole[0]:mix(sole[idx],sole[idx+1],pivot*32-idx)
 const ank=add(add(foot,normal,lift),[.035*pivot,0,.225*(1-cos(1.31*pivot))-.076*sin(1.31*pivot)]),knee=[sign*.17-(club142<3?.125:put?.04:.022)+shift*(lead?.46:1.38)+.053*pivot,.51-.024*load+.55*foot[1]+.45*rise137-.6*crouch137,foot[2]+.086],thigh=add(hip,hips,.096*sign)
 if(sand137){
  const along=horiz(open137+sign*.066),toe=unit(cross(along,normal))
  const center=add(foot,toe,.063)
  // Follow the local sand plane with a dark compressed center and raised rim.
  loft(center,normal,along,[[.001,.104,.193,[.64,.55,.41]],[.026,.096,.179,[.83,.76,.62]],[.034,.083,.165,[.91,.84,.68]],[.017,.067,.149,[.53,.45,.33]],[.016,.001,.001,[.41,.33,.22]]],[.7,.65,.5],24)
 }
 let thigh0=[-.023+sign*.104,.039,-.161],knee0=[-.023+sign*.116,-.466,-.183],ank0=[-.023+sign*.125,-.851,-.214]
 bone(j+2,thigh0,knee0,thigh,knee,hips)
 bone(j+3,knee0,ank0,knee,ank)
 bone(j+4,ank0,add(ank0,Y,.1),ank,add(ank,add(mul(normal,cos(1.31*pivot)),unit(cross(horiz(open137),normal)),sin(1.31*pivot)),.09),horiz(open137+.65*pivot+sign*.066))
 let root=add(shoulder,side,.184*sign),palm=add(grip,d,-sign*.04)
 // Two-link arm with a bend plane carried by the rotating torso.
 const axis=unit(sub(palm,root)),reach31=dist3(root,palm)
 const restPole=add(mul(side,sign*.57),front31,-.86)
 const tucked=add(add(mul(spine,-1),side,-.20),front31,-.13)
 const pole=lead?blend(restPole,[.38,-1,.05],fold31):blend(restPole,tucked,fold31)
 const bend=unit(add(pole,axis,-dot(axis,pole)))
 const straight=.04+.022*(1-fold31)
 const q31=.341**2-.25*reach31*reach31-.0025;const flex=Math.sqrt(.0025+.5*(q31+Math.hypot(q31,.009)))
 const depth=lead?mix(.032,min(.19,flex),finish):mix(.068,min(.218,flex),lim(abs(sw)*3))
 let elbow=add(blend(root,palm,.497),bend,depth)
 if(!short&&finish>0){
  const f=lim((finish-.17)/.48),weight=f*f*(3-2*f)
  // Deflect the bent elbow around the rotating rib cage.
  const offset=sub(elbow,shoulder),out=dot(offset,side)*sign,front=dot(offset,front31)
  const clearance=pro.outfit118===2?.235:.213
  const push=max(0,clearance-Math.hypot(max(0,out),max(0,front)))
  elbow=add(elbow,unit(add(front31,side,sign*.82)),push*weight)
 }
 let s=lead?[.186,.546,-.171]:[-.241,.546,-.171],e=lead?[.257,.299,-.113]:[-.304,.296,-.19],w=lead?[.299,.207,.048]:[-.342,.091,-.13]
 const sideways=unit(cross(d,rotateHead(X)))
 const rad=unit(add(mul(cross(sideways,d),sign),sideways,lead?.72:-.38))
 let wrist=add(blend(palm,elbow,.177),rad,.023)
 hold119(palm,wrist,d,rad,lead)
 let guide=unit(add(side,front31,sign*.18))
 bone(j,s,e,root,elbow,guide);bone(j+1,e,w,elbow,wrist,guide)
 }
 skinBody()
 link(add(grip,d,-.14),add(grip,d,.139),.016,.012,belt)
 // A shaped blade, iron, or wood. All three move with the shaft.
 function point(x,y,z){return add(end,rotateHead([x,y,z]))}
 function blade(h,z,b=0){return point(-sn*h-b,cs*h,z)}
 function quad(a,b,c,e,color){
  let j=count,n=unit(cross(sub(b,a),sub(c,a)))
  for(let p of [a,b,c,e])vert(p,n,color)
  for(let k of [0,1,2,0,2,3])idx[num++]=j+k
 }
 let heel=blade(.007,-.039,put?.013:.009)
 let dir=unit(sub(grip,heel))
 link(add(grip,d,.13),heel,.0068,.0048,club142<3?navy:silver)
 link(heel,add(heel,dir,.052),.009,.0069,club142<3?belt:silver)
 link(add(heel,dir,.051),add(heel,dir,.064),.0071,.006,belt)
 if(club142<3){
  let size=club142===0?1:.82
  oval(point(-.052*size,.004,.002),.051*size,.031*size,.061*size,belt,rotateHead(Y),rotateHead(X))
  oval(point(-.045*size,-.008,0),.043*size,.019*size,.059*size,navy,rotateHead(Y),rotateHead(X))
  oval(point(-.008*cs,-.008*sn,0),.008,.021*size,.046*size,silver,rotateHead([-sn,cs,0]),rotateHead([cs,sn,0]))
  return
 }
 let rim=put?[[-.017,-.052],[-.017,.052],[-.012,.057],[.009,.057],[.012,.05],[.012,-.052]]:
   [[-.003,-.041],[-.003,.042],[.001,.05],[.011,.055],[.042,.054],[.049,.05],[.051,.041],[.036,-.016],[.024,-.038]]
 let c=put?belt:silver,mid=blade(.011,0),back=blade(.011,0,put?.035:.016)
 for(let i=0;i<rim.length;i++){
  let [a,z]=rim[i],[b,q]=rim[(i+1)%rim.length]
  let u=blade(a,z),v=blade(b,q),w=blade(a,z,put?.035:.019-a*.246),x=blade(b,q,put?.035:.019-b*.246)
  quad(mid,u,v,mid,c);quad(back,x,w,back,put?navy:silver);quad(u,w,x,v,put?navy:shoe)
 }
 if(put){
  quad(blade(.0121,-.0018,.003),blade(.0121,.0018,.003),blade(.0121,.0018,.034),blade(.0121,-.0018,.034),white)
 }else{
  for(let i=1;i<9;i++){
   let h=.004*i
   quad(blade(h,-.025,-.0002),blade(h,.041,-.0002),blade(h+.00085,.041,-.0002),blade(h+.00085,-.025,-.0002),navy)
  }
  quad(blade(.011,-.025,.017),blade(.011,.043,.017),blade(.027,.043,.014),blade(.027,-.025,.014),navy)
 }

}
function dist3(a,b){return hypot(...sub(a,b))}
const layer=gl.createProgram(),mask=gl.createTexture(),gridTex=gl.createTexture(),maskTarget=gl.createFramebuffer()
for(const [type,src] of [[gl.VERTEX_SHADER,`out vec2 uv;void main(){uv=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(uv*2.-1.,0.,1.);}`],
 [gl.FRAGMENT_SHADER,`in vec2 uv;uniform sampler2D image;uniform float strength;out vec4 color;
 void main(){
 if(strength<0.){color=texture(image,uv);return;}if(strength==0.){color=texture(image,vec2(uv.x,1.-uv.y));return;}
 vec2 px=1.18/vec2(textureSize(image,0));
 float a=texture(image,uv).r*.24;
 a+=.19*(texture(image,uv+px).r+texture(image,uv-px).r+texture(image,uv+vec2(px.x,-px.y)).r+texture(image,uv+vec2(-px.x,px.y)).r);
 color=vec4(.025,.047,.074,strength*a);
 }`]]){
 const shader=gl.createShader(type);gl.shaderSource(shader,'#version 300 es\nprecision highp float;\n'+src);gl.compileShader(shader)
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
 gl.attachShader(layer,shader)
}
gl.linkProgram(layer)
let swidth=0,sheight=0
function texture2D(tex){
 gl.bindTexture(gl.TEXTURE_2D,tex)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
 for(let wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE)
}
const strength143=gl.getUniformLocation(layer,'strength')
function composite(strength){
 gl.uniform1f(strength143,strength)
 gl.drawArrays(gl.TRIANGLES,0,3)
}

// Store the stationary player separately from the live putting guide and shadow.
const still=gl.createTexture(),target=gl.createFramebuffer(),color=gl.createRenderbuffer(),depth=gl.createRenderbuffer()
const samples=gl.getParameter(gl.SAMPLES)
let cacheKey='',width120=0,height120=0
function startStill(w,h){
 gl.bindFramebuffer(gl.FRAMEBUFFER,target)
 if(width120!==w||height120!==h){
  width120=w;height120=h
  for(const [buffer,format,slot] of [[color,gl.RGBA8,gl.COLOR_ATTACHMENT0],[depth,gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT]]){
   gl.bindRenderbuffer(gl.RENDERBUFFER,buffer)
   gl.renderbufferStorageMultisample(gl.RENDERBUFFER,samples,format,w,h)
   gl.framebufferRenderbuffer(gl.FRAMEBUFFER,slot,gl.RENDERBUFFER,buffer)
  }
  gl.bindRenderbuffer(gl.RENDERBUFFER,null)
  texture2D(still);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
  gl.bindTexture(gl.TEXTURE_2D,diffuse)
 }
 gl.clearBufferfv(gl.COLOR,0,[0,0,0,0]);gl.clearBufferfv(gl.DEPTH,0,[1])
}
const resolve120=gl.createFramebuffer()
function endStill(w,h){
 gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,resolve120)
 gl.framebufferTexture2D(gl.DRAW_FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,still,0)
 gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT,gl.NEAREST)
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
}
let topology26=""
const pLoc23=new Map();function ploc23(k){if(!pLoc23.has(k))pLoc23.set(k,gl.getUniformLocation(prog,k));return pLoc23.get(k)}
let prevBall=null,groundGrid=new Float32Array(628)
return (eye,f,r,u,t,power,guides)=>{
 F=forward(aim);B=right(aim);O=add(ball,Y,-R);count=num=0
 if(window.walk140){F=forward(window.walk140.a-PI/2);B=right(window.walk140.a-PI/2);O=add(window.walk140.actor,Y,-R)}
 const cw=gl.drawingBufferWidth,ch=gl.drawingBufferHeight
 const key=!window.pose142&&t===0&&phase!=='swing'&&phase!=='flight'?[cw,ch,eye,f,r,u,F,B,O,club,style,golden,!!window.portrait20,teeLift(),JSON.stringify(pro)].join('|'):''
 const hit=key&&cacheKey===key
 const restore=bindTex()
 let prevPhoto
 function paint(a){
 gl.uniform1f(ploc23('opacity'),a)
 gl.bindVertexArray(avatarVAO);gl.uniform1i(ploc23('body119'),1);gl.drawElements(gl.TRIANGLES,bodyCount,gl.UNSIGNED_INT,0)
 gl.bindVertexArray(vao);gl.uniform1i(ploc23('body119'),0);gl.drawElements(gl.TRIANGLES,num,gl.UNSIGNED_INT,0)
 }
 gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
 if(!hit){
 cacheKey=''
 model(t,power)
 gl.useProgram(prog);
 for(let [name,key] of Object.entries({polo20:"shirt",trouser20:"pants",cap20:"cap",skin20:"skin",shoes105:"shoe105",hair106:"hairColor"}))gl.uniform3fv(ploc23(name),shade20(key))
 gl.uniform1i(ploc23("design20"),["Plain","Stripe","Panel","Dot","Pinstripe"].indexOf(pro.pattern))
 gl.uniform1f(ploc23("sunset"),+golden);gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,buf)
 gl.uniform1i(ploc23("look118"),pro.outfit118);const key26=[pro.outfit118,pro.model,window.pose142?.old??club,num,count,pro.shorts105,pro.hair105,pro.kicks108].join('/')
 if(topology26!==key26){gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx.subarray(0,num),gl.STATIC_DRAW);topology26=key26}
 gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,count*12),gl.STREAM_DRAW)
 for(let [key,val] of Object.entries({eye,f,r,u}))gl.uniform3fv(ploc23(key),val)
 gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
 gl.uniform4fv(ploc23('joints119[0]'),new Float32Array(bones.slice(0,13).flat()))
 gl.uniformMatrix3fv(ploc23('frame119'),false,[...F,...Y,...B]);gl.uniform1f(ploc23('build119'),pro.fit-1)
 gl.activeTexture(gl.TEXTURE1);prevPhoto=typeof levels!=='undefined'&&levels?null:gl.getParameter(gl.TEXTURE_BINDING_2D);gl.bindTexture(gl.TEXTURE_2D,photo);gl.activeTexture(gl.TEXTURE0)
 gl.uniform1i(ploc23('original119'),1)
 if(window.walk140||!prevBall||ball[0]!==prevBall[0]||ball[2]!==prevBall[2]){
  prevBall=window.walk140?null:ball
  for(let i=0;i<625;i++){
   let H=height(O[0]+(i%25-18)*.5,O[2]+(Math.floor(i/25)-10)*.5)
   groundGrid[i]=isFinite(H)&&abs(H-O[1])<2?H:O[1]
  }
  gl.uniform4fv(ploc23('terrain26[0]'),groundGrid)
 }
 const occluders=[]
 if(typeof woods!=='undefined'){
  const mid=world([0,1,-.85]),segment=sub(mid,eye)
  const seen=new Set()
  for(let k=0;k<=6&&occluders.length<32;k++){
   const p=blend(eye,mid,k/6)
   for(const tree of woods.get(Math.floor(p[0]/12)*8192+Math.floor(p[2]/12))||[]){
    if(seen.has(tree)||occluders.length>=32)continue
    seen.add(tree)
    const center=[tree.x,tree.y+tree.h*.644,tree.z],radius=min(tree.radius,tree.h*.334)*.83
    const t=lim(dot(sub(center,eye),segment)/max(.001,dot(segment,segment)))
    if(dist3(center,blend(eye,mid,t))<radius+1.2)occluders.push(...center,radius)
   }
  }
 }
 gl.uniform1i(ploc23('count137'),occluders.length/4)
 if(occluders.length)gl.uniform4fv(ploc23('crowns137[0]'),occluders)
 gl.uniform3fv(ploc23('groundOrigin'),O)
 gl.uniform1i(ploc23('shadowPass'),1)

 gl.bindFramebuffer(gl.FRAMEBUFFER,maskTarget)
 if(cw!==swidth||ch!==sheight){
  swidth=cw;sheight=ch
  texture2D(mask)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,cw,ch,0,gl.RED,gl.UNSIGNED_BYTE,null)
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,mask,0)
 }
 gl.bindTexture(gl.TEXTURE_2D,diffuse)
 gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND)
 gl.clearBufferfv(gl.COLOR,0,[0,0,0,0])
 paint(1);gl.uniform1i(ploc23("shadowPass"),0)
 if(key){
  startStill(cw,ch);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS)
  paint(1);endStill(cw,ch);cacheKey=key
 }
 gl.bindFramebuffer(gl.FRAMEBUFFER,null)
 }
 gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND)
 gl.useProgram(layer);gl.bindVertexArray(null)
 gl.bindTexture(gl.TEXTURE_2D,mask);composite(golden?.31:.255)
 if(guides){
  texture2D(gridTex)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,guides)
  composite(0)
 }
 if(key){
  gl.bindTexture(gl.TEXTURE_2D,still);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);composite(-1)
  gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
 }else{
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LESS)
 gl.useProgram(prog);gl.bindVertexArray(vao);gl.bindTexture(gl.TEXTURE_2D,diffuse)
 paint(1)
 }
 if(!hit){gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,prevPhoto)}
 gl.enable(gl.DEPTH_TEST);restore();gl.disable(gl.BLEND);gl.bindVertexArray(null)
}
}

let golden=false
try{golden=localStorage.getItem("links-golden-"+id)==="true"}catch{}
function sunlight(value){
 golden=value
 try{localStorage.setItem("links-golden-"+id,String(value))}catch{}
 render()
}
let style="Full"
