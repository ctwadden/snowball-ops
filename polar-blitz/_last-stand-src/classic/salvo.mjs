import assert from 'node:assert/strict'
import {fresh,step,whiteout} from './ops.mjs'
import {mapPoint,validTarget,delay,pattern,incoming} from './artillery.mjs'
import {dist,blocked} from './fields.mjs'
const run=(g,n=1,c={},d={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,d])}
const game=i=>Object.assign(fresh(i),{time:1})
assert.equal(pattern.length,6)
assert.deepEqual(mapPoint(.5,.5),{x:0,z:0})
assert.deepEqual(mapPoint(0,1),{x:-88,z:200})
for(const salvo of [{x:89,z:0},{x:1,z:201},{x:NaN,z:3},{x:'2',z:0},true]){
 const g=game(0);assert(!validTarget(salvo));run(g,1,{salvo});assert(!g.barrages.length)
}
for(let map=0;map<3;map++){
 for(const side of [0,1]){
  const g=game(map),a=g.players[side],b=g.players[1-side],inputs=[{},{}]
  inputs[side]={salvo:{x:b.x,z:b.z}}
  run(g,1,...inputs)
  assert.equal(g.barrages.length,1);assert(incoming(g,b));assert(!incoming(g,a))
  assert.equal(g.barrages[0].shots.length,6)
  run(g,Math.floor(delay*60)-2,...inputs);assert.equal(b.hp,125)
  assert.equal(g.barrages.length,1)
  run(g,170);assert.equal(a.score,1)
  assert.equal(g.events.filter(e=>e.round).length,6)
  assert.equal(g.barrages.length,0)
  run(g,240,...inputs);assert.equal(g.barrages.length,0)
  g.time=g.reloadAt[side];run(g,1,...inputs);assert.equal(g.barrages.length,1)
 }
 for(const kind of ['cave','roof','blink','run']){
  const g=game(map),[a,b]=g.players
  const {x,z}=kind==='cave'?g.caves[0]:kind==='roof'?g.roofs[0]:b
  Object.assign(b,{x,z})
  run(g,1,{salvo:{x,z}})
  if(kind==='blink'){
   Object.assign(b,{freeze:2,slow:3})
   run(g,1,{},{blink:true})
   assert(!incoming(g,b)&&!b.slow&&!b.freeze&&!blocked(g,b.x,b.z))
   const pos={...b};run(g,1,{},{blink:true});assert.equal(dist(pos,b),0)
   assert(Math.abs(b.blinkAt-(g.time+30-1/60))<1e-8)
  }
  run(g,330,{},kind==='run'?{s:1}:{})
  assert.equal(b.hp,125);assert.equal(a.score,0)
 }
 {
  const g=game(map),[a,b]=g.players
  g.storms=[{i:1,x:a.x,z:a.z,timer:-.2,pulses:1}]
  assert(whiteout(g,a));run(g,1,{salvo:b});assert(!g.barrages.length)
  run(g,1,{blink:true});assert(!whiteout(g,a))
  assert.equal(g.events.filter(e=>e.k==='blink').length,1)
  b.shield=1;run(g,1,{salvo:b});assert.equal(g.reloadAt[0],0)
 }
 {
  const g=game(map),[a,b]=g.players
  run(g,1,{salvo:b},{salvo:a});assert.equal(g.barrages.length,2)
  run(g,Math.ceil((delay+2.5)*60));assert.equal(g.events.filter(e=>e.round).length,12)
  assert(g.reloadAt.every(n=>n>g.time))
 }
}
console.log('All maps passed artillery, counterplay, escape, timer and input checks')
