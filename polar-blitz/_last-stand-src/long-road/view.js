// Everything drawn in 3D. Reads the simulation, never changes it.
import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import {operators} from '../operators.js'
import {gunMotion} from '../motion-view.js'
import {group,batch,box,cyl,weapon,handle,equipment} from '../gear.js'
import {alpineSurfaces} from '../classic/surfaces.js'
import * as M from './models.js'
import {SIZE,HALF,N,CELL,RIVER,clamp,lerp,smooth,wrap} from './world.mjs'
import {KINDS} from './sim.mjs'
const ART='../whiteout/',{sin,cos,hypot,PI,max,min,abs,floor,random}=Math
export const SKY={
 day:{sun:[-.55,.62,-.34],c:0xffe6c2,i:2.35,hemi:0xa9cdf7,gnd:0x8ba0ba,hi:1.28,fog:0xb7cde2,d:.00034,tint:0xffffff,tree:0xffffff,snow:.25,exp:1},
 dusk:{sun:[.82,.25,-.35],c:0xffb877,i:2.5,hemi:0x9db2ea,gnd:0x746f92,hi:.95,fog:0xd2b3ab,d:.00052,tint:0xffc39a,tree:0xe3c2b0,snow:.15,exp:1},
 sunset:{sun:[-.86,.19,.25],c:0xff8d4a,i:3.3,hemi:0x9c9fd6,gnd:0x6f5f86,hi:.92,fog:0xc98d80,d:.0005,tint:0xff9f78,tree:0xd2a096,snow:.35,exp:1},
 storm:{sun:[-.3,.8,-.3],c:0xdbe6f2,i:1.15,hemi:0xd3dfeb,gnd:0x9fadbd,hi:1.75,fog:0xb4c1cf,d:.0062,tint:0xb4c1cf,tree:0xb9c4d0,snow:1,exp:.97},
 night:{sun:[.45,.7,-.42],c:0x9dbcff,i:.95,hemi:0x56759f,gnd:0x26344a,hi:.66,fog:0x10192a,d:.00125,tint:0x24344f,tree:0x3c4d69,snow:.25,exp:1.12},
}
export function createView(canvas,w,quality=1){
 const ready=new Promise(r=>{T.DefaultLoadingManager.onLoad=r;setTimeout(r,9000)})
 const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 renderer.toneMapping=T.ACESFilmicToneMapping;renderer.shadowMap.enabled=quality>0;renderer.shadowMap.type=T.PCFShadowMap;renderer.autoClear=false
 const scene=new T.Scene(),hands=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.1,4200),hcam=new T.PerspectiveCamera(58,1,.02,20)
 cam.rotation.order=hcam.rotation.order='YXZ';scene.fog=new T.FogExp2(0xb7cde2,.0004)
 const raw=new T.TextureLoader(),tex={load:(n,f)=>raw.load(ART+n,f)}
 const grain=tex.load('snow.webp');grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.anisotropy=4;grain.colorSpace=T.SRGBColorSpace
 const surf=alpineSurfaces(tex,grain),wrapV={value:.02},wear=m=>equipment(m,surf.metal,wrapV)
 const sun=new T.DirectionalLight(0xffffff,3),hemi=new T.HemisphereLight(0xffffff,0x8899aa,1.5);scene.add(sun,sun.target,hemi)
 sun.castShadow=true;sun.shadow.mapSize.setScalar(quality>1?2048:1536);const SH=70;Object.assign(sun.shadow.camera,{left:-SH,right:SH,top:SH,bottom:-SH,near:10,far:420});sun.shadow.bias=-.0006;sun.shadow.normalBias=.12;sun.shadow.intensity=.82
 const hsun=new T.DirectionalLight(0xffe6c9,2.7),hrim=new T.DirectionalLight(0x8ccaff,1.7),hhemi=new T.HemisphereLight(0xcbe2ff,0x94a8bc,1.15);hsun.position.set(-3,5,-3);hrim.position.set(3,1,-3);hands.add(hsun,hrim,hhemi)

 // ---------------------------------------------------------------- sky
 const range=tex.load('range.webp');range.wrapS=T.MirroredRepeatWrapping;range.repeat.set(2,1);range.colorSpace=T.SRGBColorSpace
 const skyGeo=new T.SphereGeometry(3600,64,48),suv=skyGeo.attributes.uv
 for(let i=0;i<suv.count;i++){const el=(suv.getY(i)-.5)*PI;suv.setY(i,clamp(.13+.87*Math.tanh(el*1.75),.02,.995))}
 const sky=new T.Mesh(skyGeo,new T.MeshBasicMaterial({map:range,side:T.BackSide,fog:false,depthWrite:false}));sky.renderOrder=-10;sky.rotation.y=.9;scene.add(sky)
 const starGeo=new T.BufferGeometry(),sp=[];for(let i=0;i<1400;i++){const a=random()*6.283,e=Math.asin(random()*.45+.55);sp.push(3300*cos(a)*cos(e),3300*sin(e),3300*sin(a)*cos(e))}
 starGeo.setAttribute('position',new T.Float32BufferAttribute(sp,3));const stars=new T.Points(starGeo,new T.PointsMaterial({color:0xdfeaff,size:1.7,sizeAttenuation:false,fog:false,transparent:true,opacity:.85,depthWrite:false}));stars.renderOrder=-9;scene.add(stars)
 const disc=glowTex(),orb=new T.Sprite(new T.SpriteMaterial({map:disc,fog:false,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));orb.renderOrder=-8;scene.add(orb)
 function glowTex(){const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d'),g=q.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.12,'#fffc');g.addColorStop(.35,'#fff4');g.addColorStop(1,'#fff0');q.fillStyle=g;q.fillRect(0,0,128,128);return new T.CanvasTexture(c)}

 // ---------------------------------------------------------------- terrain
 const ground=new T.MeshLambertMaterial({vertexColors:true});surf.coat(ground,'ground')
 const CH=16,Q=(N-1)/CH,chunks=[],levels=[1,2,4,8]
 const woodAt=(x,z)=>{const u=clamp((x+HALF)/SIZE*256-.5,0,254.9),v=clamp((z+HALF)/SIZE*256-.5,0,254.9),i=floor(u),j=floor(v),a=u-i,b=v-j,W=w.wood,k=j*256+i;return lerp(lerp(W[k],W[k+1],a),lerp(W[k+256],W[k+257],a),b)}
 const shade=new Float32Array(N*N)
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=i*CELL-HALF,z=j*CELL-HALF;let s=1-.3*min(1,woodAt(x,z));shade[j*N+i]=s}
 for(const t of w.trees){const i=Math.round((t.x+HALF)/CELL),j=Math.round((t.z+HALF)/CELL);if(i>0&&j>0&&i<N-1&&j<N-1){const k=j*N+i;shade[k]*=.72;shade[k+1]*=.88;shade[k-1]*=.88;shade[k+N]*=.88;shade[k-N]*=.88}}
 const indexFor=new Map()
 function topology(step){
  if(indexFor.has(step))return indexFor.get(step)
  const n=Q/step,R=n+1,idx=[];for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*R+i;idx.push(a,a+R,a+1,a+1,a+R,a+R+1)}
  // Skirts hide cracks between neighbouring detail levels.
  let at=R*R;for(const [s,e] of [[0,1],[R*(R-1),1],[0,R],[R-1,R]]){for(let i=0;i<n;i++){const a=s+i*e,b=a+e,c=at+i,d=c+1;idx.push(a,b,c,b,d,c,a,c,b,b,c,d)}at+=R}
  const r=new T.BufferAttribute(new Uint16Array(idx),1);indexFor.set(step,r);return r
 }
 function build(c,step){
  const n=Q/step,R=n+1,total=R*R+4*R,pos=new Float32Array(total*3),nor=new Float32Array(total*3),col=new Float32Array(total*3);let k=0
  const put=(i,j,drop)=>{
   const x=i*CELL-HALF,z=j*CELL-HALF,y=w.H[j*N+i];pos.set([x,y-drop,z],k*3)
   const e=max(1,step/2|0),nx=w.at(i-e,j)-w.at(i+e,j),nz=w.at(i,j-e)-w.at(i,j+e),ny=2*e*CELL,l=hypot(nx,ny,nz);nor.set([nx/l,ny/l,nz/l],k*3)
   const s=shade[j*N+i];col.set([.84*s,.9*s,.985*(s*.9+.1)],k*3);k++
  }
  const i0=c.i*Q,j0=c.j*Q
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)put(i0+i*step,j0+j*step,0)
  const drop=step*1.4
  for(let i=0;i<=n;i++)put(i0+i*step,j0,drop);for(let i=0;i<=n;i++)put(i0+i*step,j0+Q,drop);for(let j=0;j<=n;j++)put(i0,j0+j*step,drop);for(let j=0;j<=n;j++)put(i0+Q,j0+j*step,drop)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(topology(step));g.computeBoundingSphere();return g
 }
 for(let j=0;j<CH;j++)for(let i=0;i<CH;i++){const c={i,j,x:(i+.5)*Q*CELL-HALF,z:(j+.5)*Q*CELL-HALF,geo:{},lod:3};c.geo[8]=build(c,8);c.mesh=new T.Mesh(c.geo[8],ground);c.mesh.receiveShadow=true;chunks.push(c);scene.add(c.mesh)}
 function terrainLod(x,z,zoom,budget){
  for(const c of chunks){const d=max(0,hypot(c.x-x,c.z-z)-110)/Math.sqrt(zoom);c.want=d<210?0:d<560?1:d<1250?2:3;c.rank=d}
  chunks.filter(c=>c.want!==c.lod).sort((a,b)=>a.rank-b.rank).forEach(c=>{const s=levels[c.want];if(!c.geo[s]){if(budget--<=0)return;c.geo[s]=build(c,s)}c.mesh.geometry=c.geo[s];c.lod=c.want})
 }
 // Road ribbon, packed snow with dark wheel tracks.
 {
  const c=document.createElement('canvas');c.width=256;c.height=512;const q=c.getContext('2d'),im=q.createImageData(256,512)
  for(let y=0;y<512;y++)for(let x=0;x<256;x++){
   const u=x/255,e=abs(u-.5)*2,n=random(),m=.5+.5*sin(y*.049+sin(y*.0245)*2+u*9),tr=Math.exp(-(((abs(u-.5)-.155)/.05)**2))*(.75+.25*m)
   const b=178-tr*96-n*20+e*26,k=(y*256+x)*4;im.data[k]=b*.94;im.data[k+1]=b*.985;im.data[k+2]=b*1.06;im.data[k+3]=255*(1-smooth(.74+.1*m,1,e))*(.72+.28*tr)
  }
  q.putImageData(im,0,0);const t=new T.CanvasTexture(c);t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;t.anisotropy=8
  const pos=[],uv=[],idx=[],nor=[];w.road.forEach((p,i)=>{for(const s of [-5.6,0,5.6]){pos.push(p.x-p.tz*s,p.y+.055,p.z+p.tx*s);uv.push(s/11.2+.5,i*3/22);nor.push(0,1,0)}if(i){const a=i*3-3;for(const k of [0,1])idx.push(a+k,a+k+1,a+k+3,a+k+1,a+k+4,a+k+3)}})
  const split=w.road.length,mk=(from,to)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(idx.slice(from*12,to*12));const m=new T.Mesh(g,new T.MeshLambertMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,side:T.DoubleSide}));m.receiveShadow=true;m.renderOrder=1;scene.add(m);return m}
  const a=floor((w.bridge.s-47)/3),b=floor((w.bridge.s+47)/3);mk(0,a);mk(b,split-1)
 }
 // Frozen river.
 {
  const pos=[],idx=[];let n=0;for(let x=-HALF;x<=HALF;x+=18){const z=w.riverZ(x);pos.push(x,RIVER+.62,z-26,x,RIVER+.62,z+26);if(n){const a=n*2-2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}n++}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x8fb9cf,roughness:.28,metalness:.12,transparent:true,opacity:.9}));m.receiveShadow=true;scene.add(m)
 }
 M.buildings(scene,w,surf.coat);const spans=M.bridge(scene,w,surf.coat)

 // ---------------------------------------------------------------- forest and rocks
 const fir=tex.load('fir.webp');fir.colorSpace=T.SRGBColorSpace
 const firMat=new T.MeshBasicMaterial({map:fir,alphaTest:.42,side:T.DoubleSide,vertexColors:true,alphaToCoverage:true})
 const firGeo=(clean)=>{const p=[],uv=[],c=[],ix=[];for(let k=0;k<3;k++){const a=k*PI/3,x=.235*cos(a),z=.235*sin(a),i=k*4,u=clean?.504:.004,v=u+.492;p.push(-x,0,-z,x,0,z,x,1,z,-x,1,-z);uv.push(u,0,v,0,v,1,u,1);for(const s of [.58,.58,1.16,1.16])c.push(.9*s,.97*s,1.08*s);ix.push(i,i+1,i+2,i,i+2,i+3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);return g}
 const firs=[firGeo(false),firGeo(true)],O=new T.Object3D(),K=new T.Color()
 {
  const bins=new Map(),S=180;for(const t of w.trees){const k=floor((t.x+HALF)/S)*100+floor((t.z+HALF)/S)+(t.tone>.55?1e5:0);if(!bins.has(k))bins.set(k,[]);bins.get(k).push(t)}
  for(const [k,list] of bins){
   const m=new T.InstancedMesh(firs[k>=1e5?1:0],firMat,list.length);list.forEach((t,i)=>{O.position.set(t.x,t.y,t.z);O.rotation.set(0,t.i*2.4,0);O.scale.set(t.h*(.9+.25*((t.i*.37)%1)),t.h,t.h);O.updateMatrix();m.setMatrixAt(i,O.matrix);const s=.8+.28*((t.i*.618)%1);m.setColorAt(i,K.setRGB(s,s,s*1.02));t.mesh=m;t.slot=i})
   m.castShadow=true;m.computeBoundingSphere();scene.add(m)
  }
  const g=new T.IcosahedronGeometry(1,2),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=1+.16*sin(x*4.1+y*2.3)+.13*sin(z*5.2-x*3)+.07*sin(y*9+z*7);a.setXYZ(i,x*n,y*n,z*n)}
  const rg=g.toNonIndexed();rg.computeVertexNormals();const rm=new T.MeshLambertMaterial({color:0x6d747c});surf.coat(rm,'ridge')
  // The shared rock shader samples world space, which instancing bypasses, so feed it the instance transform.
  const old=rm.onBeforeCompile;rm.onBeforeCompile=s=>{old(s);s.vertexShader=s.vertexShader.replace('slopeP=(modelMatrix*vec4(position,1.)).xyz;','slopeP=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;').replace('slopeN=mat3(modelMatrix)*normal;','slopeN=mat3(modelMatrix)*mat3(instanceMatrix)*normal;')};rm.customProgramCacheKey=()=>'rock-inst'
  const rb=new Map();for(const r of w.rocks){const k=floor((r.x+HALF)/340)*100+floor((r.z+HALF)/340);if(!rb.has(k))rb.set(k,[]);rb.get(k).push(r)}
  for(const list of rb.values()){const m=new T.InstancedMesh(rg,rm,list.length);list.forEach((r,i)=>{O.position.set(r.x,r.y,r.z);O.rotation.set(0,r.turn,0);O.scale.set(r.r,r.r*r.flat,r.r);O.updateMatrix();m.setMatrixAt(i,O.matrix)});m.castShadow=m.receiveShadow=true;m.computeBoundingSphere();scene.add(m)}
 }
 const falling=[],felled=[]
 function topple(t,yaw){
  if(t.mesh){const keep=new T.Matrix4();t.mesh.getMatrixAt(t.slot,keep);felled.push([t,keep]);O.position.set(0,-999,0);O.scale.setScalar(.001);O.updateMatrix();t.mesh.setMatrixAt(t.slot,O.matrix);t.mesh.instanceMatrix.needsUpdate=true}
  const g=new T.Group(),m=new T.Mesh(firs[t.tone>.55?1:0],firMat);m.scale.setScalar(t.h);m.castShadow=true;g.add(m);const tr=new T.Group();cyl(tr,0x4a3526,0,t.h*.34,0,.24,t.h*.7,.24);batch(tr);g.add(tr)
  g.position.set(t.x,t.y+.2,t.z);g.rotation.order='YXZ';g.rotation.y=-yaw;scene.add(g);falling.push({g,a:0,v:.25})
 }
 // Snow cornices, slides.
 const snowMat=new T.MeshLambertMaterial({color:0xe8f0f8,emissive:0x5a6b80,emissiveIntensity:.55})
 const lip=new T.SphereGeometry(1,20,12);{const a=lip.attributes.position;for(let i=0;i<a.count;i++){const n=1+.12*sin(a.getX(i)*6)+.1*sin(a.getZ(i)*7+a.getY(i)*4);a.setXYZ(i,a.getX(i)*n,a.getY(i)*n,a.getZ(i)*n)}lip.computeVertexNormals()}
 const cornices=w.cornices.map(c=>{const g=new T.Group(),q=c.road;for(let i=-2;i<=2;i++){const m=new T.Mesh(lip,snowMat);m.position.set(q.tx*i*6,1+.6*(i%2),q.tz*i*6);m.scale.set(6.5,2.8-.3*abs(i),5);m.castShadow=m.receiveShadow=true;g.add(m)}
  const flag=new T.Group();cyl(flag,0xef6522,0,3.5,0,.06,3.4,.06);box(flag,0xef6522,.5,4.8,0,1,.6,.05);batch(flag);g.add(flag);g.position.set(c.x,c.y,c.z);scene.add(g);g.home=g.children.map(m=>[m.position.clone(),m.scale.clone()]);return g})
 const heaps=[];spans.forEach(s=>{s.home=[s.position.clone(),s.rotation.clone()]})

 // ---------------------------------------------------------------- particles, tracers, decals
 const glowers=pool(900,true),puffs=pool(quality?1500:900,false)
 function pool(n,add){
  const g=new T.BufferGeometry(),P=new Float32Array(n*3),C=new Float32Array(n*4),S=new Float32Array(n)
  g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('tint',new T.BufferAttribute(C,4));g.setAttribute('size',new T.BufferAttribute(S,1))
  const u={scale:{value:600},fogC:{value:new T.Color()},fogD:{value:0}}
  const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,
   vertexShader:'attribute vec4 tint;attribute float size;uniform float scale;varying vec4 c;varying float d;void main(){c=tint;vec4 p=modelViewMatrix*vec4(position,1.);d=-p.z;gl_Position=projectionMatrix*p;gl_PointSize=min(900.,size*scale/max(.1,-p.z));}',
   fragmentShader:`varying vec4 c;varying float d;uniform vec3 fogC;uniform float fogD;void main(){vec2 q=gl_PointCoord-.5;float r=length(q)*2.;float a=${add?'pow(max(0.,1.-r),1.6)':'smoothstep(1.,.15,r+.16*sin(q.x*17.+c.r*40.)*sin(q.y*15.))'};if(a<.01)discard;float f=exp(-fogD*fogD*d*d);gl_FragColor=vec4(${add?'c.rgb':'mix(fogC,c.rgb,f)'},a*c.a${add?'*f':''});
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`})
  const pts=new T.Points(g,m);pts.frustumCulled=false;pts.renderOrder=add?6:5;scene.add(pts)
  const L=[];return {u,
   add(o){if(L.length>=n)L.shift();L.push({t:0,vx:0,vy:0,vz:0,g:0,drag:1,grow:0,a:1,...o})},
   step(dt){
    let k=0;for(let i=0;i<L.length;i++){const p=L[i];p.t+=dt;if(p.t>=p.life)continue
     const f=1-p.drag*dt;p.vx*=f;p.vy=p.vy*f-p.g*dt;p.vz*=f;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt
     const q=p.t/p.life,al=p.a*(p.fade?min(1,q*6)*(1-q):1-q*q);P[k*3]=p.x;P[k*3+1]=p.y;P[k*3+2]=p.z;C[k*4]=p.c[0];C[k*4+1]=p.c[1];C[k*4+2]=p.c[2];C[k*4+3]=al;S[k]=p.s+p.grow*Math.sqrt(q);L[k++]=p}
    L.length=k;g.setDrawRange(0,k);for(const a of ['position','tint','size']){g.attributes[a].clearUpdateRanges();g.attributes[a].addUpdateRange(0,k*g.attributes[a].itemSize);g.attributes[a].needsUpdate=true}
   }}
 }
 const rnd=(a=1)=>(random()-.5)*2*a
 const puff=(x,y,z,n,o={})=>{for(let i=0;i<n;i++)puffs.add({x:x+rnd(o.r||.1),y:y+rnd(o.r||.1)*.6,z:z+rnd(o.r||.1),vx:rnd(o.v||1)+(o.dx||0),vy:random()*(o.up??1.5),vz:rnd(o.v||1)+(o.dz||0),life:(o.life||.8)*(.6+random()*.7),s:o.s||.25,grow:o.grow??.8,c:o.c||[.86,.91,.97],a:o.a||.7,g:o.g??2,drag:o.drag??1.4,fade:o.fade})}
 const spark=(x,y,z,n,v=6,c=[1.6,.9,.35])=>{for(let i=0;i<n;i++)glowers.add({x,y,z,vx:rnd(v),vy:random()*v*.9,vz:rnd(v),life:.25+random()*.5,s:.09+random()*.07,c,g:12,drag:.6})}
 const tracer=new T.InstancedMesh(new T.BoxGeometry(1,1,1),new T.MeshBasicMaterial({color:0xffffff,transparent:true,blending:T.AdditiveBlending,depthWrite:false}),96);tracer.frustumCulled=false;tracer.renderOrder=7;tracer.setColorAt(0,K.set(0));scene.add(tracer)
 const scars=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:scar(),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8,opacity:.8}),48);scars.frustumCulled=false;scars.renderOrder=2;let scarN=0;O.scale.setScalar(0);O.updateMatrix();for(let i=0;i<48;i++)scars.setMatrixAt(i,O.matrix);scene.add(scars)
 function scar(){const c=document.createElement('canvas');c.width=c.height=128;const q=c.getContext('2d');for(let i=0;i<60;i++){const a=random()*6.3,r=random()**.6*44,g=q.createRadialGradient(64+cos(a)*r,64+sin(a)*r,0,64+cos(a)*r,64+sin(a)*r,18);g.addColorStop(0,'#15120f55');g.addColorStop(1,'#15120f00');q.fillStyle=g;q.fillRect(0,0,128,128)}return new T.CanvasTexture(c)}
 const up=new T.Vector3(0,1,0),V=new T.Vector3(),W=new T.Vector3()
 function burn(x,z,s){const n=w.normal(x,z,1.5);O.position.set(x,w.height(x,z)+.07,z);O.quaternion.setFromUnitVectors(up,V.set(...n));O.scale.setScalar(s);O.updateMatrix();scars.setMatrixAt(scarN++%48,O.matrix);scars.instanceMatrix.needsUpdate=true}
 const flashes=[0,1].map(()=>{const l=new T.PointLight(0xffa24d,0,60,1.6);scene.add(l);return l});let flashI=0
 const blobs=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({map:scar(),transparent:true,depthWrite:false,opacity:.55,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8}),90);blobs.frustumCulled=false;blobs.renderOrder=2;scene.add(blobs)
 const lamps=[0,1].map(()=>{const l=new T.SpotLight(0xffe3b0,0,95,.48,.55,1.1);scene.add(l,l.target);return l})
 const beams=new T.InstancedMesh(new T.ConeGeometry(3.6,26,16,1,true).translate(0,-13,0).rotateX(PI/2).rotateY(0),new T.MeshBasicMaterial({color:0xffe0a8,transparent:true,opacity:.028,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}),24);beams.frustumCulled=false;beams.renderOrder=7;scene.add(beams)
 const flakes=(()=>{const n=quality?2600:1400,p=new Float32Array(n*3);for(let i=0;i<p.length;i++)p[i]=random()*44;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3))
  const u={at:{value:new T.Vector3()},move:{value:new T.Vector3()},scale:{value:600},tint:{value:new T.Color(1,1,1)},a:{value:.8}}
  const m=new T.Points(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,vertexShader:'uniform vec3 at,move;uniform float scale;varying float f;void main(){vec3 p=mod(position+move-at,44.)-22.;p+=at;vec4 q=viewMatrix*vec4(p,1.);f=smoothstep(22.,8.,-q.z)*smoothstep(.4,1.5,-q.z);gl_Position=projectionMatrix*q;gl_PointSize=min(14.,.05*scale/max(.3,-q.z));}',fragmentShader:'varying float f;uniform vec3 tint;uniform float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(tint,a*f*smoothstep(1.,.2,r));}'}));m.frustumCulled=false;m.renderOrder=8;m.u=u;scene.add(m);return m})()

 // ---------------------------------------------------------------- actors
 const makeSoldier=operators(),bodies=new Map(),cars=new Map(),things=new Map(),pinned=new Map()
 const char=new T.MeshLambertMaterial({vertexColors:true,color:0x3a3633}),hot=new T.MeshBasicMaterial({color:0xffffff,fog:false}),warm=new T.MeshBasicMaterial({color:0xb5b5b5,fog:false})
 const guns=[0,1,5].map(k=>{const m=weapon(hands,k);m.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,surf.metal,{value:k===1?.43:0})})
  const s=m.suppressor=group(m,0,.008,-(k===1?1.02:.84)-.36);for(let j=0;j<5;j++)cyl(s,j===1?0x838576:0x273440,0,0,.12-j*.061,.064,.06,.064,PI/2);const sm=batch(s);equipment(sm.material,surf.metal,{value:0});return m})
 const held={mine:M.trap('mine',wear),c4:M.trap('c4',wear),claymore:M.trap('claymore',wear)};for(const k in held){hands.add(held[k]);held[k].visible=false}
 const ghosts={};for(const k of ['mine','c4','claymore']){const g=M.trap(k);g.traverse(o=>{if(o.isMesh)o.material=new T.MeshBasicMaterial({color:0x7dffd0,transparent:true,opacity:.6,depthTest:false})});g.visible=false;scene.add(g);ghosts[k]=g}
 const ring=new T.Mesh(new T.RingGeometry(.9,1,48).rotateX(-PI/2),new T.MeshBasicMaterial({color:0x7dffd0,transparent:true,opacity:.75,depthWrite:false,depthTest:false}));ring.visible=false;ring.renderOrder=9;scene.add(ring)
 const muzzle=new T.Sprite(new T.SpriteMaterial({map:disc,color:0xffc070,blending:T.AdditiveBlending,transparent:true,depthTest:false}));hands.add(muzzle)
 const droneM=M.drone(wear);droneM.visible=false;scene.add(droneM)
 const round=new T.Group();cyl(round,0xc98d4a,0,0,0,.011,.03,.011,PI/2);{const c=new T.Mesh(new T.ConeGeometry(.011,.03,12).rotateX(-PI/2),new T.MeshLambertMaterial({color:0xd8a765}));c.position.z=-.03;round.add(c)}round.visible=false;scene.add(round)
 const motion=gunMotion();let copter=null,thermal=false,heat=false,shake=0,skin='day',clock=0,wind=new T.Vector3(),fireT=0,lastGun=-1
 const swapMat=(root,m)=>root.traverse(o=>{if(o.isMesh){if(m){o.userData.cool??=o.material;o.material=m}else if(o.userData.cool){o.material=o.userData.cool;o.userData.cool=null}}})
 const blobAt=(i,x,y,z,sx,sz,yaw)=>{const n=w.normal(x,z,1);O.position.set(x,y+.05,z);O.quaternion.setFromUnitVectors(up,V.set(...n));O.rotateY(-yaw);O.scale.set(sx,1,sz);O.updateMatrix();blobs.setMatrixAt(i,O.matrix)}

 function setSky(name){
  skin=name;const s=SKY[name];sun.color.set(s.c);sun.intensity=s.i;hemi.color.set(s.hemi);hemi.groundColor.set(s.gnd);hemi.intensity=s.hi;scene.fog.color.set(s.fog);scene.fog.density=s.d
  sky.material.color.set(s.tint);sky.material.map=name==='storm'?null:range;sky.material.needsUpdate=true;firMat.color.set(s.tree);renderer.toneMappingExposure=s.exp;stars.visible=name==='night'
  orb.material.color.set(name==='night'?0xbfd2ff:s.c);orb.visible=name!=='storm';orb.scale.setScalar(name==='night'?330:name==='day'?620:950);orb.material.opacity=name==='night'?.9:.75
  hsun.color.set(s.c);hsun.intensity=name==='night'?.75:name==='storm'?1.5:2.6;hhemi.intensity=name==='night'?.4:1.15;hrim.intensity=name==='night'?.7:1.6
  for(const p of [glowers,puffs]){p.u.fogC.value.set(s.fog);p.u.fogD.value=s.d};snowMat.color.set(name==='night'?0xaebfd8:0xe8f0f8);flakes.u.tint.value.set(name==='night'?0x8fa4c4:0xffffff);flakes.u.a.value=.5+.5*s.snow;flakes.geometry.setDrawRange(0,floor((quality?2600:1400)*(.25+.75*s.snow)))
 }
 function setThermal(on){if(on===thermal)return;thermal=on;canvas.style.filter=on?'grayscale(1) contrast(1.25) brightness(.62)':'';scene.fog.density=on?SKY[skin].d*.25:SKY[skin].d;hemi.intensity=on?1.3:SKY[skin].hi;sun.intensity=on?.5:SKY[skin].i}
 // Drop the resolution when frames run long, and try one step back up when they do not.
 let scale=1,slow=0,good=0,climbs=3
 function pace(ms){
  if(ms>180||document.hidden)return
  slow+=((ms>21?1:0)-slow)*.03;good=ms<18.5?good+1:0
  if(slow>.5&&scale>.55){scale=max(.55,scale*.86);slow=0;good=0;size()}
  else if(good>900&&scale<1&&climbs-->0){scale=min(1,scale*1.1);good=0;size()}
 }
 function size(){const W=innerWidth,H=innerHeight;renderer.setPixelRatio(scale*min(devicePixelRatio||1,Math.sqrt([900000,1900000,3000000][quality]/(W*H))));renderer.setSize(W,H,false);cam.aspect=hcam.aspect=W/H;cam.updateProjectionMatrix();hcam.updateProjectionMatrix()}
 addEventListener('resize',size);size()

 // ---------------------------------------------------------------- events
 const dist=(x,y,z)=>hypot(x-cam.position.x,y-cam.position.y,z-cam.position.z)
 const fxs={
  shot(e){
   const d=dist(e.x,e.y,e.z);if(e.mine){muzzle.material.rotation=random()*6;muzzle.life=e.quiet?.016:.045;muzzle.big=e.quiet?.16:.5;shake=max(shake,e.gun===1?.16:e.gun===5?.3:.03);if(e.gun===1||e.gun===5)puff(e.x+e.dx*1.6,e.y-.15+e.dy*1.6,e.z+e.dz*1.6,7,{s:.2,grow:1.3,a:.22,g:-.3,v:.7,life:1.1});return}
   if(d<700){glowers.add({x:e.x+e.dx*1,y:e.y+e.dy,z:e.z+e.dz*1,life:.06,s:e.gun===7?2.2:1.15,c:[2.4,1.5,.6]});if(d<90)puff(e.x+e.dx,e.y,e.z+e.dz,1,{s:.15,a:.2,g:-.3})}
  },
  puff(e){const d=dist(e.x,e.y,e.z);if(d>520)return;if(e.wood)puff(e.x,e.y,e.z,5,{c:[.35,.25,.17],s:.08,grow:.15,v:2,g:6});puff(e.x,e.y,e.z,e.hard?4:7,{c:e.hard?[.6,.62,.66]:undefined,s:.14,grow:e.s?.gun==='lynx'?1.5:.75,up:e.s?.gun==='lynx'?4.5:2.6,v:.8})},
  spark(e){spark(e.x,e.y,e.z,6);puff(e.x,e.y,e.z,2,{c:[.4,.4,.42],s:.1,grow:.4,a:.4})},
  flesh(e){puff(e.x,e.y,e.z,e.dead?9:5,{c:[.82,.86,.92],s:.12,grow:.7,v:1.6,up:2,dx:e.s.dx*3,dz:e.s.dz*3})},
  blast(e){
   const s=e.size,d=dist(e.x,e.y,e.z);glowers.add({x:e.x,y:e.y+.4,z:e.z,life:.16,s:9*s,c:[3,2,1]})
   for(let i=0;i<14*min(2,s);i++)glowers.add({x:e.x+rnd(s),y:e.y+random()*s,z:e.z+rnd(s),vx:rnd(6*s),vy:2+random()*8*s,vz:rnd(6*s),life:.35+random()*.5,s:1.6*s,grow:2.4*s,c:[1.9,.75+random()*.3,.18],drag:3,g:-2})
   spark(e.x,e.y+.4,e.z,16*min(2,s),15*Math.sqrt(s));puff(e.x,e.y,e.z,15*min(2,s),{r:s,v:7*s,up:12*s,s:.7*s,grow:3.4*s,life:1.5,g:7,a:.8});puff(e.x,e.y+s,e.z,10*min(2,s),{r:s*1.2,v:2.4*s,up:6*s,s:1.6*s,grow:5*s,life:3.4,g:-.8,a:.62,c:[.17,.16,.16],drag:1.1})
   if(e.y-w.height(e.x,e.z)<3)burn(e.x,e.z,7*s);const l=flashes[flashI++%2];l.position.set(e.x,e.y+2,e.z);l.power0=900*s;l.intensity=900*s;shake=max(shake,clamp(1.1*s-d/85,0,.85))
  },
  wreck(e){const m=cars.get(e.v);if(m){m.traverse(o=>{if(o.isMesh){o.material=char;o.userData.cool=null}});m.dead=true}},
  fell(e){topple(e.t,e.yaw)},
  slide(e){const g=cornices[e.c.i],q=e.c.road;heaps.push({c:e.c,g,t:0,ox:g.position.x,oy:g.position.y,oz:g.position.z,q});shake=max(shake,.5)},
  bridge(){spans.forEach(s=>{if(s.userData.fall<5)s.userData.go=s.userData.fall+.01});for(let i=0;i<8;i++){const q=w.along(w.bridge.s+(i-4)*9);puff(q.x,w.bridge.y,q.z,7,{r:3,v:4,up:6,s:1.4,grow:5,life:2.6,c:[.5,.5,.52]})}shake=max(shake,.7)},
  place(e){puff(e.t.x,e.t.y+.05,e.t.z,6,{s:.1,grow:.35,v:.8,up:.8})},
  land(){shake=max(shake,.06)},crash(e){puff(e.x,e.y+.5,e.z,14,{s:.4,grow:2,v:4,up:4});shake=max(shake,.4)},
  tree(){},
 }
 function slides(dt){
  for(const h of heaps){
   h.t+=dt;const k=smooth(0,1.5,h.t),n=h.g.children
   h.g.position.set(lerp(h.ox,h.q.x,k),lerp(h.oy,h.q.y-.4,k*k),lerp(h.oz,h.q.z,k));for(let i=0;i<5;i++)if(n[i]){n[i].scale.y=lerp(2.6,3.4-.4*abs(i-2),k);n[i].scale.x=lerp(6.5,8.5,k);n[i].scale.z=lerp(5,8.5,k);n[i].position.y=lerp(1,.3,k)}
   if(n[5])n[5].visible=false
   if(h.t<3.2){for(let i=0;i<5;i++)puff(h.g.position.x+h.q.tx*rnd(20),h.g.position.y+2,h.g.position.z+h.q.tz*rnd(20),1,{r:4,v:7,up:7,s:3,grow:9,life:2.8,a:.6,g:1});shake=max(shake,.34*(1-h.t/3.2)*clamp(1-dist(h.q.x,h.q.y,h.q.z)/260))}
  }
  for(const s of spans){const u=s.userData;if(u.go&&!u.done){u.go-=dt;if(u.go<=0){u.v+=13*dt;s.position.y-=u.v*dt;s.rotation.z+=u.spin*dt;s.rotation.x+=u.spin*.6*dt;if(s.position.y<RIVER+1.1){u.done=true;puff(s.position.x,RIVER+1,s.position.z,16,{r:4,v:5,up:8,s:1.4,grow:4,life:1.8})}else u.go=1e-6}}}
  for(const f of falling)if(f.a<1.5){f.v+=dt*(1+f.a*2.6);f.a=min(1.5,f.a+f.v*dt);f.g.rotation.x=-f.a;if(f.a>=1.5){const q=f.g.position,b=f.g.rotation.y;for(let i=1;i<7;i++)puff(q.x-sin(b)*i*2,q.y+.4,q.z-cos(b)*i*2,7,{r:1,v:2.5,up:2.5,s:.6,grow:2.2,life:1.5});shake=max(shake,clamp(.4-dist(q.x,q.y,q.z)/200))}}
 }
 // ---------------------------------------------------------------- frame
 const seatOf=(g,q)=>q.seat==='gun'?g.gunSeat(q.ride):q.seat==='drive'?0:1
 // People as the soldier model wants them. Your own body shows only while you ride.
 function friends(g){
  return g.players.filter(q=>!q.away&&(q!==g.player||q.ride&&q.seat!=='gun'&&q.hp>0)).map(q=>{
   const r=q.ride,o=Object.assign(q.body||={},{key:q,team:q.team,hp:q.hp,x:q.x,y:q.y,z:q.z,yaw:q.yaw,pitch:q.pitch,walk:q.walk,low:q.stance>0,prone:q.stance===2,aim:q.aim>.4||q.shot>0,shot:q.shot,reload:q.load,role:q.gun===1,i:q.pid*7+3,fell:q.dead||0,state:q.hp<=0?'dead':r?'ride':'cover',v:r?.K?r:{K:{},state:'drive'}})
   if(r&&q.hp>0){const s=r.K?g.local(r,...g.seat(r,seatOf(g,q))):{x:r.x-sin(r.yaw)*.3,y:r.y+.98,z:r.z+cos(r.yaw)*.3};o.x=s.x;o.y=s.y+(q.seat==='gun'?.55:0);o.z=s.z;if(q.seat!=='gun'){o.yaw=r.yaw;o.pitch=0}}
   return o
  })
 }
 function actors(g,dt,zoom,me){
  const cx=cam.position.x,cz=cam.position.z,near=(quality?62:42)*Math.sqrt(zoom)*(zoom>3?2.2:1);let b=0,shown=0
  const all=[...g.foes,...g.mates,...friends(g)].map(f=>({f,d:hypot(f.x-cx,f.z-cz)})).sort((a,c)=>a.d-c.d)
  for(const {f,d} of all){
   let m=bodies.get(f.key||f);const hide=f.state==='gone'||f.state==='ride'&&!f.key&&g.players.some(q=>q.ride===f.v&&!q.away&&seatOf(g,q)===f.seat)||f.slump&&f.v&&f.v.state!=='dead'||f.state==='dead'&&g.time-f.fell>90||f.state==='ride'&&(f.v.K.heavy||f.v.state==='drop')||d>1100*zoom**.5
   if(hide){if(m)m.visible=false;continue}
   if(!m){m=makeSoldier(f.team>0,-1);scene.add(m);bodies.set(f.key||f,m);m.hotState=false}
   const ride=f.state==='ride'||f.state==='jump';m.visible=true
   V.set(f.x-cx,0,f.z-cz);const close=d<near&&shown++<(quality?22:12)
   const pose={...f,ride:ride?0:-1,dead:f.state==='dead',down:f.state==='down',reload:f.reload,gun:f.role?1:0,i:f.i,aim:f.aim||!!f.fired&&g.time-f.fired<.6}
   if(f.state==='ride'){pose.y=f.y-.5;pose.low=false}
   m.pose(pose,close,g.time,{kind:f.role?1:0,duration:2.4});
   if(heat!==m.hotState){swapMat(m,heat?(f.hp>0?hot:warm):null);m.hotState=heat}
   if(!ride&&b<60&&d<260)blobAt(b++,f.x,f.y,f.z,f.state==='dead'?1.9:1,f.state==='dead'?1.9:1,f.yaw)
  }
  let lit=[],bi=0
  for(const v of [...g.vehicles,...g.rides]){
   let m=cars.get(v);if(v.state==='gone'){if(m)m.visible=false;continue}
   if(!m){m=v.type==='sled'?M.sled():M.vehicle(v.type,wear);m.rotation.order='YXZ';m.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(m);cars.set(v,m);m.roll=0}
   m.visible=true;m.position.set(v.x,v.y,v.z);m.rotation.set(v.pitch||0,-v.yaw,-(v.roll||0)+(v.state==='dead'&&!v.K?.heavy?.05*(v.i%2?1:-1):0))
   if(v.dead&&v.type==='sled'&&!m.dead){m.dead=true;m.traverse(o=>{if(o.isMesh)o.material=char})}
   if(m.turret)m.turret.rotation.y=-v.turret
   m.roll+=(v.speed||0)*dt/.52;for(const q of m.wheels||[]){q.rotation.x=-m.roll;q.scale.y=q.scale.z=v.tyres>1?.86:1}
   if(!m.dead&&heat!==!!m.hotState){swapMat(m,heat?warm:null);m.hotState=heat}
   if(b<90)blobAt(b++,v.x,v.y-.02,v.z,(v.w||1)*3.2,(v.l||1.5)*2.9,v.yaw)
   const live=v.type!=='sled'?v.state!=='dead'&&v.state!=='drop':v===me?.ride
   if(live&&(skin==='night'||skin==='storm')){lit.push({v,d:hypot(v.x-cx,v.z-cz)});if(bi<23)for(const s of [-1,1]){O.position.set(v.x+cos(v.yaw)*s*.8+sin(v.yaw)*v.l,v.y+1.15,v.z+sin(v.yaw)*s*.8-cos(v.yaw)*v.l);O.rotation.set((v.pitch||0)-.05,-v.yaw,0,'YXZ');O.scale.setScalar(1);O.updateMatrix();beams.setMatrixAt(bi++,O.matrix);if(random()<.5)glowers.add({x:O.position.x+sin(v.yaw)*.3,y:O.position.y,z:O.position.z-cos(v.yaw)*.3,life:.05,s:.9,c:[1.3,1.1,.8]})}}
   const sp=abs(v.speed||0),d=hypot(v.x-cx,v.z-cz);if(sp>4&&d<420&&random()<dt*sp*(d<120?2.4:.9))puff(v.x-sin(v.yaw)*(v.l||1)*Math.sign(v.speed),v.y+.2,v.z+cos(v.yaw)*(v.l||1)*Math.sign(v.speed),1,{r:(v.w||.6),v:1,up:1.5,s:.5,grow:2.2,life:1.5,a:.45,g:.4})
  }
  O.scale.setScalar(0);O.updateMatrix();blobs.count=b;blobs.instanceMatrix.needsUpdate=true;beams.count=bi;beams.instanceMatrix.needsUpdate=true
  lit.sort((a,c)=>a.d-c.d);lamps.forEach((l,i)=>{const o=lit[i]?.v;l.intensity=o&&skin==='night'?420:0;if(o){l.position.set(o.x+sin(o.yaw)*o.l,o.y+1.5,o.z-cos(o.yaw)*o.l);l.target.position.set(o.x+sin(o.yaw)*30,o.y-.5,o.z-cos(o.yaw)*30)}})
  for(const t of g.traps){let m=things.get(t);if(t.gone){if(m){m.visible=false}continue}if(!m){m=M.trap(t.kind,wear);scene.add(m);things.set(t,m)}m.position.set(t.x,t.y,t.z);m.rotation.y=-t.yaw;m.led.visible=g.time>t.arm&&g.time%1<.25}
  const fr=things.frags??=[];g.frags.forEach((f,i)=>{let m=fr[i];if(!m){m=new T.Mesh(new T.SphereGeometry(.07,10,8),new T.MeshLambertMaterial({color:0x2c3a2f}));scene.add(m);fr.push(m)}m.visible=true;m.position.set(f.x,f.y,f.z);m.scale.setScalar(f.bomb?1.9:1)});for(let i=g.frags.length;i<fr.length;i++)fr[i].visible=false
  let n=0;for(const s of g.shots){if(n>=96)break;if(s.t<.012||s===round.shot)continue;const v=hypot(s.vx,s.vy,s.vz),len=s.rocket?1.2:min(v*.02,s.t*v)
   O.position.set(s.x-s.vx/v*len/2,s.y-s.vy/v*len/2,s.z-s.vz/v*len/2);O.lookAt(s.x,s.y,s.z);const d=dist(s.x,s.y,s.z),th=clamp(d*.0016/zoom**.5,.016,.2)*(s.rocket?3:1);O.scale.set(th,th,len);O.updateMatrix();tracer.setMatrixAt(n,O.matrix);tracer.setColorAt(n++,s.team>0?K.setRGB(.9,1.5,1.9):K.setRGB(2.4,1.05,.4))
   if(s.rocket){puff(s.x,s.y,s.z,2,{s:.3,grow:1.5,life:1.4,v:.4,g:-.2,a:.5});glowers.add({x:s.x,y:s.y,z:s.z,life:.1,s:1,c:[2,1,.4]})}}
  tracer.count=n;tracer.instanceMatrix.needsUpdate=true;if(tracer.instanceColor)tracer.instanceColor.needsUpdate=true
  fireT-=dt;if(fireT<=0){fireT=.07;for(const f of g.fires){if(g.time>f.end)continue;const d=hypot(f.x-cx,f.z-cz);if(d<600&&random()<.9)glowers.add({x:f.x+rnd(1.1*f.big),y:f.y+rnd(.4),z:f.z+rnd(1.3*f.big),vy:2.2+random()*1.6,life:.5+random()*.4,s:1.5*f.big,grow:-.9*f.big,c:[1.5,.58,.13],drag:.5,g:0,a:.8});if(random()<.32)puffs.add({x:f.x+rnd(.6),y:f.y+1.6,z:f.z+rnd(.6),vx:1.3+rnd(.4),vy:4.2+random()*1.6,vz:.6,life:6.5+random()*3,s:1.6*f.big,grow:8*f.big,c:[.13,.13,.14],a:.5,g:-.02,drag:.13,fade:true})}
   for(const e of w.extracts)if(hypot(e.x-cx,e.z-cz)<700&&random()<.4)puffs.add({x:e.x,y:e.y+.4,z:e.z,vx:.9,vy:2.6+random(),vz:.4,life:6,s:.7,grow:5,c:[.16,.66,.36],a:.5,g:0,drag:.1,fade:true})
   for(const v of g.vehicles)if(v.state==='halt'&&v.hp<v.hpMax*.5&&random()<.4)puffs.add({x:v.x+sin(v.yaw)*v.l*.8,y:v.y+1.7,z:v.z-cos(v.yaw)*v.l*.8,vx:.6,vy:2,vz:.2,life:2.6,s:.5,grow:2.4,c:[.3,.3,.32],a:.45,g:0,drag:.2,fade:true})}
  const h=g.heli;if(h&&!copter){copter=M.flyer();copter.scale.setScalar(1.7);copter.rotation.order='YXZ';copter.traverse(o=>{if(o.isMesh)o.castShadow=true});scene.add(copter)}
  if(copter){copter.visible=!!h;if(h){copter.position.set(h.x,h.y,h.z);copter.rotation.set(h.hp>0?-.1:.3,-h.yaw,h.hp>0?-.1:.3);const r=copter.body;if(!h.done){r.rotor.rotation.y+=dt*26;r.tail.rotation.x+=dt*38}if(h.hp<=0&&!h.done||h.hp<160&&random()<.4)puff(h.x,h.y+2,h.z,1,{s:1.2,grow:4,life:2.5,c:[.12,.12,.13],a:.6,g:-.3})}}
  const spare=things.drones??=[];g.players.filter(q=>q!==g.player&&q.drone.on).forEach((q,i)=>{let m=spare[i];if(!m){m=M.drone(wear);scene.add(m);spare.push(m)}m.used=clock;m.visible=true;m.position.set(q.drone.x,q.drone.y,q.drone.z);m.rotation.set(0,-q.drone.yaw,0);for(const k of m.props)k.rotation.y+=dt*50});for(const m of spare)if(m.used!==clock)m.visible=false
  const d=g.drone;droneM.visible=d.on&&me!=='drone-cam';if(d.on){droneM.position.set(d.x,d.y,d.z);droneM.rotation.set(-.1*clamp(hypot(d.vx,d.vz)/10),-d.yaw,0,'YXZ');for(const q of droneM.props)q.rotation.y+=dt*50}
 }
 const tmp={zoom:1}
 function draw(g,o,dt){
  // `o` describes the camera: {mode,x,y,z,yaw,pitch,roll,zoom,sway,aim}
  clock+=dt;const p=g.player;heat=!!o.thermal
  const big=shake*shake,sx=big*rnd(.05),sy=big*rnd(.05);shake=max(0,shake-dt*1.7)
  cam.position.set(o.x,o.y,o.z);cam.rotation.set(o.pitch+sy+(o.sway?.[1]||0),-(o.yaw+sx+(o.sway?.[0]||0)),o.roll||0)
  const fov=2*Math.atan(Math.tan((cam.aspect<1?.74:.62))/o.zoom)*180/PI;if(abs(fov-cam.fov)>.01||tmp.zoom!==o.zoom){cam.fov=fov;cam.near=o.zoom>3?.8:.1;cam.updateProjectionMatrix();tmp.zoom=o.zoom}
  cam.updateMatrixWorld();const ps=renderer.domElement.height/(2*Math.tan(fov*PI/360));glowers.u.scale.value=puffs.u.scale.value=flakes.u.scale.value=ps
  terrainLod(o.x+sin(o.yaw)*(o.zoom>3?260:0),o.z-cos(o.yaw)*(o.zoom>3?260:0),o.zoom,o.load?99:2)
  setThermal(heat);sky.position.copy(cam.position);stars.position.copy(cam.position);const s=SKY[skin];V.set(...s.sun).normalize();orb.position.copy(cam.position).addScaledVector(V,3200)
  // Shadow volume follows the action, snapped to texels to stop shimmer.
  const fx=o.x+sin(o.yaw)*(o.zoom>3?0:38),fz=o.z-cos(o.yaw)*(o.zoom>3?0:38),tx=2*SH/sun.shadow.mapSize.x*8;sun.target.position.set(Math.round(fx/tx)*tx,w.height(fx,fz),Math.round(fz/tx)*tx);sun.position.copy(sun.target.position).addScaledVector(V,210)
  wind.x+=dt*(skin==='storm'?11:1.2);wind.y-=dt*(skin==='storm'?4.5:1.5);wind.z+=dt*(skin==='storm'?5:.5);for(const k of ['x','y','z'])wind[k]%=44;flakes.u.move.value.copy(wind);flakes.u.at.value.copy(cam.position)
  for(const l of flashes)l.intensity*=Math.exp(-dt*9)
  actors(g,dt,o.zoom,o.mode==='drone'?'drone-cam':p);slides(dt);glowers.step(dt);puffs.step(dt)
  // Placement preview.
  for(const k in ghosts)ghosts[k].visible=false;ring.visible=false
  if(o.mode==='foot'&&p.tool&&p.hp>0){const q=g.act.reachPoint(),ok=q.ok&&p.kit[p.tool]>0&&!(q.v&&p.tool!=='c4'),m=ghosts[p.tool];m.visible=ring.visible=true;m.position.set(q.x,q.y+.02,q.z);m.rotation.y=-p.yaw;ring.position.set(q.x,q.y+.06,q.z);const r={mine:1.7,c4:4.6,claymore:6.5}[p.tool];ring.scale.setScalar(r);const c=ok?0x7dffd0:0xff6a4d;ring.material.color.set(c);m.traverse(o=>{if(o.isMesh)o.material.color.set(c)})}
  round.visible=!!o.bullet;round.shot=o.bullet||null;if(o.bullet){const b=o.bullet;round.position.set(b.x,b.y,b.z);O.position.set(b.x,b.y,b.z);O.lookAt(b.x-b.vx,b.y-b.vy,b.z-b.vz);round.quaternion.copy(O.quaternion);round.scale.setScalar(4)}
  renderer.clear();renderer.render(scene,cam)
  if(o.mode==='foot'&&p.hp>0&&!o.scope&&!p.ride){
   const a=smooth(0,1,p.aim);motion.advance({yaw:p.yaw,pitch:p.pitch,walk:p.walk,shot:p.shot,reload:p.load},{yaw:p.yaw,pitch:p.pitch},dt,a>.5)
   guns.forEach((m,i)=>{
    m.visible=!p.tool&&p.gun===i;if(!m.visible)return
    const q=[2.1,2.9,3.2][i],load=p.load?sin(PI*clamp(1-p.load/q)):0,sw=p.swap/.42,run=p.run?1:0;m.runK=lerp(m.runK||0,run,min(1,dt*9));const r=m.runK*(1-a)
    m.position.set(lerp(.25+.011*sin(p.walk),0,a)-.05*r,lerp(i===1?-.36:-.315,i===1?-.31:i?-.25:-.174,a)+.007*cos(p.walk*2)*(1-a)-.14*load-.42*sw-.07*r,lerp(i===1?-.62:-.52,-.33,a)+p.shot*.36)
    m.rotation.set(.16*load+.5*sw-.24*r+.22*p.shot,.03*(1-a)+.62*r+.2*load,-.24*load-.12*r,'YXZ');handle(m,[0,1,5][i],{reload:p.load,shot:p.shot},dt,false,q);motion.apply(m);if(m.suppressor)m.suppressor.visible=p.quiet&&i<2
   })
   for(const k in held){const m=held[k];m.visible=p.tool===k&&p.kit[k]>0;if(m.visible){const d=p.place/.55;m.scale.setScalar({mine:.5,c4:.6,claymore:.36}[k]);m.position.set(.24,-.34-.3*d-.2*p.swap,-.72-.2*d);m.rotation.set(.45,-.45+sin(clock)*.03,0)}}
   muzzle.life=(muzzle.life||0)-dt;muzzle.visible=muzzle.life>0;if(muzzle.visible){muzzle.position.set(lerp(.235,0,a),lerp(-.27,-.16,a),-1.5);muzzle.scale.setScalar((muzzle.big||.4)*(.8+random()*.5))}
   renderer.clearDepth();renderer.render(hands,hcam)
  }
 }
 function reset(){for(const m of [...bodies.values(),...cars.values(),...things.values()].flat())scene.remove(m);for(const m of [...things.frags||[],...things.drones||[]])scene.remove(m);things.frags=things.drones=null;bodies.clear();cars.clear();things.clear();if(copter){scene.remove(copter);copter=null}
  // Put the map back together for the next operation.
  for(const [t,m] of felled){t.mesh.setMatrixAt(t.slot,m);t.mesh.instanceMatrix.needsUpdate=true}felled.length=0;for(const f of falling)scene.remove(f.g);falling.length=heaps.length=0
  cornices.forEach((g,i)=>{const c=w.cornices[i];g.position.set(c.x,c.y,c.z);g.children.forEach((m,k)=>{m.visible=true;m.position.copy(g.home[k][0]);m.scale.copy(g.home[k][1])})})
  spans.forEach(s=>{s.position.copy(s.home[0]);s.rotation.copy(s.home[1]);Object.assign(s.userData,{go:0,v:0,done:false})})
  O.scale.setScalar(0);O.updateMatrix();for(let i=0;i<48;i++)scars.setMatrixAt(i,O.matrix);scars.instanceMatrix.needsUpdate=true;shake=0
 }
 function project(x,y,z,out={}){W.set(x,y,z).project(cam);out.x=(W.x*.5+.5)*innerWidth;out.y=(-W.y*.5+.5)*innerHeight;out.in=W.z<1&&abs(W.x)<1&&abs(W.y)<1;out.front=W.z<1;return out}
 return {draw,pace,get scale(){return scale},setSky,reset,project,cam,renderer,scene,on:e=>fxs[e.k]?.(e),shake:n=>{shake=max(shake,n)},ready}
}
