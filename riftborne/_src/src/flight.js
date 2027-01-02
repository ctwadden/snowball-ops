// Flight coordinates are metres, +Y up. The mesh and the terrain follower use the same field.
const {abs,sin,cos,max,min,hypot,PI}=Math
const clamp=(v,a,b)=>max(a,min(b,v))
export const airScene=s=>['lift','air','climb','descent','approach'].includes(s.phase)
export const flightMode=s=>s.phase==='air'||s.phase==='orbit'
export const routes=['Glacier Sound','Sunken Mesa','Mirror Pass','Orchid Narrows','Caldera Run','Golden Causeway']
export function altitude(x,z,i){
 const d=hypot(x,z)
 if(d<87)return 0
 const u=x*.0027+2.61*i,v=z*.0032-1.75*i
 const river=abs(x-220*sin(z*.0034+i*.6)-145*sin(.005*z))
 const ridge=abs(.56*sin(u*1.83+v*.38)+.29*cos(v*2.6-u*.75)+.15*sin(u*5.6+sin(v*4.)))
 const detail=13*sin(13*u+7*v)+7*sin(26*v+u*4)+4*cos(48*u-8*v)
 let f=(.5+.28*sin(u*1.8+sin(v*2))+.22*cos(v*1.9-u*.87))
 let height=26+(1-ridge)**2*(55+200*f)+detail+25*cos(v+u)
 if(i===1)height=13+Math.floor((height+8)/28)*24+.12*detail
 if(i===2)height=height*1.22+sin(11*u)*11
 if(i===3)height=height*.67+17*sin(v*3)
 if(i===4)height=height*1.05+24*Math.sin(3*v-2*u)
 const cut=clamp((river-76)/290,0,1)
 let h=height*(.09+.91*cut*cut*(3-2*cut))-18
 const harbor=clamp((d-87)/155,0,1)
 const runway=clamp((abs(x)-72)/150,0,1)+clamp((abs(z+231)-180)/190,0,1)
 return h*harbor*harbor*(3-2*harbor)*min(1,runway)
}
export function safeY(x,z,i){
 const r=hypot(x,z)
 return max(r<114?28:16,altitude(x,z,i)+24)
}
export function freshRoutes(){
 return Array.from({length:6},()=>({next:0,laps:0,seconds:0,best:0,ambush:false}))
}
const cache=[]
export function course(i){
 if(cache[i])return cache[i]
 const coords=[[0,-300],[80,-800],[480,-1280],[1160,-1310],[1610,-700],[1370,-10],[980,480],[210,870],[-610,920],[-1140,510],[-1000,-175],[-540,-400]]
 const turn=(i%2?-1:1),change=i*.096
 const gates=coords.map(([x,z],j)=>{
  const a=j===0?0:change*min(1,j*.35)
  let px=(x*cos(a)-z*sin(a))*turn,pz=x*sin(a)+z*cos(a),height=0
  for(let m of [-52,-26,0,26,52])for(let n of [-52,-26,0,26,52])height=max(height,safeY(px+m,pz+n,i))
  return {x:px,z:pz,y:max(67,height+30+(j%3)*11),radius:38}
 })
 gates.forEach((g,j)=>{const prev=gates[j-1]||{x:0,z:0};g.angle=Math.atan2(prev.x-g.x,prev.z-g.z)})
 cache[i]=gates;return gates
}
export function nextGate(s){return course(s.world)[s.routes[s.world].next]}
export function placeInAir(s,p){
 Object.assign(p,{x:p.id*19,y:70+p.id*5,z:p.evil?-410:-58,yaw:p.evil?Math.PI:0,pitch:-.02,roll:0,bank:0,throttle:.61,vy:0,vz:p.evil?48:-52,vx:0,moving:.8,assist:0,thrust:.7})
}
// The view is pilot-controlled. Thrust and inertia move the fighter independently.
// Use exponential damping to keep braking and roll consistent at different frame rates.
function power(p,k,enabled,dt,drain){
 if(!k.boost||p.boost>.3)p.spooling=false
 if(p.boost<=.025)p.spooling=true
 const on=k.boost&&!k.brake&&enabled&&!p.spooling&&!p.boostCut
 p.boost=clamp(p.boost+dt*(on?-drain:.16),0,1)
 return on
}
// Throttle is a set point. Releasing the input holds it until the next adjustment.
export function throttle(p,k,dt){
 let t=p.throttle||0
 const axis=k.forward||0
 if(!k.boost)p.boostCut=false
 if(axis<-.04||k.brake)p.boostCut=true
 if(Number.isFinite(k.preset))t=clamp(k.preset,0,1)
 if(k.nudge)t+=k.nudge
 delete k.preset;k.nudge=0
 const inBand=t>=.4&&t<=.6
 if(abs(axis)>.04)t+=axis*dt*(inBand?.59:1.24)*(axis<0?1.3:1)
 p.throttle=k.brake?0:clamp(t,0,1)
 p.agility=clamp(1-abs(p.throttle-.5)*4,0,1)
}
function bank(p,k,angle,dt){
 const amount=clamp(angle/dt*.196-.21*(k.strafe||0)+.67*(k.roll||0),-.66,.66)
 p.roll+=(amount-p.roll)*(1-Math.exp(-dt*(amount?6:8)))
}
function thrust(p,k,forward,side,up,dt,air){
 const dx=-sin(p.yaw)*cos(p.pitch)*forward+cos(p.yaw)*side
 const dz=-cos(p.yaw)*cos(p.pitch)*forward-sin(p.yaw)*side
 const dy=sin(p.pitch)*forward+up
 const decel=k.brake?9:!forward&&!side&&!up?3.4:
  (p.vx*dx+p.vy*dy+p.vz*dz<0?6.2:air?4.1:4.8)
 const f=1-Math.exp(-dt*(decel+(p.agility||0)*2.8))
 p.vx+=(dx-p.vx)*f;p.vz+=(dz-p.vz)*f;p.vy+=(dy-p.vy)*f
 p.x+=p.vx*dt;p.z+=p.vz*dt
 p.reverse=forward<-.05;p.braking=!!k.brake
}
export function moveSpace(s,p,k,dt,angle){
 const side=k.brake?0:k.strafe||0,up=k.brake?0:k.up||0
 const fw=p.throttle
 const fast=power(p,k,true,dt,.29)
 p.thrust=fast?2.2:fw
 const speed=(39+6*s.drive)/max(1,hypot(side,fw,up))
 bank(p,k,angle,dt)
 thrust(p,k,p.thrust*speed,side*speed,up*speed,dt,false)
 p.y+=p.vy*dt
 const r=hypot(p.x,p.y,p.z)
 if(r>310){
  // Deflect outward movement while retaining tangent speed at the patrol boundary.
  const out=max(0,(p.vx*p.x+p.vy*p.y+p.vz*p.z)/(r*r))
  p.vx-=out*p.x;p.vy-=out*p.y;p.vz-=out*p.z
  p.x*=310/r;p.y*=310/r;p.z*=310/r
 }
 p.moving=clamp(hypot(p.vx,p.vy,p.vz)/40,0,1.6)
}
export function moveAir(s,p,k,dt,turnChange){
 const side=k.strafe||0,up=k.up||0
 const r=hypot(p.x,p.z)
 p.assist=r>2160?2:0
 p.pitch=clamp(p.pitch,-1.08,1.12)
 const cruise=86+s.drive*12
 const boost=power(p,k,true,dt,.244)
 p.thrust=boost?1.65:p.throttle
 bank(p,k,turnChange,dt)
 thrust(p,k,cruise*p.thrust,k.brake?0:side*42,k.brake?0:up*62,dt,true)
 const limit=hypot(p.x,p.z)
 if(limit>2160){
  const out=max(0,(p.vx*p.x+p.vz*p.z)/(limit*limit))*clamp((limit-2160)/200,0,1)
  p.vx-=p.x*out;p.vz-=p.z*out
  if(limit>2480){p.x*=2480/limit;p.z*=2480/limit}
 }
 const floor=safeY(p.x,p.z,s.world)
 const ahead=max(floor,safeY(p.x+p.vx*.51,p.z+p.vz*.51,s.world),safeY(p.x+p.vx*1.04,p.z+p.vz*1.04,s.world)-16)
 if(p.y+min(0,p.vy)*.7<ahead){
  p.vy=max(p.vy,clamp((ahead+4-p.y)*2.6,0,128))
  p.assist=p.assist||1
 }
 p.y=clamp(p.y+p.vy*dt,floor,650)
 if(p.y>=650)p.vy=min(p.vy,0)
 p.moving=clamp(hypot(p.vx,p.vy,p.vz)/cruise,0,1.65)
}
export function startAir(s){
 s.grace=2
 for(let p of s.pilots)placeInAir(s,p)
 s.routes[s.world].ambush=false
}
export function gateCheck(s,announce,dt){
 const route=s.routes[s.world],list=course(s.world),g=list[route.next]
 if(route.next>0)route.seconds+=dt
 const crew=s.pilots.filter(p=>!p.dead&&!p.evil)
 // Score inside the aperture, keeping the rim visible until the cockpit reaches it.
 const pilot=crew.find(p=>{
  const x=p.x-g.x,z=p.z-g.z,along=x*sin(g.angle)+z*cos(g.angle)
  return abs(along)<3.5&&hypot(x*cos(g.angle)-z*sin(g.angle),p.y-g.y)<g.radius
 })
 if(!pilot)return
 const gain=route.laps?30:70
 s.credits+=gain
 route.next++
 pilot.boost=1
 s.events.push({kind:'gate',at:s.time,id:++s.uid,source:pilot.id,x:g.x,y:g.y,z:g.z})
 if(route.next===list.length){
  route.best=route.best?min(route.best,route.seconds):route.seconds
  route.next=0;route.laps++;s.credits+=420
  announce(s,routes[s.world]+'  /  '+route.seconds.toFixed(1)+' s  ·  +'+(420+gain)+' CR')
  route.seconds=0;route.ambush=false
 }else announce(s,'Gate '+route.next+' / '+list.length+'   ·   +'+gain+' CR   ·   Boost recharged')
 if(route.next===3&&!route.ambush&&!s.bots.some(b=>b.evil)){
  route.ambush=true
  const ahead=list[route.next]
  for(let i=0;i<2;i++){
   let x=pilot.x+(ahead.x-pilot.x)*.48+(i?44:-44),z=pilot.z+(ahead.z-pilot.z)*.48
   s.bots.push({id:++s.uid,evil:true,ai:true,x,y:max(safeY(x,z,s.world)+20,g.y+i*13),z,hp:110,max:110,seed:i+1,yaw:0,pitch:0,shot:-100,hurt:-100,cool:3+i,patrol:true})
  }
  announce(s,'Two Veyr scouts inbound   ·   Evade or engage')
 }
}
