import {drag as snowDrag} from './alpine.mjs'
import {landingZone} from './operations.mjs'
import {terrain,blocked,clamp,nearby} from './world.mjs'
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function drive(g,p,v,c,dt){
 const air=v.type==='heli',sled=v.type==='sled'
 const brake=c.low&&!air,boost=c.run&&sled
 const speed=air?56:(sled?(boost?46:37):18)*snowDrag(g,p)
 if(air&&v.parked){
  Object.assign(v,{vx:0,vz:0,vy:0,tilt:0,bank:0});p.y=v.y=terrain(v.x,v.z)
  return
 }
 const m=v.landing?0:c.m||0,s=v.landing?0:c.s||0,r=Math.hypot(m,s),throttle=Math.min(1,r)
 let vx=v.vx||0,vz=v.vz||0,vy=v.vy||0
 const u=Math.sin(p.yaw),t=Math.cos(p.yaw)
 const x=p.x,z=p.z,y=terrain(x,z)
 const airborne=!air&&p.y>y+.22
 const gx=(terrain(x+1,z)-terrain(x-1,z))*.5,gz=(terrain(x,z+1)-terrain(x,z-1))*.5
 const onIce=sled&&Math.hypot(x,z-277)<80
 if(throttle>.03&&!brake){
  const dx=(m*u+s*t)*speed*throttle/r-vx,dz=(s*u-m*t)*speed*throttle/r-vz
  const accel=(air?27:sled?boost?31:23:12)*(onIce?.64:1)*(airborne?.09:1)
  const f=Math.min(1,accel*dt/Math.max(.001,Math.hypot(dx,dz)))
  vx+=dx*f;vz+=dz*f
 }else{
  const drag=v.landing?5:air?1.5:airborne?.06:brake?4.2:sled?onIce?.39:.92:1.75
  const f=Math.exp(-drag*dt)
  vx*=f;vz*=f
 }
 if(sled&&!airborne&&!brake&&(throttle||Math.hypot(vx,vz)>1)){
  vx-=gx*dt*10;vz-=gz*dt*10
 }
 if(Math.hypot(vx,vz)<.36&&!throttle)vx=vz=0
 const clear=(a,b)=>air||!blocked(g.w,a,Math.max(p.y,terrain(a,b)),b,sled?.88:1.5,sled?1.65:2.6)
 const nx=clamp(x+vx*dt,-395,395),nz=clamp(z+vz*dt,-395,395)
 if(clear(nx,z))p.x=nx;else vx*=-.18
 if(clear(p.x,nz))p.z=nz;else vz*=-.18
 if(Math.abs(p.x)>=395)vx*=.2
 if(Math.abs(p.z)>=395)vz*=.2
 const floor=terrain(p.x,p.z)
 if(air){
  if(v.landing&&!landingZone(g,v,p.x,p.z)){v.blocked=true;v.landing=false;v.alt=18}
  if(v.landing){
   vy=-Math.min(9,Math.max(1.6,(p.y-floor)*1.8))
   p.y=Math.max(floor,p.y+vy*dt)
   if(p.y<=floor+.02){p.y=floor;v.landing=false;v.parked=true;v.alt=0;vx=vz=vy=0}
  }else{
  v.alt=clamp((v.alt??32)+dt*(c.jump?55:c.low?-19:0),12,65)
  const target=Math.max(floor+v.alt,...nearby(g.w,p.x,p.z).filter(o=>Math.abs(p.x-o.x)<o.w+6&&Math.abs(p.z-o.z)<o.d+6).map(o=>o.h+5))
  vy=clamp((target-p.y)*2,-14,18);p.y=Math.max(floor+2,p.y+vy*dt)
  }
 }else if(sled){
  vy=clamp(vy-23*dt,-35,11)
  let py=p.y+vy*dt
  if(py<=floor+.05){vy=clamp((floor-p.y)/dt,-22,10);py=floor}
  p.y=py
 }else p.y=floor
 const run=Math.hypot(vx,vz),heading=run>1.6&&!air?Math.atan2(vx,-vz):air?p.yaw:v.yaw
 const turn=wrap(heading-v.yaw)
 v.yaw+=turn*Math.min(1,dt*(sled?6:3))
 const pitch=air?-m*.1:Math.atan(gx*Math.sin(v.yaw)-gz*Math.cos(v.yaw))
 v.tilt=((v.tilt||0)*.8+.2*clamp(airborne?vy*.035:pitch,-.54,.54))
 v.bank=(v.bank||0)*.83+.17*clamp(air?-.17*s:-turn*run*.033,-.39,.39)
 Object.assign(v,{x:p.x,y:p.y,z:p.z,vx,vz,vy})
}
