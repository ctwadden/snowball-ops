import * as T from 'three'
import {Parts,fighter} from './models.js'
import {shipyard} from './carrier.js'
import {resident,disk} from './settlement.js'
import {houses,hatch,exit} from './front.js'
import {sites} from './sites.js'
const {sin,cos,PI,min,max}=Math
const vec=(...args)=>new T.Vector3(...args)
const steel=0x34445c,ceramic=0xd0dfe5,black=0x0b1420,mint=0x50ffdc,orange=0xff7136
const accent=[0x66eaff,0xff973b,0x9a9dff,0x98ff91,0xff4228,0xffdf8e]
const walls=[0xc9dada,0xc76f4a,0x9dbada,0x625879,0x393e4c,0xd0a75c]
function structure(index,world){
 const g=new T.Group(),p=new Parts(),col=accent[world],shell=walls[world],sides=[8,6,4,14,5,7][world]
 const stack=(c,y,h,r,top=r,lit=false)=>p.tube(c,[0,y,0],[0,y+h,0],r,top,sides,lit)
 stack(steel,0,.4,2.9,2.7)
 if(index===4){
  stack(steel,.4,.15,3.55);stack(mint,.56,.03,3,3,true);stack(black,.6,.05,2.9)
  p.light(orange,0,.66,0,2,.04,.3)
  for(const side of [-1,1])p.light(orange,side,.66,0,.28,.04,2.6)
 }else{
  stack(shell,.3,2.42,2.68,2.1)
  stack(black,1.58,.74,2.58,2.35)
  stack(col,1.85,.095,2.62,2.62,true)
  stack(steel,2.64,.48,2.72,2.52)
  for(let j=0;j<8;j++)p.at(0,0,0,0,j*PI/4,0,()=>p.box(shell,0,1.53,2.47,.29,2.4,.42,.2))
  p.box(black,0,1.15,2.58,1.5,2.3,.31,.1)
  p.light(col,0,2.25,2.75,1.45,.095,.08)
 }
 if(index===0){
  for(const x of [-1.3,1.3]){
   p.tube(steel,[x,3,0],[x,5.7,0],.22,.11)
   p.light(orange,x,5.8,0,.16,.36,.16)
   p.box(shell,x,4.23,0,.68,1.37,.5,.2)
  }
  stack(shell,3,1.2,1.41,.96)
 }
 if(index===1){
  stack(ceramic,3,.81,1.8,1.65)
  for(const a of [0,PI/2,PI,3*PI/2])p.at(0,0,0,0,a,0,()=>{
   p.box(steel,0,3.85,1.76,1.62,1.62,.23,.27)
   p.light(mint,0,3.85,1.9,1.19,.42,.12)
   p.light(mint,0,3.85,1.9,.42,1.19,.12)
  })
 }
 if(index===2)for(let j=0;j<3;j++){
  const h=4+j*.75,x=j*1.12-1.12
  p.tube(steel,[x,3,0],[x,h+1,0],.54,.38)
  p.tube(orange,[x,h+.57,0],[x,h+.78,0],.44,.44,9,true)
 }
 if(index===3){
  stack(steel,3,1.6,.87,.45)
  for(let i=0;i<3;i++){
   const ring=new T.Mesh(new T.TorusGeometry(1.3,.066,6,38),new T.MeshBasicMaterial({color:mint}))
   ring.rotation.x=i*PI/3;ring.position.y=5.4;g.add(ring)
  }
 }
 p.bake(g);return g
}
// Each settlement has a different silhouette, skyline, window pattern and palette.
function skyline(world){
 const p=new Parts(),g=new T.Group(),col=accent[world],base=walls[world]
 for(let j=0;j<28;j++){
  const theta=j*2.4,r=66+(j%6)*7,h=9+16*(.5+.5*cos(j*15.2))
  p.at(r*cos(theta),0,r*sin(theta),0,-theta,0,()=>{
   const n=[8,6,4,14,5,7][world]
   const shaft=(y,H,r,R,c,lit=false)=>p.tube(c,[0,y,0],[0,y+H,0],r,R,n,lit)
   shaft(-4,h+3,3.8,world===2?.34:2.55,base)
   if(world===0||world===4){
    for(let i=0;i<3;i++){shaft(h*.6+i*1.2,.35,3.5,3.5,black);shaft(h*.6+i*1.2+.35,.12,3.51,3.51,col,true)}
    if(world===4)shaft(h-2,4,1.9,3,steel)
    else shaft(h-2,5,.3,.05,steel)
   }else if(world===1||world===3){
    shaft(h-3,2,2.5,world===1?3.6:5.1,steel)
    shaft(h-1,.26,world===1?3.6:5.1,4,col,true)
    shaft(h-.74,2.4,4,.8,base)
    if(world===3)shaft(h+1.4,2,.51,.01,col,true)
   }else{
    shaft(h-1,h*.52,2.6,.12,base)
    shaft(h*1.51-1,2,.14,.015,col,true)
    for(let i=0;i<5;i++)p.box(steel,2.4,2+i*2,0,1,1.74,.9,.2)
   }
   for(let i=0;i<4;i++)p.light(col,-3.48,3+i*1.46,0,.13,.31,1.65)
  })
 }
 p.bake(g);return g
}
function passage(){
 const p=new Parts(),g=new T.Group()
 p.box(black,-12,-8.21,-23.25,4.6,.42,18.6)
 p.box(steel,-12,-4.13,-23.25,4.6,.46,18.6)
 for(const side of [-1,1]){
  p.box(black,-12+side*2.13,-6,-23,.3,4.2,19)
  p.box(steel,-12,-6,-23.25+side*9.2,4.5,4.15,.4)
  p.light(side===1?mint:orange,-12,-6,-23.25+side*8.9,1.7,.16,.12)
  p.light(mint,-12+side*1.5,-7.95,-23.25,.063,.03,17.5)
  for(let j=0;j<4;j++)p.tube(j%2?steel:0x9c4b30,[-12+side*1.78,-5.8-j*.4,-32],[-12+side*1.78,-5.8-j*.4,-14.5],.165)
 }
 for(let j=0;j<9;j++){
  const z=-15.2-j*2.05
  p.box(steel,-12,-4.58,z,4.1,.48,.35,.3)
  p.light(j===4?orange:mint,-12,-4.84,z,1.8,.07,.12)
  for(let side of [-1,1]){
   p.box(steel,-12+side*1.83,-6.2,z,.35,3.54,.33,.36)
   p.light(mint,-12+side*1.61,-6.18,z,.04,1.28,.13)
   p.box(steel,-12+side*.74,-8,z,1.39,.1,1.94,.14)
  }
 }
 p.bake(g);return g
}
function encampment(){
 const p=new Parts(),g=new T.Group()
 for(const side of [-1,1]){
  p.at(2.7*side,0,-.74,0,side*-.45,0,()=>{
   p.box(steel,0,.45,0,2.2,.88,3,.28)
   p.tube(0x713d42,[0,.8,0],[0,2.12,0],1.89,.55,5)
   p.box(black,0,.97,1.24,.88,1.61,.15)
   p.light(orange,0,1.78,1.22,1,.07,.14)
  })
 }
 p.tube(steel,[0,0,0],[0,4.5,0],.39,.12)
 for(let j=0;j<3;j++)p.light(orange,0,2.6+j*.56,0,1.58-j*.32,.1,.22)
 p.bake(g);return g
}
function rain(){
 const positions=[]
 for(let i=0;i<1000;i++){
  const x=sin(i*17.38)*21,y=(i*4.971)%24,z=cos(i*24.77)*23
  positions.push(x,y,z,x-.084,y+.55,z)
 }
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{ticks:{value:0},amount:{value:0}},
 vertexShader:'uniform float ticks;void main(){vec3 p=position;p.y-=24.*floor((p.y-.55*mod(float(gl_VertexID),2.)-ticks)/24.)+ticks+6.;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
 fragmentShader:'uniform float amount;void main(){gl_FragColor=vec4(.64,.8,1.,.28*amount);}'})
 const a=new T.LineSegments(g,mat);a.frustumCulled=false;return a
}
// Integrate density through a short patch of low cloud. Separate volumes permit
// world-space parallax and maintain geometry occlusion on mobile.
function vapor(){
 const mat=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.BackSide,uniforms:{t:{value:0},density:{value:.24}},
 vertexShader:'varying vec3 q; void main(){q=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`
 varying vec3 q;uniform float t,density;
 float wind(vec3 p){return .5+.25*sin(p.x*5.+p.z*6.+t)+.25*cos(p.y*9.+p.z*7.-p.x*10.+t*.6);}
 void main(){
  vec3 v=normalize(q-((inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz));
  float d=max(0.,dot(q,v)*2.),a=0.;
  for(int j=0;j<7;j++){
   vec3 p=q-v*d*(float(j)+.5)/7.;
   a+=max(0.,1.-dot(p,p))*(.12+wind(p)*wind(p*1.63));
  }
  gl_FragColor=vec4(.48,.63,.79,min(.48,d*a*.075*density));
 }`.replace('varying vec3 q;','uniform mat4 modelMatrix;varying vec3 q;')})
 return new T.Mesh(new T.SphereGeometry(1,16,9),mat)
}
function bolt(){
 const points=[]
 for(let i=0;i<26;i++)points.push(vec(2*sin(24*i)+i*.41,65-i*2.6,0))
 return new T.Line(new T.BufferGeometry().setFromPoints(points),new T.LineBasicMaterial({color:0xbeebff,transparent:true}))
}
function fire(d,t,key,x,y,z){
 for(let j=0;j<4;j++){
  const a=(t*1.4+j*.24)%1
  d.spark('flame'+key+'-'+j,vec(x+sin(t*4+j)*.8,y+a*3.4,z+cos(j)*.5),4.6*(1-a*.59),j%2?0xff4714:0xffad2f,.92-a*.41)
 }
 for(let j=0;j<4;j++){
  const a=(t*.29+j*.24)%1
  const m=d.item('ash'+key+'-'+j,()=>new T.Sprite(new T.SpriteMaterial({map:d.glow,transparent:true,depthWrite:false,color:0x171928})))
  m.position.set(x+3*a+sin(4*a),y+2.4+8*a,z+a)
  m.scale.setScalar(4+a*7);m.material.opacity=.76*(1-a)
 }
}
export function storm(d,s,p,sky,air){
 const c=s.colony,t=s.time,ground=!sky,out=!p.under,quality=d.settings.quality,age=t-c.created,progress=c.phase==='peace'?0:c.wave===2?1:min(1,age/26)
 const dark=c.phase==='peace'?.28:.56+progress*.24,wet=c.phase==='peace'?.12:.67+.33*sin(t*.19)
 const flash=d.settings.motion&&wet>.43?Math.exp(-((t+1.4)%10)*4.6):0
 if(!spaceLayer(s)){
  d.env.twilight?.(dark,flash)
  d.item('skyline',()=>skyline(s.world))
  for(const [i,h] of houses.entries()){
   if(c.works[i]<0)continue
   const g=d.item('house'+i,()=>structure(i,s.world))
   g.position.set(h[2],0,h[3]);g.scale.y=c.works[i]?1:.21
   g.rotation.z=c.works[i]?0:.17
   if(c.works[i]<80)fire(d,t,'w'+i,h[2],c.works[i]>0?3:.6,h[3])
   if(i===3&&c.works[3]>0)for(const [j,q] of g.children.entries())if(j<3)q.rotation.y=t*(j+1)*.46
  }
  for(const a of sites(s.world).slice(0,8)){
   const hp=s.integrity[s.world][a.index]
   if(hp<100)fire(d,t,'s'+a.index,a.x,hp?a.h:.55,a.z)
  }
  if(c.shield>0){
   const g=d.item('barrier',()=>new T.Mesh(new T.SphereGeometry(5.7,21,9,0,2*PI,0,PI/2),new T.MeshBasicMaterial({color:mint,transparent:true,opacity:.16,wireframe:true})))
   g.position.set(0,.02,-10.6)
  }
  if(out){
   const r=d.item('rain',rain);r.position.copy(d.cam.position);r.material.uniforms.ticks.value=t*16;r.material.uniforms.amount.value=wet
   const l=d.item('lightning',bolt);l.position.set(-35,0,-71);l.material.opacity=flash
   for(let i=0;i<(quality?7:3);i++){
    const a=d.item('fog'+i,vapor)
    a.position.set(sin(i*3.5)*42+9*sin(.23*t+i),i%3*2,36*cos(i*2.7)-28)
    a.scale.set(32,5+i%3,17);a.material.uniforms.t.value=t*.36+i;a.material.uniforms.density.value=.36+.84*wet
   }
  }
  if(ground){
   if(p.under)d.item('passage',passage)
   for(const [idx,pos] of [hatch,exit].entries()){
    const g=d.item('lift'+idx,()=>disk(orange,.13));g.scale.setScalar(1.46);g.position.set(pos.x,.18,pos.z)
   }
   if(c.found||distTo(p,c.camp)<15){
    const g=d.item('camp',encampment);g.position.set(c.camp.x,0,c.camp.z);g.scale.y=c.jammed?.22:1
    if(!c.jammed)d.spark('campfire',vec(c.camp.x,4.5,c.camp.z),3+sin(t*5),orange)
   }
   for(const a of c.towns){
    if(a.hidden||c.people.some(b=>b.id===a.id))continue
    const model=d.item('civil'+a.id,()=>resident(a.id))
    model.position.set(a.x,0,a.z);model.rotation.y=a.yaw
    model.userData.animate(t,a.walk)
    if(a.job==='Building'&&!a.walk)d.spark('tool',vec(a.x,1.4,a.z),.95+.5*sin(t*32),0x8deaff)
   }
   for(const q of (s.crew||s.pilots).filter(a=>a.duty===2&&!a.dead)){
    const f=d.item('friend'+q.id,()=>fighter(s.ship));f.position.set(q.x,q.y,q.z);f.rotation.set(q.pitch,q.yaw,q.roll,'YXZ');f.userData.animate(t,q.moving)
   }
  }
 }
 if(c.phase!=='peace'&&out){
  const g=d.item('invasion',shipyard)
  const orbit=spaceLayer(s),lift=orbit?32:42+22*Math.exp(-age*.16)
  g.position.set(orbit?-44:-28+17*sin(t*.062),lift,orbit?-334:-155)
  g.rotation.set(.18,-.36,.047*sin(.27*t))
  g.scale.setScalar(orbit?1.66:.92)
  for(let j=0;j<3;j++){
   const a=vec(36*j-42,2,32).applyQuaternion(g.quaternion).add(g.position)
   d.spark('ion'+j,a,14+3*sin(t*7+j),0xff692a,.82)
  }
  for(let j=0;j<12;j++){
   const debris=d.item('shard'+j,()=>new T.Mesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({color:steel,roughness:.72})))
   const a=(t*.083+j*.19)%1
   debris.position.set(86*sin(j*91.44)+15*a,orbit?sin(j)*33:70-a*64,-85+43*cos(j*5)+a*11)
   debris.scale.set(1.85,.3,.73);debris.rotation.set(t*.2+j,a*9,t*.32+j)
   if(j%3===0)d.spark('ember'+j,debris.position.clone(),4,orange,.74)
  }
 }
 if(out&&c.phase==='raid'){
  const light=d.item('pulseLight',()=>new T.PointLight(orange,0,25))
  const blast=s.events.filter(e=>e.kind==='burst').pop()
  light.position.set(blast?.x??0,(blast?.y??0)+2,blast?.z??-10)
  light.intensity=blast?Math.exp(-3.34*(t-blast.at))*(blast.power?780:107):0
 }
}
function spaceLayer(s){return s.phase==='orbit'}
function distTo(a,b){return Math.hypot(a.x-b.x,a.z-b.z)}
// Curved canopy glints respond to the sun direction and the last detonation.
export function canopy(d,s,show){
 if(!d.glass&&show){
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,depthTest:false,blending:T.AdditiveBlending,
   uniforms:{sun:{value:new T.Vector3()},burn:{value:new T.Vector3()}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`varying vec2 v;uniform vec3 sun,burn;
   void main(){
    vec2 q=(v-.5)*2.;
    float rim=smoothstep(.42,1.25,length(q*vec2(.94,.88)));
    float seam=pow(max(0.,1.-abs(length(q*vec2(.69,.94))-.8)*14.),3.);
    float x=exp(-5.*length(v-sun.xy))*sun.z;
    float b=exp(-3.6*length(v-burn.xy))*burn.z;
    vec3 c=vec3(1.,.48,.18)*(x*1.6+b*2.)+vec3(.11,.32,.57)*.25;
    gl_FragColor=vec4(c,(rim*.41+seam*.17)*smoothstep(.17,.53,v.y));
   }`})
  d.glass=new T.Mesh(new T.PlaneGeometry(2,2),m);d.glass.frustumCulled=false;d.glass.renderOrder=400;d.hands.add(d.glass)
 }
 if(!d.glass)return
 d.glass.visible=show
 if(!show)return
 const l=d.glass.material.uniforms
 const sun=vec(-.72+.19*sin(3*s.world),.27+.08*sin(s.world),-1).applyQuaternion(d.cam.quaternion.clone().invert())
 l.sun.value.set(.5-.55*sun.x,.69-.29*sun.y,max(0,-sun.z))
 const e=s.events.filter(a=>a.kind==='burst').pop()
 if(e){
  const point=vec(e.x,e.y,e.z).sub(d.cam.position).normalize().applyQuaternion(d.cam.quaternion.clone().invert())
  l.burn.value.set(.5-.46*point.x,.57+.36*point.y,max(0,1-(s.time-e.at)*1.7))
 }else l.burn.value.z=0
}
