import {apron} from './pier.js'
import {barrages} from './plume.js'
import {storm,canopy} from './storm.js'
import {settlement,groundActor} from './settlement.js'
import {missionArt,follow} from './carrier.js'
import {explosion,rockets} from './effects.js'
import {scan} from './radar.js'
import {airScene} from './flight.js'
import {buildGates} from './gates.js'
import {Post} from './post.js'
import {Particles} from './particles.js'
import {loadSurfaces,weather} from './materials.js'
import {siegeArt,combatFx,theatre} from './siegeart.js'
import {art} from './art.js'
import * as T from 'three'
import {surface} from './terrain.js'
import {orbit,flare} from './orbit.js'
import {cockpit,guard,weapon,fighter,ignite} from './models.js'
import {cacheSpot,entry} from './sim.js'
import {clamp,secure,groundDist,isAllied,space,hullMax,pad,storeAt,relay} from './campaign.js'
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),sat=x=>clamp(x,0,1),smooth=x=>sat(x)**2*(3-2*sat(x))
const sunSpace=new T.Vector3(-.64,.32,-1).normalize(),sunGround=new T.Vector3(),sunTint=new T.Color()
const cyan=0x79edff,orange=0xff862d,red=0xff3655
function mesh(root,geo,mat,x,y,z){const ob=new T.Mesh(geo,mat);ob.position.set(x,y,z);root.add(ob);return ob}
function lit(color){return new T.MeshBasicMaterial({color,toneMapped:false})}
function steel(color){return new T.MeshStandardMaterial({color,metalness:.29,roughness:.57})}
function serviceDroid(){
 const root=new T.Group(),shell=steel(0xe6e9de),joint=steel(0x263241),eye=lit(cyan)
 mesh(root,new T.SphereGeometry(.32,18,12),shell,0,0,0)
 mesh(root,new T.CylinderGeometry(.342,.342,.19,20),joint,0,0,0)
 mesh(root,new T.SphereGeometry(.092,12,8),eye,0,.015,.325)
 mesh(root,new T.CylinderGeometry(.19,.13,.12,12),eye,0,-.31,0)
 for(let side of [-1,1]){
  mesh(root,new T.BoxGeometry(.17,.36,.3),steel(0xf7781c),.38*side,-.04,0)
  mesh(root,new T.CylinderGeometry(.044,.046,.35,8),joint,.38*side,-.32,0)
  mesh(root,new T.BoxGeometry(.09,.09,.25),shell,.38*side,-.48,.085)
  mesh(root,new T.SphereGeometry(.046,8,6),eye,.38*side,-.48,.215)
 }
 return root
}
function foundation(scene,spot,store=false){
 const root=new T.Group();scene.add(root);root.position.set(spot.x,0,spot.z)
 const base=steel(0x222e41),top=steel(0xc0c4c9),signal=lit(store?cyan:orange)
 function cyl(r,h,y,m){let a=mesh(root,new T.CylinderGeometry(r,r*1.05,h,12),m,0,y,0);a.castShadow=true;return a}
 cyl(1.19,.16,.1,base);cyl(1,.12,.22,top);cyl(.86,.8,.65,base);cyl(.89,.07,.91,signal);cyl(.94,.2,1.05,top);cyl(.85,.18,1.22,base)
 for(let i=0;i<8;i++){
  let a=i*Math.PI*.25
  mesh(root,new T.BoxGeometry(.12,.67,.14),top,.88*Math.sin(a),.6,.88*Math.cos(a)).rotation.y=a
 }
 const spin=new T.Group();root.add(spin)
 if(store){
  let model=fighter(0);model.scale.setScalar(.17);model.rotation.z=.3;model.position.y=1.75;spin.add(model);model.userData.shared=true
 }else{
  for(let i=0;i<3;i++){
   let r=mesh(spin,new T.TorusGeometry(.58+i*.16,.032,8,48),signal,0,2.5,0)
   r.rotation.x=i*Math.PI/3;r.rotation.y=i*.6
  }
  mesh(root,new T.OctahedronGeometry(.34),signal,0,2.5,0)
  mesh(root,new T.CylinderGeometry(.14,.08,32,8),new T.MeshBasicMaterial({color:orange,transparent:true,opacity:.36,depthWrite:false,blending:T.AdditiveBlending}),0,17,0)
 }
 let ring=mesh(root,new T.RingGeometry(store?2.52:4.87,store?2.67:5,64),signal,0,.115,0);ring.rotation.x=-Math.PI/2
 return {root,signal,spin}
}
function dispose(scene){
 const set=new Set()
 function release(o){
  if(o.userData.shared)return
  if(o.geometry)set.add(o.geometry)
  for(const m of [o.material].flat())if(m){set.add(m);if(m.map&&!o.isSprite)set.add(m.map)}
  if(o.shadow)o.shadow.dispose()
  o.children.forEach(release)
 }
 release(scene);set.forEach(o=>o.dispose())
}
function barrel(a,b,node,r){
 let delta=b.clone().sub(a)
 node.position.copy(a).lerp(b,.5)
 node.quaternion.setFromUnitVectors(v(0,1,0),delta.clone().normalize())
 node.scale.set(r,delta.length(),r)
}
export class Display{
 constructor(canvas,settings){
  this.settings=settings
  this.r=new T.WebGLRenderer({canvas,antialias:settings.quality<1,alpha:true,powerPreference:'high-performance'})
  this.r.setClearColor(0x020916,1);this.r.autoClear=false;this.r.shadowMap.type=T.PCFSoftShadowMap
  this.r.toneMapping=T.ACESFilmicToneMapping;this.r.toneMappingExposure=1.12
  this.cam=new T.PerspectiveCamera(70,1,.075,2400)
  this.hands=new T.Scene();this.eye=new T.PerspectiveCamera(70,1,.025,12)
  const l=new T.DirectionalLight(0xffe6c7,3.1);l.position.set(-2,4,2)
  let blue=new T.DirectionalLight(0x8ddcff,2.1);blue.position.set(1,1,-4)
  this.hands.add(l,blue,new T.HemisphereLight(0xc7d8ff,0xa3a0a5,2.5))
  this.flare=new T.Sprite(new T.SpriteMaterial({map:flare(),blending:T.AdditiveBlending,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));this.flare.visible=false;this.hands.add(this.flare)
  this.flash=new T.PointLight(cyan,0,2);this.flash.position.set(.18,.05,-.6);this.hands.add(this.flash)
  this.stamp='';this.weapon='';this.pool=new Map();this.glow=flare();this.arcs=[];this.post=null;this.scale=1;this.slow=0;this.kick=0;this.trauma=0;this.resize()
  if(art.hull)loadSurfaces(this.r,{hull:art.hull,deck:art.deck,rock:art.rock,ground:art.ground})
 }
 resize(){
  let a=innerWidth/innerHeight,ratio=this.settings.quality
  this.r.shadowMap.enabled=ratio>0
  const density=Math.min(devicePixelRatio||1,[.8,1.15,1.6][ratio])*this.scale
  this.r.setPixelRatio(density);this.r.setSize(innerWidth,innerHeight,false)
  if(ratio>0){this.post??=new Post(this.r);this.post.setSize(innerWidth,innerHeight,density,ratio)}
  this.hot=ratio>0?1:0;ignite(this.hot?2.1:1)
  this.cam.aspect=this.eye.aspect=a;this.eye.fov=a<1?84:74;this.eye.updateProjectionMatrix();this.cam.updateProjectionMatrix()
 }
 // Hold a steady frame rate. Resolution falls in small steps and recovers slowly.
 pace(dt){
  if(this.settings.quality<1||document.hidden||dt>.09)return
  this.slow+=(dt-this.slow)*.03;this.paced=(this.paced||0)+dt
  if(this.paced<2.5)return
  const next=this.slow>.0225?Math.max(.6,this.scale-.12):this.slow<.0135&&this.scale<1&&this.paced>20?Math.min(1,this.scale+.12):this.scale
  if(next!==this.scale){this.scale=next;this.paced=0;this.slow=.017;this.resize()}
 }
 reset(){
  this.fx?.dispose();this.fx=null;this.arcs=[];this.foeSlots?.clear();this.fxSeen=-1
  this.stamp='';this.pool.clear();if(this.scene)dispose(this.scene);this.scene=null
 }
 prepare(s){
  const air=airScene(s)
  let stamp=s.world+'-'+!!s.colony+'-'+(air?'atmosphere':space(s))
  if(this.stamp===stamp)return
  this.reset();this.stamp=stamp
  const scene=this.scene=new T.Scene()
  this.local=this.r.shadowMap.enabled
  this.env=space(s)?orbit(scene,s.world):surface(scene,s.world,air,this.settings.quality)
  if(!space(s)&&!air){
   this.fx=new Particles(scene,{quality:Math.max(1,this.settings.quality)})
   this.burst=new T.PointLight(0xffa050,0,26,1.6);scene.add(this.burst)
  }else this.burst=null
  this.gates=air&&!s.colony?buildGates(s.world,scene):null
  this.cam.far=air?5600:2400;this.cam.near=air?.42:.075
  if(!space(s)){
   this.store=foundation(scene,storeAt,true);this.tower=foundation(scene,relay)
   this.box=new T.Group();scene.add(this.box);this.box.position.set(cacheSpot.x,.7,cacheSpot.z)
   mesh(this.box,new T.BoxGeometry(1.35,.62,.83),steel(0x33414e),0,0,0)
   for(let x of [-.51,.51])mesh(this.box,new T.BoxGeometry(.1,.68,.88),lit(0xffcf60),x,0,0)
   mesh(this.box,new T.OctahedronGeometry(.25),lit(0xffd75a),0,.81,0)
  }
 }
 item(key,build){
  let o=this.pool.get(key)
  if(!o){o=build();o.userData.shared=!!o.userData.animate;this.pool.set(key,o);this.scene.add(o)}
  o.visible=true
  return o
 }
 spark(key,pos,size,col,alpha=1){
  let a=this.item(key,()=>new T.Sprite(new T.SpriteMaterial({map:this.glow,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false})))
  a.position.copy(pos);a.scale.setScalar(size);a.material.color.set(col);if(this.hot)a.material.color.multiplyScalar(1.7);a.material.opacity=alpha
 }
 muzzlePoint(out){
  const node=this.model?.getObjectByName('muzzle')
  if(node){node.updateWorldMatrix(true,false);return node.getWorldPosition(out).applyMatrix4(this.cam.matrixWorld)}
  return out.set(.2,-.16,-.9).applyMatrix4(this.cam.matrixWorld)
 }
 draw(s,p,dt,zoom=false,cinema=false){
  this.prepare(s)
  const t=s.time,cam=this.cam,air=airScene(s),sky=space(s)||s.phase==='air',walking=s.phase==='ground',boarding=s.phase==='board',seated=s.phase==='seated'
  this.radar=scan(s,p)
  const chase=!cinema&&!!this.settings.chase&&(s.phase==='orbit'||s.phase==='air')&&!p.dead
  this.sight=null
  const moving=p.moving,step=t*10,shake=this.settings.motion?1:0
  const recoil=Math.max(0,1-(t-p.shot)*8),damage=sat(1-(t-p.hurt)*4)
  let head=v(p.x,p.y,p.z),yaw=p.yaw,pitch=p.pitch,roll=p.roll,deck=!walking,warp=s.phase==='jump'
  if(air){
   this.gates?.(s)
   this.store.root.visible=secure(s);this.tower.signal.color.set(isAllied(s)?cyan:orange)
   this.box.visible=false
   if(s.phase==='lift'){
    const f=sat(1-s.timer/2.45);head.set(0,2.25+67.75*smooth(f),3.1-61.1*f*f)
    yaw=roll=0;pitch=-.02*f+.115*Math.sin(f*3.14)
   }else if(s.phase==='descent'){
    const f=sat(s.timer/3.25);head.set(0,70+430*f*f,-58+170*f+390*f*f);pitch=-.02-.61*smooth(f*1.55);yaw=roll=0
   }else if(s.phase==='climb'){
    let f=sat(1-s.timer/2.2);head.y+=290*f*f;pitch+=(1.24-pitch)*smooth(f*1.6);roll*=1-f
   }else if(s.phase==='approach'){
    let f=sat(s.timer/3.8);head.set(0,2.25+130*f*f,3.1+166*f*f);pitch=-.63*smooth(f*1.7);yaw=roll=0
   }
  }else if(!sky){
   this.store.root.visible=secure(s)&&!s.siege;this.tower.root.visible=!s.siege;this.store.spin.rotation.y=t;this.tower.spin.rotation.y=t*.8
   this.tower.signal.color.set(isAllied(s)?cyan:orange)
   this.box.visible=s.cache>0;this.box.rotation.y=t*.55;this.box.position.y=.77+Math.sin(t*2.9)*.11
   if(!walking){
    head.set(0,2.25,3.1);yaw=0;pitch=.01;roll=0
    if(seated){yaw=p.pan||0;pitch=p.lean||0}
    if(boarding){
     let f=smooth(1-s.timer/1.65)
     head.lerpVectors(v(p.x,p.y,p.z),head,f);head.y+=Math.sin(f*Math.PI)*2.4
     yaw=Math.atan2(p.x,p.z-4)*(1-f);pitch=-.3*Math.sin(f*Math.PI);deck=f>.87
    }else if(s.phase==='launch'){
     let f=sat(1-s.timer/3.3)
     head.y+=f*f*140;head.z-=f*f*f*65;pitch=smooth(f*1.46)*1.12
    }else if(s.phase==='land'){
     let f=sat(s.timer/4.2)
     head.y+=f*f*95;head.z+=f*f*68;pitch=-smooth(f*2)*.83
    }
   }
  }
  for(let o of this.pool.values())o.visible=false
  if(s.droid&&!p.evil&&(walking||s.phase==='orbit'&&p.hp<hullMax(s)&&t-p.hurt>2.4)){
   const bot=this.item('service',serviceDroid)
   if(sky){
    bot.position.set(-1.7,.66+.15*Math.sin(4*t),-2.94).applyMatrix4(cam.matrixWorld)
    bot.quaternion.copy(cam.quaternion)
   }else{
    bot.position.set(-5.65+.43*Math.cos(t),2.48+.22*Math.sin(t*3),6.65+.76*Math.sin(t))
    bot.lookAt(cam.position)
   }
   bot.rotateZ(.08*Math.sin(t*4))
  }
  if(!deck&&!sky){
   let ship=this.item('player'+s.ship,()=>fighter(s.ship))
   ship.position.set(0,.08,4);ship.userData.animate(t,0,boarding?smooth((1.65-s.timer)*1.75):0,1,s.gunner)
   for(let side of [-1,1])this.spark('after'+side,v(side*1.83,1.7,8.84),3.45,0x38cfff,.77)
  }
  // Felt impacts: a decaying trauma value from nearby events, and a weapon spring. Aim is never moved.
  if(this.shot!==p.shot){if(this.shot!==undefined&&t-p.shot<.1&&t>=p.shot&&walking)this.kick=Math.min(1.4,this.kick+([.34,.5,1,.22,1.15][p.gun]??.34));this.shot=p.shot}
  this.kick*=Math.exp(-dt*11);if(this.kick<.002)this.kick=0
  let jolt=0
  if(walking&&shake)for(const e of s.events){
   const age=t-e.at;if(age>.8||age<0)continue
   const w=e.kind==='stomp'?1.5:e.kind==='burst'?(e.power||.4)*.5:e.kind==='kill'&&e.big?1.6:e.kind==='overdrive'&&e.source===p.id?.8:0
   if(w)jolt+=w*Math.exp(-5.5*age)*Math.min(1,11/(Math.hypot(p.x-(e.x??p.x),p.z-(e.z??p.z))+4))
  }
  this.trauma=Math.min(1,jolt+damage*.35*shake)
  const dash=sat(((p.dashUntil??-1)-t)/.2)
  const fov=typeof cinema==='function'?51:warp?93:zoom&&walking?44:zoom&&sky?50:air?70+moving*4+sat((moving-1)/.65)*9:70+(walking?(dash>0?11:0)+(p.overUntil>t?4:0):0)+(sky?Math.min(9,moving*4):0)
  cam.fov+=(fov-cam.fov)*Math.min(1,dt*12);cam.updateProjectionMatrix()
  cam.position.copy(head)
  if(walking&&(s.colony||s.siege)&&shake)for(const e of s.events){
   if(e.kind!=='burst'||t-e.at>.65)continue
   const power=.1*Math.exp(-6*(t-e.at))*Math.min(1.4,17/(Math.hypot(p.x-e.x,p.z-e.z)+2))
   cam.position.x+=power*Math.cos(55*t);cam.position.y+=power*Math.sin(72*t)
  }
  // The camera centre must be the same ray used by the weapons.
  cam.rotation.set(pitch,yaw,roll*(shake ? (zoom ? .34 : 1) : .18)+shake*damage*.018+this.trauma*this.trauma*.05*Math.sin(t*43),'YXZ')
  this.eye.rotation.set(seated?pitch*.16:0,seated?yaw*.21:0,0,'YXZ')
  if(chase)follow(this,s,p,cam)
  cam.updateMatrixWorld();this.env.update(t,dt,cam,warp);this.env.damage?.(s)
  if(s.colony){
   if(!space(s)){
    this.tower.root.visible=false
    settlement(this,s);barrages(this,s,p)
   }
   storm(this,s,p,sky,air)
  }
  if(s.siege){
   const stage=theatre(s)
   storm(this,stage,p,sky,air);barrages(this,stage,p);siegeArt(this,s,p)
   this.env.twilight?.(.5+.12*Math.sin(s.siege.wave*2.1),0)
  }
  canopy(this,s,sky&&!chase&&!cinema)
  missionArt(this,s,p,barrel)
  if(typeof cinema==='function')cinema(this)
  if((air||sky)&&moving>1.05&&shake){
   for(let j=0;j<23;j++){
    const a=j*17.371,dist=-(t*75+j*17.13)%44,rad=5+.15*j
    let line=this.item("stream"+j,()=>new T.Mesh(new T.CylinderGeometry(.01,.012,1,3),new T.MeshBasicMaterial({color:0x9fe6ff,transparent:true,opacity:.4,depthWrite:false})))
    let from=v(rad*Math.sin(a),rad*Math.cos(a),dist).applyMatrix4(cam.matrixWorld),to=v(rad*Math.sin(a),rad*Math.cos(a),dist-4).applyMatrix4(cam.matrixWorld);barrel(from,to,line,.86)
   }
  }
  if(!cinema&&!s.match&&!s.colony&&s.phase==='orbit'&&s.cleared[s.world]&&!s.operation){
   for(let i=0;i<3;i++){
    let ring=this.item('entry'+i,()=>new T.Mesh(new T.TorusGeometry(22,.28,7,64,5.55),lit(cyan)))
    ring.position.set(entry.x,entry.y,entry.z-i*7);ring.rotation.z=t*.41+i*2
   }
  }
  let held=deck?'c'+s.ship:'w'+p.gun
  if(held!==this.weapon){
   this.weapon=held;if(this.model)this.hands.remove(this.model)
   this.model=deck?cockpit(s.ship):weapon(p.gun);this.hands.add(this.model)
  }
  const obj=this.model;obj.visible=!cinema&&!chase&&(deck||walking)
  if(deck){
   obj.userData.animate(t,moving,p.hp/hullMax(s),this.radar?.contacts);obj.position.y=-.006*shake*recoil+shake*damage*Math.sin(t*57)*.008
  }else{
   let slash=p.gun===1?Math.sin(Math.PI*sat((t-p.shot)/.395)):0
   const kick=this.kick
   obj.rotation.set(recoil*.05+kick*.1+slash*.18,slash*.53+kick*.018*Math.sin(p.shot*91),slash*1.14+kick*.03*Math.sin(p.shot*53))
   obj.position.set(Math.sin(step)*moving*.014*shake-slash*.18,-.006+Math.sin(t*2)*.004+Math.cos(step*1.4)*.009*moving*shake+kick*.012,recoil*.03+kick*.07)
   if(p.gun===4){
    obj.position.z-=.146;obj.position.x+=.041;obj.position.y-=.056
    const f=sat((t-p.shot)*2.1)
    obj.rotation.x+=.15*(1-f)**3-.11*Math.sin(3.14*f)
    obj.rotation.z-=.13*Math.sin(3.14*f);obj.position.z+=.09*(1-f)**3
   }
   // Keep the weapon low and compact so the fight stays visible.
   obj.position.z-=.13;obj.position.y-=.045;obj.position.x+=.05
   if(cam.aspect<1)obj.position.x-=.14
  }
  this.flare.visible=walking&&!cinema&&recoil>.45&&p.gun!==1
  if(this.flare.visible){
   const node=obj.getObjectByName('muzzle')
   if(node){node.updateWorldMatrix(true,false);node.getWorldPosition(this.flare.position)}
   const k=(recoil-.45)/.55;this.flare.scale.setScalar((p.gun===2||p.gun===4?.62:.36)*(.6+.5*k));this.flare.material.rotation=p.shot*37
   this.flare.material.color.set(p.gun===2||p.gun===4?0xff9a3c:0x7feaff).multiplyScalar(this.hot?4*k:1);this.flare.material.opacity=k
  }
  this.flash.color.set(p.gun===4?0xff8228:cyan)
  this.flash.intensity=walking?(p.gun===1?.38:recoil*(p.gun===4?1.74:.92)):0
  for(let a of [...s.bots,...s.pilots]){
   if(a.siege||p.id===a.id||a.dead||a.part||(!sky&&!walking))continue
   if(a.under!==p.under&&!!a.under!==!!p.under)continue
   if(air&&s.colony&&a.ai&&a.role!=='transport'){
    const trooper=this.item('ground'+a.id%31,()=>groundActor(a))
    trooper.position.set(a.x,0,a.z);trooper.rotation.y=a.yaw;trooper.userData.animate(t,a.moving||0,0);continue
   }
   let type=a.ai?(a.type??(a.seed%3)):s.ship
   let actor=this.item('actor'+sky+(a.id%24)+'-'+type+'-'+a.evil+'-'+(a.role||'')+(a.local??''),()=>sky?fighter(type,a.evil):groundActor(a))
   actor.scale.setScalar(a.leader?3.1:1)
   actor.position.set(a.x,sky?a.y-(a.leader?4.65:1.5):a.y-(a.role==='walker'?2.12:a.ai?1.3:1.7),a.z)
   actor.rotation.set(sky?a.pitch:0,a.yaw,sky?(a.roll||Math.sin(t+a.id)*.18):0,'YXZ')
   if(sky){
    const crew=s.gunner&&!a.evil&&!a.ai
    const tail=crew&&[...s.bots,...s.pilots].find(b=>b.id===a.gunnerId)
    const dir=tail?v(tail.x-a.x,tail.y-a.y,tail.z-a.z).applyQuaternion(actor.quaternion.clone().invert()):null
    actor.userData.animate(t,.76,0,0,crew,dir)
   }
   else actor.userData.animate(t,a.moving||0,sat(1-(t-a.shot)*7))
   if(sky){
    let jet=v(0,1.68,5.9).multiplyScalar(actor.scale.x).applyQuaternion(actor.quaternion).add(actor.position)
    this.spark('thrust'+(a.id%24),jet,(a.leader?23:8)+Math.sin(t*22)*.7,a.evil?red:cyan,.72)
   }else if(t-a.shot<.16)this.spark('muzzle'+(a.id%24),v(a.x,a.y,a.z),1.85,red,1)
   if(t-a.hurt<.14)this.spark('impact'+(a.id%24),v(a.x,a.y,a.z),sky?9:2.5,orange,.9)
  }
  for(let m of s.bolts){
   let col=m.evil?red:cyan,o=this.item('bolt'+m.id%55,()=>new T.Mesh(new T.CylinderGeometry(1,1,1,5),lit(col)))
   o.material.color.set(col);if(this.hot)o.material.color.multiplyScalar(3);let pos=v(m.x,m.y,m.z)
   barrel(pos,pos.clone().addScaledVector(v(m.vx,m.vy,m.vz),sky?-.08:-.042),o,sky?.13:.041)
   this.spark('b'+m.id%55,pos,sky?3:.66,col)
  }
  if(sky)rockets(this,s,barrel)
  s.events.forEach(e=>{
   let age=t-e.at,key=e.id%22
   if(e.kind==='gate'){
    for(let j=0;j<16;j++){let a=j*2.4,r=34+age*12;this.spark('gate'+j,v(e.x+r*Math.sin(a),e.y+r*Math.cos(a),e.z),13,0xffaf37,1-age)}
   }else if(e.kind==='burst'){
    explosion(this,e,age,s.phase==='orbit')
   }else if(e.kind==='gunner'&&age<.16){
    const a=v(e.start.x,e.start.y+1.2,e.start.z),b=v(e.end.x,e.end.y,e.end.z)
    const tracer=this.item('pip'+key,()=>new T.Mesh(new T.CylinderGeometry(1,1,1,5),lit(0xffc268)))
    barrel(a,b,tracer,.075*(1-age/.16));this.spark('tailHit'+key,b,9,0xffbd55,1-age/.16)
   }else if(e.kind==='ray'&&age<.1){
    let end=v(e.end.x,e.end.y,e.end.z),a=v(e.start.x,e.start.y,e.start.z)
    if(e.source===p.id){
     if(chase){
      const own=this.pool.get('tailCam'+s.ship+p.evil)
      a.set(e.id%2?-2.9:2.9,1.56,-3.5).applyQuaternion(own.quaternion).add(own.position)
     }else if(sky)a.set(e.id%2?-1.3:1.3,-.52,-1.65).applyMatrix4(cam.matrixWorld)
     else {let muzzle=obj.getObjectByName('muzzle');if(muzzle)muzzle.getWorldPosition(a).applyMatrix4(cam.matrixWorld)}
    }
    let col=e.evil?red:e.g===2?orange:cyan
    const line=this.item('beam'+key,()=>new T.Mesh(new T.CylinderGeometry(1,1,1,5),lit(col)))
    line.material.color.set(col);if(this.hot)line.material.color.multiplyScalar(3.4)
    barrel(a,end,line,(sky?.062:.012)*(.25+.75*(1-age*10)))
    this.spark('strike'+key,end,sky?8:2,col,1-age*10)
   }
  })
  if(walking&&!cinema){combatFx(this,s,p)}
  if(this.burst){
   // One roaming light sells muzzle flashes and explosions on nearby surfaces.
   const e=s.events.filter(a=>a.kind==='burst'&&a.power&&t-a.at<.7).pop(),flash=recoil>.35&&p.gun!==1
   if(e){this.burst.color.set(0xff8a3a);this.burst.position.set(e.x,(e.y||0)+2.2,e.z);this.burst.distance=34;this.burst.intensity=420*e.power/3*Math.exp(-6*(t-e.at))}
   else if(flash&&walking){this.burst.color.set(p.gun===2||p.gun===4?0xffa04a:0x7fe6ff);this.muzzlePoint(this.burst.position);this.burst.distance=15;this.burst.intensity=26*recoil}
   else this.burst.intensity=0
  }
  this.fx?.update(t,dt,cam)
  if(walking&&(s.colony||s.siege))apron(this,s.siege?theatre(s):s,p)
  const night=this.env.night?.()??0
  weather.wet.value+=((s.siege||s.colony&&s.colony.phase!=='peace'?.85:s.colony?.2:0)-weather.wet.value)*Math.min(1,dt*.8)
  const sun=sky&&!air?sunSpace:sunGround.set(-.72+.19*Math.sin(3*s.world),.27+.08*Math.sin(s.world),-1).normalize()
  if(this.post&&this.settings.quality>0)this.post.render({scene:this.scene,camera:cam,hands:this.hands,handsCamera:this.eye,time:t,world:s.world,sky,night,sunDirection:sun,sunColor:sunTint.set(0xffc27a).multiplyScalar(1-.75*night),
   hurt:damage,boost:(air||sky)&&moving>1.05?sat((moving-1)/.65):walking&&p.dashUntil>t?.55:0,flash:0,focus:walking&&!p.dead?sat(1-p.hp/((p.vital||100)*.35)):0,motion:!!this.settings.motion})
  else{this.r.setRenderTarget(null);this.r.clear();this.r.render(this.scene,cam);this.r.clearDepth();this.r.render(this.hands,this.eye)}
 }
 project(x,y,z){
  let p=v(x,y,z).applyMatrix4(this.cam.matrixWorldInverse),back=p.z>0
  p.z=-Math.max(.08,Math.abs(p.z));p.applyMatrix4(this.cam.projectionMatrix)
  if(back&&Math.abs(p.x)+Math.abs(p.y)<.01)p.x=1
  let f=Math.max(1,Math.abs(p.x)/.89,Math.abs(p.y)/.69)
  if(back)f=Math.max(.001,Math.abs(p.x)/.89,Math.abs(p.y)/.69)
  return {x:50+50*p.x/f,y:50-50*p.y/f,off:back||f>1,angle:Math.atan2(-p.y,p.x)}
 }
}
