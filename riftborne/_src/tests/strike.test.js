import test from 'node:test'
import assert from 'node:assert/strict'
import * as C from '../src/campaign.js'
import {startStrike,abortStrike,practice,payout,banks,exitGate,pulse} from '../src/strike.js'
import {controlPacket} from '../src/link.js'
import {drop,recover} from '../src/salvage.js'
import {tick} from '../src/sim.js'
const checkpoint=s=>C.restore(JSON.stringify(C.snapshot(s)))
function begin(i=0){
 const s=C.fresh()
 s.world=i;s.owners[i]=1;s.cleared[i]=true
 C.encounter(s,'orbit')
 assert.ok(startStrike(s));return s
}
// Fly with actual inputs. No teleports or damage shortcuts in this run.
function play(s,save=false){
 const stages=new Set()
 for(let j=0;j<60*180&&s.operation;j++){
  const o=s.operation,p=s.pilots[0],a=s.bots.find(a=>a.part===3)
  const escape=o.stage==='escape',armed=p.lockTime===1&&p.launcher===0
  const stage=o.stage+o.gate
  if(save&&!stages.has(stage))s=checkpoint(s)
  stages.add(stage)
  const k={lock:true,fire:!escape,missile:!a&&!escape&&armed&&p.missiles>0,
   torpedo:!!a&&C.dist(p,a)<115&&armed&&p.torpedoes>0,
   pulse:o.blast?.at-s.time<.75,forward:escape||a&&C.dist(p,a)>115?1:-1,boost:escape}
  tick(s,[k],1/60)
  assert.ok(Number.isFinite(p.x+p.y+p.z+p.hp+p.shield))
 }
 assert.deepEqual([...stages],['arrays0','reactor0','escape0','escape1','escape2'])
 assert.equal(s.operation,null)
 assert.ok(s.report&&s.report.rank>0)
 return s
}
test('quick strike has a full combat loop and never imports as a campaign',()=>{
 const s=practice();assert.throws(()=>checkpoint(s))
 const result=play(s)
 assert.equal(result.report.reward,0)
 assert.ok(result.report.kills>=3)
})
test('carrier assault, three gates, resume at every stage and no duplicate bounty',()=>{
 let s=begin()
 const start=s.credits
 s=play(s,true)
 assert.equal(s.credits,start+payout(s))
 assert.equal(s.records[0].time,s.report.seconds)
 s=checkpoint(s)
 assert.ok(!s.report);assert.ok(startStrike(s))
 s=play(s)
 assert.equal(s.report.reward,0);assert.equal(s.credits,start+payout(s))
 assert.ok(C.command(s,'travel',1))
})
test('campaign contract difficulty scales and all six planets are playable',()=>{
 for(let i=1;i<6;i++){
  const s=begin(i)
  assert.ok(s.operation.scale>1)
  const end=play(s)
  assert.equal(end.report.reward,950+225*i)
 }
})
test('arrivals, rival raids, abort and escape preserve world ownership and raid timers',()=>{
 const s=begin();s.nextRaid=32
 assert.equal(C.command(s,'travel',1),false)
 assert.equal(C.command(s,'fly'),false)
 assert.equal(C.raid(s,0),false)
 for(let i=0;i<70;i++)tick(s,[{}],1/60)
 assert.equal(s.nextRaid,32)
 abortStrike(s)
 assert.equal(s.operation,null);assert.ok(s.owners[0]);assert.equal(s.credits,650)
 assert.ok(C.raid(s,0));assert.equal(startStrike(s),false)
})
test('lance telegraph survives save and can be dodged or blocked, mistiming costs shields',()=>{
 const s=begin()
 s.bots=s.bots.filter(b=>b.part)
 while(!s.operation.blast||s.operation.blast.at-s.time>1.12)tick(s,[{brake:true}],1/60)
 for(const type of ['pulse','dodge','idle']){
  const trial=checkpoint(s),p=trial.pilots[0]
  for(let j=0;j<79;j++)tick(trial,[{pulse:type==='pulse'&&j===1,strafe:type==='dodge'?1:0}],1/60)
  assert.equal(p.shield,type==='idle'?20:68)
  assert.ok(trial.events.some(e=>e.kind==='lance'))
  if(type==='pulse')assert.equal(pulse(trial,p),false)
 }
})
test('the reactor is protected outside 132 metres, close-range fire works',()=>{
 const s=begin(),p=s.pilots[0]
 s.bots=[];tick(s,[{brake:true}],1/60)
 s.bots=s.bots.filter(b=>b.part===3)
 const core=s.bots[0];assert.equal(core.x,banks[2].x)
 for(let i=0;i<50;i++)tick(s,[{lock:true,fire:true,brake:true}],1/60)
 assert.equal(core.hp,core.max)
 p.z=-75
 for(let i=0;i<35;i++)tick(s,[{lock:true,fire:true,brake:true}],1/60)
 assert.ok(core.hp<core.max)
})
test('a wingmate can claim salvage once and steer to the squad escape gate',()=>{
 const s=begin();C.addPilot(s,1,false)
 const p=s.pilots[1];p.x=90;p.shield=5;p.torpedoes=0;p.missiles=0;p.heat=.96;p.boost=.1
 drop(s,{...p,evil:true});recover(s,.016);recover(s,.016)
 assert.equal(s.pods.length,0);assert.equal(p.torpedoes,1);assert.equal(p.missiles,1);assert.equal(p.shield,37);assert.equal(p.boost,1)
 assert.equal(controlPacket({pulse:1}).pulse,false)
 tick(s,[{},controlPacket({pulse:true})],1/60)
 assert.ok(p.fieldUntil>s.time)
 s.operation.stage='escape';s.operation.phaseAt=-3;s.bots=[]
 for(let j=0;j<3;j++){Object.assign(p,exitGate(s));tick(s,[{},{}],1/60)}
 assert.ok(s.report.reward>0)
})
test('old versions load with no medals and corrupt checkpoints fail validation',()=>{
 const old=C.fresh()
 delete old.records;delete old.pods;delete old.operation
 const restored=checkpoint(old)
 assert.equal(restored.records.length,6);assert.equal(restored.pods.length,0)
 const s=begin();s.operation.gate=4;assert.throws(()=>checkpoint(s))
 s.operation.gate=0;s.pods.push(null);assert.throws(()=>checkpoint(s))
})
