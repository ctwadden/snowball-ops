import * as T from 'three'

// All intermediate colour is scene-linear HDR. No history: cuts, pauses and time
// jumps are safe. Only this last shader encodes the display image.
const vertex = `varying vec2 v;
void main(){v=position.xy*0.5+0.5;gl_Position=vec4(position.xy,0.0,1.0);}`
const depthGLSL = `
uniform sampler2D sceneDepth;
uniform vec2 clipPlanes, fullPixel;
uniform mat4 inverseProjection;
float depthAt(vec2 p){return texture2D(sceneDepth,clamp(p,fullPixel*0.5,1.0-fullPixel*0.5)).x;}
// This form avoids subtracting two nearly equal large products at the far end.
float linearDepth(float d){return clipPlanes.x/(1.0-d+d*clipPlanes.x/clipPlanes.y);}
vec3 viewPosition(vec2 p,float z){
 vec4 ray=inverseProjection*vec4(p*2.0-1.0,1.0,1.0);
 return vec3(ray.xy/(-ray.z)*z,-z);
}
`
const compositeGLSL = `
uniform sampler2D worldTexture, handsTexture;
uniform float hasHands;
vec3 imageAt(vec2 p){
 vec3 w=texture2D(worldTexture,p).rgb;
 vec4 h=texture2D(handsTexture,p);
 return w*(1.0-h.a*hasHands)+h.rgb*hasHands;
}
// ShaderMaterial injects three.js rbLuma(); keep our helper namespaced.
float postLuminance(vec3 c){return dot(c,vec3(0.2126,0.7152,0.0722));}
vec3 brightPart(vec3 c){
 float b=max(c.r,max(c.g,c.b));
 float knee=clamp(b-0.5,0.0,1.0);
 return c*(max(b-1.0,knee*knee*0.5)/max(b,0.0001));
}
`
const aoShader = depthGLSL + `
uniform vec2 aoPixel;
uniform float projectionScale;
void main(){
 float d=depthAt(v),z=linearDepth(d);
 if(d>=1.0||z>=70.0){gl_FragColor=vec4(1.0,log2(1.0+z),0.0,1.0);return;}
 vec3 p=viewPosition(v,z);
 // Choose the shorter derivative on each axis, rather than differentiating
 // through silhouettes. Full-resolution depth preserves thin foreground edges.
 vec2 dx=vec2(fullPixel.x,0.0),dy=vec2(0.0,fullPixel.y);
 float zl=linearDepth(depthAt(v-dx)),zr=linearDepth(depthAt(v+dx));
 float zd=linearDepth(depthAt(v-dy)),zu=linearDepth(depthAt(v+dy));
 vec3 px=abs(zr-z)<abs(zl-z)?viewPosition(v+dx,zr)-p:p-viewPosition(v-dx,zl);
 vec3 py=abs(zu-z)<abs(zd-z)?viewPosition(v+dy,zu)-p:p-viewPosition(v-dy,zd);
 vec3 n=normalize(cross(px,py)+vec3(0.0,0.0,1.0e-9));
 vec3 view=normalize(-p);
 if(dot(n,view)<0.0)n=-n;
 float rotation=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
 float screenRadius=min(0.16,0.9*projectionScale/max(z,0.1));
 float visibility=0.0;
 // Four slices, two directions, two horizon steps: sixteen depth taps.
 // Analytic cosine-weighted horizon integration follows the GTAO construction.
 for(int slice=0;slice<4;slice++){
  float angle=rotation+float(slice)*0.78539816;
  vec2 dir=vec2(cos(angle),sin(angle));
  vec3 axis=normalize(cross(vec3(dir,0.0),view));
  vec3 tangent=cross(view,axis);
  vec3 projected=n-axis*dot(n,axis);
  float plen=max(length(projected),0.001);
  float cosN=clamp(dot(projected/plen,view),-1.0,1.0);
  float normalAngle=acos(cosN)*sign(dot(projected,tangent));
  vec2 horizon=vec2(-1.0);
  for(int side=0;side<2;side++){
   float h=-1.0;
   float s=side==0?-1.0:1.0;
   for(int tap=0;tap<2;tap++){
    float r=(float(tap)+0.42)*0.64;
    vec2 uv=v+s*dir*vec2(aoPixel.x/aoPixel.y,1.0)*screenRadius*r;
    float sd=depthAt(uv);
    vec3 delta=viewPosition(uv,linearDepth(sd))-(p+n*0.018);
    float len2=dot(delta,delta);
    float candidate=dot(delta,view)*inversesqrt(max(len2,0.0001));
    float falloff=clamp(1.0-len2/0.81,0.0,1.0);
    if(sd>=1.0||any(lessThan(uv,vec2(0.0)))||any(greaterThan(uv,vec2(1.0))))falloff=0.0;
    h=max(h,mix(-1.0,candidate,falloff));
   }
   if(side==0)horizon.x=h;else horizon.y=h;
  }
  float a=normalAngle+clamp(-acos(clamp(horizon.x,-1.0,1.0))-normalAngle,-1.5707963,1.5707963);
  float b=normalAngle+clamp( acos(clamp(horizon.y,-1.0,1.0))-normalAngle,-1.5707963,1.5707963);
  float integral=0.25*(2.0*cosN+2.0*(a+b)*sin(normalAngle)-cos(2.0*a-normalAngle)-cos(2.0*b-normalAngle));
  // The missing projected component is unoccluded, preventing grazing-angle dirt.
  visibility+=mix(1.0,clamp(integral,0.0,1.0),plen);
 }
 float ao=clamp(visibility*0.25,0.18,1.0);
 ao=mix(ao,1.0,smoothstep(45.0,70.0,z));
 gl_FragColor=vec4(ao,log2(1.0+z),0.0,1.0);
}`
const blurShader = `
uniform sampler2D source;
uniform vec2 direction;
void main(){
 vec2 center=texture2D(source,v).rg;
 float z=exp2(center.g)-1.0,total=0.0,weight=0.0;
 for(int i=-2;i<=2;i++){
  vec2 a=texture2D(source,v+float(i)*direction).rg;
  float dz=abs(exp2(a.g)-1.0-z);
  float w=exp(-float(i*i)*0.5-dz/max(0.045,z*0.012));
  total+=a.r*w;weight+=w;
 }
 gl_FragColor=vec4(total/max(weight,0.0001),center.g,0.0,1.0);
}`
const downShader = compositeGLSL + `
uniform sampler2D source;
uniform vec2 sourcePixel;
uniform float firstLevel;
vec3 fetchColour(vec2 p){return firstLevel>0.5?imageAt(p):texture2D(source,p).rgb;}
void main(){
 vec3 sum=vec3(0.0);float weight=0.0;
 // Normalized 3x3 low-pass. Karis weights apply only to the HDR extraction,
 // suppressing tiny specular fireflies without poisoning the coarser levels.
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec3 c=fetchColour(v+vec2(float(x),float(y))*sourcePixel);
  float w=(x==0?2.0:1.0)*(y==0?2.0:1.0);
  if(firstLevel>0.5)w/=1.0+postLuminance(c);
  sum+=c*w;weight+=w;
 }
 vec3 c=sum/weight;
 gl_FragColor=vec4(firstLevel>0.5?brightPart(c):c,1.0);
}`
const upShader = `
uniform sampler2D source, detail;
uniform vec2 sourcePixel;
void main(){
 vec3 low=vec3(0.0);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  float w=(x==0?2.0:1.0)*(y==0?2.0:1.0)/16.0;
  low+=texture2D(source,v+vec2(float(x),float(y))*sourcePixel).rgb*w;
 }
 // A convex combination keeps DC gain equal to one at every pyramid level.
 gl_FragColor=vec4(mix(texture2D(detail,v).rgb,low,0.58),1.0);
}`
const shaftSourceShader = depthGLSL + `
uniform sampler2D worldTexture;
void main(){
 vec3 sum=vec3(0.0);
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){
  vec2 p=v+(vec2(float(x),float(y))-0.5)*fullPixel*2.0;
  vec3 c=texture2D(worldTexture,p).rgb;
  float b=max(c.r,max(c.g,c.b));
  // Exactly cleared depth: emissive surfaces and canopy glass cannot seed rays.
  sum+=min(c,vec3(16.0))*smoothstep(1.5,4.0,b)*step(1.0,depthAt(p));
 }
 gl_FragColor=vec4(sum*0.25,1.0);
}`
const shaftShader = `
uniform sampler2D source;
uniform vec3 sun;
void main(){
 vec2 delta=(sun.xy-v)*(0.88/24.0);
 vec2 p=v;vec3 sum=vec3(0.0);float decay=1.0,weight=0.0;
 for(int i=0;i<24;i++){
  p+=delta;
  float inside=step(0.0,p.x)*step(p.x,1.0)*step(0.0,p.y)*step(p.y,1.0);
  sum+=texture2D(source,clamp(p,0.0,1.0)).rgb*decay*inside;
  weight+=decay;decay*=0.96;
 }
 gl_FragColor=vec4(sum/max(weight,0.0001)*sun.z,1.0);
}`
const finalShader = depthGLSL + compositeGLSL + `
uniform sampler2D aoTexture, bloomTexture, shaftsTexture, shaftSeed;
uniform vec2 aoSize, aspect;
uniform vec3 sun, sunTint, shadowTint, highlightTint;
uniform float night, sky, hurt, boost, flash, focus, motion, time;
float jointAO(vec2 p){
 float d=depthAt(p);
 if(d>=1.0)return 1.0;
 float z=linearDepth(d);
 if(z>=70.0)return 1.0;
 vec2 q=p*aoSize-0.5,base=floor(q),f=fract(q);
 float a=0.0,w=0.0;
 for(int y=0;y<2;y++)for(int x=0;x<2;x++){
  vec2 coord=vec2(float(x),float(y));
  vec2 value=texture2D(aoTexture,(base+coord+0.5)/aoSize).rg;
  vec2 bilinear=mix(1.0-f,f,coord);
  float weight=bilinear.x*bilinear.y*exp(-abs(exp2(value.g)-1.0-z)/max(0.06,z*0.015));
  a+=value.r*weight;w+=weight;
 }
 return w>0.0001?a/w:1.0;
}
vec3 worldAt(vec2 p){return texture2D(worldTexture,p).rgb*mix(1.0,jointAO(p),0.78);}
vec3 assembled(vec2 p){
 vec4 h=texture2D(handsTexture,p)*hasHands;
 return worldAt(p)*(1.0-h.a)+h.rgb;
}
vec3 aces(vec3 x){
 // three.js ACES input/output matrices, RRT/ODT fit, exposure 1.12.
 const mat3 inputMat=mat3(0.59719,0.07600,0.02840,0.35458,0.90834,0.13383,0.04823,0.01566,0.83777);
 const mat3 outputMat=mat3(1.60475,-0.10208,-0.00327,-0.53108,1.10813,-0.07276,-0.07367,-0.00605,1.07602);
 x=inputMat*(x*(1.12/0.6));
 vec3 a=x*(x+0.0245786)-0.000090537;
 vec3 b=x*(0.983729*x+0.4329510)+0.238081;
 return clamp(outputMat*(a/b),0.0,1.0);
}
vec3 srgb(vec3 c){return mix(12.92*c,1.055*pow(max(c,vec3(0.0)),vec3(1.0/2.4))-0.055,step(vec3(0.0031308),c));}
void main(){
 vec2 radial=v-0.5;
 vec3 col=assembled(v);
 // At rest there are no extra colour/blur fetches. Blur never samples the
 // weapon or its alpha; sights remain readable even at maximum boost.
 if(boost*motion>0.001){
  vec3 sum=texture2D(worldTexture,v).rgb;
  for(int i=1;i<=5;i++)sum+=texture2D(worldTexture,v-radial*float(i)*0.008*boost).rgb;
  vec4 h=texture2D(handsTexture,v)*hasHands;
  vec3 blurred=sum/6.0*mix(1.0,jointAO(v),0.78);
  col=mix(col,blurred*(1.0-h.a)+h.rgb,boost*0.65*smoothstep(0.08,0.5,length(radial)));
 }
 float fringe=max(hurt*0.7,boost*0.55);
 if(fringe>0.001){
  vec2 shift=radial*dot(radial,radial)*fringe*0.012;
  // Fringe is confined to the periphery, with full-resolution green acuity.
  vec3 red=imageAt(clamp(v+shift,0.0,1.0)),blue=imageAt(clamp(v-shift,0.0,1.0));
  col.r=mix(col.r,red.r,fringe*0.65);col.b=mix(col.b,blue.b,fringe*0.65);
 }
 float scatter=0.14+night*0.035;
 col=max(vec3(0.0),col-brightPart(col)*scatter)+texture2D(bloomTexture,v).rgb*scatter;
 col+=texture2D(shaftsTexture,v).rgb*(0.22-0.12*sky)*(1.0-night*0.8);
 vec2 sd=(v-sun.xy)*aspect;
 float seed=max(max(texture2D(shaftSeed,clamp(sun.xy,0.0,1.0)).r,texture2D(shaftSeed,clamp(sun.xy,0.0,1.0)).g),0.0);
 float visible=sun.z*smoothstep(0.05,1.0,seed)*(1.0-night);
 // A compact anamorphic streak and two restrained lens ghosts, gated by sky
 // visibility at the sun. No unoccluded full-screen haze or fake light discs.
 float streak=exp(-abs(sd.y)*390.0-abs(sd.x)*5.0)*0.27;
 streak+=exp(-length(sd)*80.0)*0.10;
 vec2 ghost=(v-(1.0-sun.xy))*aspect;
 float ring=exp(-pow((length(ghost)-0.065)*110.0,2.0))*0.012;
 col+=sunTint*visible*(streak+ring);
 col*=1.0+flash*1.6;
 col+=flash*vec3(0.06,0.075,0.09);
 float l=postLuminance(col),shadow=1.0-smoothstep(0.015,0.65,l);
 col*=mix(vec3(1.0),shadowTint,shadow*0.25);
 col*=mix(vec3(1.0),highlightTint,smoothstep(0.2,3.0,l)*0.20);
 // Progressively return intense highlights to a slightly warm neutral white.
 col=mix(col,vec3(l)*vec3(1.025,1.0,0.96),smoothstep(3.0,18.0,l)*0.34);
 col=aces(col);
 col=mix(vec3(postLuminance(col)),col,1.0-focus*0.68);
 col=clamp((col-0.18)*1.035+0.18,0.0,1.0);
 float edge=smoothstep(0.16,0.74,dot(radial*vec2(1.04,1.0),radial*vec2(1.04,1.0)));
 col*=1.0-edge*(0.20+hurt*0.28);
 col=mix(col,col*vec3(1.06,0.62,0.57)+vec3(0.065,0.0,0.0),edge*hurt*0.65);
 col=srgb(col);
 // Sub-LSB triangular dither, fixed in screen space. Rain and camera motion
 // cannot turn it into temporal crawling or coarse film grain.
 float n1=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))));
 float n2=fract(52.9829189*fract(dot(gl_FragCoord.yx+19.0,vec2(0.06711056,0.00583715))));
 gl_FragColor=vec4(clamp(col+(n1+n2-1.0)/255.0,0.0,1.0),1.0);
}`

// Multipliers are linear RGB, intentionally subtle enough to preserve team colours.
const grades = [
 [[0.78,1.08,1.13],[1.15,1.015,0.86]], // Haven
 [[1.10,0.91,0.79],[1.16,1.025,0.83]], // Sirocco
 [[0.79,0.97,1.20],[0.94,1.04,1.15]], // Boreas
 [[1.08,0.85,1.16],[0.82,1.14,1.08]], // Verdant
 [[1.07,0.78,0.84],[1.22,0.88,0.76]], // Ember
 [[0.91,0.99,1.06],[1.18,1.07,0.81]]  // Aurelia
]

/**
 * Drop-in render owner (replaces both direct world/hands draws and Lens.draw):
 * const post = new Post(renderer)
 * post.setSize(cssWidth, cssHeight, renderer.getPixelRatio(), quality) // 1 or 2
 * post.render({scene, camera, hands, handsCamera, ...effects})
 * post.dispose()
 * Perspective cameras, conventional WebGL depth, linear scene materials.
 * Output is display sRGB; do not apply a second tone map or output conversion.
 */
export class Post {
 constructor(renderer) {
  this.renderer=renderer
  this.width=0;this.height=0;this.quality=0;this.disposed=false
  this._size=new T.Vector2()
  this._clear=new T.Color()
  this._viewport=new T.Vector4();this._scissor=new T.Vector4()
  this._sunView=new T.Vector3();this._sunClip=new T.Vector4()
  this._targets=[];this._materials=[]
  this._handsBlendCache=new WeakMap();this._activeHands=[]
  this._visitHands=object=>{
   const m=object.material
   if(Array.isArray(m)){for(let i=0;i<m.length;i++)this._patchHandsMaterial(m[i])}
   else if(m)this._patchHandsMaterial(m)
  }
  const target=(depth=false)=>{
   const rt=new T.WebGLRenderTarget(1,1,{
    type:T.HalfFloatType,format:T.RGBAFormat,colorSpace:T.LinearSRGBColorSpace,
    minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:depth,stencilBuffer:false,
    generateMipmaps:false
   })
   this._targets.push(rt);return rt
  }
  this.worldTarget=target(true)
  this.worldTarget.depthTexture=new T.DepthTexture(1,1,T.UnsignedIntType)
  this.worldTarget.depthTexture.name='Post/world depth'
  this.worldTarget.depthTexture.minFilter=this.worldTarget.depthTexture.magFilter=T.NearestFilter
  this.handsTarget=target(true)
  this.handsTarget.resolveDepthBuffer=false
  this.aoRaw=target();this.aoTemp=target();this.aoResult=target()
  // Explicit nearest sampling is essential for the final joint upsample.
  for(const rt of [this.aoRaw,this.aoTemp,this.aoResult]){
   rt.texture.format=T.RGFormat
   rt.texture.minFilter=rt.texture.magFilter=T.NearestFilter
  }
  this.bloomDown=Array.from({length:5},()=>target())
  this.bloomUp=Array.from({length:4},()=>target())
  this.shaftSeed=target();this.shaftResult=target()
  this.uniforms={
   worldTexture:{value:this.worldTarget.texture},handsTexture:{value:this.handsTarget.texture},hasHands:{value:0},
   sceneDepth:{value:this.worldTarget.depthTexture},clipPlanes:{value:new T.Vector2()},inverseProjection:{value:new T.Matrix4()},
   fullPixel:{value:new T.Vector2()},aoPixel:{value:new T.Vector2()},projectionScale:{value:1},
   source:{value:null},detail:{value:null},sourcePixel:{value:new T.Vector2()},direction:{value:new T.Vector2()},firstLevel:{value:0},
   aoTexture:{value:this.aoResult.texture},aoSize:{value:new T.Vector2()},bloomTexture:{value:this.bloomUp[0].texture},
   shaftsTexture:{value:this.shaftResult.texture},shaftSeed:{value:this.shaftSeed.texture},
   sun:{value:new T.Vector3()},sunTint:{value:new T.Color()},aspect:{value:new T.Vector2()},
   shadowTint:{value:new T.Vector3()},highlightTint:{value:new T.Vector3()},
   night:{value:0},sky:{value:0},hurt:{value:0},boost:{value:0},flash:{value:0},focus:{value:0},motion:{value:0},time:{value:0}
  }
  const shader=fragment=>{
   const mat=new T.ShaderMaterial({
    uniforms:this.uniforms,vertexShader:vertex,fragmentShader:'precision highp float;\nvarying vec2 v;\n'+fragment,
    depthTest:false,depthWrite:false,blending:T.NoBlending,toneMapped:false
   })
   this._materials.push(mat);return mat
  }
  this.aoMaterial=shader(aoShader);this.blurMaterial=shader(blurShader)
  this.downMaterial=shader(downShader);this.upMaterial=shader(upShader)
  this.seedMaterial=shader(shaftSourceShader);this.shaftMaterial=shader(shaftShader);this.finalMaterial=shader(finalShader)
  this._geometry=new T.BufferGeometry()
  this._geometry.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  this._quad=new T.Mesh(this._geometry,this.finalMaterial);this._quad.frustumCulled=false
  this._camera=new T.Camera()
  renderer.getSize(this._size)
  this.setSize(this._size.x,this._size.y,renderer.getPixelRatio(),2)
 }

 setSize(width,height,pixelRatio=1,quality=2) {
  if(this.disposed)return
  const w=Math.max(1,Math.round(width*pixelRatio)),h=Math.max(1,Math.round(height*pixelRatio))
  const q=quality===1?1:2,samples=q===2?4:2
  if(w===this.width&&h===this.height&&q===this.quality)return
  this.width=w;this.height=h;this.quality=q
  for(const rt of [this.worldTarget,this.handsTarget]){
   if(rt.samples!==samples){rt.samples=samples;rt.dispose()}
   rt.setSize(w,h)
  }
  const hw=Math.max(1,Math.ceil(w/2)),hh=Math.max(1,Math.ceil(h/2))
  this.aoRaw.setSize(hw,hh);this.aoTemp.setSize(hw,hh);this.aoResult.setSize(hw,hh)
  for(let i=0;i<5;i++){
   const bw=Math.max(1,Math.ceil(w/2**(i+1))),bh=Math.max(1,Math.ceil(h/2**(i+1)))
   this.bloomDown[i].setSize(bw,bh)
   if(i<4)this.bloomUp[i].setSize(bw,bh)
  }
  this.shaftSeed.setSize(Math.max(1,Math.ceil(w/4)),Math.max(1,Math.ceil(h/4)))
  this.shaftResult.setSize(this.shaftSeed.width,this.shaftSeed.height)
  const u=this.uniforms
  u.fullPixel.value.set(1/w,1/h);u.aoPixel.value.set(1/hw,1/hh);u.aoSize.value.set(hw,hh);u.aspect.value.set(w/h,1)
 }

 // three's AdditiveBlending adds alpha as well as colour. Preserve destination
 // coverage explicitly, including for premultiplied additive ShaderMaterials.
 _patchHandsMaterial(material) {
  if(material.blending!==T.AdditiveBlending)return
  let record=this._handsBlendCache.get(material)
  if(!record){record={material};this._handsBlendCache.set(material,record)}
  record.blending=material.blending;record.equation=material.blendEquation
  record.src=material.blendSrc;record.dst=material.blendDst
  record.equationAlpha=material.blendEquationAlpha;record.srcAlpha=material.blendSrcAlpha;record.dstAlpha=material.blendDstAlpha
  this._activeHands.push(record)
  material.blending=T.CustomBlending;material.blendEquation=T.AddEquation
  material.blendSrc=material.premultipliedAlpha?T.OneFactor:T.SrcAlphaFactor;material.blendDst=T.OneFactor
  material.blendEquationAlpha=T.AddEquation;material.blendSrcAlpha=T.ZeroFactor;material.blendDstAlpha=T.OneFactor
 }

 _restoreHands() {
  for(let i=0;i<this._activeHands.length;i++){
   const a=this._activeHands[i],m=a.material
   m.blending=a.blending;m.blendEquation=a.equation;m.blendSrc=a.src;m.blendDst=a.dst
   m.blendEquationAlpha=a.equationAlpha;m.blendSrcAlpha=a.srcAlpha;m.blendDstAlpha=a.dstAlpha
  }
  this._activeHands.length=0
 }

 _pass(material,target) {
  const r=this.renderer
  this._quad.material=material;r.setRenderTarget(target);r.render(this._quad,this._camera)
 }

 render(o) {
  if(this.disposed)return
  const r=this.renderer,u=this.uniforms,camera=o.camera
  const previousTarget=r.getRenderTarget(),previousCube=r.getActiveCubeFace(),previousMip=r.getActiveMipmapLevel()
  const previousAuto=r.autoClear,previousTone=r.toneMapping,previousAlpha=r.getClearAlpha(),previousScissorTest=r.getScissorTest()
  r.getClearColor(this._clear);r.getViewport(this._viewport);r.getScissor(this._scissor)
  try {
   r.autoClear=false;r.toneMapping=T.NoToneMapping;r.setScissorTest(false)
   camera.updateMatrixWorld()
   u.clipPlanes.value.set(camera.near,camera.far);u.inverseProjection.value.copy(camera.projectionMatrixInverse)
   u.projectionScale.value=camera.projectionMatrix.elements[5]*0.5
   u.hasHands.value=o.hands&&o.handsCamera?1:0
   u.night.value=T.MathUtils.clamp(o.night||0,0,1);u.sky.value=o.sky?1:0
   u.hurt.value=T.MathUtils.clamp(o.hurt||0,0,1);u.boost.value=T.MathUtils.clamp(o.boost||0,0,1)
   u.flash.value=T.MathUtils.clamp(o.flash||0,0,1);u.focus.value=T.MathUtils.clamp(o.focus||0,0,1)
   u.motion.value=o.motion?1:0;u.time.value=o.time||0
   const grade=grades[Math.max(0,Math.min(5,o.world|0))]
   u.shadowTint.value.fromArray(grade[0]);u.highlightTint.value.fromArray(grade[1])
   if(o.sunColor)u.sunTint.value.copy(o.sunColor);else u.sunTint.value.setRGB(1,0.78,0.49)
   if(o.sunDirection){
    this._sunView.copy(o.sunDirection).transformDirection(camera.matrixWorldInverse)
    this._sunClip.set(this._sunView.x,this._sunView.y,this._sunView.z,0).applyMatrix4(camera.projectionMatrix)
    const w=this._sunClip.w
    if(w>0.00001){
     const x=this._sunClip.x/w,y=this._sunClip.y/w
     const fade=1-T.MathUtils.smoothstep(Math.max(Math.abs(x),Math.abs(y)),0.85,1.22)
     u.sun.value.set(x*0.5+0.5,y*0.5+0.5,fade*T.MathUtils.smoothstep(-this._sunView.z,0,0.16))
    }else u.sun.value.set(-2,-2,0)
   }else u.sun.value.set(-2,-2,0)
   r.setRenderTarget(this.worldTarget);r.clear(true,true,true);r.render(o.scene,camera)
   // Normal blending already produces coverage-premultiplied target RGB.
   // The temporary blend override makes additive glass contribute zero alpha.
   r.setClearColor(0x000000,0);r.setRenderTarget(this.handsTarget);r.clear(true,true,true)
   if(u.hasHands.value){
    o.hands.traverse(this._visitHands)
    const background=o.hands.background
    o.hands.background=null
    try{r.render(o.hands,o.handsCamera)}finally{o.hands.background=background;this._restoreHands()}
   }
   this._pass(this.aoMaterial,this.aoRaw)
   u.source.value=this.aoRaw.texture;u.direction.value.set(1/this.aoRaw.width,0)
   this._pass(this.blurMaterial,this.aoTemp)
   u.source.value=this.aoTemp.texture;u.direction.value.set(0,1/this.aoRaw.height)
   this._pass(this.blurMaterial,this.aoResult)
   for(let i=0;i<5;i++){
    const source=i===0?this.worldTarget:this.bloomDown[i-1]
    u.source.value=source.texture;u.firstLevel.value=i===0?1:0
    u.sourcePixel.value.set(1/source.width,1/source.height)
    this._pass(this.downMaterial,this.bloomDown[i])
   }
   for(let i=3;i>=0;i--){
    const source=i===3?this.bloomDown[4]:this.bloomUp[i+1]
    u.source.value=source.texture;u.detail.value=this.bloomDown[i].texture
    u.sourcePixel.value.set(1/source.width,1/source.height)
    this._pass(this.upMaterial,this.bloomUp[i])
   }
   this._pass(this.seedMaterial,this.shaftSeed)
   u.source.value=this.shaftSeed.texture;this._pass(this.shaftMaterial,this.shaftResult)
   // Draw to the caller's destination and viewport (normally the canvas).
   r.setRenderTarget(previousTarget,previousCube,previousMip)
   r.setViewport(this._viewport);r.setScissor(this._scissor);r.setScissorTest(previousScissorTest)
   r.clear(true,true,true)
   this._quad.material=this.finalMaterial;r.render(this._quad,this._camera)
  } finally {
   this._restoreHands()
   r.setRenderTarget(previousTarget,previousCube,previousMip)
   r.setViewport(this._viewport);r.setScissor(this._scissor);r.setScissorTest(previousScissorTest)
   r.setClearColor(this._clear,previousAlpha);r.autoClear=previousAuto;r.toneMapping=previousTone
  }
 }

 dispose() {
  if(this.disposed)return
  this.disposed=true
  for(const target of this._targets)target.dispose()
  for(const material of this._materials)material.dispose()
  this._geometry.dispose()
 }
}
