import assert from 'node:assert/strict'
import {fresh,step,action,maxHP,arsenal} from './ops.mjs'
import {dist,sight} from './fields.mjs'
import {orders,insideFire,firePath,lengthOf} from './routes.mjs'
import {squadState} from './support.mjs'
let seed=18
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const game=(m,guns=[0,0])=>Object.assign(fresh(m,guns),{time:2,long:true})
const run=(g,n=1,c={},d={})=>{for(let j=0;j<n;j++)step(g,1/60,[c,d])}
function walk(g,x,z){
 const a=g.players[0],p={x,z}
 for(let n=0;n<180&&dist(a,p)>.15;n++)run(g,1,{yaw:Math.atan2(x-a.x,a.z-z),m:1})
 assert(dist(a,p)<.2,JSON.stringify({x,z,actual:[a.x,a.y,a.z]}))
}
for(let m=0;m<3;m++){
 for(const [pose,y] of [[{},1.7],[{low:true},.84],[{prone:true},.48]]){
  const g=game(m,[1,0]),[a,b]=g.players
  Object.assign(b,{z:a.z-12,armour:7,...pose})
  run(g,1,{touch:true,zoom:true,fire:true,pitch:Math.atan2(y-1.63,12)},pose)
  assert(b.dead&&g.events.some(e=>e.head)&&a.score===1)
 }
 for(let k of [0,1,2,8,9]){
  const g=game(m),[a,b]=g.players
  if(k>3){a.special=true;a.rare=k}else a.gun=k
  b.z=a.z-8
  run(g,1,{zoom:true,pitch:-.07,fire:true})
  assert.equal(b.hp,maxHP-arsenal[k].power)
  run(g,770);assert.equal(b.hp,maxHP-arsenal[k].power)
  run(g,70);assert(Math.abs(b.hp-(maxHP-arsenal[k].power+3))<.1)
 }
 {
  const g=game(m,[1,0]),[a,b]=g.players
  b.z=a.z-8;b.shield=1
  run(g,1,{fire:true,zoom:true});assert.equal(b.hp,maxHP)
  run(g,80);a.score=10;run(g,1,{fire:true,zoom:true});assert.equal(g.win,-1)
  run(g,370);b.z=a.z-8;b.x=a.x
  run(g,1,{fire:true,zoom:true});assert.equal(g.win,0)
  const t=game(m);t.hold=true;t.players[0].z=0
  run(t,5399);assert.equal(t.win,-1);run(t,2);assert.equal(t.win,0)
 }
 for(const h of game(m).halls){
  const g=game(m),a=g.players[0],{x,z}=h
  Object.assign(a,{x,z:z+8})
  const door=action(g,a).door
  run(g,1,{use:true});assert(g.doors[door].open)
  walk(g,x,z+4.35);run(g,1,{use:true});assert(!g.doors[door].open)
  walk(g,x+4,z+4.35);walk(g,x+4,z-4.35);assert.equal(a.y,4)
  walk(g,x,z-4.35);walk(g,x,z-2)
  const inner=action(g,a).door;assert.equal(g.doors[inner].base,4)
  assert(!sight(g,a,{x,z:z+2},5.6,5.6))
  run(g,1,{use:true});walk(g,x,z+2);run(g,1,{use:true});assert(!g.doors[inner].open)
  run(g,1,{use:true});walk(g,x,z-4.35)
  if(h.levels===3){
   walk(g,x-4,z-4.35);walk(g,x-4,z+4.35);assert.equal(a.y,8)
   walk(g,x,z+4.35);walk(g,x,z+2)
   const third=action(g,a).door;assert.equal(g.doors[third].base,8)
   run(g,1,{use:true});walk(g,x,z-2);run(g,1,{use:true})
   assert(!g.doors[third].open&&g.doors[inner].open)
   assert(sight(g,a,{x,z:z-8},9.6,9.6));assert(!sight(g,a,{x,z:z-8},8.75,8.75))
   run(g,1,{use:true});walk(g,x,z+4.35);walk(g,x-4,z+4.35);walk(g,x-4,z-4.35);assert.equal(a.y,4)
   walk(g,x,z-4.35)
  }
  walk(g,x+4,z-4.35);walk(g,x+4,z+4.35);assert.equal(a.y,0)
  walk(g,x,z+4.35);run(g,1,{use:true});walk(g,x,z+8)
  const rescue=game(m),patient=rescue.players[0]
  Object.assign(patient,{x,z:z+4,y:(h.levels-1)*4,hp:15,last:2})
  run(rescue,1,{drop:{x:x-6,z:z+9}})
  run(rescue,1,{directive:{x,z,job:'Medic'}})
  run(rescue,720)
  assert(rescue.squad[0].healing&&patient.hp>15,'Medic should reach the highest floor')
 }
 {
  const g=game(m),[a,b]=g.players
  const line=[{x:0,z:175},{x:0,z:193},{x:32,z:193},{x:32,z:140}]
  a.napalm=true;run(g,1,{burn:{x:0,z:175,line}})
  const s=g.fires[0];assert.equal(lengthOf(s.line),60)
  assert(insideFire(s,{x:0,z:182})&&insideFire(s,{x:27,z:193})&&!insideFire(s,{x:16,z:180}))
  assert.equal(firePath({x:1,z:2,line:[{x:1,z:NaN}]}).length,0)
  Object.assign(b,{x:24,z:193});run(g,160);assert(b.hp<maxHP)
 }
 {
  const g=game(m),[a,b]=g.players
  a.hp=50;a.last=g.time;run(g,1,{drop:{x:0,z:177}})
  assert(g.squad.every(q=>q.hp===110))
  for(const job of orders){
   run(g,1,{directive:{x:2,z:180,job}})
   if(job==="Medic")assert(g.squad[0].request>g.time);else assert(g.squad.every(q=>squadState(q).order===job))
  }
  run(g,540)
  assert(g.squad[0].healing&&a.hp>50,'Medic should reach player on open snow')
  run(g,300);assert.equal(a.hp,maxHP)
  run(g,1,{directive:{job:'Cover',x:4,z:191}})
  run(g,220);assert(g.squad.filter(q=>q.slot).every(q=>dist(q,{x:4,z:191})<7))
  run(g,1,{directive:{job:'Protect',x:0,z:0}});a.x=22;run(g,300)
  assert(g.squad.filter(q=>q.slot).every(q=>dist(q,a)<9))
  run(g,1,{directive:{job:'Attack',x:4,z:193}});run(g,90);assert(g.squad[1].x<19)
 }
 console.log('Sector',m+1,'Lynx headshots, torso damage, regeneration, full-length wins, stairs, upper doors, curved fire, medic and commands passed')
}
