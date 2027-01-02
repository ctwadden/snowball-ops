// Draws a Rift Siege from plain state. Shares its weather, wet deck and shells with the colony battle.
import * as T from 'three'
import {skitter,trooper,brute,lancer,bomber,harbinger} from './veyr.js'
import {weapon} from './models.js'
import {foes,guard as shieldMax} from './siege.js'
const {min,max,sin,cos,hypot,exp,PI}=Math
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sat=x=>min(1,max(0,x))
const build={skitter,trooper,brute,lancer,bomber,harbinger}
const idle={x:999,z:999}
// The storm and shipyard expect a colony. This gives them the same mood without one.
export function theatre(s){
 const g=s.siege
 return {...s,colony:{created:-30,phase:'raid',wave:g.wave>=5?2:1,works:[-1,-1,-1,-1,-1,-1,-1],shield:0,found:false,camp:idle,towns:[],people:[],rounds:g.rounds,scars:g.scars,jammed:true}}
}
const beamMaterial=(hex,power)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,side:T.DoubleSide,
 uniforms:{color:{value:new T.Color(hex).multiplyScalar(power)},alpha:{value:1},time:{value:0}},
 vertexShader:'varying vec3 n,e;varying vec2 v;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec3 n,e;varying vec2 v;uniform vec3 color;uniform float alpha,time;void main(){float f=abs(dot(normalize(n),normalize(e)));float w=.78+.22*sin(v.y*90.-time*46.)*sin(v.x*18.8+time*9.);vec3 c=mix(color,vec3(4.,3.4,3.2),smoothstep(.72,1.,f));gl_FragColor=vec4(c*w,alpha*smoothstep(.0,.75,f));}'})
const tube=(hex,power=3)=>()=>new T.Mesh(new T.CylinderGeometry(1,1,1,16,1,true),beamMaterial(hex,power))
const ringMaterial=hex=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,side:T.DoubleSide,
 uniforms:{color:{value:new T.Color(hex)},alpha:{value:1}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 v;uniform vec3 color;uniform float alpha;void main(){float y=1.-v.y;gl_FragColor=vec4(color*(1.+4.*pow(y,5.)),alpha*pow(y,1.7)*(.72+.28*sin(v.x*260.)));}'})
function stretch(a,b,node,r){const d=b.clone().sub(a);node.position.copy(a).lerp(b,.5);node.quaternion.setFromUnitVectors(V(0,1,0),d.clone().normalize());node.scale.set(r,d.length(),r)}
function pickup(kind){
 const g=new T.Group(),heal=kind==='heal',hex=heal?0x59ffbe:0xffa33d
 const m=new T.MeshStandardMaterial({color:0x162433,metalness:.7,roughness:.3}),l=new T.MeshBasicMaterial({color:new T.Color(hex).multiplyScalar(2.4),toneMapped:false})
 if(heal)for(const [w,h] of [[.5,.17],[.17,.5]]){const a=new T.Mesh(new T.BoxGeometry(w,h,.17),l);g.add(a)}
 else g.add(new T.Mesh(new T.OctahedronGeometry(.27),l))
 const r=new T.Mesh(new T.TorusGeometry(.44,.045,8,28),m);g.add(r);return g
}
function dome(){return new T.Mesh(new T.IcosahedronGeometry(1,3),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,side:T.DoubleSide,
 uniforms:{alpha:{value:0},time:{value:0}},
 vertexShader:'varying vec3 n,e,o;void main(){o=position;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',
 fragmentShader:'varying vec3 n,e,o;uniform float alpha,time;void main(){float f=pow(1.-abs(dot(normalize(n),normalize(e))),2.);float h=smoothstep(.86,1.,abs(sin(o.x*13.)*sin(o.y*13.+time)*sin(o.z*13.)));gl_FragColor=vec4(vec3(.7,.35,2.4)*(f*1.8+h*.7),alpha*(f+h*.4));}'}))}
// Build and draw every Veyr once, unseen, during the first countdown. Otherwise each new type stutters as it lands.
function rehearse(d,s,p){
 if(d.rehearsed!==d.env){d.rehearsed=d.env;d.cast=Object.keys(build);d.fx?.emit('blast',{x:p.x,y:-40,z:p.z,power:1});d.fx?.emit('death',{x:p.x,y:-40,z:p.z})}
 const type=d.cast.shift();if(!type)return
 const o=d.item('veyr-'+type+'0',()=>{const o=build[type](0);o.traverse(a=>{if(a.isMesh&&!a.material.transparent)a.castShadow=type!=='skitter'||d.settings.quality>1});return o})
 o.position.set(p.x-sin(p.yaw)*9,.3,p.z-cos(p.yaw)*9);o.scale.setScalar(.002)
}
export function siegeArt(d,s,p){
 rehearse(d,s,p)
 const g=s.siege,t=s.time,slots=d.foeSlots||(d.foeSlots=new Map()),alive=new Set(s.bots.map(b=>b.id))
 for(const id of slots.keys())if(!alive.has(id))slots.delete(id)
 for(const b of s.bots){
  if(!slots.has(b.id)){const used=new Set([...slots.values()]);let n=0;while(used.has(b.type+n))n++;slots.set(b.id,b.type+n)}
  const key=slots.get(b.id),m=d.item('veyr-'+key,()=>{const o=build[b.type](+key.slice(b.type.length)%3);o.traverse(a=>{if(a.isMesh&&!a.material.transparent)a.castShadow=b.type!=='skitter'||d.settings.quality>1});return o})
  const age=t-b.born,grow=sat((age-.35)/.6),aimed=b.type==='lancer'
  m.visible=age>.3
  m.position.set(b.x,(aimed?b.y-2.6:0)-(1-grow)*.4,b.z);m.rotation.set(0,b.yaw,0);m.scale.setScalar(max(.05,grow))
  if(b.broken)m.userData.broken=b.broken
  m.userData.animate(t+b.seed*.37,b.moving,sat(1-(t-b.shot)*6),{hurt:sat(1-(t-b.hurt)*7),stun:sat(b.stun*3),health:b.hp/b.max,charge:b.charge})
  const shield=m.getObjectByName('shield');if(shield)shield.visible=b.shield>0
  if(b.type==='brute'&&b.shield>0&&t-b.hurt<.3){const q=d.item('ward'+key,dome);q.position.set(b.x-sin(b.yaw)*.8,1.7,b.z-cos(b.yaw)*.8);q.scale.set(1.7,1.9,1.7);q.material.uniforms.alpha.value=1-(t-b.hurt)/.3;q.material.uniforms.time.value=t}
  if(t-b.shot<.07&&b.type==='trooper')d.fx?.emit('spark',{x:b.x-sin(b.yaw)*.9,y:1.35,z:b.z-cos(b.yaw)*.9,count:1,power:.5,color:0xff4055})
  if(aimed&&b.act==='aim'&&b.aim){
   // A thin line that turns white when the shot can no longer follow you.
   const locked=b.charge>=.78,a=V(b.x-sin(b.yaw)*1.4,b.y,b.z-cos(b.yaw)*1.4),to=V(b.aim.x,b.aim.y,b.aim.z),l=d.item('sight'+key,tube(0xff2340,2.5))
   const dir=to.clone().sub(a).normalize();stretch(a,a.clone().addScaledVector(dir,60),l,locked?.032:.012+.012*b.charge)
   l.material.uniforms.color.value.set(locked?0xffffff:0xff2340).multiplyScalar(locked?5:2.5);l.material.uniforms.alpha.value=locked?1:.35+.5*b.charge;l.material.uniforms.time.value=t
   d.spark('charge'+key,a,.5+b.charge*1.5,locked?0xffffff:0xff4259,.9)
  }
  if(b.type==='bomber'&&b.charge>0)d.spark('fuse'+key,V(b.x,.8,b.z),1+b.charge*3.4,0xff7838,.5+.5*sin(t*40))
 }
 const m=g.beam,boss=m&&s.bots.find(b=>b.id===m.owner)
 if(boss){
  const a=V(boss.x-sin(boss.yaw)*2,4.7,boss.z-cos(boss.yaw)*2),live=t>=m.fire,end=V(boss.x-sin(boss.yaw)*58,.35,boss.z-cos(boss.yaw)*58)
  // Aim low so the beam rakes the deck where pilots stand.
  const near=V(boss.x-sin(boss.yaw)*7,1.15,boss.z-cos(boss.yaw)*7),k=live?1:sat((t-m.at)/(m.fire-m.at))
  for(const [n,from,to] of [['a',a,near],['b',near,end]]){
   const l=d.item('ray'+n,tube(0xff2446,4)),w=live?.52+.07*sin(t*70):.025+.03*k
   stretch(from,to,l,w);l.material.uniforms.alpha.value=live?1:.3+.5*k;l.material.uniforms.time.value=t
  }
  d.spark('mouth',a,live?7+sin(t*50):2+4*k,0xff4a3c,1)
  if(live&&d.settings.motion&&Math.floor(t*30)%2)d.fx?.emit('spark',{x:near.x-sin(boss.yaw)*(8+30*Math.abs(sin(t*37))),y:.25,z:near.z-cos(boss.yaw)*(8+30*Math.abs(sin(t*37))),count:3,power:1})
 }
 for(const w of g.waves){
  const r=(t-w.at)*13,o=d.item('quake'+w.id%6,()=>new T.Mesh(new T.CylinderGeometry(1,1,1,72,1,true),ringMaterial(0xff5a30)))
  o.position.set(w.x,.62,w.z);o.scale.set(max(.1,r),1.15,max(.1,r));o.material.uniforms.alpha.value=sat(1.25-r/w.reach)
 }
 for(const a of g.drops){
  const o=d.item('drop-'+a.kind+a.id%16,()=>pickup(a.kind)),left=a.until-t
  o.position.set(a.x,.95+.13*sin(t*3+a.id),a.z);o.rotation.y=t*2.2+a.id;o.visible=left>3||sin(t*16)>-.2
  d.spark('dropGlow'+a.id%16,o.position,1.5,a.kind==='heal'?0x38ffb0:0xff8f2b,.55)
 }
 for(const q of s.pilots){
  const n=q.mods?.drone||0;if(!n||q.dead)continue
  const o=d.item('sentry'+q.id,()=>{const a=new T.Group(),k=weapon(0);k.scale.setScalar(.01);const c=new T.Mesh(new T.SphereGeometry(.17,18,12),new T.MeshStandardMaterial({color:0xe6e9de,metalness:.5,roughness:.35})),r=new T.Mesh(new T.TorusGeometry(.26,.035,8,24),new T.MeshStandardMaterial({color:0xf7781c,metalness:.4,roughness:.5})),e=new T.Mesh(new T.SphereGeometry(.07,12,8),new T.MeshBasicMaterial({color:new T.Color(0x79edff).multiplyScalar(3),toneMapped:false}));r.rotation.x=PI/2;e.position.z=-.14;a.add(c,r,e);return a})
  o.position.set(q.x+cos(t*1.7)*1.3,q.y+.9+.1*sin(t*3),q.z+sin(t*1.7)*1.3);o.rotation.y=q.yaw
 }
}
// One-shot effects for every walking mode. Events carry ids, so a dropped frame never repeats one.
export function combatFx(d,s,p){
 const f=d.fx;if(!f)return
 const t=s.time;if((d.fxSeen??-1)>(s.uid||0)||d.fxState!==s.world+'/'+(s.siege?1:0)){d.fxSeen=-1;d.fxState=s.world+'/'+(s.siege?1:0)}
 const v=V()
 for(const e of s.events){
  if(e.id<=d.fxSeen)continue
  d.fxSeen=e.id;if(t-e.at>.2)continue
  if(e.kind==='ray'){
   const a=e.start,b=e.end,l=hypot(b.x-a.x,b.y-a.y,b.z-a.z)||1,n={nx:(a.x-b.x)/l,ny:(a.y-b.y)/l,nz:(a.z-b.z)/l}
   if(e.hit)f.emit(e.evil?'hit':'circuit',{x:b.x,y:b.y,z:b.z,...n,power:e.g===3?1.6:.8})
   else if(l<100)f.emit('spark',{x:b.x,y:b.y,z:b.z,...n,dx:n.nx,dy:n.ny+.4,dz:n.nz,count:e.secondary?4:9,power:.7})
  }else if(e.kind==='arc'&&e.hit)f.emit('hit',{x:e.end.x,y:e.end.y,z:e.end.z,power:1.3,color:0x9ff4ff})
  else if(e.kind==='kill'){f.emit('death',{x:e.x,y:e.y,z:e.z,power:e.big?2.6:e.type==='skitter'?.7:1})}
  else if(e.kind==='burst'&&e.power){f.emit('blast',{x:e.x,y:e.y,z:e.z,power:e.power});if(e.y<2)f.emit('dust',{x:e.x,y:.1,z:e.z,power:e.power*.6})}
  else if(e.kind==='warp')f.emit('warp',{x:e.x,y:0,z:e.z,power:e.big?3:1})
  else if(e.kind==='pickup')f.emit('pickup',{x:p.x-sin(p.yaw)*1.2,y:.5,z:p.z-cos(p.yaw)*1.2,color:e.type==='heal'?0x50ffb4:0xffb040})
  else if(e.kind==='block'){f.emit('plasma',{x:e.x,y:e.y,z:e.z,power:e.broken?2.4:.5,color:0xa070ff})}
  else if(e.kind==='deflect')f.emit('plasma',{x:e.x,y:e.y,z:e.z,power:.8})
  else if(e.kind==='fizz')f.emit('spark',{x:e.x,y:e.y,z:e.z,count:5,power:.5,color:e.evil?0xff5060:0x80eaff})
  else if(e.kind==='stomp'||e.kind==='dash'){f.emit('dust',{x:e.x,y:.1,z:e.z,power:e.kind==='stomp'?3:.7});if(e.kind==='stomp')f.emit('splash',{x:e.x,y:.1,z:e.z,power:3})}
  else if(e.kind==='overdrive'||e.kind==='revive')f.emit('plasma',{x:e.x,y:e.y-.5,z:e.z,power:3,color:e.kind==='revive'?0x70ffc8:0xffb050})
  else if(e.kind==='levelup')f.emit('pickup',{x:e.x-sin(p.yaw)*1.5,y:.4,z:e.z-cos(p.yaw)*1.5,power:2,color:0xffc050})
  else if(e.kind==='rift')f.emit('plasma',{x:e.x,y:e.y,z:e.z,power:1.5,color:0xc070ff})
  else if(e.kind==='chain')d.arcs.push({a:V(e.start.x,e.start.y,e.start.z),b:V(e.end.x,e.end.y,e.end.z),at:t})
 }
 d.arcs=d.arcs.filter(a=>t-a.at<.22&&t>=a.at)
 d.arcs.forEach((a,i)=>{
  const o=d.item('arcline'+i,()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(14*3),3));const l=new T.Line(g,new T.LineBasicMaterial({color:new T.Color(3,1.6,6),toneMapped:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));l.frustumCulled=false;return l}),w=o.geometry.attributes.position
  for(let j=0;j<14;j++){const k=j/13,z=sin(k*PI)*.5;w.setXYZ(j,a.a.x+(a.b.x-a.a.x)*k+z*sin(j*7.7+t*90),a.a.y+(a.b.y-a.a.y)*k+z*cos(j*5.1+t*70),a.a.z+(a.b.z-a.a.z)*k+z*sin(j*3.3+t*80))}
  w.needsUpdate=true;o.material.opacity=1-(t-a.at)/.22
 })
}
