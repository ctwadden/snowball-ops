import assert from 'node:assert/strict'
import {fresh,step,nearest,equipped,bot} from './ops.mjs'
import {rebuild,hull,blocked,dist} from './fields.mjs'
import {squadState} from './support.mjs'
const run=(g,n=1,c={},d={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,d])}
const game=i=>Object.assign(fresh(i),{time:2})
let seed=98
Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
for(let m=0;m<3;m++){
 for(const type of ['tank','heli','sled']){
  let g=game(m),[a,b]=g.players,v=g.vehicles.find(v=>v.type===type)
  assert.equal(v.hp,hull[type])
  a.x=v.x;a.z=v.z+7
  const pitch=type==='sled'?-.125:-.05
  run(g,160,{fire:true,pitch})
  assert(v.respawn>rebuild[type]-3,type+' not destroyed')
  assert.equal(a.score,0);a.z=v.z;assert.equal(nearest(g,a),-1)
  a.dead=1;run(g,180)
  assert(v.respawn>rebuild[type]-6);run(g,60*rebuild[type])
  assert(!v.respawn&&v.hp===hull[type]&&v.driver===-1)
 }
 for(let side of [0,1]){
  const g=game(m),a=g.players[side],b=g.players[1-side],v=g.vehicles[4+side]
  Object.assign(a,{x:v.x,z:v.z})
  const c=[{},{}];c[side]={use:true}
  run(g,1,...c);assert(a.tank&&equipped(a)===6)
  c[side]={m:1};run(g,35,...c);assert(dist(v,{x:v.ox,z:v.oz})>1)
  Object.assign(b,{x:a.x,z:a.z+(side?6:-6)})
  c[side]={zoom:true,fire:true}
  run(g,1,...c);assert(b.dead&&a.score===1);assert(g.events.some(e=>e.k==='burst'))
  c[side]={use:true};run(g,1,...c);assert(!a.tank&&a.ride===-1)
 }
 {
  const g=game(m),[a,b]=g.players
  a.streak=3;b.z=a.z-6
  run(g,34,{fire:true});assert(a.streak===4&&a.napalm)
  run(g,375);const burn={x:b.x,z:b.z};run(g,1,{burn});assert(!a.napalm)
  run(g,139);assert.equal(b.hp,125)
  run(g,200);assert(b.dead&&a.score===2)
  run(g,400);assert(!g.fires.length)
 }
 for(const safe of ['blink','roof','cave']){
  let g=game(m),[a,b]=g.players;a.napalm=true
  const {x,z}=safe==='blink'?b:safe==='roof'?g.roofs[0]:g.caves[0]
  Object.assign(b,{x,z});run(g,1,{burn:{x,z}})
  run(g,1,{},safe==='blink'?{blink:true}:{})
  run(g,800);assert.equal(b.hp,125)
 }
 {
  let g=game(m),[a,b]=g.players
  run(g,1,{drop:{x:b.x,z:b.z}},{drop:{x:a.x,z:a.z}})
  assert.equal(g.squad.length,6);assert(g.squad.every(q=>q.air&&!blocked(g,q.x,q.z)))
  assert.equal(JSON.parse(JSON.stringify(g.squad.map(squadState))).length,6)
  run(g,320);assert(g.squad.every(q=>!q.air))
  run(g,250);assert(g.events.some(e=>e.k==='squadFire'));assert(g.players.every(p=>p.hp>=55))
  run(g,4300);assert(!g.squad.length)
  run(g,1,{drop:a});assert(!g.squad.length)
  g.time=g.dropAt[0];run(g,1,{drop:a});assert.equal(g.squad.length,3)
 }
 {
  const g=game(m),[a,b]=g.players
  run(g,1,{drop:{x:0,z:173}})
  const q=g.squad[0];Object.assign(b,{x:q.x,z:q.z-4});q.air=false;q.y=0;q.think=g.time+1
  run(g,16,{},{fire:true});assert(q.hp>0&&q.hp<110);for(let j=0;j<40&&q.hp;j++)run(g,1,{},{fire:true,yaw:Math.atan2(q.x-b.x,b.z-q.z),pitch:-.08});assert(!q.hp);assert.equal(b.score,0)
 }
 console.log('Field',m+1,'tank, hull loss, rebuild across respawn, napalm, shelter, 6 paratroopers and cooldowns passed')
}
