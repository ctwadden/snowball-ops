import {hostileSites} from './sites.js'
import * as T from 'three'
import {carrier,banks,exitGate,coreReach} from './strike.js'
import {dist,clamp,facing} from './campaign.js'
import {fighter} from './models.js'
const vec=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const glow=(color,opacity=1)=>new T.MeshBasicMaterial({color,transparent:opacity<1,opacity,toneMapped:false,depthWrite:opacity===1,side:T.DoubleSide})
const ring=(r,w,col,arc=2*Math.PI)=>new T.Mesh(new T.TorusGeometry(r,w,7,72,arc),glow(col))
const pos=a=>vec(a.x,a.y,a.z)
const white=0xdce9f3,armor=0x465269,gunmetal=0x20293b,dark=0x0d1323,ivory=0x9fa9b8,red=0xe54121,orange=0xff6729,ice=0x61efff

// Hard-surface panels, engine housings, docking bays and lights bake into
// two vertex-coloured buffers, independent of the number of lit windows.
function shipyard(){
 const root=new T.Group()
 const buckets=[{v:[],c:[]},{v:[],c:[]}]
 function body(c,x,y,z,w,h,d,tip=1,sweep=0,slope=0,lit=false){
  const b=buckets[+lit],rgb=new T.Color(c)
  const shape=[[-.37,-.5],[.37,-.5],[.5,-.29],[.5,.29],[.37,.5],[-.37,.5],[-.5,.29],[-.5,-.29]]
  const pt=[]
  for(let f of [0,1])for(const [u,v] of shape){
   const size=f?tip:1
   pt.push([x+u*w*size+sweep*(f-.5),y+v*h*size+slope*(f-.5),z+(f-.5)*d])
  }
  function tri(i,j,k){for(const index of [i,j,k]){b.v.push(...pt[index]);b.c.push(rgb.r,rgb.g,rgb.b)}}
  for(let i=0;i<8;i++){
   const j=(i+1)%8
   tri(i,j,i+8);tri(j,j+8,i+8)
   if(i>0&&i<7){tri(0,j,i);tri(8,i+8,j+8)}
  }
 }
 const lit=(c,x,y,z,w,h,d=.15)=>body(c,x,y,z,w,h,d,1,0,0,true)
 // Split prow, dorsal command island, keel and ventral hangar
 body(gunmetal,0,-1,-4,71,32,61,.73)
 body(armor,0,5,-2,47,28,61,.73)
 body(dark,0,5,25,30,22,13,.77)
 body(gunmetal,0,19,-13,26,21,21,.75,0,1)
 body(armor,0,27,-16,34,6,22,.85)
 body(dark,0,26,-6,28,3,5,1)
 body(armor,0,-19,0,25,7,28,.67,0,-2)
 body(dark,0,-12,18,31,8,19,.9)
 for(let j=-10;j<=10;j++)lit(j%4===0?white:orange,j*1.22,26,-3.2,.95,.69)
 for(let j=-5;j<=5;j++)lit(ice,2*j,-12,27.7,1.4,.62)
 for(let side of [-1,1]){
  const block=(c,x,y,z,w,h,d,tip=1,dx=0,dy=0)=>body(c,x*side,y,z,w,h,d,tip,dx*side,dy)
  const lamp=(c,x,y,z,w,h,d=.15)=>lit(c,x*side,y,z,w,h,d)
  block(gunmetal,49,0,-11,72,15,54,.76,-18,3)
  block(armor,47,6,-11,57,9,52,.65,-16,-6)
  block(gunmetal,60,2,1,31,26,43,.84,0,3)
  block(armor,60,5,11,25,23,26,.87)
  block(dark,60,6,22,22,20,6)
  block(armor,86,2,-18,21,15,58,.6,-2,6)
  block(gunmetal,92,8,-18,9,16,41,.4,-2,-9)
  block(armor,94,16,-29,4,24,19,.77,-1,-12)
  block(red,94,26,-36,4.1,6,4)
  block(armor,22,1,10,18,22,47,.72,-5,0)
  block(ivory,23,12,9,14,4,49,.65,-6,-5)
  block(dark,20,1,32,11,9,5)
  lamp(orange,20,1,34.6,8,1)
  for(let j=0;j<4;j++){
   const x=31+4.2*j
   block(j===2?red:armor,x,3,13,3.35,13,16,.93,-1,-1)
   lamp(j%2?ice:orange,x-.5,5,21.2,2.17,.56)
   block(armor,50+6*j,-9,-3,5,6,36,.88,0,2)
  }
  for(let j=0;j<10;j++){
   block(j%4?armor:gunmetal,11+j*3.8,13,-8-j%3*3,2.9,3+j%5,21,.85,-1,-3)
   lamp(j%3?orange:ice,8+1.6*j,18,21.5,1.07,.39)
   lamp(j%3?orange:white,78+j*1.48,6,11.2,.93,.61)
   lamp(red,18+j*.49,-1.6,34.6,.26,.47)
  }
  for(let j=0;j<3;j++){
   const x=6+j*4.9
   block(gunmetal,x,29,-16,.78,13+4*j,1)
   lamp(orange,x,35.5+2*j,-16,.82,1,1)
   block(armor,82+3*j,9,-8,2,5,35,.8,0,1)
  }
  for(let j=0;j<5;j++){
   block(armor,29+j*12,-5,-37,13,14,23,.74)
   lamp(orange,29+j*12,-5,-49.1,8,7,1.7)
  }
 }
 // Aft lattice, thrust vanes and rows of guide lights on the ventral bays.
 for(let side of [-1,1]){
  for(let j=0;j<3;j++){
   const x=side*(53+j*6)
   body(armor,x,5,25,5.97,12,3,.86)
   body(dark,x,5,26.5,5.3,10.1,1.5,.82)
   for(let k=0;k<6;k++)lit(k===4?white:orange,x,1.8+1.22*k,27.45,3.57,.58,.26)
  }
  for(let j=0;j<28;j++){
   const x=5+j*2.8
   body(j%4===1?armor:dark,side*x,-8.6,9,2.44,3.65,17+(j%3)*4,.71)
   lit(j%6?ice:orange,side*x,-10.49,12,.97,.21,2.83)
   if(j<17)lit(j%3?white:orange,side*(j*.69+2),-5,31.73,.48,.32,.23)
  }
  for(let j=0;j<5;j++){
   body(gunmetal,side*(3+j*2.4),3,32,2,16,1.44,.78)
   lit(red,side*(3+j*2.4),3,32.8,.31,13.23)
  }
 }
 buckets.forEach((b,i)=>{
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(b.v,3));g.setAttribute('color',new T.Float32BufferAttribute(b.c,3))
  g.computeVertexNormals()
  const mat=i?new T.MeshBasicMaterial({vertexColors:true,toneMapped:false}):new T.MeshStandardMaterial({vertexColors:true,metalness:.33,roughness:.59,side:T.DoubleSide})
  root.add(new T.Mesh(g,mat))
 })
 return root
}
function node(){
 const root=new T.Group()
 root.add(new T.Mesh(new T.IcosahedronGeometry(5.65,1),glow(0xff8c29)),ring(7,.46,0xffc48d),ring(8.8,.26,0xff5724,4.65),ring(10,.15,0xffbe73,2.95))
 return root
}
function beacon(){
 const root=new T.Group()
 root.add(ring(23,.37,ice),ring(24.9,.64,0x169cf2,4.83),ring(26.3,.26,white,2.8))
 for(let j=0;j<8;j++){
  const a=Math.PI*j*.25
  const tooth=new T.Mesh(new T.BoxGeometry(1.3,4.2,1.5),glow(ice))
  tooth.position.set(-24.5*Math.sin(a),24.5*Math.cos(a),0);tooth.rotation.z=a;root.add(tooth)
 }
 return root
}
function bubble(col){
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
  uniforms:{time:{value:0},tint:{value:new T.Color(col)},strength:{value:1}},
  vertexShader:`
   varying vec3 n;varying vec3 gaze;varying vec2 u;
   void main(){
    vec4 p=modelViewMatrix*vec4(position,1.);
    gaze=-p.xyz;n=normalMatrix*normal;u=uv;
    gl_Position=projectionMatrix*p;
   }`,
  fragmentShader:`
   varying vec3 n;varying vec3 gaze;varying vec2 u;
   uniform float time,strength;uniform vec3 tint;
   void main(){
    float edge=pow(1.-abs(dot(normalize(gaze),normalize(n))),2.7);
    float scan=pow(max(0.,cos(u.y*38.-time*4.)),24.);
    float cells=pow(abs(cos(u.y*94.25)*cos(u.x*188.5)),8.);
    gl_FragColor=vec4(tint,(.045+.64*edge+.1*scan+.26*cells)*strength);
   }`
 })
 return new T.Mesh(new T.SphereGeometry(1,56,32),mat)
}
function field(d,key,center,x,y,z,t,f,col=ice){
 const o=d.item(key,()=>bubble(col))
 o.position.copy(center);o.scale.set(x,y,z);o.material.uniforms.time.value=t;o.material.uniforms.strength.value=f
}
function supply(){
 const root=new T.Group()
 root.add(new T.Mesh(new T.OctahedronGeometry(1.82),glow(0x89ffcc)),ring(2.75,.105,0x54ffc6),ring(3.2,.058,0x9bfad9,4.1))
 return root
}
export function missionArt(d,s,p,barrel){
 const t=s.time,o=s.operation
 for(const [i,a] of s.pods.entries()){
  const kit=d.item('kit'+i,supply)
  kit.position.copy(a);kit.lookAt(p.x,p.y,p.z)
  kit.children[0].rotation.set(t,2*t,0)
  kit.children[2].rotation.z=t*1.95
  kit.scale.setScalar(Math.min(1,a.until-t))
  d.spark('kitLight'+i,pos(a),9+Math.cos(3*t),0x4cffa0,.73)
 }
 for(const a of s.pilots)if(a.fieldUntil>t){
  const age=1.55-(a.fieldUntil-t)
  const r=5+31*(1-Math.exp(-age*5))
  field(d,'repel'+a.id,pos(a),r,r,r,t,Math.min(1,3*(a.fieldUntil-t)))
 }
 if(!o)return
 const escape=o.stage==='escape',age=t-o.phaseAt
 if(!escape||age<3.7){
  const carrierModel=d.item('blackwake',shipyard)
  carrierModel.position.copy(carrier)
  carrierModel.rotation.z=escape?age*age*.091:0
  carrierModel.position.y-=escape?age*age*6.7:0
  carrierModel.scale.setScalar(escape?clamp((3.7-age)*.74,0,1):1)
 }
 if(escape){
  const g=exitGate(s),gate=d.item('rift',beacon)
  gate.position.copy(g)
  gate.lookAt(p.x,p.y,p.z)
  gate.rotateZ(t*.32)
  gate.children[1].rotation.z=-1.32*t;gate.children[2].rotation.z=.96*t
  d.spark('door',pos(g),54,ice,.48)
  return
 }
 for(const a of s.bots)if(a.part){
  const key='module'+a.part
  const part=d.item(key,node)
  part.position.copy(a);part.lookAt(p.x,p.y,p.z)
  part.scale.setScalar(a.part===3?1.25:1)
  part.children[0].rotation.set(t,2*t,0)
  part.children[2].rotation.z=t*1.6;part.children[3].rotation.z=-t*1.2
  d.spark(key+'fire',pos(a),32,0xff6830,.91)
 }
 const from=pos(banks[2])
 if(o.stage==='arrays'){
  field(d,'dome',from,44,33,41,t,.95)
  for(const a of s.bots)if(a.part){
   const line=d.item('tether'+a.part,()=>new T.Mesh(new T.CylinderGeometry(1,1,1,5),glow(ice,.85)))
   barrel(pos(a),from,line,.34+.18*Math.sin(3*t))
  }
 }else if(dist(p,from)>coreReach){
  field(d,'coreDefence',from,16,16,16,t,1.1)
 }
 const shot=s.events.find(e=>e.kind==='lance'&&t-e.at<.4)
 if(o.blast||shot){
  const target=pos(shot?shot.end:o.blast),tip=target.sub(from).multiplyScalar(1.45).add(from)
  // Keep the telegraph from covering the canopy when it passes through the eye.
  const axis=tip.clone().sub(from).normalize(),eye=d.cam.position.clone().sub(from)
  const depth=eye.dot(axis),gap=eye.addScaledVector(axis,-depth).length()
  if(gap<(shot?8:2)&&depth>0&&depth<from.distanceTo(tip)+10){
   tip.copy(from).addScaledVector(axis,Math.max(1,depth-(shot?32:12)))
  }
  const beam=d.item('deathray',()=>new T.Mesh(new T.CylinderGeometry(1,1,1,10),glow(0xff4930,.83)))
  const intensity=shot?1-(t-shot.at)*2.5:1-(o.blast.at-t)/2.35
  beam.material.color.set(shot?0xffe398:0xff3246)
  barrel(from,tip,beam,shot?intensity*3:.09+intensity*.15)
  d.spark('recharge',from,17+intensity*47,0xff2419,1.2)
 }
}

// The follow camera sits above the firing axis. Project the real aim point
// so near targets stay aligned with the guns when the ship banks or zooms.
export function follow(d,s,p,cam){
 const ship=d.item('tailCam'+s.ship+p.evil,()=>fighter(s.ship,p.evil))
 const t=s.time,front=facing(p)
 ship.rotation.set(p.pitch,p.yaw,p.roll||0,'YXZ')
 ship.position.copy(p).add(vec(0,-1.62,0).applyQuaternion(ship.quaternion))
 const target=s.bots.concat(s.pilots).find(a=>a.id===p.gunnerId)
 const dir=target?pos(target).sub(pos(p)).applyQuaternion(ship.quaternion.clone().invert()):null
 ship.userData.animate(t,p.thrust||0,0,0,s.gunner&&!p.evil,dir)
 for(const sign of [-1,1]){
  const boost=p.thrust>1,tail=vec(sign*1.83,1.7,5.35).applyQuaternion(ship.quaternion).add(ship.position)
  d.spark('engine'+sign,tail,boost?4.5:2.1,boost?0xeaffff:0x37baff,.58+.5*(p.thrust||0))
 }
 const away=vec(0,5.17,16+(p.thrust>1?1.6:0)).applyQuaternion(cam.quaternion)
 cam.position.copy(p).add(away)
 cam.rotateX(-.059);cam.updateMatrixWorld()
 let depth=142,best=Infinity
 for(const a of [...s.bots,...s.pilots]){
  if(a.evil===p.evil||a.dead)continue
  const delta=pos(a).sub(pos(p)),along=delta.dot(front)
  if(along<1)continue
  const error=delta.addScaledVector(front,-along).length()/along
  if(error<.27&&error<best){best=error;depth=along}
 }
 if(s.phase==='air'){
  for(const a of hostileSites(s,p)){
   const delta=pos(a).sub(pos(p)),along=delta.dot(front)
   if(along<=1)continue
   const error=delta.addScaledVector(front,-along).length()/along
   if(error<.27&&error<best){best=error;depth=along}
  }
 }
 const aim=pos(p).addScaledVector(front,depth).project(cam)
 d.sight={x:50+aim.x*50,y:50-aim.y*50}
}
export {shipyard,beacon}
