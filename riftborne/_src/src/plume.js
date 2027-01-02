// A sliced 3D noise field stored in two channels of a small tile. The second
// channel represents the next depth slice, so interpolation requires one fetch.
import * as T from 'three'
import {path} from './battery.js'
import {disk} from './settlement.js'
import {clamp} from './campaign.js'
let field
export function vaporNoise(){
 if(field)return field
 let x=94261
 const bytes=new Uint8Array(256*256*4)
 for(let i=0;i<bytes.length;i+=4){x=(Math.imul(x,1664525)+1013904223)>>>0;bytes[i]=x>>>24;bytes[i+3]=255}
 for(let i=0;i<65536;i++)bytes[i*4+1]=bytes[4*((i+37&255)+(((i>>8)+17&255)<<8))]
 field=new T.DataTexture(bytes,256,256)
 field.wrapS=field.wrapT=T.RepeatWrapping
 field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true
 return field
}
const V=(x,y,z)=>new T.Vector3(x,y,z)
const {sin,cos,min,max,exp,sqrt}=Math
function volume(low){
 const mat=new T.ShaderMaterial({
  uniforms:{field:{value:vaporNoise()},life:{value:0},seed:{value:0},steam:{value:0}},
  transparent:true,depthWrite:false,toneMapped:false,side:T.BackSide,
  defines:{STEPS:low?7:14},
  vertexShader:`
   varying vec3 q,origin;
   void main(){
    origin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
    q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
   }`,
  fragmentShader:`
   varying vec3 q,origin;
   uniform float life,seed,steam;
   uniform sampler2D field;
   float fog(vec3 p){
    vec3 i=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    vec2 xy=i.xy+vec2(37.,17.)*i.z+f.xy;
    vec2 pair=texture2D(field,(xy+.5)/256.).rg;
    return mix(pair.r,pair.g,f.z);
   }
   void main(){
    vec3 ray=normalize(q-origin);
    float b=dot(ray,origin);
    float h=b*b-dot(origin,origin)+1.;
    if(h<.0)discard;
    h=sqrt(h);
    float from=max(0.,-b-h),to=-b+h;
    float dx=(to-from)/float(STEPS);
    float jitter=.41+.16*texture2D(field,gl_FragCoord.xy/256.).r;
    vec3 p=origin+ray*(from+dx*jitter);
    vec4 sum=vec4(0.);
    float cool=smoothstep(.03,.52,life);
    for(int j=0;j<STEPS;j++){
     float r=length(p);
     if(r<.96){
      vec3 f=p*3.8+vec3(seed,-life*4.8,seed*.49);
      float swirl=fog(f*.86+life*2.);
      f+=1.48*swirl;
      float n=.52*fog(f)+.29*fog(f*2.18-life*5.)+.14*fog(f*4.19+life*3.)+.05*fog(f*9.4);
      float d=clamp((.59-r+(n-.49)*1.54)*5.,0.,1.)*(1.-smoothstep(.78,.96,r));
      float bright=1.04-r*.86+(n-.5)*1.39-.99*cool+(.5-swirl)*.62;
      float beam=.55+.48*p.y-.34*p.x+.84*(n-.5);
      vec3 smoke=mix(vec3(.008,.011,.019),vec3(.25,.28,.32),clamp(beam*.59+.14*r,.0,1.));
      smoke*=.47+.6*life;
      smoke+=vec3(.57,.096,.018)*(1.-cool)*max(0.,.79-p.y);
      vec3 flame=mix(smoke,vec3(.85,.039,.003),smoothstep(.04,.28,bright));
      flame=mix(flame,vec3(1.,.39,.015),smoothstep(.25,.57,bright));
      flame=mix(flame,vec3(1.,.97,.70),smoothstep(.51,.94,bright));
      float alpha=(1.-exp(-dx*d*6.4))*(1.-smoothstep(.33,.97,life));
      sum.rgb+=mix(flame,smoke,steam)*alpha*(1.-sum.a);
      sum.a+=alpha*(1.-sum.a);
      if(sum.a>.976)break;
     }
     p+=ray*dx;
    }
    if(sum.a<.015)discard;
    gl_FragColor=vec4(sum.rgb/sum.a,sum.a);
    #include <colorspace_fragment>
   }`
 })
 const m=new T.Mesh(new T.SphereGeometry(1,16,12),mat)
 m.renderOrder=1
 return m
}
const o=new T.Object3D(),rgb=new T.Color()
function streaks(){
 const mat=new T.MeshBasicMaterial({blending:T.AdditiveBlending,transparent:true,toneMapped:false,depthWrite:false})
 const m=new T.InstancedMesh(new T.BoxGeometry(),mat,104)
 m.frustumCulled=false;m.renderOrder=3
 return m
}
export function blastCloud(d,e,t){
 const f=t/3.52
 if(f<0||f>=1)return
 const r=e.power,k=e.id%19,low=!d.settings.quality
 const s=r*(.25+1.12*(1-exp(-t*6.3))+.23*t)
 const fire=d.item('plume'+k,()=>volume(low))
 const u=fire.material.uniforms
 u.life.value=f;u.seed.value=e.id%103
 fire.position.set(e.x+.53*t,e.y+s*(.25+.37*t),e.z-.45*t)
 fire.scale.set(s,s*(.96+.4*f),s)
 if(t<1.25){
  const center=V(e.x,e.y+.72,e.z)
  const glow=exp(-3.5*t)
  d.spark('blast'+k,center,r*4.5,0xff6814,glow*2.1)
  const ring=d.item('rip'+k,()=>disk(0xffbc62,.036))
  ring.position.set(e.x,.17,e.z);ring.material.opacity=.86*exp(-t*4)
  ring.scale.setScalar(r*2.5*sqrt(t+.01))
  const embers=d.item('embers'+k,streaks)
  embers.position.copy(center);embers.count=low?54:104
  for(let i=0;i<embers.count;i++){
   const a=i*2.399+e.id,h=.05+.95*Math.abs(sin(i*948.14+e.id)),z=sqrt(1-h*h)
   const speed=r*(1.8+4.6*Math.abs(sin(i*23.9)))
   const v=V(cos(a)*z*speed,h*speed,sin(a)*z*speed)
   const decay=(1-exp(-t*1.94))*.515
   o.position.copy(v).multiplyScalar(decay);o.position.y-=5.3*t*t
   v.multiplyScalar(exp(-t*1.94));v.y-=t*10.6
   o.quaternion.setFromUnitVectors(V(0,0,1),v.normalize())
   const w=r*(.0038+.003*sin(43*i))*(1-t*.78)
   const l=1.16-t*(.73+.29*cos(i))
   o.scale.set(w,w,max(.001,w*(17+49*l)))
   o.updateMatrix();embers.setMatrixAt(i,o.matrix)
   rgb.setRGB(1,.16+.61*l,.012+.29*l*l).multiplyScalar(max(.02,l))
   embers.setColorAt(i,rgb)
  }
  embers.instanceMatrix.needsUpdate=embers.instanceColor.needsUpdate=true
 }
}
function scorch(){
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{field:{value:vaporNoise()},hot:{value:1}},
  vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec2 v;uniform sampler2D field;uniform float hot;
   void main(){
    float n=texture2D(field,v*.055).r*.65+texture2D(field,v*.331).r*.35;
    float r=length(v)+.39*(n-.5);
    float m=(1.-smoothstep(.32,.89,r))*.91;
    vec3 col=vec3(.035,.03,.025)+vec3(1.,.28,.035)*hot*smoothstep(.61,.87,n);
    gl_FragColor=vec4(col,m);
   }`
 })
 const mesh=new T.Mesh(new T.PlaneGeometry(2,2),mat)
 mesh.rotation.x=-Math.PI/2;return mesh
}
export function barrages(d,s,p){
 const t=s.time,c=s.colony
 if(p.under)return
 for(const [i,h] of (c.scars||[]).entries()){
  const mark=d.item('char'+i,scorch)
  mark.scale.setScalar(h.size*.98);mark.position.set(h.x,.098+i*.0005,h.z)
  mark.material.uniforms.hot.value=max(0,1-(t-h.at)/9)
 }
 for(const r of c.rounds||[]){
  const k=r.id%19,bad=r.kind==='siege',ink=bad?0xff3e19:r.kind==='flak'?0x4efbff:0xffc362
  const start=path(r,t),loc=V(start.x,start.y,start.z)
  const dir=V(r.to.x-r.from.x,r.to.y-r.from.y+4*r.apex*(1-2*(t-r.at)/r.flight),r.to.z-r.from.z).normalize()
  const bullet=d.item('slug'+k,()=>new T.Mesh(new T.CylinderGeometry(.043,.12,.7,9),new T.MeshStandardMaterial({color:0x706960,metalness:.63})))
  bullet.position.copy(loc);bullet.quaternion.setFromUnitVectors(V(0,1,0),dir)
  d.spark('fire'+k,loc,bad?4.6:2.3,ink,1.28)
  const tail=d.item('trail'+k,()=>new T.Mesh(new T.CylinderGeometry(.069,.002,1,7),new T.MeshBasicMaterial({transparent:true,opacity:.84,depthWrite:false,toneMapped:false,blending:T.AdditiveBlending})))
  const len=min((t-r.at)*55,bad?12:5)
  tail.scale.y=len;tail.material.color.set(ink)
  tail.position.copy(loc).addScaledVector(dir,-len*.5);tail.quaternion.copy(bullet.quaternion)
  if(bad&&r.source!==-21){
   const ring=d.item('target'+k,()=>disk(0xff351a,.047));ring.scale.setScalar(5.5)
   ring.position.set(r.to.x,.15,r.to.z);ring.material.opacity=.6+.27*sin(t*12)
   const timer=d.item('timer'+k,()=>disk(0xffbf67,.08));timer.scale.setScalar(5.5*clamp(1-(t-r.at)/r.flight,0,1))
   timer.position.copy(ring.position)
  }
 }
}
