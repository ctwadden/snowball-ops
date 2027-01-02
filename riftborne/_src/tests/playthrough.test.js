// Regressions found by playing the whole campaign from a new save to the ending.
import test from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../src/campaign.js'
import {tick} from '../src/sim.js'
import {startAir,course,safeY} from '../src/flight.js'
import {advance,visit,issue,opening} from '../src/front.js'
const run=(s,n,input={},step=tick)=>{for(let j=0;j<n*60;j++)step(s,[{...input}],1/60,[])}
const far=s=>Math.max(0,...s.bots.map(b=>Math.hypot(b.x-s.pilots[0].x,b.y-s.pilots[0].y,b.z-s.pilots[0].z)))
const roundTrip=s=>C.restore(JSON.stringify(C.snapshot(s)))

test('a dogfight with wingmen stays within reach of an idle pilot',()=>{
 for(const world of [1,4,5]){
  const s=C.fresh();s.world=world;s.hulls=[1e6,1e6,1e6];s.nextRaid=0;C.encounter(s,'orbit')
  for(const b of s.bots)b.hp=1e6
  s.pilots[0].hp=s.pilots[0].shield=1e9
  for(let j=0;j<12;j++){run(s,10);assert.ok(far(s)<235,'World '+world+' drifted to '+Math.round(far(s))+' m')}
 }
})
test('the strike leader stays within reach while it hunts a wingman',()=>{
 const s=C.fresh();s.world=5;s.hulls=[1e6,1e6,1e6];s.nextRaid=0;C.encounter(s,'orbit');s.bots=s.bots.filter(b=>!b.evil)
 run(s,.1);assert.ok(s.bots.some(b=>b.leader))
 for(const b of s.bots)b.hp=1e6
 s.pilots[0].hp=s.pilots[0].shield=1e9
 run(s,90);assert.ok(far(s)<235,Math.round(far(s))+' m')
})
test('only the first Haven defence opens with the distress call',()=>{
 const s=C.fresh();visit(s);assert.ok(opening(s));assert.ok(opening(roundTrip(s)))
 const held=roundTrip(s);held.districts[0].held=1;assert.ok(!opening(held))
 const b=C.fresh();visit(b);issue(b,0,'depart');b.world=1;b.owners[1]=1;b.liberated=1;C.encounter(b,'ground');visit(b)
 assert.equal(b.colony.phase,'peace');assert.ok(!opening(b));assert.ok(!opening(roundTrip(b)))
})
test('capturing a relay reports the bounty after the town loads',()=>{
 const s=C.fresh();s.world=2;C.encounter(s,'ground');s.bots=[]
 Object.assign(s.pilots[0],{x:0,z:-26});run(s,6,{},advance)
 assert.equal(s.colony.phase,'peace');assert.match(s.msg,/Nivalis liberated.*CR/)
})
test('a raid still launches when its first attempt finds the pilot down',()=>{
 const s=C.fresh();C.encounter(s,'orbit');s.bots=[];s.owners[1]=1;s.cleared[1]=true;s.nextRaid=.05
 s.pilots[0].hp=0;s.pilots[0].dead=3
 run(s,.5);assert.equal(s.raid,null);assert.ok(s.nextRaid>0)
 run(s,9);assert.ok(s.raid)
})
test('shipyard receipts show the new level and a completed action',()=>{
 const s=C.fresh();s.credits=9000
 assert.ok(C.purchase(s,2));assert.match(s.msg,/Armour\s+1\/3\s+\/\s+Upgraded/)
 assert.ok(C.purchase(s,1));assert.match(s.msg,/Repair droid\s+\/\s+Purchased/)
})
test('a lost settlement is not described as an uprising',()=>{
 const s=C.fresh();visit(s);issue(s,0,'muster-protect');issue(s,0,'attack');s.colony.base=0
 run(s,.2,{},advance);assert.equal(s.colony.outcome.mode,'lost')
 issue(s,0,'return');assert.match(s.msg,/Haven has fallen/)
})
test('tracking a scout wins the fight at every thruster level',()=>{
 for(const drive of [0,1,3])for(let k=0;k<24;k++){
  const s=C.fresh(),w=k%6,g=k%11,a=course(w)[g],b=course(w)[g+1];s.world=w;s.owners[w]=1;s.cleared[w]=true;s.nextRaid=0
  C.encounter(s,'air');startAir(s);s.time=k*13.7;s.drive=s.laser=drive;s.routes[w].next=g+1
  const p=s.pilots[0];Object.assign(p,{x:a.x,y:a.y,z:a.z,yaw:Math.atan2(a.x-b.x,a.z-b.z),throttle:.98})
  for(let i=0;i<2;i++){
   const x=p.x+(b.x-p.x)*.48+(i?44:-44),z=p.z+(b.z-p.z)*.48
   s.bots.push({id:++s.uid,evil:true,ai:true,x,y:Math.max(safeY(x,z,w)+20,a.y+i*13),z,hp:110,max:110,seed:i+1,yaw:0,pitch:0,shot:-100,hurt:-100,cool:3+i,patrol:true})
  }
  let t=0
  for(;t<45&&s.bots.some(b=>b.evil);t+=1/60)tick(s,[{fire:true,lock:true,boost:k%2===0&&p.boost>.4,gun:-1}],1/60)
  assert.ok(t<45,'Thrusters '+drive+', case '+k+': scouts never went down')
 }
})
test('the full bounty is paid once per world, and losing Haven is not a payday',()=>{
 const s=C.fresh();s.owners[0]=0;let before=s.credits
 C.capture(s);assert.equal(s.credits-before,300);assert.match(s.msg,/Haven retaken/)
 s.world=2;before=s.credits;C.capture(s);assert.equal(s.credits-before,1750);assert.match(s.msg,/Nivalis liberated/)
 const loaded=roundTrip(s);loaded.owners[2]=0;before=loaded.credits;C.capture(loaded);assert.equal(loaded.credits-before,300)
 const old=C.fresh();old.owners[3]=1;delete old.freed;const older=roundTrip(old);older.owners[3]=1;older.world=4;C.capture(older)
 assert.deepEqual(older.freed,[true,false,false,true,true,false])
 assert.throws(()=>C.restore(JSON.stringify({...C.snapshot(s),freed:[1]})))
})
test('the main action prompt keeps its bright background',async()=>{
 const {readFile}=await import('node:fs/promises'),css=await readFile(new URL('../src/theme.css',import.meta.url),'utf8')
 // `#interact button` outranks `.primary`, so the prompt needs its own rule after it.
 assert.ok(css.indexOf('#interact .primary{background:')>css.indexOf('#interact button,#interact span{'))
})
