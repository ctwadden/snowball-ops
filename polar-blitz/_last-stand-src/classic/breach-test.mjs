import assert from 'node:assert/strict'
import {fresh,step,equipped,action,sheltered,eye} from './ops.mjs'
import {blocked,sight,dist,bearing} from './fields.mjs'
import {equipmentState,syncEquipment} from './outposts.mjs'
const run=(g,n=1,...controls)=>{for(let i=0;i<n;i++)step(g,1/60,controls)}
const aim=(a,b)=>({fire:true,yaw:bearing(a,b),pitch:Math.atan2(eye(b)-eye(a),dist(a,b))})
for(const map of [0,1,2]){
 const game=()=>Object.assign(fresh(map),{time:1})
 {
  const g=game(),[a,b]=g.players,v=g.vehicles[1]
  Object.assign(a,{x:v.x,z:v.z});Object.assign(b,{x:-13,z:189})
  run(g,1,{use:true});run(g,155);assert(a.air&&v.flares===1)
  run(g,1,{},{launch:true});run(g,72,{},aim(b,a))
  assert.equal(g.rockets.length,1)
  run(g,1,{skill:true});assert(g.rockets[0].decoy);assert.equal(v.flares,0)
  const end=v.jam
  run(g,90,{},aim(b,a));assert.equal(v.hp,320);assert.equal(g.rockets.length,0)
  run(g,1,{skill:true});assert.equal(v.jam,end)
  run(g,1,{use:true});assert.equal(a.ride,-1)
  run(g,1,{use:true});assert(a.air);assert.equal(v.flares,0)
  run(g,165);run(g,390,{},aim(b,a));assert(a.dead&&v.respawn)
  run(g,2800);assert.equal(v.hp,320);assert.equal(v.flares,1)
 }
 {
  const g=game(),[a,b]=g.players
  assert.equal(g.doors.length,42);assert.equal(g.huts.length,8)
  for(const h of g.huts){
   const j=h.j,x=h.x+(h.w+2)*.5*j,z=h.z+(h.d-1.35)*j
   const near={x,z},far={x,z:z+3*j}
   assert(sight(g,near,far,1.63,1.63));assert(!sight(g,near,far,.72,.72))
   assert(blocked(g,x,h.z+(h.d-.22)*j))
   assert(sheltered(g,{...near,y:0,ride:-1}))
   const kit=g.med.find(o=>o.hut===h.id)
   Object.assign(a,{hp:42,x:kit.x,z:kit.z});run(g);assert.equal(a.hp,125);assert(kit.cool>22)
  }
  const gas=g.loot.find(p=>p.k===7)
  Object.assign(a,{x:gas.x,z:gas.z});Object.assign(b,{x:gas.x,z:gas.z})
  run(g,1,{use:true},{use:true});assert(a.cannon&&!b.cannon);assert(gas.at>45)
  const [h]=g.huts
  Object.assign(a,{x:h.x,z:h.z+h.d+2.1})
  run(g,1,{mount:true});assert.equal(equipped(a),7)
  const spot={...a}
  run(g,40,{s:1,m:1,blink:true,fire:true,use:true});assert.equal(dist(a,spot),0);assert.equal(h.hp,200)
  run(g,85,{fire:true});assert(h.hp<=100&&h.hp>0)
  run(g,85,{fire:true});assert.equal(h.hp,0);assert.equal(g.events.filter(e=>e.k==='collapse').length,1)
  assert(!sheltered(g,{x:h.x,z:h.z,y:0,ride:-1}))
  assert(!blocked(g,h.x+4,h.z+h.d-.2))
  assert(g.doors.filter(d=>d.hut===0).every(d=>d.open&&d.broken))
  run(g,1,{mount:true});assert(!a.mounted&&a.cannon)
  run(g,30,{m:1});assert(dist(a,spot)>3)
  const guest=game()
  syncEquipment(guest,JSON.parse(JSON.stringify(equipmentState(g))))
  assert.deepEqual(equipmentState(g),equipmentState(guest))
  assert(!blocked(guest,h.x+4,h.z+h.d-.2))
  for(const p of g.loot.filter(p=>p.k===8||p.k===9)){
   Object.assign(a,{x:p.x,z:p.z});assert.equal(action(g,a).pickup,p)
   run(g,1,{use:true});assert.equal(equipped(a),p.k)
   run(g,1,{select:4});assert.equal(equipped(a),3)
   run(g,1,{swap:true});assert.equal(equipped(a),p.k)
  }
  run(g,1,{mount:true});assert.equal(equipped(a),7)
  run(g,1,{mount:true});assert.equal(equipped(a),9)
  Object.assign(a,{x:g.roofs[0].lx,z:g.roofs[0].lz})
  run(g,1,{use:true});run(g,103);assert.equal(a.roof,0)
  run(g,1,{mount:true});assert(a.mounted);run(g,1,{mount:true})
  run(g,1,{use:true});run(g,102);assert.equal(a.roof,-1)
 }
 for(const kind of ['C4','tank','artillery','grenade']){
  const g=game(),[a]=g.players,[h]=g.huts
  Object.assign(a,{x:h.x,z:h.z+h.d+4})
  if(kind==='C4'){
   run(g,1,{plastic:true});run(g,40);assert(g.bombs[0].rest)
   run(g,1,{plastic:true})
  }else if(kind==='tank'){
   Object.assign(a,{tank:true,ride:4});Object.assign(g.vehicles[4],{driver:0,x:a.x,z:a.z})
   run(g,1,{fire:true});assert.equal(h.hp,95);run(g,100,{fire:true})
  }else if(kind==='artillery'){
   run(g,1,{salvo:h});run(g,355)
  }else{
   run(g,1,{frag:true,pitch:-.25});run(g,112)
   assert(h.hp<200&&h.hp>0);continue
  }
  assert.equal(h.hp,0,kind);assert.equal(g.huts[1].hp,200)
 }
 console.log('Map',map+1,'AA diversion, one set per hull, all firing windows, supply access, loot, cannon, roof carry, structure sync and demolitions passed')
}
