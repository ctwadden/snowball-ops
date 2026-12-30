import assert from 'node:assert/strict'
import {fresh,step} from './ops.mjs'
import {dist,rebuild} from './fields.mjs'
const run=(g,n=1,c={},d={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,d])}
const game=i=>Object.assign(fresh(i),{time:2})
for(let m=0;m<3;m++){
 for(const type of ['tank','heli','sled']){
  const g=game(m),[a,b]=g.players,v=g.vehicles.find(v=>v.type===type)
  Object.assign(a,{x:v.x,z:v.z+6})
  run(g,1,{plastic:true,pitch:type==='sled'?-.12:0});run(g,35)
  assert.equal(g.bombs[0].mount,g.vehicles.indexOf(v),type)
  Object.assign(b,{x:v.x,z:v.z,yaw:0})
  run(g,1,{},{use:true});assert.equal(v.driver,1)
  run(g,65,{},{m:1,yaw:.21})
  assert(dist(v,g.bombs[0])<4);assert(Math.abs(v.y-g.bombs[0].y)<3)
  run(g,1,{plastic:true})
  assert.equal(g.bombs.length,0);assert.equal(v.respawn,rebuild[type])
  assert(b.dead&&a.score===1&&!a.charges);run(g,185)
  assert(v.respawn&&!b.dead)
 }
 {
  const g=game(m),[a,b]=g.players,v=g.vehicles[5]
  b.x=v.x;b.z=v.z-6
  run(g,1,{},{plastic:true});run(g,38);run(g,1,{},{plastic:true})
  assert(v.respawn&&!a.dead&&!b.score)
 }
 {
  const g=game(m),[a,b]=g.players
  b.z=a.z-6
  run(g,1,{frag:true,pitch:0});run(g,23)
  assert(b.dead&&a.frags===1&&a.score===1&&!g.bombs.length)
  run(g,20);run(g,1,{frag:true})
  run(g,104);assert(g.bombs.length===1);run(g,6)
  assert(!g.bombs.length&&!a.frags);run(g,1,{frag:true});assert(!g.bombs.length)
  Object.assign(a,{x:g.med[0].x,z:g.med[0].z,y:g.med[0].y})
  run(g);assert.equal(a.frags,2)
 }
 {
  const g=game(m),[a,b]=g.players
  g.solid.push({x:0,z:182,w:4,d:.2,base:0,h:5,k:'wall'})
  b.z=181
  run(g,1,{plastic:true});run(g,35);assert(g.bombs[0].rest&&g.bombs[0].z>182)
  run(g,1,{plastic:true});assert.equal(b.hp,125)
 }
 {
  const g=game(m),[a,b]=g.players
  run(g,1,{plastic:true,pitch:-.52});run(g,40)
  const p=g.bombs[0];Object.assign(b,{x:p.x,z:p.z})
  run(g,1,{plastic:true});assert(b.dead&&a.score===1)
 }
 console.log('Map',m+1,'grenade contact, fuse, resupply, cover, planted C4, both teams and moving vehicle destruction passed')
}
