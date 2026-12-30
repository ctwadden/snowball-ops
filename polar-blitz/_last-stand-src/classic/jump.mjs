import {blocked,dist,floor,clamp} from './fields.mjs'
import {hallAt} from './lodges.mjs'
export const extents=o=>[o.w??(o.crane?3.65:7.15),o.d??(o.crane?3.65:5.3)]
export const broken=(g,r)=>r?.hall!=null&&!g.halls[r.hall].hp||r?.hut!=null&&!g.huts[r.hut].hp
export function roofRoute(g,a,n,skill){
 const r=g.roofs[n],down=a.roof>=0
 if(broken(g,r)||down&&a.roof!==n)return null
 const u=a.x-r.x,v=a.z-r.z,hall=r.hall!=null
 const gap=Math.hypot(Math.max(0,Math.abs(u)-r.w),Math.max(0,Math.abs(v)-r.d))
 if(!down&&!gap){
  if(!hall||Math.abs(a.y-r.h+4.06)>.35||dist(a,r.hatch)>3.7)return null
  return {n,down:false,hatch:true,...r.hatch,tx:r.hatch.x,tz:r.hatch.z,rope:false,gap:0}
 }
 if(down&&hall&&dist(a,r.hatch)<2.1)return {n,down:true,hatch:true,...r.hatch,tx:a.x,tz:a.z,rope:false,gap:0}
 if(!down&&(gap>(skill?12:4)||Math.abs(a.y)>.5))return null
 const options=[]
 for(const s of [-1,1]){
  const x=clamp(u,1-r.w,r.w-1)+r.x,z=clamp(v,1-r.d,r.d-1)+r.z
  options.push({x:r.x+s*(r.w+1.25),z,tx:r.x+s*(r.w-1.12),tz:z},
   {x,z:r.z+s*(r.d+1.25),tx:x,tz:r.z+s*(r.d-1.12)})
 }
 for(const p of options.sort((p,q)=>dist(a,p)-dist(a,q))){
  if(blocked(g,p.x,p.z,.52))continue
  if(!down&&(dist(a,p)>gap+3||!clearLine(g,a,p)))continue
  return {...p,n,down,gap,rope:true}
 }
 return null
}
function clearLine(g,a,b){
 const steps=Math.ceil(dist(a,b)*3)
 for(let k=1;k<steps;k++)if(blocked(g,a.x+(b.x-a.x)*k/steps,a.z+(b.z-a.z)*k/steps,.38))return false
 return true
}
function windowExit(g,a){
 const h=hallAt(g,a)
 if(h&&Math.abs(a.y%4)<.05){
  const x=Math.abs(a.x-h.x),z=Math.abs(a.z-h.z)
  if(z>=3.05&&(x<1.65&&a.y>=4||x>2.55&&x<5.05))return [0,Math.sign(a.z-h.z),6-z]
 }
 for(const hut of g.huts){
  if(!hut.hp||Math.abs(a.y)>.2)continue
  const x=Math.abs(a.x-hut.x),z=Math.abs(a.z-hut.z)
  if(x>hut.w||z>hut.d)continue
  if(z>hut.d-2.4&&x>2.8&&x<hut.w-.8)return [0,Math.sign(a.z-hut.z),hut.d-z]
  if(x>hut.w-2.4&&z<1.6)return [Math.sign(a.x-hut.x),0,hut.w-x]
 }
}
export function exitVector(g,a,c={}){
 if(a.roof<0)return windowExit(g,a)
 const r=g.roofs[a.roof],[w,d]=extents(r)
 const yaw=a.yaw+Math.atan2(c.s||0,c.m||0),fx=Math.sin(yaw),fz=-Math.cos(yaw)
 const options=[]
 for(const s of [-1,1]){
  options.push([s,0,w-s*(a.x-r.x)],[0,s,d-s*(a.z-r.z)])
 }
 const rank=([x,z,gap])=>gap-(x*fx+z*fz)*1.55
 return options.filter(o=>o[2]<=3.35).sort((p,q)=>rank(p)-rank(q))[0]
}
export function startJump(g,a,c,log){
 if(a.dead||a.climb||a.ride>=0||a.mounted||a.freeze||a.leap||a.jumpAt>g.time)return
 const out=exitVector(g,a,c),r=g.roofs[a.roof]
 const jump={x:a.x,y:a.y,z:a.z,t:0,roof:a.roof}
 if(out){
  const [dx,dz,gap]=out
  const window=!r
  for(const extra of [3.1,2.15,1.2]){
   const x=a.x+dx*(gap+extra),z=a.z+dz*(gap+extra),y=floor(x,z,g.map)
   if(blocked(g,x,z,.57)||g.vehicles.some(v=>!v.respawn&&Math.abs(v.y-y)<3&&dist(v,{x,z})<2.2))continue
   const edge={x:a.x+dx*(gap+.77),z:a.z+dz*(gap+.77)}
   if(!clearLine(g,edge,{x,z}))continue
   if(r&&g.ceilings.some(o=>o.roof===a.roof&&o.k==='case'&&Math.abs(o.x-a.x-dx*gap*.5)<o.w+.32+Math.abs(dx*gap*.5)&&Math.abs(o.z-a.z-dz*gap*.5)<o.d+.32+Math.abs(dz*gap*.5)))continue
   Object.assign(jump,{window,edge,X:x,Y:y,Z:z,up:window?.32:.39,fall:Math.sqrt(2*Math.max(1,a.y+(window?1.15:1.38)-y)/22)})
   break
  }
  if(!jump.edge)return log(g,'message',a.i,{text:'Landing blocked · Try another edge'})
 }else{
  jump.hop=true
 }
 a.leap=jump;a.blend=a.camo=a.lean=0;a.prone=a.low=false
}
export function advanceJump(g,a,dt,move,c){
 const p=a.leap
 p.t+=dt
 if(p.hop){
  const u=Math.min(1,p.t/.56)
  a.y=p.y
  const m=c.m||0,s=c.s||0,v=dt*7/Math.max(1,Math.hypot(m,s))
  move(g,a,(Math.sin(a.yaw)*m+Math.cos(a.yaw)*s)*v,(-Math.cos(a.yaw)*m+Math.sin(a.yaw)*s)*v,.45)
  p.y=a.y;a.y+=3.6*u*(1-u)
  if(u>=1)a.leap=null
 }else{
  const u=Math.min(1,p.t/p.up),v=clamp((p.t-p.up)/p.fall,0,1)
  const peak=p.y+(p.window?1.14:1.42)
  a.x=p.x+(p.edge.x-p.x)*u+(p.X-p.edge.x)*v
  a.z=p.z+(p.edge.z-p.z)*u+(p.Z-p.edge.z)*v
  a.y=peak-(peak-p.y)*(1-u)**3-(peak-p.Y)*v*v
  a.low=p.window&&u<1
  if(u>=1)a.roof=-1
  if(v===1){a.leap=null;a.y=p.Y}
 }
 if(!a.leap){a.jumpAt=g.time+.18;a.low=false}
}
