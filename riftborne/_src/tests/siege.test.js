import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,restore,snapshot,addPilot} from '../src/campaign.js'
import {visit,issue,advance,perspective} from '../src/front.js'
import {spawn,count} from '../src/colony.js'
import {rack,launch,path} from '../src/battery.js'
import {dispatch,defend,objective,vignette} from '../src/transmission.js'
import {walker,batteryModel} from '../src/artillery.js'
import {weapon} from '../src/models.js'
const game=()=>{const s=fresh();assert.ok(visit(s));return s}
const play=(s,n,k={})=>{for(let i=0;i<n;i++)advance(s,{0:{...k}},1/60)}

test('briefing instructs both control profiles and does not simulate the campaign',()=>{
 const s=game(),p=s.pilots[0],before=JSON.stringify(s)
 assert.match(dispatch(s,p,true),/Hold Track and Fire/)
 assert.match(dispatch(s,p,false),/Hold F to track/)
 assert.match(dispatch(s,p,true),/Three arrive each wave/)
 const scene=vignette(s.world)
 assert.ok(scene.events.some(e=>e.kind==='burst'&&e.power>0))
 assert.equal(JSON.stringify(s),before)
})
test('instant defence fields all three automatic batteries and guides the rescue',()=>{
 const s=game(),c=s.colony,p=s.pilots[0]
 assert.ok(defend(s,false))
 assert.equal(c.phase,'raid')
 assert.deepEqual(c.built.filter(Boolean).map(a=>a.type),[2,4,5])
 assert.equal(c.supply,1)
 assert.equal(p.gun,4)
 assert.match(objective(s,p,false)[0],/walker/)
 play(s,100,{fire:true,lock:true})
 assert.ok(s.events.some(e=>e.kind==='burst'&&e.power>6))
 assert.ok(c.scars.length>0)
 assert.match(objective(s,p,false)[0],/Escort/)
 assert.equal(p.shells,0)
 play(s,130)
 assert.equal(p.shells,1)
})
test('mid-flight save restores aim, magazines, shell timing and cooldowns',()=>{
 const s=game()
 defend(s,false)
 assert.ok(issue(s,0,'strike'))
 play(s,8,{lock:true,fire:true})
 const r=restore(JSON.stringify(snapshot(s)))
 assert.equal(r.colony.rounds.filter(a=>a.kind==='orbital').length,5)
 assert.equal(r.colony.rounds.filter(a=>a.kind==='rocket').length,1)
 assert.equal(r.pilots[0].shells,2)
 assert.ok(!issue(r,0,'strike'))
 play(r,185)
 assert.ok(!r.colony.rounds.some(a=>a.kind==='orbital'))
 assert.ok(r.colony.scars.length<=10)
 assert.ok(!r.bots.some(b=>b.role==='walker'))
})
test('custom planning allows rearming, refunds, escort and defending before the timer expires',()=>{
 const s=game(),p=s.pilots[0],c=s.colony
 assert.ok(defend(s,true))
 assert.equal(c.timer,90)
 for(const type of [5,4]){
  const old=c.supply
  assert.ok(issue(s,0,'slot-1-'+type))
  assert.ok(c.supply<old)
  assert.ok(issue(s,0,'slot-1-'+type))
  assert.equal(c.supply,old)
 }
 assert.equal(c.people.length,3)
 for(const a of c.people){
  Object.assign(p,{x:a.x,z:a.z})
  assert.ok(issue(s,0,'interact'))
 }
 play(s,480)
 assert.equal(count(s),3)
 assert.equal(c.phase,'prepare')
 assert.ok(issue(s,0,'attack'))
 assert.ok(!issue(s,0,'slot-4-4'))
})
test('the Skyguard can prevent a landing without a pilot in the air',()=>{
 const s=game(),c=s.colony
 defend(s,true)
 issue(s,0,'slot-5-5')
 issue(s,0,'attack')
 c.sky.bots.push({id:++s.uid,ai:true,evil:true,role:'transport',lane:1,side:0,x:0,z:-166,y:90,eta:10,cool:1.4,hp:110,max:110})
 play(s,12)
 assert.ok(c.rounds.some(r=>r.kind==='flak'))
 play(s,366)
 assert.equal(c.stopped,1)
 assert.equal(c.landed,0)
 assert.equal(c.sky.bots.length,0)
})
test('weapon loan ends at the hangar and remains separate from the player inventory',()=>{
 const s=game(),p=s.pilots[0]
 assert.deepEqual(rack(s),[0,1,2,3,4])
 for(let i=0;i<=4;i++){assert.ok(issue(s,0,'equip-'+i));assert.equal(p.gun,i)}
 assert.ok(!issue(s,0,'equip-5'))
 assert.ok(issue(s,0,'depart'))
 assert.deepEqual(rack(s),[0,1])
 assert.equal(p.gun,0)
 assert.ok(!('shells' in p))
 assert.ok(restore(JSON.stringify(snapshot(s))))
})
test('co-op pilots share shell paths, and ground weapons stay on the ground',()=>{
 const s=fresh()
 for(let i=1;i<4;i++)addPilot(s,i,false)
 visit(s);defend(s,false)
 assert.equal(s.bots.filter(b=>b.role==='walker').length,2)
 assert.ok(!issue(s,1,'strike'))
 assert.ok(!issue(s,2,'equip-1'))
 assert.ok(issue(s,3,'strike'))
 assert.ok(!issue(s,3,'strike'))
 assert.equal(perspective(s,0).colony.rounds,perspective(s,3).colony.rounds)
 const a={x:1,y:2,z:3},b={x:5,y:2,z:7}
 launch(s,a,b,0,'mortar')
 const r=s.colony.rounds.at(-1)
 assert.deepEqual(path(r,r.at),a)
 assert.ok(path(r,r.at+r.flight/2).y>7)
 assert.deepEqual(path(r,r.at+r.flight),b)
})
test('all weapons, both batteries and the walking rig have finite 3D vertices and transforms',()=>{
 const w=walker()
 w.userData.animate(1.8,1,.25)
 for(const node of [w,batteryModel(4),batteryModel(5),...[0,1,2,3,4].map(i=>weapon(i))]){
  node.updateMatrixWorld(true)
  let count=0
  node.traverse(obj=>{
   assert.ok(obj.matrixWorld.elements.every(Number.isFinite))
   const xyz=obj.geometry?.attributes?.position
   if(xyz){count+=xyz.count;assert.ok(xyz.array.every(Number.isFinite))}
  })
  assert.ok(count>90)
 }
})

test('the carrier takes unescorted engineers even when automatic guns clear the road',()=>{
 const s=game(),c=s.colony
 defend(s,false)
 for(let i=0;i<6000&&!c.sweepAt;i++)advance(s,{0:{lock:true,fire:true}},1/60)
 assert.match(objective(s,s.pilots[0],true)[0],/Carrier lock/)
 const r=restore(JSON.stringify(snapshot(s)))
 play(r,60*36)
 assert.equal(r.colony.outcome.mode,'lost')
 assert.equal(r.colony.lost,3)
 assert.equal(r.owners[0],0)
})
test('a commander can win both convoys, settle rewards once and resume travelling',()=>{
 for(const n of [1,2,4]){
  const s=fresh()
  for(let i=1;i<n;i++)addPilot(s,i,false)
  visit(s)
  const c=s.colony
  defend(s,false)
  assert.ok(issue(s,0,'order-2'))
  for(let i=0;i<9000&&!c.outcome;i++){
   if(c.phase==='prepare'){issue(s,0,'auto');issue(s,0,'attack')}
   advance(s,{0:{lock:true,fire:true}},1/60)
  }
  assert.equal(c.outcome.mode,'protect')
  assert.equal(c.wave,2)
  assert.equal(c.people.length,6)
  assert.ok(count(s)>=4)
  const earned=s.credits
  play(s,60)
  assert.equal(s.credits,earned)
  assert.ok(issue(s,0,'return'))
  assert.ok(issue(s,0,'depart'))
  assert.equal(s.phase,'ground')
  assert.equal(s.colony,undefined)
 }
})
test('scatter laser fans out to multiple hostiles and leaves the squad untouched',()=>{
 const s=game(),p=s.pilots[0]
 defend(s,true)
 issue(s,0,'equip-2')
 play(s,18)
 const soldiers=[-1,0,1].map(x=>spawn(s,1,9,x,'raider'))
 for(const [i,a] of soldiers.entries())Object.assign(a,{x:p.x+i-1,y:1.7,z:p.z-7})
 const friend=s.bots.find(b=>!b.evil)
 Object.assign(friend,{x:p.x,y:p.y,z:p.z-5})
 const hp=friend.hp
 play(s,1,{fire:true})
 assert.equal(s.events.filter(e=>e.kind==='ray'&&e.g===2).length,5)
 assert.ok(soldiers.every(a=>a.hp<a.max))
 assert.equal(friend.hp,hp)
})
