import assert from 'node:assert/strict'
import {fresh,step,action} from './ops.mjs'
import {bestRoute,routeTo} from './access.mjs'
import {blocked,floor,sight} from './fields.mjs'
const run=(g,n,c={})=>{for(let j=0;j<n;j++)step(g,1/60,[c,{}])}
for(const m of [0,1,2]){
 const g=fresh(m);g.time=1
 const a=g.players[0]
 assert.equal(g.roofs.filter(r=>r.crane).length,m===1?4:0)
 let approaches=0
 for(const [n,r] of g.roofs.entries()){
  if(!r.tower&&!r.crane)continue
  for(let dx=-13;dx<=13;dx+=.5)for(let dz=-11;dz<=11;dz+=.5){
   const x=r.x+dx,z=r.z+dz
   if(blocked(g,x,z)||Math.hypot(Math.max(0,Math.abs(dx)-(r.crane?1.5:7)),Math.max(0,Math.abs(dz)-(r.crane?2:5.35)))>6)continue
   Object.assign(a,{x,z,y:floor(x,z,m),gun:0})
   const approach=routeTo(g,a,n),prompt=action(g,a)
   assert(approach&&prompt.route&&prompt.route.gap<=approach.gap,JSON.stringify({m,n,x,z}))
   if(r.crane&&!g.roofs[prompt.roof].building)assert.equal(prompt.roof,n)
   approaches++
  }
  const points=r.crane?[[0,7],[0,-7],[3,0],[-3,0]]:[[0,0],[-10,0],[10,0],[0,9],[0,-9]]
  for(const [dx,dz] of points){
   Object.assign(a,{x:r.x+dx,z:r.z+dz,y:0,gun:0,prone:true})
   assert(!blocked(g,a.x,a.z))
   run(g,1,{use:true,yaw:1.77,pitch:-1})
   assert(a.climb&&!a.prone);run(g,99)
   assert.equal(a.roof,n);assert.equal(a.y,r.h)
   run(g,50,{m:1,yaw:0});assert(Math.abs(a.z-r.z)<(r.crane?3.2:5))
   run(g,1,{use:true});run(g,99);assert.equal(a.roof,-1);assert(!blocked(g,a.x,a.z))
  }
  if(r.crane){
   const at={x:r.x+2.85,z:r.z},outside={x:r.x+14,z:r.z}
   assert(sight(g,at,outside,r.h+1.63,r.h+1.63))
   assert(!sight(g,at,outside,r.h+.7,r.h+.7))
  }
 }
 const r=g.roofs[2]
 Object.assign(a,{x:r.x,z:r.z+16,y:0,gun:0})
 assert(!bestRoute(g,a))
 a.gun=1;a.cool=16
 run(g,1,{skill:true});assert(a.climb?.rope)
 run(g,61);assert.equal(a.roof,2);assert(a.cool>14)
 run(g,1,{skill:true});run(g,61);assert.equal(a.roof,-1)
 Object.assign(a,{x:r.x,z:r.z,y:0})
 assert(!bestRoute(g,a))
 console.log('Map',m+1,approaches,'approach points, one-tap ascent and descent, deck limits and Lynx cooldown passed')
}
