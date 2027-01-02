import {test} from 'node:test'
import assert from 'node:assert/strict'
import {newDefence,begin,step,autoBuild,build,rally,count,kit,station} from '../src/colony.js'
import {scan} from '../src/radar.js'
import {hurt} from '../src/sim.js'
const advance=(s,sec,k={})=>{for(let j=0;j<Math.round(sec*60);j++)step(s,{...k},1/60)}
function complete(s){
 const c=s.colony
 for(let i=0;i<60*210&&!c.outcome;i++){
  if(c.phase==='prepare'){
   if(c.wave===2)assert.ok(c.timer<=45&&c.timer>44)
   autoBuild(s);begin(s)
  }
  step(s,{fire:true,lock:true},1/60)
 }
 return c.outcome
}
test('Clocks, manual early start and redeployment lock',()=>{
 const s=newDefence(3),c=s.colony
 assert.equal(c.timer,90);advance(s,89)
 assert.equal(c.phase,'prepare');advance(s,1.1)
 assert.equal(c.phase,'raid');assert.equal(begin(s),false)
 assert.equal(build(s,1,2),false)
 const t=newDefence()
 assert.equal(begin(t),true)
 assert.equal(t.colony.timer,0)
})
test('Purchases replace posts at net cost, with full refunds and no overspend',()=>{
 const s=newDefence(),c=s.colony
 assert.ok(build(s,2,1));assert.ok(build(s,2,2));assert.equal(c.supply,6)
 assert.ok(build(s,2,-1));assert.equal(c.supply,10)
 assert.ok(build(s,0,2));assert.ok(build(s,1,2))
 assert.ok(!build(s,2,3));assert.ok(!build(s,6,2));assert.ok(!build(s,1,5));assert.equal(c.supply,2)
 autoBuild(s)
 assert.equal(c.built.reduce((v,a)=>v+(kit[a?.type]?.cost||0),c.supply),10)
})
test('Gold markers, nearby escort, trust and supplies',()=>{
 const s=newDefence(),c=s.colony,p=s.pilots[0],a=c.people[1]
 assert.equal(scan(s,p).contacts.filter(x=>x.person==='waiting').length,3)
 assert.equal(rally(s),false)
 p.x=a.x;p.z=a.z+2
 assert.ok(rally(s));assert.equal(rally(s),false)
 advance(s,8)
 assert.equal(count(s),1);assert.equal(c.supply,11);assert.equal(c.trust,67)
})
test('The same local fighters volunteer or jam different lanes',()=>{
 const ally=newDefence(3),enemy=newDefence(3,'occupy')
 begin(ally);begin(enemy);advance(enemy,7)
 assert.deepEqual(ally.bots.map(b=>b.name),['Tavi','Rin'])
 const saboteur=enemy.bots.find(b=>b.role==='rebel')
 assert.equal(saboteur.name,'Tavi')
 assert.ok(saboteur.z> -10);assert.ok(saboteur.evil)
 const c=enemy.colony
 const turret={...station(0),i:0,type:2,cd:1,hp:90}
 c.built[0]=turret
 advance(enemy,.5);assert.equal(turret.cd,1)
 hurt(enemy,saboteur,1000,0);advance(enemy,.4);assert.ok(turret.cd<1)
})
test('Killing a captor releases the person and the rescue persists after a reload',()=>{
 const s=newDefence(1,'occupy')
 begin(s)
 for(let j=0;j<60*22&&!s.bots.some(b=>b.carrier>=0);j++)step(s,{},1/60)
 const t=JSON.parse(JSON.stringify(s)),b=t.bots.find(b=>b.carrier>=0)
 assert.ok(b)
 const captive=t.colony.people[b.carrier]
 assert.equal(captive.state,'taken')
 hurt(t,b,1000,0);advance(t,1)
 assert.equal(captive.state,'running');assert.equal(t.colony.recovered,1)
 advance(t,9);assert.equal(captive.state,'safe')
})
test('Snare pulses immobilise attackers and shield walls intercept incoming raiders',()=>{
 for(const type of [1,3]){
  const s=newDefence(1),c=s.colony
  build(s,3,type);begin(s);advance(s,7)
  if(type===1)assert.ok(s.bots.some(b=>b.stun>0))
  else assert.ok(c.built[3].hp<230)
 }
})
test('An undefended shelter can fall even before three losses',()=>{
 const s=newDefence(),c=s.colony
 begin(s);c.base=1
 for(const a of c.people)a.state='safe'
 advance(s,85);assert.equal(c.outcome.mode,'lost');assert.equal(c.base,0);assert.equal(c.lost,0)
})
test('Leaving the residents behind loses the mission at three captures',()=>{
 const s=newDefence(2,'occupy')
 begin(s);advance(s,57)
 assert.equal(s.colony.lost,3);assert.equal(s.colony.outcome.mode,'lost')
})
test('Both paths can win on every world, retain surviving posts and restore during combat',()=>{
 for(let planet=0;planet<6;planet++)for(const mode of ['protect','occupy']){
  const s=newDefence(planet,mode);autoBuild(s);begin(s)
  advance(s,2.5)
  const saved=JSON.parse(JSON.stringify(s)),r=complete(s),restored=complete(saved)
  assert.deepEqual(r,restored)
  assert.equal(r.mode,mode);assert.ok(count(s)>=4)
  assert.ok(r.held===1&&r.supplies>0)
  assert.ok(r.trust>=0&&r.trust<=100)
  const t=newDefence(planet,mode,r)
  assert.deepEqual(t.colony.built.map(a=>a?.type??-1),r.fort)
  assert.equal(t.colony.supply,r.supplies+(mode==='protect'?10:15))
 }
})
