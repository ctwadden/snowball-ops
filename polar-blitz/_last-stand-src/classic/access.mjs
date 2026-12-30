import {roofRoute} from './jump.mjs'
import {blocked,clamp,dist,sight,floor} from './fields.mjs'

// The HUD and host use the same approach and landing tests. No aim check.
export const structure=r=>r.crane?'crane':r.tower?'sniper tower':r.hall!=null?'watch house':r.hut!=null?'armory':'bunker'
export function routeTo(g,a,n,skill=false){
 const r=g.roofs[n]
 if(!r)return null
 if(r.building)return roofRoute(g,a,n,skill)
 const down=a.roof>=0,dx=a.x-r.x,dz=a.z-r.z
 const w=r.crane?1.5:7,d=r.crane?2:5.35
 const gap=Math.hypot(Math.max(0,Math.abs(dx)-w),Math.max(0,Math.abs(dz)-d))
 const range=(a.classId??a.gun)===1?12:6
 if(down?a.roof!==n:gap>range||(!r.crane&&!r.tower&&Math.abs(dx)<7&&Math.abs(dz)<5.32))return null
 const options=[]
 function point(x,z,tx,tz,ladder=false){
  const route={n,down,x:r.x+x,z:r.z+z,tx:r.x+tx,tz:r.z+tz,rope:skill||!ladder,gap}
  const length=dist(a,route)
  if(!down&&length>range+3)return
  route.cost=length-(ladder?2.5:0)
  options.push(route)
 }
 for(const s of [-1,1]){
  if(r.crane){
   // The hoist runs across the X axis. Approach the clear north or south face.
   point(0,s*4.4,0,s*2.45,true)
   const off=clamp(dx,-2.64,2.64)
   point(off,s*4.4,off,s*2.35)
  }else{
   if(r.tower||s===-r.j)point(s*8.2,0,s*5.65,0,true)
   if(!down||skill){
    for(const z of [clamp(dz,-3.5,3.5),0,-2.6,2.6])point(s*8.25,z,s*5.85,z)
    for(const x of [clamp(dx,-5.6,5.6),0,-3,3])point(x,s*6.45,x,s*3.6)
   }
  }
 }
 options.sort((a,b)=>a.cost-b.cost)
 for(const p of options){
  if(blocked(g,p.x,p.z,.48))continue
  if(!down&&!sight(g,a,p,a.y+1,floor(p.x,p.z,g.map)+1,.33))continue
  if(g.ceilings.some(o=>o.roof===n&&Math.abs(p.tx-o.x)<o.w+.46&&Math.abs(p.tz-o.z)<o.d+.46))continue
  return p
 }
 return null
}
export function bestRoute(g,a,skill=false){
 if(a.ride>=0||a.dead||a.climb||a.leap)return null
 if(a.roof>=0)return routeTo(g,a,a.roof,skill)
 let best=null
 for(let n=0;n<g.roofs.length;n++){
  if(dist(g.roofs[n],a)>22)continue
  const route=routeTo(g,a,n,skill)
  if(route&&(!best||route.gap<best.gap))best=route
 }
 return best
}
export function startClimb(a,p){
 if(!p)return false
 const r=p.rope
 a.climb={...p,elapsed:0,duration:r?.98:1.55,ox:a.x,oz:a.z,oy:a.y}
 a.low=a.prone=false;a.lean=0;a.aim=false;a.shield=0;a.blend=0
 return true
}
export function ascend(g,a,dt){
 const k=a.climb,r=g.roofs[k.n]
 k.elapsed+=dt
 const t=Math.min(1,k.elapsed/k.duration),u=k.down?1-t:t
 const mix=(a,b,v)=>a+(b-a)*clamp(v,0,1)
 const base=k.hatch?r.h-4.06:floor(k.x,k.z,g.map),approach=u/.24,over=(u-.79)/.21
 a.x=mix(mix(k.down?k.x:k.ox,k.x,approach),k.down?k.ox:k.tx,over)
 a.z=mix(mix(k.down?k.z:k.oz,k.z,approach),k.down?k.oz:k.tz,over)
 const lip=r.h+(k.rope?1.07:.15)
 a.y=mix(mix(mix(k.down?base:k.oy,base,approach),lip,(u-.24)/.55),r.h,over)
 if(t>=1){a.roof=k.down?-1:k.n;a.climb=null;a.y=k.down?base:r.h}
}
