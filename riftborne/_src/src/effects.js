import {blastCloud} from './plume.js'
import * as T from 'three'
const {min,max,sin,cos}=Math
const v=(...args)=>new T.Vector3(...args)
const transform=new T.Object3D(),color=new T.Color()
export function explosion(display,e,age,space){
 if(e.power&&display.fx)return // the particle engine draws ground blasts
 if(e.power)blastCloud(display,e,age)
 const key=e.id%9
 const size=e.power?e.power*.74:e.leader?35:e.site!==undefined?e.big?21:6:e.impact?e.heavy?17:9:e.big?13:2.7
 const f=min(1,age/(e.impact?1:1.95))
 if(f>=1)return
 const center=v(e.x,e.y,e.z)
 if(e.velocity)center.addScaledVector(e.velocity,f*.27)
 if(!e.power&&!e.impact&&f<(space ? .71 : .99)){
  const cloud=display.item('fireball'+key,gasCloud)
  const diameter=size*(.68+3.6*(1-Math.exp(-4.3*f)))
  cloud.position.copy(center)
  cloud.quaternion.copy(display.cam.quaternion)
  // Bring the flame front forward as it envelops the hull or structure.
  const eye=display.cam.position.clone().sub(center)
  cloud.position.addScaledVector(eye.normalize(),Math.min(center.distanceTo(display.cam.position)*.25,size*.68))
  if(!space)cloud.position.y+=f*size*.83
  cloud.scale.setScalar(diameter)
  const u=cloud.material.uniforms
  u.age.value=f;u.seed.value=e.id%97;u.vacuum.value=space?1:0
 }
 const flash=max(0,1-f*3)
 display.spark('plasma'+key,center,size*(1+3*f),0xff681d,1.5*(1-f)**3)
 display.spark('ignition'+key,center,size*2,0xfff1ba,flash*1.8)
 const wave=display.item('wave'+key,()=>new T.Mesh(new T.RingGeometry(.964,1,64),new T.MeshBasicMaterial({color:0xffba73,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})))
 wave.position.copy(center);wave.quaternion.copy(display.cam.quaternion);wave.rotateX(.67);wave.rotateY(.1)
 wave.scale.setScalar(size*(.12+Math.sqrt(f)*2.2));wave.material.opacity=flash*.85
 // Multiple delayed ignition points expand independently within the wreck.
 for(let j=0;j<7;j++){
  const u=f-.044*j
  if(u<0||u>.53)continue
  const a=j*2.4+e.id,d=size*(.07+u*.86)*(.7+j*.06)
  const pos=center.clone().add(v(sin(a)*d,cos(a)*d+(space?0:u*size*.5),d*sin(5*a)))
  display.spark('puff'+key+'-'+j,pos,size*(.6+u*2),u<.073?0xffed96:0xff5417,(1-u/.53)**1.55*1.55)
 }
 // One draw for all shards. Fragments drift in orbit and fall in gravity.
 const pieces=display.item('fragments'+key,()=>{
  const batch=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial({toneMapped:false}),56)
  batch.frustumCulled=false;return batch
 })
 pieces.position.copy(center)
 for(let i=0;i<56;i++){
  const a=2.39996*i+e.id,y=1-(i+.5)/28,k=Math.sqrt(1-y*y)
  const x=cos(a)*k,z=sin(a)*k
  const d=size*(.05+(1-Math.exp(-2.9*f))*(.55+1.43*Math.abs(sin(i*97.12))))
  const flake=i%5===0,r=size*(flake ? .063 : .016)*(1-f**2)
  transform.position.set(d*x,d*y-(space?0:f*f*size*1.2),d*z)
  if(flake)transform.rotation.set(a+f*8,i+f*6,f*5)
  else transform.quaternion.setFromUnitVectors(v(0,0,1),v(x,y,z))
  transform.scale.set(r*1.35,r*.65,r*(flake?2.7:12*(1-f)+1));transform.updateMatrix()
  pieces.setMatrixAt(i,transform.matrix)
  color.set(flake?0xff7629:0xffdf8d).lerp(colorEnd,min(1,f*(flake?3.4:1.45)))
  pieces.setColorAt(i,color)
 }
 pieces.instanceMatrix.needsUpdate=true;pieces.instanceColor.needsUpdate=true
}
const colorEnd=new T.Color(0x312833)
export function rockets(display,s,barrel){
 for(const m of s.ordnance){
  const key=m.id%16,head=v(m.x,m.y,m.z),dir=v(m.vx,m.vy,m.vz).normalize()
  const body=display.item('rocket'+key,()=>new T.Mesh(new T.CylinderGeometry(.49,1,1,8),new T.MeshStandardMaterial({color:0xdecdb7,metalness:.5,roughness:.35})))
  const tail=head.clone().addScaledVector(dir,m.heavy?-3.4:-2.55)
  barrel(tail,head,body,m.heavy?.45:.24)
  const col=m.heavy?0xff9939:0x89faff
  const trail=display.item('jet'+key,()=>new T.Mesh(new T.CylinderGeometry(1,.04,1,6),new T.MeshBasicMaterial({transparent:true,opacity:.72,toneMapped:false,blending:T.AdditiveBlending,depthWrite:false})))
  trail.material.color.set(col)
  barrel(tail.clone().addScaledVector(dir,m.heavy?-15:-11),tail,trail,m.heavy?.3:.19)
  display.spark('rFlame'+key,tail,m.heavy?7:4.5,col,.94)
 }
}
// The projected fireball is shaded per pixel. Superimposed, expanding noise fields
// separate the white core from individual rolling flames and the cooler outer gas.
function gasCloud(){
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,toneMapped:false,
  uniforms:{age:{value:0},seed:{value:0},vacuum:{value:0}},
  vertexShader:`
   varying vec2 centered;
   void main(){
    centered=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   varying vec2 centered;
   uniform float age,seed,vacuum;
   float hash(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));
    a+=dot(a,a.yzx+33.33);
    return fract((a.x+a.y)*a.z);
   }
   float noise(vec2 p){
    vec2 b=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(hash(b),hash(b+vec2(1,0)),u.x),
               mix(hash(b+vec2(0,1)),hash(b+vec2(1)),u.x),u.y);
   }
   void main(){
    vec2 uv=centered;
    float r=length(uv);
    if(r>1.)discard;
    vec2 q=uv*(3.3-age)+vec2(seed,-age*(1.-vacuum)*2.7);
    mat2 m=mat2(1.62,1.29,-1.29,1.62);
    float n=noise(q)*.49;
    q=m*q+vec2(age*2.,-age*1.5);
    n+=noise(q)*.27;
    q=m*q-age*3.;
    n+=noise(q)*.15+noise(m*q+age*3.)*.09;
    float edge=r+.8*(n-.5);
    float alpha=(1.-smoothstep(.47,.73,edge))*(1.-smoothstep(.76,1.,r));
    alpha*=1.-smoothstep(.33,.99-vacuum*.28,age);
    float h=1.32-r*.7+(n-.5)*1.55-age*(1.65+.55*vacuum);
    vec3 smoke=mix(vec3(.027,.024,.031),vec3(.24,.18,.15),n);
    vec3 rgb=mix(smoke,vec3(.92,.075,.004),smoothstep(.17,.48,h));
    rgb=mix(rgb,vec3(1.,.51,.043),smoothstep(.48,.84,h));
    rgb=mix(rgb,vec3(1.,.97,.73),smoothstep(.77,1.14,h));
    gl_FragColor=vec4(rgb,alpha*.96);
    #include <colorspace_fragment>
   }`
 })
 return new T.Mesh(new T.PlaneGeometry(),mat)
}
