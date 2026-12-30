import assert from 'node:assert/strict'
import {fresh,step,action,sheltered,concealed,nearest,eye} from './ops.mjs'
import {homeHeli} from './overwatch.mjs'
import {equipmentState,syncEquipment} from './outposts.mjs'
import {dist,bearing} from './fields.mjs'
import {hallAt} from './lodges.mjs'
const run=(g,n=1,c={},d={})=>{for(let j=0;j<n;j++)step(g,1/60,[c,d])}
for(let m=0;m<3;m++){
 const game=()=>Object.assign(fresh(m),{time:2})
 for(const dodge of [false,true]){
  const g=Object.assign(fresh(m,[1,0]),{time:2,walls:[],solid:[],ceilings:[],doors:[]}),[a,b]=g.players
  Object.assign(a,{x:0,z:60,y:0});Object.assign(b,{x:0,z:0,y:0})
  run(g,1,{zoom:true,fire:true,pitch:.002})
  run(g,1);assert.equal(g.rounds.length,1);assert.equal(b.hp,125)
  if(dodge)b.x=3
  run(g,2);assert.equal(b.hp,125)
  run(g,1);assert.equal(!!b.dead,!dodge)
  run(g,32);assert(!g.rounds.length)
 }
 for(const h of game().halls){
  const g=game(),[a,b]=g.players,o=g.halls[h.id],remote=game()
  Object.assign(b,{x:o.x,y:4,z:o.z+3})
  assert(hallAt(g,b))
  run(g,1,{salvo:{x:h.x,z:h.z}})
  run(g,198)
  assert.equal(o.hp,240)
  run(g,58);assert(o.hp>0&&o.hp<200);assert(!b.dead)
  run(g,95)
  assert(b.dead&&a.score===1&&o.hp===0)
  assert(!hallAt(g,b)&&!sheltered(g,b))
  assert(!g.solid.some(x=>x.hall===h.id&&!x.open))
  syncEquipment(remote,JSON.parse(JSON.stringify(equipmentState(g))))
  assert.equal(remote.halls[h.id].hp,0)
  run(g,200);assert(!b.dead&&b.hp===125&&o.hp===320)
  syncEquipment(remote,equipmentState(g));assert(remote.halls[h.id].hp===320)
  assert(g.doors.filter(d=>d.hall===h.id).every(d=>!d.broken&&!d.open))
 }
 {
  const g=game(),[a,b]=g.players,p=g.loot.find(p=>p.k===10)
  Object.assign(a,{x:p.x,z:p.z})
  assert.notEqual(action(g,a).pickup,p)
  a.y=p.y
  assert.equal(action(g,a).pickup,p)
  run(g,1,{use:true});assert(a.superScope&&a.longZoom&&a.gun===1)
  run(g,1,{zoom:true,infra:true});assert(a.thermal&&a.aim)
  b.camo=4;assert(!concealed(a,b))
  run(g,1,{zoom:true,power:true,infra:true})
  assert(!a.thermal&&!a.longZoom&&concealed(a,b))
 }
 for(const back of [true,false]){
  const g=game(),[a,b]=g.players
  Object.assign(b,{x:a.x,z:a.z-1.8,yaw:back?0:Math.PI})
  run(g,1,{knife:true});run(g,17)
  assert.equal(concealed(b,a),back)
  run(g,1,{fire:true})
  assert.equal(!!b.dead,back);assert.equal(a.score,back?1:0);assert.equal(b.hp,back?0:81)
  assert(!a.ping);assert.equal(a.clips[0],32)
  run(g,1,{knife:true});assert(!a.knife)
 }
 {
  const g=game(),[a,b]=g.players,v=homeHeli(g,0)
  Object.assign(b,{x:2,z:186})
  run(g,1,{patrol:{x:0,z:181}})
  assert(v.patrol&&v.driver<0)
  assert.equal(nearest(g,{...v}),-1)
  run(g,390);assert(g.events.some(e=>e.k==='squadFire'))
  run(g,2200);assert(!v.patrol&&v.y===0&&v.x===v.ox)
  run(g,1,{patrol:{x:0,z:182}});assert(!v.patrol)
 }
 {
  const g=game(),[a,b]=g.players,v=homeHeli(g,0)
  b.x=-11;b.z=192
  run(g,1,{patrol:{x:20,z:172}},{launch:true})
  for(let i=0;i<760&&!v.respawn;i++){
   run(g,1,{},{yaw:bearing(b,v),pitch:Math.atan2(v.y+1.12-eye(b),dist(b,v)),fire:true})
  }
  assert(v.respawn&&!v.patrol)
 }
 console.log('Sector',m+1,'building hits, collapse, respawn, guest sync, optic loot, thermal zoom, covert attacks, patrol flight, cooldown, AA passed')
}
