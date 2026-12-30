import assert from 'node:assert/strict'
import {fresh,step,action,equipped,arsenal} from './ops.mjs'
import {blocked,path} from './fields.mjs'
import {mapPoint,salvoAt} from './artillery.mjs'
import {capacity} from './locker.mjs'
for(let i=0;i<3;i++){
 const g=fresh(i,[0,1],true),a=g.players[0],standard=fresh(i)
 assert.equal(standard.span,88)
 assert.equal(standard.huts.length,8)
 assert.equal(g.huts.length,12);assert.equal(g.span,112)
 g.time=1
 const next=(c)=>step(g,1/60,[{yaw:0,pitch:0,...c},{yaw:Math.PI,pitch:0}])
 assert(!blocked(g,101,0));assert(blocked(standard,101,0))
 assert(Number.isFinite(path(g,a,{x:101,z:0})))
 assert.equal(mapPoint(1,0,g.span).x,112)
 assert.equal(salvoAt(g,0,{x:101,z:0}).shots[0].x,101)
 next({select:2});assert.equal(equipped(a),0)
 next({fit:{gun:1,bits:32,life:0}});assert.equal(equipped(a),0)
 for(const p of g.loot.filter(o=>o.k<4)){
  assert(!blocked(g,p.x,p.z,.5),JSON.stringify(p))
  Object.assign(a,{x:p.x,z:p.z,y:0})
  assert.equal(action(g,a).pickup,p)
  next({use:true});assert.equal(equipped(a),p.k)
 }
 assert.equal(a.parts,63);assert.equal(a.classId,0)
 next({fit:{gun:1,bits:7,life:0}})
 assert.equal(equipped(a),1);assert.equal(a.build[1],7)
 assert.equal(capacity(a,1,arsenal[1]),9)
 next({fit:{gun:1,bits:12,life:0}});assert.equal(a.build[1],7)
 a.dead=.01;next({});assert.equal(a.gun,0);assert.equal(a.weapons,1);assert.equal(a.parts,0)
}
console.log('All 3 Frontier maps, 60 outdoor cases, class, lockouts, attachments, respawn, navigation and artillery passed')
