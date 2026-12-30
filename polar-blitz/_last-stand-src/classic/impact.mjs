import assert from 'node:assert/strict'
import {fresh,step,bot,concealed,snowy,whiteout} from './ops.mjs'
const game=(map=0,gun=1)=>Object.assign(fresh(map,[gun,0]),{time:1})
const run=(g,n,c={},d={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,d])}
for(let map=0;map<3;map++){
 const g=game(map),[a,b]=g.players
 run(g,70);assert(!concealed(b,a))
 run(g,7,{zoom:true});assert(concealed(b,a)&&a.aim)
 b.ir=1;assert(!concealed(b,a));b.ir=0
 b.z=a.z-5;assert(!concealed(b,a))
 b.z=a.z-12;assert(concealed(b,a));bot(g);assert(!g.lock)
 run(g,1,{fire:true,zoom:true});assert(!a.blend);assert(b.hp<125)
 assert(g.events.some(e=>e.k==='hit'&&e.value>0&&Number.isFinite(e.from)))
 run(g,120);assert(concealed(b,a))
 run(g,1,{s:1});assert(!a.blend)
 run(g,90);assert(concealed(b,a));run(g,1,{select:3});assert(!a.blend)
 Object.assign(a,{gun:1,x:g.roofs[0].x,z:g.roofs[0].z,y:0});assert(!snowy(g,a))
 a.y=4.49;assert(snowy(g,a))
 for(let i of [0,1]){
  const g=game(map),a=g.players[i],b=g.players[1-i]
  g.storms=[{x:a.x,z:a.z,i:1-i,timer:.1,pulses:0}]
  assert(!whiteout(g,a));run(g,9);assert(whiteout(g,a)&&!whiteout(g,b))
  run(g,1,{infra:true},{infra:true});assert(!a.ir&&b.ir)
  if(i===1){g.lock={};assert(!bot(g).fire);assert(!g.lock)}
  a.shield=1;assert(!whiteout(g,a));a.shield=0
  a.x+=17;assert(!whiteout(g,a));a.x-=17
  Object.assign(a,{x:g.roofs[0].x,z:g.roofs[0].z})
  Object.assign(g.storms[0],{x:a.x,z:a.z});assert(!whiteout(g,a))
  run(g,250);assert(!g.storms.length)
 }
}
for(let [gun,pitch,kind,n,face] of [[1,0,'freight',1,3],[1,-.55,'snow',1,2],[3,-.5,'snow',9,2],[0,1,null,0]]){
 const g=game(0,gun);run(g,1,{pitch,fire:true})
 if(gun===1)run(g,35)
 const hits=g.events.find(e=>e.k===(gun===1?'arrival':'fire')).impacts
 assert.equal(hits.length,n)
 for(const h of hits)assert.deepEqual(h.slice(3),[kind,face])
}
{
 let g=game(0,0),v=g.vehicles[1]
 g.players[0].x=v.x
 run(g,100,{fire:true});assert(v.respawn>0)
 assert.equal(g.events.filter(e=>e.k==='blast').length,1);assert.equal(g.players[0].score,0)
 run(g,2710);assert.equal(v.hp,320);assert.equal(v.respawn,0)
}
console.log('Snow concealment, whiteout, bullet contacts and vehicle explosions passed')
import {footprints,echoPing} from './tracks.mjs'
{
 const g=game(),[a,b]=g.players,trail=footprints()
 Object.assign(b,{x:0,z:173})
 assert.equal(trail(0,a,b).length,0)
 b.z+=2;assert.equal(trail(1,a,b).length,0)
 a.ir=9
 const prints=trail(2,a,b)
 assert.equal(prints.length,2);assert(prints[0].x*prints[1].x<0)
 a.x=40;assert.equal(trail(3,a,b).length,0)
 a.x=0;b.ride=1;b.z+=2;assert.equal(trail(4,a,b).length,2)
 b.ride=-1;b.z+=8;assert.equal(trail(5,a,b).length,2)
 assert.equal(trail(11,a,b).length,0)
 a.trap=3;run(g,1,{command:true})
 let t=g.traps[0]
 assert(!echoPing(t,1));run(g,78);assert(echoPing(t,1)&&!echoPing(t,0))
 run(g,110);assert(!echoPing(t,1));run(g,70);assert(echoPing(t,1))
 assert(!b.scan&&b.hp===125)
}
console.log('Infrared trail distance, expiry, alternating boots, vehicles and false radar pulses passed')
