import {walker,batteryModel} from './artillery.js'
// Colony scenery and animated outpost crew. One material batch per rigid part.
import * as T from 'three'
import {Parts,link,replica,fighter,guard} from './models.js'
import {refuge,route,station} from './colony.js'
const {sin,cos,PI}=Math
const v=(...n)=>new T.Vector3(...n)
const ceramic=0xd9e3dc,ink=0x0b1928,steel=0x475776,orange=0xff7826,blue=0x54f8ff,mint=0x66ffba,amber=0xffce68
const suits=[0xfe8c23,0x37b59e,0xe4b756,0x6381bd,0xcd6d44,0xcbb5f3]
function resident(id,armed=false,friendly=false){
 const coat=armed?[0x7b3849,0xa34b24][id%2]:suits[id%6],light=friendly?mint:armed?0xff4466:amber
 const root=replica('worker'+id+'-'+armed+'-'+friendly,()=>{
  const root=new T.Group(),body=link(root,'coat',0,.89)
  const b=new Parts()
  b.fus(coat,[[-.21,.31,.19,.23],[-.113,.31,.26,.34],[.128,.31,.24,.335],[.18,.3,.18,.23]])
  b.box(ink,0,.091,0,.52,.1,.4,.39)
  b.box(ceramic,0,.31,.24,.39,.53,.18,.4)
  b.box(steel,0,.32,.32,.32,.44,.14,.24)
  b.light(light,0,.43,.404,.21,.036,.023)
  for(let j of [-1,1]){
   b.box(steel,j*.142,.417,-.158,.078,.43,.071,.22)
   b.box(ceramic,j*.142,.54,-.194,.078,.06,.06,.19)
   b.box(steel,j*.22,.08,-.121,.11,.175,.161,.3)
  }
  b.tube(ink,[0,.54,0],[0,.685,0],.233,.198,12)
  b.tube(coat,[0,.57,0],[0,.635,0],.249,.231,12)
  b.fus(ceramic,[[-.208,.802,.117,.111],[-.07,.82,.203,.21],[.087,.818,.204,.19],[.19,.79,.133,.128]])
  b.fus(ink,[[-.241,.82,.11,.071],[-.165,.816,.18,.113],[-.016,.801,.209,.086]])
  b.light(light,0,.857,-.243,.174,.012,.012)
  b.disc(coat,0,.971,0,.084,.205)
  b.box(steel,0,.707,-.198,.14,.055,.079,.33)
  b.box(coat,0,.635,.045,.49,.09,.421,.4)
  for(const side of [-1,1]){
   b.tube(steel,[side*.183,.798,0],[side*.235,.798,0],.097)
   b.tube(coat,[side*.23,.798,0],[side*.242,.798,0],.062)
   b.light(light,side*.244,.807,0,.009,.034,.031)
   const a=new Parts(),g=link(body,'arm'+side,side*.285,.55,0)
   a.tube(coat,[0,0,0],[side*.073,-.325,.028],.105,.086)
   a.box(coat,0,-.03,0,.235,.196,.225,.48)
   a.tube(ink,[side*.073,-.28,.028],[side*.06,-.563,-.14],.083,.071)
   a.tube(coat,[side*.071,-.319,.009],[side*.06,-.481,-.1],.099,.082)
   a.box(ink,side*.055,-.581,-.156,.138,.173,.13,.48)
   a.bake(g)
   const l=new Parts(),h=link(root,'hip'+side,side*.134,.87,0)
   l.tube(steel,[0,.056,0],[side*.016,-.43,0],.133,.103)
   l.box(coat,side*.093,-.21,.01,.126,.178,.148,.25)
   l.bake(h)
   const k=new Parts()
   k.tube(ink,[0,.032,0],[0,-.35,.017],.098,.089)
   k.box(steel,0,-.362,-.046,.209,.18,.32,.37)
   k.box(ceramic,0,-.05,-.092,.164,.165,.066,.36)
   k.bake(link(h,'knee'+side,side*.016,-.424,0))
  }
  if(armed){
   b.box(ink,.145,.35,-.496,.166,.15,.62,.25)
   b.tube(steel,[.145,.35,-.558],[.145,.35,-.972],.053)
   b.light(light,.145,.423,-.604,.082,.034,.25)
  }
  b.bake(body);return root
 })
 const body=root.getObjectByName('coat')
 const bones=[-1,1].map(j=>['hip','knee','arm'].map(n=>root.getObjectByName(n+j)))
 root.userData.animate=(t,step=0)=>{
  const phase=t*9.3+id
  body.position.y=.883+.009*sin(t*2.15+id)+.032*step*sin(phase*2)
  body.rotation.x=-.11*step-.025
  body.rotation.y=.065*sin(phase)*step
  for(let i=0;i<2;i++){
   const [hip,knee,arm]=bones[i],angle=phase+i*PI
   hip.rotation.x=.52*step*sin(angle)+.14
   knee.rotation.x=-.18-step*.76*Math.max(0,-cos(angle))
   arm.rotation.x=armed?1.16:.04-.5*step*sin(angle)+.061*cos(.9*t+i+id)
   arm.rotation.z=armed?(i?-.29:.42):(i?1:-1)*.07
  }
 }
 return root
}
function emplacement(type){
 if(type>=4)return batteryModel(type)
 const g=new T.Group(),p=new Parts(),c=[mint,0x7cafff,blue,0x4ff6cc][type]
 p.tube(ink,[0,0,0],[0,.24,0],.95,.86,10)
 p.tube(steel,[0,.24,0],[0,.33,0],.86,.78,10)
 p.tube(c,[0,.16,0],[0,.21,0],.92,.91,10,true)
 if(type===2){
  p.tube(ink,[0,.24,0],[0,1,0],.55,.28)
  p.tube(orange,[0,.45,0],[0,.55,0],.55,.5)
  const a=new Parts()
  a.box(ceramic,0,0,0,1,.74,1.18,.33)
  a.box(ink,0,.045,-.55,.77,.344,.184,.3)
  a.light(c,0,.065,-.65,.556,.086,.03)
  for(const side of [-1,1]){
   a.box(steel,.6*side,0,-.18,.38,.58,.96,.38)
   a.disc(ink,.598*side,0,-1.026,.135,1.3)
   a.disc(c,.598*side,0,-1.642,.144,.074,true)
  }
  a.bake(link(g,'mount',0,1.17))
 }else if(type===3){
  for(const side of [-1,1]){
   p.box(steel,side*2.53,1.15,0,.56,2.31,.53,.25)
   p.light(c,side*2.53,1.32,.295,.147,1.8,.03)
  }
  const plane=new T.Mesh(new T.PlaneGeometry(5,2.18),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,
   vertexShader:'varying vec2 p;void main(){p=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 p;void main(){float u=abs(2.*p.x-1.),v=abs(2.*p.y-1.);float a=.17+pow(max(u,v),9.)*.71+.1*step(.8,cos(p.y*240.));gl_FragColor=vec4(.06,.93,.8,a);}'
  }))
  plane.position.y=1.13;g.add(plane)
 }else{
  p.tube(steel,[0,.24,0],[0,type===1?.42:1.36,0],.25,.145)
  p.tube(c,[0,type===1?.4:1.4,0],[0,type===1?.53:1.62,0],.17,.14,8,true)
 }
 p.bake(g);return g
}
function disk(color,w=.12){
 const mesh=new T.Mesh(new T.RingGeometry(1-w,1,48),new T.MeshBasicMaterial({color,transparent:true,depthWrite:false,side:T.DoubleSide}))
 mesh.rotation.x=-PI/2;return mesh
}
function outpost(){
 const g=new T.Group(),p=new Parts()
 for(let j=0;j<3;j++){
  const ring=route(j,0)
  for(let n=1;n<=31;n++){
   const a=route(j,n)
   p.light(n%4?0x87cdce:mint,a.x,.13,a.z,j===1?.08:.54,.02,j!==1?.08:.54)
  }
  for(const side of [-1,1]){
   const a=route(j,25,side*2.75)
   p.tube(steel,[a.x,.05,a.z],[a.x,4.6,a.z],.08,.048)
   p.light(orange,a.x,4.52,a.z,.156,.47,.138)
   for(let k=0;k<3;k++)p.box([ink,orange,ceramic][k],a.x,3.85-.68*k,a.z,1.15,.68,.12)
  }
 }
 for(let i=0;i<16;i++){
  const a=i*PI/8
  const x=cos(a)*4,z=sin(a)*4+refuge.z
  p.box(ink,x,.16,z,.43,.32,.43,.44)
  p.light(mint,x,.36,z,.33,.095,.33)
 }
 p.bake(g)
 return g
}
export function settlement(d,s){
 const c=s.colony,t=s.time
 d.item('beacons',outpost)
 const gate=d.item('refuge',()=>disk(mint,.035))
 gate.position.set(0,.113,refuge.z);gate.scale.setScalar(4.15)
 for(const a of c.people){
  if(a.state==='safe'||a.state==='lost')continue
  const actor=d.item('citizen'+a.id,()=>resident(a.id))
  actor.position.set(a.x,0,a.z);actor.rotation.y=a.yaw
  actor.userData.animate(t,a.walk)
  const ring=d.item('baseC'+a.id,()=>disk(amber,.054))
  ring.position.set(a.x,.11,a.z);ring.scale.setScalar(.68+.065*sin(3*t))
  if(a.state==='waiting'&&c.sweepAt>t){
   const left=c.sweepAt-t
   const lock=d.item('sweep'+a.id,()=>new T.Mesh(new T.CylinderGeometry(1.15,.9,60,24,1,true),
    new T.MeshBasicMaterial({color:0xff564b,transparent:true,depthWrite:false,blending:T.AdditiveBlending})))
   lock.position.set(a.x,30,a.z)
   lock.material.opacity=.10+.04*sin(7*t)+.19*Math.max(0,1-left/7)
   for(let j=0;j<3;j++){
    const wave=d.item('scan'+a.id+'-'+j,()=>disk(0xff6848,.034))
    const f=(left*.48+j/3)%1
    wave.position.set(a.x,.23+f*9,a.z)
    wave.scale.setScalar(.91+f*.05)
   }
  }
 }
 for(let i=0;i<6;i++){
  const a=c.built[i],anchor=station(i)
  if(!a||!a.hp){
   if(c.phase!=='prepare')continue
   const ring=d.item('pad'+i,()=>disk(blue,.07))
   ring.position.set(anchor.x,.12,anchor.z);ring.scale.setScalar(1.16)
   continue
  }
  const g=d.item('post'+i+'-'+a.type,()=>emplacement(a.type))
  g.position.set(a.x,0,a.z);g.rotation.y=i<2?1.57:i>3?-1.57:0
  const mount=g.getObjectByName('mount')
  if(mount)mount.rotation.y=a.yaw-g.rotation.y
  if(a.type===1){
   const zone=d.item('arc'+i,()=>disk(0x71bbff,.015))
   zone.scale.setScalar(5.65);zone.position.set(a.x,.085,a.z);zone.material.opacity=a.cd>.01?.19:.83
  }
  if(t-a.at<.13)d.spark('cannon'+i,v(a.x,1.33,a.z),2.85,blue)
 }
 for(let i=0;i<c.air.length;i++){
  const e=c.air[i],age=t-e.at,landing=route(e.lane,38),q=d.item('landing'+i,()=>fighter(2,true))
  const f=age/6
  q.position.set(landing.x*.91+age*4,8+43*(f-.36)**2,landing.z-4-age*5)
  q.scale.setScalar(1.64);q.rotation.set(.12*(f-.31),-.45,.12*sin(age),'YXZ')
  q.userData.animate(t,.63)
  if(age<3)d.spark('drop'+i,q.position.clone().add(v(0,-1,0)),13,0xff7033,.54)
 }
 for(const e of s.events){
  if(e.kind!=='snare'&&e.kind!=='signal')continue
  const f=t-e.at
  const o=d.item('flashfield'+e.id%10,()=>disk(blue,.062))
  o.position.set(e.x,.22,e.z);o.scale.setScalar(1+f*7)
  o.material.opacity=1-f
  d.spark('spark'+e.id%10,v(e.x,1,e.z),5,blue,1-f)
 }
}
export const groundActor=a=>a.role==='walker'?walker():a.local!==undefined?resident(a.local,true,!a.evil):guard(a.evil)
export {resident,disk}
