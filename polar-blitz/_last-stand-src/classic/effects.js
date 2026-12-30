import {lengthOf,sample} from './routes.mjs'
import * as T from 'three'

// One noise field drives the hot core, rolling smoke and wind-blown powder.
const plumeShader=`
uniform sampler2D field;
uniform float phase,seed,heat;
varying vec2 st;
void main(){
 vec2 p=2.*st-1.;
 vec2 q=p*.29+vec2(seed,seed*.32-phase*.47);
 float f=texture2D(field,q*.46).r*.55+texture2D(field,q+phase*.12).r*.29+texture2D(field,q*2.5).r*.16;
 float r=length(p)+(f-.5)*.68;
 float a=(1.-smoothstep(.39,1.,r))*(1.-smoothstep(.42,1.,phase));
 vec3 c=mix(vec3(.052,.063,.083),vec3(.36,.40,.47),clamp(f-p.y*.18+phase*.32,0.,1.));
 if(heat>0.){
  float t=1.22-1.7*phase-.65*r+(f-.5)*1.35;
  c=mix(c,vec3(.88,.078,.005),smoothstep(.03,.26,t));
  c=mix(c,vec3(1.,.45,.045),smoothstep(.27,.65,t));
  c=mix(c,vec3(1.,.97,.73),smoothstep(.61,.97,t));
 }else if(heat<0.){
  c=mix(vec3(.28,.42,.59),vec3(1.),f+.19-.18*p.y);
  a*=.76;
 }
 gl_FragColor=vec4(c,a);
 #include <colorspace_fragment>
}`
const vertexShader=`varying vec2 st;
void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`
const rand=Math.random, V=T.Vector3
export function combatEffects(scene,cam){
 const plane=new T.PlaneGeometry(),field=new T.DataTexture(Uint8Array.from({length:64*64},()=>rand()*256),64,64,T.RedFormat)
 field.wrapS=field.wrapT=T.RepeatWrapping;field.magFilter=field.minFilter=T.LinearFilter;field.needsUpdate=true
 const add=m=>{scene.add(m);m.visible=false;return m}
 const pool=[],rings=[],chips=[],holes=[]
 const light=new T.PointLight(0xff8029,0,24,1.65);scene.add(light)
 let shake=0
 const matrix=new T.Object3D(),axis=new V(0,0,1),col=new T.Color()
 const sparks=add(new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),380))
 const marks=add(new T.InstancedMesh(plane,new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-1,
  vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 st;
   void main(){
    vec2 p=st*2.-1.;float v=atan(p.y,p.x);
    float d=length(p)+.055*sin(v*17.)+.087*cos(7.*v);
    float edge=smoothstep(.37,.53,d);
    gl_FragColor=vec4(mix(vec3(.014,.019,.028),vec3(.56,.63,.7),edge),1.-smoothstep(.4,.93,d));
    #include <colorspace_fragment>
   }`}),80))
 sparks.frustumCulled=marks.frustumCulled=false
 function cloud(pos,velocity,size,life,heat){
  let m=pool.find(p=>!p.visible)
  if(!m&&pool.length<76){
   m=add(new T.Mesh(plane,new T.ShaderMaterial({uniforms:{phase:{value:0},field:{value:field},seed:{value:0},heat:{value:0}},vertexShader,fragmentShader:plumeShader,transparent:true,depthWrite:false})))
   pool.push(m)
  }
  if(!m)return
  let u=m.material.uniforms
  u.heat.value=heat;u.seed.value=rand()*47
  m.position.copy(pos);Object.assign(m,{visible:true,velocity,size,life,age:0,spin:rand()*6})
 }
 function scatter(pos,normal,count,palette,power,size,hot){
  for(let i=0;i<count;i++){
   const v=new V(rand()-.5,rand()-.4,rand()-.5).normalize()
   if(v.dot(normal)<0)v.reflect(normal)
   v.addScaledVector(normal,.18).multiplyScalar(power*(.34+rand()*.69))
   if(chips.length===sparks.instanceMatrix.count)chips.shift()
   chips.push({p:pos.clone(),v,life:(.22+rand()*.42)*(power>12?1.75:1),color:palette[i%palette.length],size:size*(.45+rand()),hot})
  }
 }
 function event(e,me){
  if(e.k==='collapse'){
   for(const hole of holes){
    const v=hole.matrix.elements
    if(Math.abs(v[12]-e.x)<7.5&&Math.abs(v[14]-e.z)<6.5&&v[13]<(e.house?13:5))hole.life=0
   }
  }
  if(e.k==='fire'||e.k==='arrival')for(const [x,y,z,kind,face] of e.impacts||[]){
   if(e.i!==me&&['suit','vehicle'].includes(kind))continue
   const n=new V()
   if(face)n.setComponent(Math.abs(face)-1,Math.sign(face))
   const snow=kind==='snow'||kind==='ice',wood=kind==='pine'||kind==='lodge',
    metal=['freight','door','rail','vehicle','crane','case'].includes(kind)
   const p=new V(x,y,z).addScaledVector(n,kind==='freight'?.104:kind==='snow'?.052:.03)
   const size=e.gun===7?2.2:e.gun===1?1.55:e.gun===3?.74:1
   if(face&&!['pine','door'].includes(kind)){
    if(holes.length===80)holes.shift()
    matrix.position.copy(p);matrix.quaternion.setFromUnitVectors(axis,n);matrix.rotateZ(rand()*6)
    matrix.scale.setScalar(size*(snow?.29:.21));matrix.updateMatrix()
    holes.push({matrix:matrix.matrix.clone(),life:snow?6:24})
   }
   const palette=snow?[0xe2f8ff,0x86add5,0xffffff]:wood?[0x885630,0xd2a36e,0x483226]:metal?[0xffb139,0xff7023,0xfff8c5]:kind==='suit'?[0xf8c99b,0x55657a,0xcfe9fb]:[0xaab7c7,0x595558,0xe4eaf2]
   scatter(p,n,e.gun===3?5:metal?17:11,palette,metal?10:5,metal?.022*size:.044*size,metal)
   cloud(p,n.clone().multiplyScalar(.56).add(new V(.23,.61,0)),size*(snow?1.3:.8),snow?.61:.37,snow?-1:0)
  }
  if(!['blast','burst','pulse'].includes(e.k))return
  const big=e.k==='blast',cold=e.k==='pulse'&&e.type!==4,scale=big?1.48:cold?.53:.91
  const p=new V(e.x,e.y+.52,e.z)
  for(let i=0;i<(cold?5:11);i++){
   let theta=i*2.4,r=rand()*1.55*scale
   let dir=new V(Math.cos(theta)*r,rand()*1.7*scale,Math.sin(theta)*r)
   cloud(p.clone().addScaledVector(dir,.52),dir.add(new V(.45,1.47,0)),scale*(3+rand()*4),cold?.89:(1.25+rand()*1.1),cold?-1:1)
  }
  const origin=new V()
  scatter(p,origin,95,cold?[0xc9faff,0x4fcaf4]:[0xfff5a5,0xffa024,0xff4f0f],20*scale,.043,true)
  scatter(p,origin,34,[0x354356,0x1b2434,0x989da0],14*scale,.13,false)
  let ring=rings.find(m=>!m.visible)
  if(!ring&&rings.length<6){ring=add(new T.Mesh(new T.RingGeometry(.94,1,64),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending})));rings.push(ring)}
  if(ring){ring.position.copy(p);ring.rotation.x=-Math.PI/2;ring.material.color.set(cold?0x88faff:0xffcb87);ring.age=0;ring.visible=true;ring.radius=scale*8}
  light.position.copy(p);light.color.set(cold?0x89eaff:0xff892b);light.intensity=scale*120
  shake=Math.max(shake,.047*scale*Math.max(0,1-cam.position.distanceTo(p)/28))
 }
 let lastFlicker=-1
 function draw(dt,g){
  if(g.time-lastFlicker>.14){
   lastFlicker=g.time
   for(const s of g.fires)if(g.time>=s.start){
    const len=lengthOf(s.line)
    for(let j=0;j<=len;j+=3.4){
     const point=sample(s.line,j),x=point.x+(rand()-.5)*3,z=point.z+(rand()-.5)*3
     let y=floor(x,z,g.map)
     for(let o of g.ceilings)if(Math.abs(x-o.x)<o.w&&Math.abs(z-o.z)<o.d)y=Math.max(y,o.h)
     const p=new V(x,y+.6,z)
     cloud(p,new V(.5,4+rand()*2,.18),5+rand()*2,.79,1)
     scatter(p,new V(0,1,0),2,[0xffba41,0xff4a10],6,.034,true)
    }
   }
  }
  light.intensity*=Math.exp(-dt*9)
  cam.rotateX((rand()-.5)*shake);cam.rotateZ((rand()-.5)*shake);shake*=Math.exp(-dt*7)
  for(let m of pool)if(m.visible){
   let t=(m.age+=dt)/m.life
   if(t>=1){m.visible=false;continue}
   m.material.uniforms.phase.value=t
   m.position.addScaledVector(m.velocity,dt)
   m.scale.setScalar(m.size*(.2+.53*(1-Math.exp(-t*10))+.44*t))
   m.quaternion.copy(cam.quaternion);m.rotateZ(m.spin+t*.55)
  }
  for(let m of rings)if(m.visible){
   let t=(m.age+=dt)/.49
   m.scale.setScalar(m.radius*Math.sqrt(t));m.visible=t<1;m.material.opacity=.69*(1-t)
  }
  let index=0
  for(let i=chips.length-1;i>=0;i--){
   let c=chips[i]
   if((c.life-=dt)<=0){chips.splice(i,1);continue}
   c.v.y-=dt*13;c.p.addScaledVector(c.v,dt);c.v.multiplyScalar(Math.exp(-dt*1.8))
   let size=c.size*Math.min(1,c.life*7)
   matrix.position.copy(c.p);matrix.quaternion.setFromUnitVectors(axis,c.v.clone().normalize())
   matrix.scale.set(size,size,c.hot?size*(1+c.v.length()*.72):size*1.55)
   matrix.updateMatrix();sparks.setMatrixAt(index,matrix.matrix);sparks.setColorAt(index++,col.set(c.color))
  }
  sparks.visible=!!index;sparks.count=index
  if(index)sparks.instanceMatrix.needsUpdate=sparks.instanceColor.needsUpdate=true
  index=0
  for(let i=holes.length-1;i>=0;i--){
   if((holes[i].life-=dt)<=0)holes.splice(i,1)
   else marks.setMatrixAt(index++,holes[i].matrix)
  }
  marks.count=index;marks.visible=!!index;marks.instanceMatrix.needsUpdate=true
 }
 return {event,draw,dispose(){field.dispose();sparks.dispose();marks.dispose()}}
}
import {footprints} from './tracks.mjs'
import {floor} from './fields.mjs'
export function thermalTrail(scene){
 const trails=Array.from({length:6},footprints),obj=new T.Object3D(),color=new T.Color(),old=new T.Color(0xe5261b),hot=new T.Color(0xffdd43)
 const boots=new T.InstancedMesh(new T.PlaneGeometry(.246,.49).rotateX(-Math.PI/2),new T.ShaderMaterial({
  depthWrite:false,transparent:true,
  vertexShader:`varying vec2 coords;varying vec3 tint;
   void main(){coords=uv;tint=instanceColor;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 coords;varying vec3 tint;
   void main(){
    vec2 p=coords*2.-1.;
    float sole=length(vec2(p.x,(p.y-.35)*1.56));
    float heel=length(vec2(p.x*1.29,(p.y+.63)*2.85));
    float edge=min(sole,heel);
    float tread=step(.23,fract((p.y-.23*abs(p.x))*4.));
    gl_FragColor=vec4(tint*(.52+.48*tread),(1.-smoothstep(.82,1.,edge))*tint.r);
    #include <colorspace_fragment>
   }`
 }),384)
 boots.frustumCulled=false;boots.visible=false;scene.add(boots)
 return {dispose(){boots.dispose()},draw(g,a,b){
  let n=0
  for(const b of g.players)if(b.i%2!==a.i%2)for(const p of trails[b.i](g.time,a,b)){
   let f=(x,z)=>p.roof?p.y:floor(x,z,g.map)
   const y=f(p.x,p.z),rise=(f(p.x+.2,p.z)-f(p.x-.2,p.z))/.4,run=(f(p.x,p.z+.2)-f(p.x,p.z-.2))/.4
   obj.position.set(p.x,y+.068,p.z)
   obj.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),new T.Vector3(-rise,1,-run).normalize())
   obj.rotateY(-p.yaw);obj.updateMatrix()
   const life=Math.max(0,1-(g.time-p.at)/10)
   boots.setMatrixAt(n,obj.matrix);boots.setColorAt(n++,color.copy(old).lerp(hot,life*life).multiplyScalar(Math.min(1,life*3)))
  }
  boots.visible=n>0;boots.count=n
  if(n)boots.instanceMatrix.needsUpdate=boots.instanceColor.needsUpdate=true
 }}
}
