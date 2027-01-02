// Wet ceramic strips on the landing apron. High detail renders a reflected camera.
// Balanced and touch profiles use the same material with analytic light streaks.
import * as T from 'three'
import {vaporNoise} from './plume.js'
import {Parts} from './models.js'
import {enrich} from './materials.js'
const v=(...n)=>new T.Vector3(...n)
function paving(){
 const mat=new T.MeshStandardMaterial({roughness:.31,metalness:.39})
 const uniforms={grit:{value:vaporNoise()},lampPos:{value:new T.Vector4()},elapsed:{value:0},mirror:{value:null},reflected:{value:new T.Matrix4()},wet:{value:0}}
 mat.onBeforeCompile=sh=>{
  Object.assign(sh.uniforms,uniforms)
  sh.vertexShader='varying vec3 loc;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nloc=(modelMatrix*vec4(position,1.)).xyz;')
  sh.fragmentShader=`varying vec3 loc;uniform sampler2D grit,mirror;uniform mat4 reflected;uniform float wet,elapsed;uniform vec4 lampPos;
   float pattern(vec2 p){return texture2D(grit,p*.00390625).r;}
   float edge(float x,float w){return 1.-smoothstep(w,w+max(.002,fwidth(x)),abs(x));}
   float halo(vec3 cam,vec3 anchor,float width){
    vec3 r=normalize(anchor-loc);
    float scatter=length(cam.xz-r.xz);
    return exp(-scatter*width-abs(cam.y-r.y)*2.6);
   }
  `+sh.fragmentShader.replace('#include <color_fragment>',`
    #include <color_fragment>
    vec2 xz=loc.xz;
    vec2 cell=vec2(1.56,2.21);
    vec2 p=(fract(xz/cell+.5)-.5)*cell;
    vec2 d=cell*.5-abs(p);
    float seam=min(min(d.x,d.y),.71*(d.x+d.y-.15));
    float stain=pattern(xz*2.)*.47+pattern(xz*6.8)*.26+pattern(xz*44.)*.18+pattern(xz*139.)*.09;
    float pores=pattern(xz*125.);
    float panel=pattern(floor(xz/cell+.5)*4.6);
    float groove=edge(seam,.019);
    float bolt=edge(length(d-.126),.023);
    float trim=edge(abs(xz.x)-2.23,.067);
    float hazard=edge(abs(xz.x)-2.59,.156)*smoothstep(.42,.47,fract(xz.y*1.64-abs(xz.x)));
    float crosswalk=edge(abs(xz.y+15.3)-2.46,.076)*step(3.,abs(xz.x));
    float paint=min(1.,trim+crosswalk+hazard)*smoothstep(.23,.46,stain);
    vec3 base=vec3(.075,.106,.129)*(.61+.35*panel+.34*pores)*(.32+stain);
    base+=vec3(.12,.15,.16)*edge(seam-.029,.006);
    base=mix(base,vec3(.96,.35,.057),paint);
    base*=1.-.91*max(groove,bolt);
    float drain=edge(abs(xz.x)-3.43,.226);
    base*=1.-drain*(.63+.31*sin(xz.y*62.));
    float water=smoothstep(.41,.67,stain);
    diffuseColor.rgb=base*(1.-.47*water);
  `).replace('#include <roughnessmap_fragment>',`
    #include <roughnessmap_fragment>
    roughnessFactor=mix(.58,.15,water);
  `).replace('#include <normal_fragment_maps>',`
    #include <normal_fragment_maps>
    normal=normalize(normal+vec3((pores-.5)*.085,(pattern(xz*94.)-.5)*.068,.0));
  `).replace('#include <emissivemap_fragment>',`
    #include <emissivemap_fragment>
    vec3 sight=normalize(loc-cameraPosition);
    vec3 r=reflect(sight,vec3(0.,1.,0.));
    r.x+=(pores-.5)*.055;
    vec3 shine=vec3(.11,.22,.37)*(.46+.42*sin(xz.y*1.2));
    if(wet>.5){
     vec4 uv=reflected*vec4(loc,1.);
     vec2 t=uv.xy/uv.w*.5+.5;
     t+=vec2(pores-.5,stain-.5)*vec2(.016,.084);
     shine=texture2D(mirror,clamp(t,.001,.999)).rgb;
     shine*=shine*1.6;
    }
    shine+=vec3(.45,.16,.05)*halo(r,vec3(-24.,7.,-46.),9.);
    shine+=vec3(.036,.59,.96)*(halo(r,vec3(-4.6,1.4,-21.),25.)+halo(r,vec3(4.6,1.4,-21.),25.));
    vec3 blaze=vec3(1.,.19,.028)*lampPos.w*halo(r,lampPos.xyz,11.)*4.5;
    float trimLight=edge(abs(xz.x)-3.07,.035)*step(.12,fract(xz.y*.55));
    totalEmissiveRadiance+=vec3(.16,2.3,3.5)*trimLight;
    totalEmissiveRadiance+=(shine+blaze)*(.1+.77*water)*pow(1.-abs(sight.y),2.)*(1.-groove*.9);
  `)
 }
 enrich(mat,{surface:'deck',space:'world',scale:.34,strength:.55,bump:.6,wet:1})
 const mesh=new T.Mesh(new T.PlaneGeometry(37.5,32),mat)
 mesh.rotation.x=-Math.PI/2;mesh.position.set(0,.065,-19.3)
 mesh.receiveShadow=true;mesh.userData.shipyard=uniforms
 return mesh
}
function gantry(){
 const group=new T.Group(),p=new Parts(),steel=0x304159,black=0x141f2b,cyan=0x57e6ff
 // Apron kerbs with recessed runway lights and flexible hose channels.
 for(const side of [-1,1]){
  for(let j=0;j<13;j++){
   const z=-5-j*2.3
   if(z< -12&&z> -20)continue
   const x=side*4.45
   p.box(black,x,.128,z,.47,.216,2.27,.32)
   p.box(steel,x,.219,z,.43,.103,2.12,.3)
   p.light(j%3?cyan:0xff953f,x,.275,z,.21,.01,1.34)
   if(j%4===3){
    p.box(black,x,.71,z,.51,1.33,.55,.36)
    p.box(steel,x,1.19,z,.53,.55,.58,.38)
    p.light(cyan,x,1.02,z,.54,.074,.59)
    p.light(cyan,x,1.32,z+.306,.25,.035,.018)
   }
  }
  for(let i=0;i<4;i++){
   const x=side*(6.4+i*3.5)
   for(const z of [-12.6,-20.9]){
    p.box(steel,x,.138,z,3.19,.22,.36,.24)
    p.light(0xff8e31,x,.251,z,1.14,.016,.2)
   }
  }
  // Steel arches bracket the north road.
  for(const z of [-24,-35]){
   const x=side*7.1
   p.box(black,x,2.5,z,.91,5.04,1.16,.4)
   p.box(steel,x,2.68,z,.96,2.74,1.21,.38)
   p.box(0xde6725,x,1.3,z,1.01,.39,1.25,.36)
   for(const dx of [-.26,.26])p.light(cyan,x+dx,3.33,z+.615,.041,1.33,.024)
   p.tube(steel,[x,4.77,z],[x-side*1.95,6.45,z],.43,.33,6)
   p.box(steel,x-side*2.18,6.47,z,1.83,.51,.72,.32)
   p.light(0xffd6aa,x-side*2.18,6.204,z,1.56,.14,.61)
   for(let j=0;j<3;j++)p.box(black,x+side*.1,4.31+j*.18,z,1.03,.1,1.26,.4)
  }
 }
 p.bake(group);return group
}
export function apron(d,s,p){
 if(p.under)return
 const mesh=d.item('pier',paving)
 d.item('kerb',gantry)
 const u=mesh.userData.shipyard
 u.wet.value=0
 const e=s.events.filter(a=>a.kind==='burst'&&s.time-a.at<1.1).pop()
 if(e)u.lampPos.value.set(e.x,e.y+1.3,e.z,Math.exp(-(s.time-e.at)*2))
 else u.lampPos.value.w=0
 if(d.settings.quality<2||p.y<.15)return
 const r=d.r
 if(!d.reflection){
  d.reflection=new T.WebGLRenderTarget(640,380,{depthBuffer:true})
  d.mirrorCam=new T.PerspectiveCamera()
 }
 const view=d.cam,cam=d.mirrorCam
 cam.position.copy(view.position);cam.position.y=.13-cam.position.y
 const dir=view.getWorldDirection(v());dir.y=-dir.y
 cam.up.set(0,1,0).applyQuaternion(view.quaternion);cam.up.y*=-1
 cam.lookAt(cam.position.clone().add(dir));cam.updateMatrixWorld()
 cam.projectionMatrix.copy(view.projectionMatrix)
 const clip=new T.Plane(v(0,1,0),-.06).applyMatrix4(cam.matrixWorldInverse)
 const eq=new T.Vector4(...clip.normal.toArray(),clip.constant)
 const m=cam.projectionMatrix.elements
 const corner=new T.Vector4(Math.sign(eq.x)/m[0],Math.sign(eq.y)/m[5],-1,(1+m[10])/m[14])
 eq.multiplyScalar(2/eq.dot(corner))
 m[2]=eq.x;m[6]=eq.y;m[10]=eq.z+1;m[14]=eq.w
 u.reflected.value.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 const old=r.shadowMap.autoUpdate
 mesh.visible=false;r.shadowMap.autoUpdate=false
 r.setRenderTarget(d.reflection);r.clear();r.render(d.scene,cam);r.setRenderTarget(null)
 mesh.visible=true;r.shadowMap.autoUpdate=old
 u.mirror.value=d.reflection.texture;u.wet.value=1
}
