window.game41=async()=>{const T=window.THREE41;const Reflector=(()=>{const {
	Color,
	Matrix4,
	Mesh,
	PerspectiveCamera,
	Plane,
	ShaderMaterial,
	UniformsUtils,
	Vector3,
	Vector4,
	WebGLRenderTarget,
	HalfFloatType
} =T;

class Reflector extends Mesh {

	constructor( geometry, options = {} ) {

		super( geometry );

		this.isReflector = true;

		this.type = 'Reflector';
		this.camera = new PerspectiveCamera();

		const scope = this;

		const color = ( options.color !== undefined ) ? new Color( options.color ) : new Color( 0x7F7F7F );
		const textureWidth = options.textureWidth || 512;
		const textureHeight = options.textureHeight || 512;
		const clipBias = options.clipBias || 0;
		const shader = options.shader || Reflector.ReflectorShader;
		const multisample = ( options.multisample !== undefined ) ? options.multisample : 4;

		//

		const reflectorPlane = new Plane();
		const normal = new Vector3();
		const reflectorWorldPosition = new Vector3();
		const cameraWorldPosition = new Vector3();
		const rotationMatrix = new Matrix4();
		const lookAtPosition = new Vector3( 0, 0, - 1 );
		const clipPlane = new Vector4();

		const view = new Vector3();
		const target = new Vector3();
		const q = new Vector4();

		const textureMatrix = new Matrix4();
		const virtualCamera = this.camera;

		const renderTarget = new WebGLRenderTarget( textureWidth, textureHeight, { samples: multisample, type: HalfFloatType } );

		const material = new ShaderMaterial( {
			name: ( shader.name !== undefined ) ? shader.name : 'unspecified',
			uniforms: UniformsUtils.clone( shader.uniforms ),
			fragmentShader: shader.fragmentShader,
			vertexShader: shader.vertexShader
		} );

		material.uniforms[ 'tDiffuse' ].value = renderTarget.texture;
		material.uniforms[ 'color' ].value = color;
		material.uniforms[ 'textureMatrix' ].value = textureMatrix;

		this.material = material;

		this.onBeforeRender = function ( renderer, scene, camera ) {

			reflectorWorldPosition.setFromMatrixPosition( scope.matrixWorld );
			cameraWorldPosition.setFromMatrixPosition( camera.matrixWorld );

			rotationMatrix.extractRotation( scope.matrixWorld );

			normal.set( 0, 0, 1 );
			normal.applyMatrix4( rotationMatrix );

			view.subVectors( reflectorWorldPosition, cameraWorldPosition );

			// Avoid rendering when reflector is facing away

			if ( view.dot( normal ) > 0 ) return;

			view.reflect( normal ).negate();
			view.add( reflectorWorldPosition );

			rotationMatrix.extractRotation( camera.matrixWorld );

			lookAtPosition.set( 0, 0, - 1 );
			lookAtPosition.applyMatrix4( rotationMatrix );
			lookAtPosition.add( cameraWorldPosition );

			target.subVectors( reflectorWorldPosition, lookAtPosition );
			target.reflect( normal ).negate();
			target.add( reflectorWorldPosition );

			virtualCamera.position.copy( view );
			virtualCamera.up.set( 0, 1, 0 );
			virtualCamera.up.applyMatrix4( rotationMatrix );
			virtualCamera.up.reflect( normal );
			virtualCamera.lookAt( target );

			virtualCamera.far = camera.far; // Used in WebGLBackground

			virtualCamera.updateMatrixWorld();
			virtualCamera.projectionMatrix.copy( camera.projectionMatrix );

			// Update the texture matrix
			textureMatrix.set(
				0.5, 0.0, 0.0, 0.5,
				0.0, 0.5, 0.0, 0.5,
				0.0, 0.0, 0.5, 0.5,
				0.0, 0.0, 0.0, 1.0
			);
			textureMatrix.multiply( virtualCamera.projectionMatrix );
			textureMatrix.multiply( virtualCamera.matrixWorldInverse );
			textureMatrix.multiply( scope.matrixWorld );

			// Now update projection matrix with new clip plane, implementing code from: http://www.terathon.com/code/oblique.html
			// Paper explaining this technique: http://www.terathon.com/lengyel/Lengyel-Oblique.pdf
			reflectorPlane.setFromNormalAndCoplanarPoint( normal, reflectorWorldPosition );
			reflectorPlane.applyMatrix4( virtualCamera.matrixWorldInverse );

			clipPlane.set( reflectorPlane.normal.x, reflectorPlane.normal.y, reflectorPlane.normal.z, reflectorPlane.constant );

			const projectionMatrix = virtualCamera.projectionMatrix;

			q.x = ( Math.sign( clipPlane.x ) + projectionMatrix.elements[ 8 ] ) / projectionMatrix.elements[ 0 ];
			q.y = ( Math.sign( clipPlane.y ) + projectionMatrix.elements[ 9 ] ) / projectionMatrix.elements[ 5 ];
			q.z = - 1.0;
			q.w = ( 1.0 + projectionMatrix.elements[ 10 ] ) / projectionMatrix.elements[ 14 ];

			// Calculate the scaled plane vector
			clipPlane.multiplyScalar( 2.0 / clipPlane.dot( q ) );

			// Replacing the third row of the projection matrix
			projectionMatrix.elements[ 2 ] = clipPlane.x;
			projectionMatrix.elements[ 6 ] = clipPlane.y;
			projectionMatrix.elements[ 10 ] = clipPlane.z + 1.0 - clipBias;
			projectionMatrix.elements[ 14 ] = clipPlane.w;

			// Render
			scope.visible = false;

			const currentRenderTarget = renderer.getRenderTarget();

			const currentXrEnabled = renderer.xr.enabled;
			const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;

			renderer.xr.enabled = false; // Avoid camera modification
			renderer.shadowMap.autoUpdate = false; // Avoid re-computing shadows

			renderer.setRenderTarget( renderTarget );

			renderer.state.buffers.depth.setMask( true ); // make sure the depth buffer is writable so it can be properly cleared, see #18897

			if ( renderer.autoClear === false ) renderer.clear();
			renderer.render( scene, virtualCamera );

			renderer.xr.enabled = currentXrEnabled;
			renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;

			renderer.setRenderTarget( currentRenderTarget );

			// Restore viewport

			const viewport = camera.viewport;

			if ( viewport !== undefined ) {

				renderer.state.viewport( viewport );

			}

			scope.visible = true;

		};

		this.getRenderTarget = function () {

			return renderTarget;

		};

		this.dispose = function () {

			renderTarget.dispose();
			scope.material.dispose();

		};

	}

}

Reflector.ReflectorShader = {

	name: 'ReflectorShader',

	uniforms: {

		'color': {
			value: null
		},

		'tDiffuse': {
			value: null
		},

		'textureMatrix': {
			value: null
		}

	},

	vertexShader: /* glsl */`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,

	fragmentShader: /* glsl */`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`
};

return Reflector
})();
function lighting(renderer,world,camera,lake,sun){
 const hdr=renderer.extensions.has('EXT_color_buffer_float')
 const frame=new T.WebGLRenderTarget(1,1,{type:hdr?T.HalfFloatType:T.UnsignedByteType,depthTexture:new T.DepthTexture(1,1),samples:Math.min(2,renderer.capabilities.maxSamples)})
 const size=2048
 const map=new T.WebGLRenderTarget(size,size,{depthTexture:new T.DepthTexture(size,size)})
 const glow=new T.WebGLRenderTarget(1,1,{depthBuffer:false,type:hdr?T.HalfFloatType:T.UnsignedByteType})
 const light=new T.OrthographicCamera(-92,92,92,-92,1,340)
 const origin=new T.Vector3(1e4,0,0),dir=sun.position.clone().normalize()
 const particles=new T.BufferGeometry()
 const seeds=new Float32Array(360*3)
 for(let i=0;i<seeds.length;i++)seeds[i]=Math.random()
 particles.setAttribute('position',new T.BufferAttribute(seeds,3))
 const pollen=new T.Points(particles,new T.ShaderMaterial({
 uniforms:{time:{value:0}},transparent:true,depthWrite:false,blending:T.AdditiveBlending,
 vertexShader:`uniform float time;varying float strength;
 void main(){
 vec3 p=position*vec3(36.,10.,36.);
 p.x+=time*.36+sin(time*.4+p.z)*.42;p.y+=sin(time*.6+p.x)*.22;
 p.z+=time*.15;p=mod(p-cameraPosition+vec3(18.,5.,18.),vec3(36.,10.,36.))-vec3(18.,5.,18.);
 vec4 v=viewMatrix*vec4(p+cameraPosition,1.);
 strength=.32*smoothstep(1.,3.,length(p))*(1.-smoothstep(8.,17.,length(p)))*(1.-smoothstep(25.,45.,cameraPosition.y));
 gl_Position=projectionMatrix*v;gl_PointSize=clamp(12./max(1.,-v.z),1.,3.5);
 }`,
 fragmentShader:`varying float strength;void main(){gl_FragColor=vec4(1.,.87,.55,strength*(1.-smoothstep(.1,.5,length(gl_PointCoord-.5))));}`
 }))
 pollen.frustumCulled=false;world.add(pollen)
 const uniforms={colorTex:{value:frame.texture},depthTex:{value:frame.depthTexture},lightTex:{value:map.depthTexture},halo:{value:glow.texture},pixels:{value:new T.Vector2()},eye:{value:camera.position},lightVP:{value:new T.Matrix4()},inv:{value:new T.Matrix4()},sunDir:{value:dir}}
 const vert='varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}'
 const common=`varying vec2 st;uniform sampler2D colorTex,depthTex,lightTex,halo;
 uniform vec2 pixels;uniform mat4 inv,lightVP;uniform vec3 eye,sunDir;
 vec3 worldAt(vec2 uv){vec4 w=inv*vec4(uv*2.-1.,texture2D(depthTex,uv).r*2.-1.,1.);return w.xyz/w.w;}
 vec3 shadowAt(vec3 p){return (lightVP*vec4(p,1.)).xyz*.5+.5;}
 float coverage(vec3 s){return 1.-smoothstep(.394,.497,max(abs(s.x-.5),abs(s.y-.5)));}
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 `
 function pass(code){return new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:common+code,depthTest:false,depthWrite:false})}
 const shafts=pass(`
 void main(){
 vec3 ray=worldAt(st)-eye;float d=min(length(ray),135.);ray=normalize(ray);
 float scatter=0.,jitter=hash(gl_FragCoord.xy);
 for(int i=0;i<13;i++){
 vec3 pos=eye+ray*(d*(float(i)+jitter)/13.);
 vec3 l=shadowAt(pos);
 float vis=step(l.z-.0005,texture2D(lightTex,l.xy).r);
 scatter+=mix(.52,vis,coverage(l))*exp(-max(pos.y-6.,0.)*.06);
 }
 scatter*=d*.000016*(.6+3.4*pow(max(dot(ray,sunDir),0.),5.));
 vec3 shine=vec3(0.);
 for(int j=0;j<14;j++){
 float t=float(j)*2.39996;vec3 c=texture2D(colorTex,st+pixels*vec2(cos(t),sin(t))*sqrt(float(j))*2.8).rgb;
 shine+=max(vec3(0.),c-.72);
 }
 gl_FragColor=vec4(shine/14.,scatter);
 }`)
 const composite=pass(`
 float pcss(vec3 q){
 float mask=coverage(q);
 if(mask<.002)return 0.;
 float blocker=0.,weight=0.;
 float theta=hash(gl_FragCoord.xy)*6.283;
 vec2 ray=vec2(cos(theta),sin(theta));
 mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 for(int i=0;i<9;i++){
 ray=rot*ray;
 float z=texture2D(lightTex,q.xy+ray*sqrt(float(i))*.0013).r;
 if(z<q.z-.00049){blocker+=z;weight+=1.;}
 }
 if(weight<.5)return 0.;
 float separation=(q.z-blocker/weight)*339.;
 float radius=clamp(.061+.038*separation,.061,.86)/184.;
 float shade=0.;
 for(int i=0;i<18;i++){
 ray=rot*ray;float r=sqrt((float(i)+.3)/18.);
 shade+=step(texture2D(lightTex,q.xy+ray*radius*r).r,q.z-.00032-r*radius*.45);
 }
 return mask*shade/18.;
 }
 void main(){
 vec3 p=worldAt(st);vec3 c=texture2D(colorTex,st).rgb;
 if(length(p-eye)<225.)c*=1.-.405*pcss(shadowAt(p));
 vec4 b=texture2D(halo,st)*.32;
 for(int j=0;j<8;j++){float a=float(j)*.785398;b+=texture2D(halo,st+vec2(cos(a),sin(a))*pixels*5.)*.085;}
 c+=b.rgb*.21+vec3(1.,.91,.72)*b.a;
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`)
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),shafts),screen=new T.Scene(),ortho=new T.OrthographicCamera()
 quad.frustumCulled=false;screen.add(quad)
 const res=new T.Vector2()
 let dirty=true
 return {invalidate(){dirty=true},waterOnly(objects){
 if(frame.width!==renderer.domElement.width||frame.height!==renderer.domElement.height)return
 renderer.setRenderTarget(frame);renderer.autoClear=false
 try{for(const mesh of objects)renderer.render(mesh,camera)}finally{renderer.autoClear=true;renderer.setRenderTarget(null)}
 quad.material=composite;renderer.render(screen,ortho)
 },render(){
 renderer.getDrawingBufferSize(res)
 if(frame.width!==res.x||frame.height!==res.y){
 frame.setSize(res.x,res.y);glow.setSize(Math.ceil(res.x/3),Math.ceil(res.y/3));uniforms.pixels.value.set(1/res.x,1/res.y)
 }
 const dir43=sun.position.clone().normalize()
 if(dir.distanceToSquared(dir43)>.001){dir.copy(dir43);dirty=true}
 camera.updateMatrixWorld()
 if(dirty||Math.hypot(camera.position.x-origin.x,camera.position.z-origin.z)>32){
 origin.copy(camera.position);origin.y=6
 light.position.copy(origin).addScaledVector(dir,170);light.lookAt(origin);light.updateMatrixWorld()
 uniforms.lightVP.value.multiplyMatrices(light.projectionMatrix,light.matrixWorldInverse)
 lake.visible=pollen.visible=false
 renderer.setRenderTarget(map);renderer.render(world,light)
 lake.visible=pollen.visible=true;dirty=false
 }
 pollen.material.uniforms.time.value=performance.now()*.001
 uniforms.inv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse)
 renderer.setRenderTarget(frame);renderer.render(world,camera)
 quad.material=shafts;renderer.setRenderTarget(glow);renderer.render(screen,ortho)
 quad.material=composite;renderer.setRenderTarget(null);renderer.render(screen,ortho)
 }}
}

async function fetch(path){const value=window.data41[path];if(!value)throw Error('Missing '+path)
 return {json:()=>value,arrayBuffer:async()=>new Response(new Blob(value.map(decode)).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}}
const $=s=>document.getElementById(s),V=T.Vector3,scene=new T.Scene,camera=new T.PerspectiveCamera(52,1,.12,4000)
const ren=new T.WebGLRenderer({antialias:true});const screen41=document.getElementById('scene');screen41.before(ren.domElement);ren.domElement.style.pointerEvents='none'
const pending=[]
const tex=new T.TextureLoader()
function texture(f){let t;pending.push(new Promise((resolve,reject)=>t=tex.load(art41[f],resolve,undefined,reject)));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
const drift140={value:0}
const sky=texture('sky.jpg');sky.mapping=T.EquirectangularReflectionMapping;const dusk=texture('evening.jpg'),late43={value:0}
sky.wrapS=dusk.wrapS=T.RepeatWrapping
const dome=new T.Mesh(new T.SphereGeometry(2600,32,18),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{drift140,dayMap:{value:sky},nightMap:{value:dusk},late:late43},
 vertexShader:`varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w;}`,
 fragmentShader:`varying vec3 ray;uniform float drift140;uniform sampler2D dayMap,nightMap;uniform float late;
 void main(){
 vec3 d=normalize(ray);
 vec2 uv=vec2(.267+drift140*.00064+atan(d.x,d.z)*.15915494,.5+asin(clamp(d.y,-.999,.999))*.31831);
 vec3 col=mix(texture2D(dayMap,uv).rgb*1.19,vec3(.65,.77,.84),.14+.36*exp(-max(d.y,0.)*17.));
 if(late>.5)col=texture2D(nightMap,uv+vec2(.036,0.)).rgb*vec3(1.15,.99,.87)+pow(max(dot(d,normalize(vec3(.9,.23,-.34))),0.),24.)*vec3(.25,.126,.03);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`}))
dome.frustumCulled=false;dome.renderOrder=-50;scene.add(dome)
T.ShaderChunk.fog_fragment=T.ShaderChunk.fog_fragment.replace('fogDensity * fogDensity * vFogDepth * vFogDepth','fogDensity * max(0.,vFogDepth-36.)')
const fog=scene.fog=new T.FogExp2(0xc9d9e3,.00104)
const fill43=new T.HemisphereLight(0xeaf2ff,0xaab38a,1.68);scene.add(fill43)
let sun=new T.DirectionalLight(0xfff1d8,2.51);sun.position.set(-70,102,45);scene.add(sun)
const routes=await fetch('east/routes.json').then(r=>r.json())
const {trees,holes}=await fetch('east/layout.json').then(r=>r.json()),H=new Float32Array(await fetch('east/fine.bin').then(r=>r.arrayBuffer()))
function ground(x,z){return H[Math.round(2*Math.min(600,Math.max(0,z)))*2801+Math.round(2*Math.min(1400,Math.max(0,x)))]||0}
const cuts=texture('cuts.png'),banks=texture('banks.png'),tone=texture('tone.png')
for(let t of [cuts,banks,tone]){t.colorSpace=T.NoColorSpace;t.anisotropy=8}
const land=texture('land.jpg'),grass=texture('turf3.jpg'),sand=texture('sand3.jpg')
for(let m of [grass,sand])m.wrapS=m.wrapT=T.RepeatWrapping
const pours=texture('pours.png');pours.colorSpace=T.NoColorSpace;const paving=texture('path.jpg');paving.wrapS=paving.wrapT=T.RepeatWrapping
const relief=texture('relief.png'),raked=texture('raked.jpg'),flow=texture('flow.png')
for(let t of [relief,raked,flow]){t.colorSpace=T.NoColorSpace;t.anisotropy=8}
raked.wrapS=raked.wrapT=T.RepeatWrapping
const bent=texture('bent.png'),quartz=texture('quartz.png')
for(const m of [bent,quartz]){m.colorSpace=T.NoColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.anisotropy=8}
const localImage70=async url=>tex.loadAsync(window.image70?await window.image70(url):url)
for(const t of [grass,sand,paving]){t.flipY=false;t.colorSpace=T.NoColorSpace;t.anisotropy=4}
const land71=await localImage70('links/mary71.png')
land71.flipY=false
const turf=new T.MeshLambertMaterial({map:land})
turf.onBeforeCompile=s=>{
 s.vertexShader='uniform sampler2D relief;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 transformed.y+=(texture2D(relief,uv+vec2(.5/2800.,-.5/1200.)).g*255.-128.)/610.;`)
 Object.assign(s.uniforms,{drift140,land71:{value:land71},bent:{value:bent},quartz:{value:quartz},pours:{value:pours},relief:{value:relief},raked:{value:raked},paving:{value:paving},banks:{value:banks},grass:{value:grass},sand:{value:sand},cuts:{value:cuts},tone:{value:tone}})
 s.fragmentShader='uniform float drift140;uniform sampler2D land71,bent,quartz,pours,relief,raked,paving,banks,grass,sand,cuts,tone;float hash5(vec2 p){vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}float noise5(vec2 p){vec2 a=floor(p),t=fract(p);t=t*t*(3.-2.*t);return mix(mix(hash5(a),hash5(a+vec2(1,0)),t.x),mix(hash5(a+vec2(0,1)),hash5(a+1.),t.x),t.y);}\n'+s.fragmentShader.replace('#include <map_fragment>',`
 vec2 p=vMapUv*vec2(1400.,600.);
 vec3 field=(texture2D(cuts,vMapUv+vec2(.5/2800.,-.5/1200.)).rgb*255.-128.)/17.;
 vec3 b=(texture2D(banks,vMapUv+vec2(.5/2800.,-.5/1200.)).rgb*255.-128.)/17.;
 float shade=texture2D(tone,vMapUv).r*1.536;
 float aa=clamp(length(fwidth(p))*.47,.055,.56);
 vec2 rot=mat2(.8,.6,-.6,.8)*p;
 vec3 closeTex=texture2D(bent,p*.53).rgb-.5;
 vec3 midTex=texture2D(bent,rot*.158).rgb-.5;
 vec3 farTex=texture2D(bent,p*.049).rgb-.5;
 float d=texture2D(grass,p/3.).g;
 float tufts=texture2D(bent,rot*.294).b-.5;
 float tiny=texture2D(bent,rot*1.25).r-.5;
 float blendNoise=noise5(p*2.65)-.5;


 float grain=texture2D(grass,p*.71).g;
 float e=texture2D(sand,p/1.9).r;
 float angle=dot(normalize(vViewPosition.xz),vec2(.819,.574));
 float line=sin(dot(p,vec2(.402,.282))+.21*noise5(p*.14));
 float second=sin(dot(p,vec2(-.331,.473))+.14*noise5(p*.12));
 float mow=(.68+.36*angle)*smoothstep(-.21,.21,line)+(.51-.3*angle)*smoothstep(-.21,.21,second)-.595;
 float mottled=noise5(p*1.17)*.6+noise5(p*.19)*.4-.5;
 float fw=smoothstep(-aa,aa,field.x);
 float gr=smoothstep(-aa,aa,field.y);
 float tee=smoothstep(-aa,aa,field.z);
 vec3 base=mix(vec3(.058,.121,.024),vec3(.118,.213,.043),.42+mottled);
 base*=1.+.32*tufts+.28*midTex.g+.22*closeTex.g+.28*blendNoise;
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
   float grain71=hash5(floor(st71*92.))-.5;
   float lawn71=texture2D(grass,st71*.31).g-.29;
   lawn71+=.61*(texture2D(grass,mat2(.82,.57,-.57,.82)*st71*.147).r-.36);
   float mot71=noise5(st71*.243)+noise5(st71*.77)-1.;
   float c113=cos(-0.210),s113=sin(-0.210);
   vec2 lanes113=mat2(c113,s113,-s113,c113)*st71;
   float mow71=(.65*tanh(3.1*sin(lanes113.x*1.840))+.35*tanh(3.1*sin(lanes113.y*1.840)))*(1.-smoothstep(.49,2.1,width71*1.840));
   float micro71=lawn71*.96+.068*mot71+grain71*.144;
   vec2 lanes71=lanes113;
   float track71=tanh(6.4*sin(lanes71.x*0.810+.11*sin(lanes71.y*.083)));
   float cross71=tanh(6.4*sin(lanes71.y*0.810));
   float angle71=dot(view71.xz,vec2(.841,-.541));
   float stripe71=0.062*track71*(.77+.49*angle71)+0.033*cross71*(.78-.52*angle71);
   float flecks71=noise5(st71*1.63)*.53+noise5(st71*.42)*.47-.5;
   float dry71=noise5(st71*.067+.12*mot71);
   float roll71=1.-clamp(dot(view71,norm71),0.,1.);
   float fw71=smoothstep(-aa,aa,field.x);
   float secondary71=smoothstep(-1.55-aa,-1.55+aa,field.x);
   float nap71=1.+near71*micro71*.79+.03*mot71+stripe71+.075*flecks71+.057*(dry71-.5)+(.012*mow71+.007*dot(view71,vec3(.75,0.,.65))*mow71);
   // Sample independent Maryland fairway and rough swatches with mirrored wrapping.
   vec2 patch71=1.-abs(2.*fract(lanes71*.017+.027*mot71)-1.);
   vec2 sample71=(patch71*92.+2.)/vec2(96.,192.);
   vec3 shortPhoto71=texture2D(land71,sample71).rgb;
   vec3 longPhoto71=texture2D(land71,sample71+vec2(0.,.5)).rgb;
   vec3 short71=mix(vec3(.159,.304,.062),shortPhoto71*shortPhoto71,.48)*nap71*nap71+vec3(.038,.042,.009)*pow(roll71,4.)*light71;
   base=mix(base,longPhoto71*longPhoto71,.44*(1.-0.));
   base*=1.+.62*micro71*near71+.082*flecks71;
   base=mix(base,vec3(.106,.242,.042)*(1.+near71*micro71*1.33+.055*mot71),secondary71);
   base=mix(base,short71,fw71)*(1.-.096*4.*fw71*(1.-fw71));
   float tee71=smoothstep(-aa,aa,field.z);
   float lines71=tanh(sin(lanes71.y*2.52)*5.7);
   float cuts71=.038*tanh(5.*sin(dot(vec2(1.32,2.06),st71)))+.02*tanh(5.*sin(dot(vec2(2.06,-1.32),st71)));
   vec3 pad71=vec3(.165,.335,.06)*(1.+near71*1.42*micro71+.11*lines71+cuts71+.037*noise5(st71*5.));
   base=mix(base,vec3(.106,.227,.042)*(1.+micro71*near71),smoothstep(-.72-aa,-.72+aa,field.z));
   base=mix(base,pad71,tee71)*(1.-.112*exp(-abs(field.z)*16.));
   float gra71=texture2D(grass,st71*.68).r-.36;
   float blades71=grain71*.084+.04*noise5(st71*78.)-.02;
   float spec71=.079*pow(max(0.,dot(view71,reflect(-sun71,norm71))),6.);
   float greenStripe71=(.048+.038*dot(view71,vec3(.7,0.,.7)))*mow71;
   float velvet71=1.+near71*(blades71+.37*gra71)+.018*mot71+greenStripe71+spec71;
   float flock71=noise5(st71*.09+.3*noise5(st71*.4))-.5;
   vec3 bend71=vec3(1.,1.015,1.026)*(1.+.018*noise5(st71*7.))*(1.+.039*(noise5(st71*2.3)-.5)+.022*(noise5(st71*.55)-.5));
   bend71*=velvet71*(vec3(1.)+vec3(.12,.076,-.037)*flock71);
   vec3 green71=vec3(64.000,115.000,31.000)/255.*bend71*bend71+vec3(.035,.051,.014)*pow(roll71,3.)*light71;
   float sheen113=dot(view71.xz,vec2(c113,-s113));
   float velvet113=.048*near71*(lawn71+.48*gra71)+.025*flock71+.013*mot71;
   green71*=1.+velvet113+.043*mow71*sheen113+.035*track71+.017*cross71;
   vec3 collar71=vec3(27.,64.,8.)/255.*bend71*bend71*(.94+micro71*near71);
   base=mix(base,collar71,smoothstep(-1.28-aa,-1.28+aa,field.y));
   base=mix(base,green71,smoothstep(-aa,aa,field.y));
   float fine71=texture2D(sand,st71*.291).r-.392;
   float fleck71=texture2D(sand,st71.yx*1.041).r-.405;
   float sweep71=dot(st71,vec2(4.81,-4.25))+.66*noise5(st71*.54)+.09*noise5(st71*5.)+.76*sin(st71.y*.49)+.96*sin(st71.x*.64)+.16*mot71;
   float trail71=smoothstep(.80,.985,cos(sweep71));
   float comb71=(1.-smoothstep(.017,.066,width71))*.069*sin(sweep71*17.5)-.042*trail71;
   float grains71=(.935+near71*(.84*fine71+.34*fleck71+grain71*.11+comb71*.84)+mot71*.068)*(1.-.195*max(0.,1.-norm71.y));

   vec2 bankUV=vMapUv+vec2(.5/2800.,-.5/1200.);
   vec2 bankStep=vec2(.62/1400.,.62/600.);
   vec2 bankX=vec2(bankStep.x,0.);
   vec2 bankY=vec2(0.,bankStep.y);
   float bankCenter=texture2D(banks,bankUV).r;
   float bankAxial=texture2D(banks,bankUV-bankX).r+texture2D(banks,bankUV+bankX).r
                 +texture2D(banks,bankUV-bankY).r+texture2D(banks,bankUV+bankY).r;
   float bankDiagonal=texture2D(banks,bankUV-bankStep).r+texture2D(banks,bankUV+bankStep).r
                    +texture2D(banks,bankUV-bankX+bankY).r+texture2D(banks,bankUV+bankX-bankY).r;
   float bank71=((4.*bankCenter+2.*bankAxial+bankDiagonal)*(255./16.)-128.)/17.;
   float edge71=clamp(.53*fwidth(bank71),.008,.29);
   float lip=bank71;
   float rimWidth=.055;
   float apron=1.-smoothstep(.28,1.93,-lip);
   vec3 crown=vec3(.093,.143,.043)*(1.+.64*micro71+.15*mot71);
   vec3 face=vec3(.055,.071,.022);
   float faceStart=-rimWidth;
   float floorStart=0.;
   
   float dirt71=smoothstep(faceStart-edge71,faceStart+edge71,lip);
   float sand71=smoothstep(floorStart-edge71,floorStart+edge71,lip);
   float shadeDistance=max(0.,lip-floorStart);
   float occlusion=exp(-shadeDistance*4.7);
   vec3 smoothN=normalize(vNormal)*mat3(viewMatrix);
   float shadeSide=smoothstep(.0,.64,dot(smoothN.xz,vec2(.79,-.61)));
   float shade76=.16*(.3+.7*shadeSide)*exp(-shadeDistance*2.3);
   sandColor=vec3(.86,.83,.8)*(.91+.65*(grains71-.9)+.05*mot71);
   sandColor*=vec3(1.)-vec3(.26,.235,.19)*occlusion-vec3(1.,.91,.73)*shade76;
   
   float bevel113=exp(-abs(lip-floorStart)*2.4);
   float rake113=sin(74.*lip+.45*mot71)*(1.-smoothstep(.015,.06,width71));
   float wind113=smoothstep(.04,.65,1.-abs(smoothN.y));
   sandColor*=vec3(1.)+vec3(.073,.056,.025)*mot71+vec3(.034*rake113-.13*bevel113+.085*wind113);
   sandColor=mix(sandColor,sandColor*vec3(.85,.77,.65),.58*bevel113);
   bunkerDirt=dirt71;
   bunkerSand=sand71;
   bunkerSod=face*(.93+.27*grain71+.2*mot71);
   base=mix(base,crown,apron*.69);
   float rim71=clamp(.29-.218*b.z,0.,.32);
   float tracks71=exp(-pow(abs(rim71-.151)*19.,2.));
   float grit71=hash5(floor(st71*94.))-.5;
   float pathNoise71=noise5(st71*.84);
   vec3 stones71=texture2D(paving,st71*.37).rgb;
   float joint71=(1.-smoothstep(.002,.01,abs(fract(lanes71.x*.35)-.5)))*(1.-smoothstep(.04,.15,aa));
   vec3 mix71=.365+.856*stones71+.081*tracks71+.078*pathNoise71+.095*grit71-.128*joint71;
   path71=vec3(135.,128.,112.)/255.*mix71*mix71;
   path71=mix(path71,vec3(.056,.062,.017),.52*smoothstep(.224,.291,rim71+.022*pathNoise71));
 }

 base=mix(base,path71,smoothstep(-aa,aa,b.z));
 base=mix(base,vec3(.153,.142,.066),smoothstep(-1.45,-.09,b.y));
 base=mix(base,bunkerSod,bunkerDirt);
 base=mix(base,sandColor,bunkerSand);
 
 diffuseColor.rgb=base*mix(pow(max(.22,shade),1.14),.49+.51*shade,max(gr,bunkerSand));
 diffuseColor.rgb*=1.-.15*smoothstep(.39,.75,noise5(p*.014+drift140*vec2(.046,.018)));
 diffuseColor.rgb*=mix(texture2D(relief,vMapUv).b,1.,bunkerSand);
 `)
}
const dense=new Set(await fetch('east/dense.json').then(r=>r.json()))
function cubic(a,b,c,d,t){return b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))}
function smoothH(x,z){
 const i=Math.floor(x*2),j=Math.floor(z*2),m=j*2801+i
 const t=x*2-i
 function row(n){return cubic(H[n-1],H[n],H[n+1],H[n+2],t)}
 return cubic(row(m-2801),row(m),row(m+2801),row(m+5602),z*2-j)
}
const sandTiles=[]
// Keep the coarse cell visible until its full-resolution mesh is complete.
const fineGrid152=new T.PlaneGeometry(25,25,200,200).rotateX(-Math.PI/2)
function updateSand(){
 const deadline=performance.now()+1.2
 const moving=window.busy141
 for(const t of sandTiles){
  const d=Math.hypot(camera.position.x-t.i-12.5,camera.position.z-t.j-12.5)
  if(d>78)t.work=null
  if(d<55&&!t.fine){
   if(moving&&performance.now()>deadline)continue
   t.work??=tileWork152(t.i,t.j,25,true,moving)
   let part
   do{part=t.work.next()}while(!part.done&&(!moving||performance.now()<deadline))
   if(!part.done)continue
   t.fine=part.value;t.work=null
   t.base.visible=false
  }else if(d>78&&t.fine){
   scene.remove(t.fine)
   t.fine.geometry.dispose()
   t.fine=null
   t.base.visible=true
  }
 }
}
function tile5(i,j,size,detail){return tileWork152(i,j,size,detail,false).next().value}
function* tileWork152(i,j,size,detail,slice){
 const n=detail?size*8:size*2
 let geo=detail?fineGrid152.clone():new T.PlaneGeometry(size,size,n,n).rotateX(-Math.PI/2)
 const {position:p,uv}=geo.attributes
 for(let k=0;k<p.count;k++){
 if(slice&&k%2048===0)yield
 const x=i+size*.5+p.getX(k),z=j+size*.5+p.getZ(k)
 let h=ground(x,z)
 if(detail&&x>1&&x<1399&&z>1&&z<599){
 h=smoothH(x,z)
 if(x===i||x===i+size||z===j||z===j+size){
 const u=Math.floor(x*2)*.5,v=Math.floor(z*2)*.5
 h=ground(u,v)*(1-2*(x-u+z-v))+ground(u+.5,v)*2*(x-u)+ground(u,v+.5)*2*(z-v)
 }
 }
 p.setXYZ(k,x,h,z);uv.setXY(k,x/1400,1-z/600)}
 geo.computeVertexNormals();const mesh=new T.Mesh(geo,turf);scene.add(mesh);return mesh
}
for(let j=0;j<24;j+=2)for(let i=0;i<56;i+=2){
 const key=i+56*j
 if([0,1,56,57].some(k=>dense.has(key+k))){
 for(let v=0;v<2;v++)for(let u=0;u<2;u++){
 const x=(i+u)*25,z=(j+v)*25,base=tile5(x,z,25,false)
 if(dense.has(key+u+56*v))sandTiles.push({i:x,j:z,base})
 }
 }else tile5(i*25,j*25,50,false)
}
let surround=new T.Mesh(new T.PlaneGeometry(4800,4800),new T.MeshLambertMaterial({color:0x284025}))
surround.material.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`vec2 uv6=(inverse(viewMatrix)*vec4(-vViewPosition,1.)).xz;
 diffuseColor.rgb*=.9+.17*sin(uv6.x*.26+sin(uv6.y*.155))*cos(uv6.y*.21)+.15*cos(uv6.x*.071+uv6.y*.031);`)
}
surround.rotation.x=-Math.PI/2;surround.position.set(700,-2,300);scene.add(surround)
const ripples=texture('waternormals.jpg');ripples.colorSpace=T.NoColorSpace;ripples.wrapS=ripples.wrapT=T.RepeatWrapping
const mirrorShader=Reflector.ReflectorShader
function water8(geo,w,h){return new Reflector(geo,{textureWidth:w,textureHeight:h,multisample:0,clipBias:.001,shader:{
 uniforms:mirrorShader.uniforms,
 vertexShader:'varying vec2 shore;varying vec3 world;\n'+mirrorShader.vertexShader.replace('vUv =','shore=uv;world=(modelMatrix*vec4(position,1.)).xyz;vUv ='),
 fragmentShader:`uniform vec3 sun43;uniform sampler2D coast,flow,waterN,tDiffuse;
 varying vec4 vUv;varying vec2 shore;varying vec3 world;
 float hash64(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise64(vec2 p){vec2 f=fract(p);p=floor(p);f=f*f*(3.-2.*f);return mix(mix(hash64(p),hash64(p+vec2(1,0)),f.x),mix(hash64(p+vec2(0,1)),hash64(p+1.),f.x),f.y);}
 uniform float seconds;
 void main(){
 float channel=(texture2D(coast,shore).g*255.-128.)/17.;
 
 float edge114=clamp(.5*fwidth(channel),.014,.21);
 if(channel<-.12-edge114)discard;
 vec2 p=world.xz;
 vec3 view=normalize(cameraPosition-world),sz=normalize(sun43);
 float breeze=seconds;
    vec2 w=p*vec2(.94,3.52)+vec2(.15,.48)*breeze;
   float crest=sin(w.x*1.2+w.y*4.4+7.5*noise64(w*.68)-breeze*.82);
   w+=vec2(.22,.41)*crest;
   vec3 ripple=normalize(vec3(.043*(noise64(w)-.5),1.,.065*(noise64(w+11.)-.5)));
   vec3 ref=reflect(-view,ripple);
   float spec=pow(max(0.,dot(sz,ref)),128.);
   float trees=1.-smoothstep(-.045,.17,ref.y-.07*noise64(ref.xz*13.));
   vec2 wave=vec2(noise64(w*.61),noise64(w+23.)-.25)+.33*vec2(noise64(w*1.7),noise64(w*.81));
 vec3 lakeSky=texture2D(tDiffuse,vUv.xy/vUv.w+(wave-.61)*vec2(.009,.026)).rgb;
    vec3 col=mix(vec3(.029,.147,.121),lakeSky,.24+.49*pow(1.-abs(view.y),2.))+.37*spec+.016*noise64(w);
   col+=vec3(.094,.131,.101)*pow(abs(crest),17.)*(.12+.39*noise64(w*2.2));
 float depth114=smoothstep(-.11,2.4,channel+.13*noise64(world.xz*.6));
 col=mix(vec3(.062,.077,.043)*(.76+.51*noise64(world.xz*4.)),col,.35+.65*depth114);
 col*=1.-.32*exp(-max(0.,channel)*4.);
 
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`
}})}
const lake=water8(new T.PlaneGeometry(1400,600),800,480)
const highGeo=new T.PlaneGeometry(48,52),uv8=highGeo.attributes.uv
for(let j=0;j<uv8.count;j++)uv8.setXY(j,(342+48*uv8.getX(j))/1400,1-(82-52*uv8.getY(j))/600)
const upper=water8(highGeo,448,256)
upper.rotation.x=-Math.PI/2;upper.position.set(366,9.1,56);scene.add(upper)
Object.assign(lake.material.uniforms,{sun43:{value:sun.position},flow:{value:flow},coast:{value:banks},waterN:{value:ripples},seconds:{value:0}})
lake.rotation.x=-Math.PI/2;lake.position.set(700,0,300);scene.add(lake)
Object.assign(upper.material.uniforms,{sun43:{value:sun.position},flow:{value:flow},coast:{value:banks},waterN:{value:ripples},seconds:lake.material.uniforms.seconds})
let refresh=true,upperDirty=true
for(const [water,other] of [[lake,upper],[upper,lake]]){
 const render=water.onBeforeRender
 water.onBeforeRender=function(...args){
  if(scene.overrideMaterial||!(water===upper?upperDirty:refresh))return
  const previous=other.visible;other.visible=false
  try{render.apply(this,args)}finally{other.visible=previous}
  if(water===upper)upperDirty=false;else refresh=false
 }
}

const wall=await fetch('east/wall.json').then(r=>r.json())
const wood=texture('timber.jpg');wood.wrapS=wood.wrapT=T.RepeatWrapping
const planks=new T.MeshStandardMaterial({map:wood,roughness:.86,color:0xc5ab91})
const postMat=new T.MeshStandardMaterial({map:wood,roughness:.8,color:0x82644a})
const capMat=new T.MeshStandardMaterial({map:wood,roughness:.87,color:0xe6d2ac})
const steel=new T.MeshStandardMaterial({color:0x4b4840,metalness:.44})
const shore=new T.CatmullRomCurve3(wall.map(([x,z])=>new T.Vector3(x,0,z)))
const spans=Math.ceil(shore.getLength()/1.95)
const edge=shore.getSpacedPoints(spans*2)
const box43=new T.BoxGeometry(),peg43=new T.CylinderGeometry(1,1,1,14),parts43=new Map()
function part(geo,mat,x,y,z,w,h,d,yaw,tint){
 const obj=new T.Object3D()
 obj.position.set(x,y,z);obj.rotation.y=yaw;obj.scale.set(w,h,d);obj.updateMatrix()
 if(!parts43.has(mat))parts43.set(mat,{geo,parts:[]})
 parts43.get(mat).parts.push([obj.matrix,tint])
}
const nail=steel.clone(),wet=postMat.clone(),rub=planks.clone()
wet.color.setHex(0x473827);rub.color.setHex(0xab8d6d)
for(let i=1;i<edge.length;i++){
 const a=edge[i-1],b=edge[i],len=a.distanceTo(b),yaw=-Math.atan2(b.z-a.z,b.x-a.x)
 const nx=(b.z-a.z)/len,nz=(a.x-b.x)/len
 function board(y,h,w,lateral,mat,tint){
 part(box43,mat,(a.x+b.x)/2+nx*lateral,y,(a.z+b.z)/2+nz*lateral,len+.045,h,w,yaw,tint)}
 board(.33,1.22,.97,-.35,wet,.87)
 for(let j=0;j<5;j++)board(.104+j*.182,.177,.25,.112,j===0?wet:planks,.76+.22*Math.sin(i*22+j*7)**2)
 board(.235,.115,.33,.126,rub,.76)
 board(.925,.115,.78,-.09,capMat,.9+.09*Math.sin(i*12)**2)
 if(i%2){
 const x=a.x+nx*.28,z=a.z+nz*.28
 part(peg43,postMat,x,.381,z,.139,1.36,.139,yaw,.83+.14*Math.cos(i)**2)
 for(const y of [.17,.89])part(peg43,steel,x,y,z,.145,.043,.145,yaw,.72)
 for(const y of [.24,.78])part(box43,nail,x+nx*.14,y,z+nz*.14,.048,.048,.028,yaw,1)
 }
}
for(const [mat,{geo,parts}] of parts43){
 const m=new T.InstancedMesh(geo,mat,parts.length)
 parts.forEach(([matrix,c],i)=>{m.setMatrixAt(i,matrix);m.setColorAt(i,new T.Color(c,c,c))})
 scene.add(m)
}
let seed=200;function rand(){return (seed=seed*16807%2147483647)/2147483647}
for(let x of [620,654,695,716])for(let z=182;z<225;z+=2)trees.push([x,z,2.3,8])
for(let i=0;i<180;i++){
 const a=i*.041;trees.push([940+i*.54+rand()*12,427+rand()*18+Math.sin(a)*6,1+rand()*2,9+i%3])
}
const atl=[texture('trees8.png'),texture('flora.png')]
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
 mesh.computeBoundingSphere();scene.add(mesh)
 }
}
const boxes=[],logs=[]
function box(x,y,z,w,h,d,c,rot=0){boxes.push([x,y,z,w,h,d,rot,c])}
for(let x=630;x<720;x+=2)if(Math.abs(x-675)>6)trees.push([x,232,1+rand()*.65,10])
for(let i=0;i<10900;i++){
 const x=rand()*1840-220,z=rand()*1020-210
 if(x<0||x>1400||z<0||z>600)trees.push([x,z,17+rand()*16,4+i%4])
}
for(let i=0;i<7400;i++){
 const x=rand()*2400-500,z=rand()*1520-460
 if(x< -196||x>1596||z< -187||z>787)trees.push([x,z,27+rand()*19,4+i%4])
}
for(let k=0;k<12;k++){
 const n=k<4?2:4,idx=k<4?k:k<9?k-4:k===9?6:k===10?7:12
 const geo=new T.PlaneGeometry(),uv=geo.attributes.uv
 for(let j=0;j<4;j++)uv.setXY(j,(idx%n+.004+uv.getX(j)*.992)/n,1-(Math.floor(idx/n)+.996-uv.getY(j)*.992)/n)
 const arr=[]
 for(const [x,z,h,id] of trees)if(id===k&&(x<0||z<0||x>1400||z>600)){
  const y=-2.55,w=h*(k===2?.74:.88+rand()*.33),a=rand()*3,c=new T.Color().setRGB(.64+rand()*.32,.75+rand()*.26,.75+rand()*.21)
  for(let j=0;j<3;j++)arr.push([x,y+h*.5,z,w,h,1,a+j*Math.PI/3,c])
  if(h>5)logs.push([x,y+h*.2,z,h*.017,h*.44,h*.017,0,0x524236])
 }
 batch(geo,new T.MeshBasicMaterial({map:atl[+(k>=4)],side:T.DoubleSide,alphaTest:.45}),arr)
}
const obstacles=[],Y=new V(0,1,0)
{
const park=true,id='ar'
// A vertical cutout turns around the trunk in the main, reflected and shadow cameras.
const region69='el'
const pool69={el:[4,5,8,9],ar:[0,1,2,3,8,9],cv:[0,1,2,3,8,9],sa:[7],sh:[6]}[region69]
const [meadow65,...atlases66]=await Promise.all(['maryGrass.png',...[0,1,2,3,4].map(i=>i===(park?3:4)?'grove66'+i+'.png':null),...Array.from({length:10},(_,i)=>pool69.includes(i)?'wood69-'+i+'.png':null)].map(async file=>{
 if(!file)return null
 const image=await localImage70('links/'+file.replace('.png','.webp'))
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
 for(const locations of cells79(all79,1,300)){
 const box79=new T.Box3()
 if(!locations.length)return
 const geometry=new T.PlaneGeometry()
 const cells=new T.InstancedBufferAttribute(new Float32Array(locations.length*3),3)
 geometry.setAttribute('cell65',cells)
 const rect=new T.InstancedBufferAttribute(new Float32Array(locations.length*4),4)
 geometry.setAttribute('rect66',rect)
 const material=new T.MeshBasicMaterial({map,alphaTest:.39,side:T.DoubleSide})
 const mesh=new T.InstancedMesh(geometry,material,locations.length)
 function facing(shader){
  shader.uniforms.gust159={get value(){return window.gust159||[0,0,0]}}
  shader.vertexShader='uniform vec3 gust159;\n'+shader.vertexShader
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
     vertex.xz+=gust159.xy*(.62+.38*sin(gust159.z*1.65+center.x*.54+center.z*.31))*uv.y*uv.y*min(.24,instanceMatrix[1][1]*.019);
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
    diffuseColor.rgb*=mix(vec3(.33,.39,.38),vec3(1.025,1.04,.91),smoothstep(.05,.9,top));`)
 }
 material.customProgramCacheKey=()=>map===meadow65?'meadow77':'tree69'
 if(shadow){
  mesh.castShadow=true
  mesh.customDepthMaterial=new T.MeshDepthMaterial({map,alphaTest:.4,depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
  mesh.customDepthMaterial.onBeforeCompile=facing
  mesh.customDepthMaterial.customProgramCacheKey=()=>'treeDepth69'
 }
 const matrix=new T.Matrix4()
 locations.forEach(([x,z,width,height,index,tint,mirror],i)=>{
  cells.setXYZ(i,index%columns,rows-1-Math.floor(index/columns),mirror)
  const crop=bounds?bounds[index]:[(index%columns)/columns,(rows-1-Math.floor(index/columns))/rows,1/columns,1/rows]
  rect.setXYZW(i,...crop.slice(0,4))
  matrix.makeScale(width,height,width)
  matrix.setPosition(x,ground(x,z)+height*.464-.035,z)
  envelope79(box79,x,matrix.elements[13],z,Math.abs(width)*Math.SQRT1_2+.01,Math.abs(height)*.5+.01)
  mesh.setMatrixAt(i,matrix)
  mesh.setColorAt(i,tint)
 })
 mesh.boundingSphere=box79.getBoundingSphere(new T.Sphere())
 scene.add(mesh)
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
  const wet=ground(x,z)<2.2||(Math.hypot(x-366,z-56)<35&&ground(x,z)<11)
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
   if(flower)(window.flowers159??=[]).push([x,z])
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
  const shade=.88+.13*Math.sin(x*.09+z*.052)
  variants[sheet].push([x,z,width,height,index,tint.multiplyScalar(shade),flip])
 }
 variants.forEach((plants,i)=>grove65(atlases66[i],5,2,plants,i>=5,bounds66[i]))
 grove65(meadow65,2,4,low,false)
}
const groups=new Map()
for(let t of trees){
 const [x,z,h,k]=t
 if(x<0||x>1400||z<0||z>600)continue
 if(h>4&&routes.some(route=>route.some(([u,v],i)=>{
 if(!i)return Math.hypot(x-u,z-v)<13
 let [a,b]=route[i-1],l=Math.max(0,Math.min(1,((x-a)*(u-a)+(z-b)*(v-b))/((u-a)**2+(v-b)**2)))
 return Math.hypot(x-a-(u-a)*l,z-b-(v-b)*l)<15
 })))continue
 if(h<4&&k===8)t[2]*=.85
 const open43=(x>570&&x<646&&z>399&&z<465)||(z>530&&x>675&&x<767)
 ||(x>783&&x<866&&z>262&&z<523)||(x>701&&x<855&&z>139&&z<211)
 ||(x>305&&x<423&&z>53&&z<88)||(x>458&&x<569&&z>177&&z<226)
 ||(x>531&&x<599&&z>382&&z<401)
 if(open43)continue
 const key=Math.floor(x/140)+10*Math.floor(z/120)
 if(!groups.has(key))groups.set(key,[])
 groups.get(key).push(t)
 if(h>7&&Math.abs(Math.sin(x*17.53+z*1.37))>.31){
  for(let i=0;i<6;i++){
   const a=i*2.4+x*.1,r=.87+1.09*Math.abs(Math.sin(z*.7+i))
   const u=x+Math.cos(a)*r,v=z+Math.sin(a)*r
   if(Math.abs(ground(u,v)-ground(x,z))<.38)groups.get(key).push([u,v,.76+Math.abs(Math.sin(u*5.64+v))*1.4,8])
  }
 }
}
for(const list of groups.values()){
 plant(list)
 obstacles.push(...list.filter(t=>t[2]>4))
}
}

function masonry(roof){
 const can=document.createElement('canvas');can.width=can.height=512
 const c=can.getContext('2d')
 c.fillStyle=roof?'#623420':'#b8a28c';c.fillRect(0,0,512,512)
 const w=roof?32:64,h=roof?38:24
 for(let y=0;y<512;y+=h)for(let x=roof?0:-32*(y/h%2);x<512;x+=w){
 const v=rand()*18
 const grad=c.createLinearGradient(x,y,x+w,y)
 grad.addColorStop(0,roof?'#6f3425':'#854431')
 grad.addColorStop(.56,'rgb('+(161+v)+','+(78+v)+','+(52+v)+')')
 grad.addColorStop(1,roof?'#883a28':'#a45b3c')
 c.fillStyle=grad;c.fillRect(x,y,w-1,h-2)
 c.fillStyle=roof?'rgba(39,16,8,.47)':'rgba(53,23,9,.23)'
 c.fillRect(x,y,w-1,roof?6:2)
 c.fillStyle='rgba(255,224,170,.19)'
 c.fillRect(x,y+h-4,w-1,1)
 for(let k=0;k<36;k++){
  const px=(k*31+y*7+x*11)%w,py=(k*13+x*9+y*3)%h
  c.fillStyle=k%2?'rgba(255,231,201,.17)':'rgba(39,15,8,.19)'
  c.fillRect(x+Math.abs(px),y+Math.abs(py),2,1)
 }
 }
 const t=new T.CanvasTexture(can);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4
 return new T.MeshLambertMaterial({map:t,side:T.DoubleSide})
}
const tile=masonry(true),brick=masonry(false),beam=0x38261e,ivory=0xf3e6cb
function panel(points,mat,w,h){
 const geom=new T.BufferGeometry()
 geom.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
 geom.setAttribute('uv',new T.Float32BufferAttribute([0,0,w,0,w,h,0,h],2));geom.setIndex([0,1,2,0,2,3]);geom.computeVertexNormals()
 scene.add(new T.Mesh(geom,mat))
}
function timber(a,b,w,col=beam){
 const v=new V(...a),u=new V(...b),d=u.clone().sub(v)
 const m=new T.Mesh(new T.BoxGeometry(w,d.length(),w),new T.MeshLambertMaterial({color:col}))
 m.position.copy(v.lerp(u,.5));m.quaternion.setFromUnitVectors(Y,d.normalize());scene.add(m)
}
function house(x,z,w,d,height,axis=0){
 const y=1.16,eave=y+height,peak=eave+Math.min(d*.52,8)
 function pt(i,j,k){return axis?[x+k,j,z+i]:[x+i,j,z+k]}
 function cube(i,j,k,l,h,b,c){box(...pt(i,j,k),axis?b:l,h,axis?l:b,c)}
 cube(0,eave/2,0,w,eave,d,ivory)
 if(w>25)for(const side of [-1,1]){
  cube(side*w*.31,peak-.9,0,1.1,4.2,1.1,0x815344)
  cube(side*w*.31,peak+1.21,0,1.35,.23,1.35,0x56483e)
 }
 for(const side of [-1,1]){
 const Z=side*d/2,X=side*w/2
 panel([pt(-w/2,.35,Z*1.003),pt(w/2,.35,Z*1.003),pt(w/2,5.24,Z*1.003),pt(-w/2,5.24,Z*1.003)],brick,w/2,2.6)
 panel([pt(X*1.003,.35,-d/2),pt(X*1.003,.35,d/2),pt(X*1.003,5.24,d/2),pt(X*1.003,5.24,-d/2)],brick,d/2,2.6)
 const r=w/2+.64
 panel([pt(-r,eave-.17,Z+side*.79),pt(r,eave-.17,Z+side*.79),pt(r,peak,0),pt(-r,peak,0)],tile,w/3.8,d/7)
 panel([pt(X,eave,-d/2),pt(X,eave,d/2),pt(X,peak,0),pt(X,peak,0)],new T.MeshLambertMaterial({color:ivory,side:T.DoubleSide}),1,1)
 for(let j=-d/2+.8;j<d/2;j+=1.08){
 let H=(peak-eave)*(1-Math.abs(j)/(d/2))
 cube(X+side*.09,eave+H/2,j,.21,H,.16,beam)
 }
 for(let sign of [-1,1]){
 timber(pt(X+side*.66,eave-.23,sign*(d/2+.76)),pt(X+side*.66,peak,0),.32)
 timber(pt(X+side*.18,eave,0),pt(X+side*.18,eave+(peak-eave)*.53,sign*d*.22),.24)
 }
 cube(0,eave-.17,Z+side*.65,w+1.5,.35,.37,beam)
 cube(0,peak,0,w+1.7,.23,.3,0x6a3225)
 for(let end of [false,true]){
 const L=end?d:w,R=end?X:Z
 const make=(a,b,c,l,h,r,col)=>end?cube(R+side*c,b,a,r,h,l,col):cube(a,b,R+side*c,l,h,r,col)
 const loc=(a,b,c)=>end?pt(R+side*c,b,a):pt(a,b,R+side*c)
 const bays=Math.max(3,Math.round(L/3.45)),step=L/bays
 for(let q of [1.2,5.25,eave-.12])make(0,q,.07,L+.47,.24,.39,q<2?0xb99c81:beam)
 for(let j=0;j<bays;j++){
 const a=-L/2+(j+.5)*step
 make(a-step/2,5.25+(eave-5.25)/2,.12,.21,eave-5.25,.22,beam)
 if(j===0||j===bays-1){
 timber(loc(a-step*.45,5.38,.16),loc(a+step*.45,eave-.2,.16),.19)
 timber(loc(a+step*.45,5.38,.16),loc(a-step*.45,eave-.2,.16),.19)
 }
 for(let q of [3.18,5.25+(eave-5.25)/2]){
 if(q>5&&(j===0||j===bays-1))continue
 const H=q<5?2.85:Math.min(2.55,eave-5.85)
 make(a,q,.13,step*.73,H,.22,q<5?ivory:beam)
 make(a,q,.26,step*.64,H-.29,.11,(j%3===1?0x46606b:0x304554))
 make(a,q+H*.5,.19,step*.81,.16,.39,q<5?0xd5bf99:beam)
 for(const sideTrim of [-1,1])make(a+sideTrim*step*.34,q,.27,.092,H-.18,.17,q<5?0xdacbb0:beam)
 make(a,q-.42,.34,step*.66,.043,.046,0xbfb69c)
 for(let r of [-1,0,1])make(a+r*step*.16,q,.33,.055,H-.3,.06,0xced2bb)
 make(a,q+.27,.33,step*.66,.08,.07,0xd9cdb6)
 make(a,q-H/2,.23,step*.79,.13,.53,0xd7c2a0)
 }
 }
 }
 const ch=X*.69
 cube(ch,peak-1.7,1.5,1.32,7,1.1,0x94543e);cube(ch,peak+1.75,1.5,1.6,.32,1.34,0x51332a)
 for(let r of [-.35,.35])cube(ch+r,peak+2.13,1.5,.38,.65,.38,0xa35132)
 }
}
house(674,203,51,17,8.6)
house(643,202,36,16,9.1,1)
house(704,201,36,16,9.1,1)
house(675,215,19,13,9.9,1)
house(675,189,16,14,11)
house(635,201,13,12,7.3)
box(675,1.35,226,60,1.65,9,0x96583c)
box(675,2.23,226,60,.18,9.2,0xd4c4a7)
for(let i=-9;i<=9;i++){
 box(675+i*3.1,3.86,225,.26,3.35,.26,ivory)
 box(675+i*3.1,2.65,225,.49,.82,.49,0xbda38a)
}
box(675,5.65,223,58,.46,6,0xede0c3)
box(675,5.97,223,58.3,.23,6.25,beam)
for(let j=0;j<10;j++)box(675,2.14-j*.155,230+j*.43,10,.24,.57,0xe4d8c1)
for(let s of [-1,1]){
 box(675+s*17.5,3.19,230,24,.09,.09,beam)
 for(let j=0;j<97;j++)box(675+s*(5.5+j*.25),2.74,230,.046,.92,.045,beam)
 for(let j=0;j<5;j++){
 let x=675+s*(9+j*4.7)
 logs.push([x,3.38,228,.04,2.32,.04,0x494232])
 logs.push([x,2.95,228,.85,.095,.85,ivory])
 const shade=new T.Mesh(new T.ConeGeometry(1.81,.8,8),new T.MeshLambertMaterial({color:j%2?0x234639:ivory,side:T.DoubleSide}))
 shade.position.set(x,4.52,228);scene.add(shade)
 }
}
box(627,1,201,10,1,29,0x915d42)
for(let j=-5;j<=5;j++)box(623,2,201+2.45*j,.34,2.2,.34,ivory)
box(625,3.2,201,5,.42,26,ivory)
for(let i=0;i<43;i++){let x=455+i*4.1;box(x,ground(x,55)+.66,55,2.4,1.5,5,[0x333843,0xd8d8c9,0x566371][i%3])}
await window.flagReady100
function tourLogo(c,x,y,w,h){window.fit116(c,window.crest109,x,y,w,h)
}
const green8='#073c33',gold8='#e5ba68',white8='#fff9e6'
function art8(w,h,fn){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d');c.textAlign='center';c.textBaseline='middle'
 const rect=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const text=(value,x,y,font,col)=>{c.fillStyle=col;c.font=font;c.fillText(value,x,y)}
 function cup(x,y,size,color){
  c.save();c.translate(x,y);c.scale(size,size);c.fillStyle=color
  c.fill(new Path2D('M-38 -35 H38 Q32 -2 6 7 L4 22 L23 30 V35 H-23 V30 L-4 22 L-6 7 Q-32 -2 -38 -35 M-41 -43 H41 V-38 H-41 Z'))
  c.restore()
 }
 fn(rect,text,cup,c)
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 return new T.MeshBasicMaterial({map,side:T.DoubleSide})
}
const metal8=new T.MeshStandardMaterial({color:0xe6b868,metalness:.42,roughness:.31,envMap:sky,envMapIntensity:.84})
const markerGeo=new T.LatheGeometry([[0,0],[.076,0],[.076,.015],[.046,.023],[.022,.058],[.016,.09],[.065,.118],[.094,.16],[.108,.226],[.112,.232],[.111,.24],[.098,.24],[.082,.17],[.052,.135],[0,.123]].map(([x,y])=>new T.Vector2(x,y)),24)
const markerFace=art8(512,144,(rect,text,cup,c)=>{
 rect(0,0,512,144,green8);rect(0,0,512,7,gold8);rect(0,137,512,7,gold8)
 window.fit116(c,window.marker116,0,9,512,126)
})
function face8(mat,w,h,x,y,z,a){
 let pane=new T.Mesh(new T.PlaneGeometry(w,h),mat)
 pane.rotation.y=-Math.PI/2-a;pane.position.set(x,y,z);scene.add(pane)
}
await window.flagReady100;const pins41=[];function pin8(i,x,y,z){
 const mat=art8(768,480,(rect,text,cup,c)=>{
  rect(0,0,768,480,white8);rect(0,0,62,480,green8);rect(62,0,10,480,gold8)
  rect(0,440,768,40,green8);rect(0,431,768,9,gold8)
  rect(72,0,696,359,'white');tourLogo(c,104,9,620,338)
  text('E A S T   L A K E     /     '+String(i+1).padStart(2,'0'),412,385,'bold 41px Arial','#996b24')
 })
 mat.map=new T.CanvasTexture(window.fabricCanvas100(i+1));mat.map.colorSpace=T.SRGBColorSpace;const cloth=new T.PlaneGeometry(.8,.5,32,6),p=cloth.attributes.position
 for(let j=0;j<p.count;j++){
  const u=p.getX(j)+.4,v=p.getY(j)
  p.setXYZ(j,u,v,0)
 }
 const flag=new T.Mesh(cloth,mat)
 flag.position.set(x,y+2.18,z)
 const [a,b]=routes[i].at(-2);flag.rotation.y=-Math.PI/2-Math.atan2(z-b,x-a)
 scene.add(flag)
 /*logs.push([x,y+1.22,z,.017,2.44,.017,0xfff9e6],[x,y+.34,z,.018,.68,.018,0x0a352c],[x,y+2.456,z,.032,.055,.032,0xd8ad5f])
 logs.push([x,y+.006,z,.057,.013,.057,0x141a10])*/
 const stick=new T.Group();stick.position.set(x,y,z);scene.add(stick);stick.attach(flag)
 const rod=new T.Mesh(new T.CylinderGeometry(.016,.016,2.45,8),new T.MeshBasicMaterial({color:0xfffbe2}));rod.position.y=1.22;stick.add(rod)
 const cup=new T.Mesh(new T.CircleGeometry(.055,32),new T.MeshBasicMaterial({color:0x171813}));cup.rotation.x=-Math.PI/2;cup.position.set(x,y+.012,z);scene.add(cup);pins41.push([stick,cup])
}
function sign8(i,x,y,z,a){
 const mat=art8(960,640,(rect,text,cup,c)=>{
 rect(0,0,960,640,green8);c.strokeStyle=gold8;c.lineWidth=6;c.strokeRect(15,15,930,610)
 rect(30,28,900,459,'white');tourLogo(c,76,44,800,425)
 rect(30,490,900,5,gold8)
 text('HOLE  '+(i+1)+'     /     PAR  '+holes[i][4]+'     /     '+holes[i][5]+' YDS',480,556,'bold 54px Arial',white8)
 })
 for(const d of [-.58,.58]){
 const u=x+Math.sin(a)*d,v=z-Math.cos(a)*d
 box(u,y+.68,v,.097,1.6,.097,0x12392e,-a);box(u,y+1.54,v,.126,.065,.126,0xcaa35a,-a)
 }
 box(x,y+1.02,z,.125,.99,1.49,0x09372e,-a)
 box(x,y+1.53,z,.15,.042,1.53,0xdbb062,-a)
 face8(mat,1.47,.98,x-.067*Math.cos(a),y+1.02,z-.067*Math.sin(a),a)
}
function marker8(x,y,z,a){
 if(window.place122(T,scene,x,y,z,-Math.PI/2-a))return
 box(x,y+.052,z,.215,.104,.315,0x083c32,-a)
 box(x,y+.11,z,.218,.012,.318,0xe4ba69,-a)
 face8(markerFace,.303,.09,x-.109*Math.cos(a),y+.052,z-.109*Math.sin(a),a)
 const cup=new T.Mesh(markerGeo,metal8);cup.position.set(x,y+.116,z);scene.add(cup)
}

for(const [i,[x,z,u,v]] of holes.entries()){
 let y=ground(u,v)
 pin8(i,u,y,v)
 const [tx,tz]=routes[i][1],a=Math.atan2(tz-z,tx-x)
 const reach=3.20,sx=x+Math.sin(a)*reach+.95*Math.cos(a),sz=z-Math.cos(a)*reach+.95*Math.sin(a),sy=ground(sx,sz)
 window.sign136(T,scene,sx,sy,sz,-Math.PI/4-a,i+1,holes[i][4],holes[i][5])
 if(i%3===1&&i!==7){
 const bx=x-11*Math.cos(a),bz=z-11*Math.sin(a),by=ground(bx,bz)
 box(bx,by+.48,bz,.57,.12,2.2,0x69472e,-a)
 box(bx-.26*Math.cos(a),by+.85,bz-.26*Math.sin(a),.08,.45,2.2,0x745139,-a)
 for(let off of [-.8,.8])box(bx+off*Math.sin(a),by+.21,bz-off*Math.cos(a),.4,.48,.12,0x293832,-a)
 }
 for(let d of (window.model122?[-1.72,1.72]:[-3,3])){
 const X=x+Math.sin(a)*d,Z=z-Math.cos(a)*d
 marker8(X,ground(X,Z),Z,a)}
}
const rakes=await fetch('east/rakes.json').then(r=>r.json())
for(const [x,z,y,a] of rakes){
 const c=Math.cos(a),sn=Math.sin(a)
 box(x,y,z,1.83,.032,.032,0x937a52,-a)
 box(x+.84*c,y+.014,z+.84*sn,.17,.04,.043,0x18372d,-a)
 box(x-.87*c,y,z-.87*sn,.094,.036,.54,0x203834,-a)
 for(let i=-6;i<=6;i++)box(x-.91*c-i*.04*sn,y-.016,z-.91*sn+i*.04*c,.098,.038,.011,0x243932,-a)
}
batch(new T.BoxGeometry(),new T.MeshLambertMaterial(),boxes)
batch(new T.CylinderGeometry(.66,1,1,7),new T.MeshLambertMaterial(),logs)
const density=new Uint8Array(await fetch('east/rough.bin').then(r=>r.arrayBuffer()))
let blades,grassWork152
const storage152=Array.from({length:2},()=>[new Float32Array(72000*27),new Float32Array(72000*27)])
let next152=0
const bladeMat152=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true})
function* grassDetail(x,z){
 // Preallocate typed arrays and retain the old blades until the swap.
 const [vertices,color]=storage152[next152]
 let vi=0,ci=0
 function vertex(a,b,c,d,e,f,g,h,i){
  vertices[vi++]=a;vertices[vi++]=b;vertices[vi++]=c;vertices[vi++]=d;vertices[vi++]=e;vertices[vi++]=f;vertices[vi++]=g;vertices[vi++]=h;vertices[vi++]=i
 }
 function tint(a,b,c,d,e,f,g,h,i){
  color[ci++]=a;color[ci++]=b;color[ci++]=c;color[ci++]=d;color[ci++]=e;color[ci++]=f;color[ci++]=g;color[ci++]=h;color[ci++]=i
 }
 let seed=123
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<72000;i++){
 if(i%1024===0)yield
 let spread=i<42000?17:49,a=x+(random()-.5)*spread,b=z+(random()-.5)*spread
 if(a<1||b<1||a>=1399||b>=599)continue
 let j=Math.floor(a*2),k=Math.floor(b*2),type=density[k*2800+j]
 if(!type)continue
 const u=a*2-j,v=b*2-k,l=k*2801+j
 let y=(1-v)*((1-u)*H[l]+u*H[l+1])+v*((1-u)*H[l+2801]+u*H[l+2802])-.01
 if(type===2)continue;const h=(type===1?.09:.08)*(.36+random()),c=.77+.44*random()
 for(let n=0;n<3;n++){
 let dx=(random()-.5)*.021,dz=(random()-.5)*.021
 vertex(a-dx,y,b-dz,a+dx,y,b+dz,a+.033*(random()-.35),y+h*(.7+random()*.6),b+(random()-.5)*.048)
 tint(.04,.095,.016,.05,.115,.018,.105*c,.185*c,.035*c)
 }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(vertices.subarray(0,vi),3))
 geo.setAttribute('color',new T.BufferAttribute(color.subarray(0,ci),3))
 if(blades){scene.remove(blades);blades.geometry.dispose()}
 next152=1-next152;blades=new T.Mesh(geo,bladeMat152);scene.add(blades)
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
 
 for(const t of maps)renderer.initTexture(t)
 if(renderer.compileAsync)await renderer.compileAsync(scene,camera)
 else renderer.compile(scene,camera)
}
await Promise.all(pending)
await warm79(ren,scene,camera)
const waterView79=new T.Frustum(),viewMatrix79=new T.Matrix4()
const pipeline=lighting(ren,scene,camera,lake,sun)
let waterClock=0,active43=false,lastPaint43=0
function drift43(t){
 if(!active43){waterClock=0;return}
 waterClock=requestAnimationFrame(drift43)
 if(document.hidden||window.busy141||document.querySelector("dialog[open]")||t-lastPaint43<66)return
 waterView79.setFromProjectionMatrix(viewMatrix79.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
 if(!waterView79.intersectsObject(lake)&&!waterView79.intersectsObject(upper))return
 lastPaint43=t
 lake.material.uniforms.seconds.value=t*.001
 pipeline.waterOnly([lake,upper])
}
let last='',nearX=-500,nearZ=-500
function render({eye,target,fov,golden,hole,day,flagVisible,seconds,dpr},pos){
 ren.domElement.style.transform=screen41.style.transform
 const key=[...eye,...target,fov,golden,hole,day,flagVisible,dpr,innerWidth,innerHeight].join()
 if(key===last&&seconds-drift140.value<.36&&!grassWork152&&!sandTiles.some(t=>t.work))return;drift140.value=seconds
 last=key
 const W=Math.round(innerWidth*dpr),L=Math.round(innerHeight*dpr)
 if(ren.domElement.width!==W||ren.domElement.height!==L)ren.setSize(W,L,false)
 camera.position.fromArray(eye);camera.aspect=innerWidth/innerHeight;camera.fov=fov;camera.updateProjectionMatrix();camera.lookAt(...target)
 const [pole,cup]=pins41[hole-1];pole.visible=flagVisible;pole.position.fromArray(pos);cup.position.fromArray(pos);cup.position.y+=.012
 sun.position.set(...(golden?[90,32,-34]:[-70,102,45]));late43.value=golden?1:0
 fill43.color.setHex(golden?0xffe4d6:0xdbeaff);fill43.intensity=golden?1.46:1.87
 fog.color.setHex(golden?0xf3c9a5:0xc9d9e3)
 sun.color.setHex(golden?0xffba77:0xfff3d8);sun.intensity=(golden?2.13:2.56)*(1-.13*(window.sun159||0))
 fog.density=(.00109+.005*(window.weather140?.fog||0)+.002*(window.weather140?.rain||0))/(1+Math.max(0,eye[1])/56)
 active43=[1,7,8,9,11,12,15,16,18].includes(hole)||eye[1]>40
 lastPaint43=performance.now()
 if(active43&&!waterClock)waterClock=requestAnimationFrame(drift43)
 lake.material.uniforms.seconds.value=lastPaint43*.001
 if(Math.hypot(nearX-eye[0],nearZ-eye[2])>19&&eye[1]-ground(eye[0],eye[2])<7){
 nearX=eye[0];nearZ=eye[2];grassWork152=grassDetail(nearX,nearZ)
 }
 if(grassWork152){
  const stop=performance.now()+.8
  do{if(grassWork152.next().done)grassWork152=null}
  while(grassWork152&&(!window.busy141||performance.now()<stop))
 }
 updateSand();upperDirty=refresh=true;pipeline.render()
}

const cutCanvas=document.createElement('canvas')
 cutCanvas.width=cuts.image.width
 cutCanvas.height=cuts.image.height
 const cutContext=cutCanvas.getContext('2d',{willReadFrequently:true})
 cutContext.drawImage(cuts.image,0,0)
 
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
const pathCanvas142=document.createElement('canvas')
 pathCanvas142.width=banks.image.width;pathCanvas142.height=banks.image.height
 const pathContext142=pathCanvas142.getContext('2d',{willReadFrequently:true})
 pathContext142.drawImage(banks.image,0,0)
 let px142=-100,pz142=-100,patch142
 onCut.path142=(x,z)=>{
  const u=Math.round(x*2),v=Math.round(z*2)
  if(!patch142||u<px142||v<pz142||u>=px142+96||v>=pz142+96){
   px142=u-48;pz142=v-48;patch142=pathContext142.getImageData(px142,pz142,96,96).data
  }
  return patch142[((v-pz142)*96+u-px142)*4+2]>=128
 }
 return {render,obstacles,onCut}}