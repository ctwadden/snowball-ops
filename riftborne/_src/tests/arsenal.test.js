import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,encounter,addPilot,purchase,guardMax,restore,snapshot,dist} from '../src/campaign.js'
import {sites,hostileSites,siteDepth} from '../src/sites.js'
import {tick} from '../src/sim.js'
import {instruments} from '../src/instruments.js'
import {controlPacket} from '../src/link.js'

function fly(s,n,k={},fps=60){
 for(let i=0;i<n;i++)tick(s,[{...k}],1/fps)
}
function aim(p,a){
 p.yaw=Math.atan2(p.x-a.x,p.z-a.z)
 p.pitch=Math.asin((a.y-p.y)/dist(a,p))
}
function ship(s,id,z,evil=true){
 addPilot(s,id,evil)
 return Object.assign(s.pilots.at(-1),{x:0,y:0,z,hurt:s.time,shield:0})
}
function cockpit(s){
 const fields={},nodes={}
 instruments(s,s.pilots[0],{project:()=>({x:50,y:50,off:false})},false,
  (key,value)=>fields[key]=value,key=>nodes[key]??={style:{}})
 return {...fields,nodes}
}
test('throttle holds on release, tightens turns and brakes without reversing at different frame rates',()=>{
 for(const fps of [30,60,120])for(const phase of ['orbit','air']){
  const s=fresh(),p=s.pilots[0];encounter(s,phase)
  fly(s,fps,{forward:1},fps)
  assert.equal(p.throttle,1)
  fly(s,1,controlPacket({nudge:-.25}),fps);fly(s,4,{},fps)
  assert.equal(p.throttle,.75)
  fly(s,1,controlPacket({preset:.5}),fps);fly(s,4,{},fps)
  assert.equal(p.throttle,.5);assert.equal(p.agility,1)
  const yaw=p.yaw,front=p.z
  fly(s,2*fps,{forward:-1,boost:true},fps)
  const stopped=p.z;fly(s,fps,{forward:-1},fps)
  assert.ok(p.z<=stopped&&stopped<front);assert.equal(p.yaw,yaw)
  assert.equal(p.throttle,0);assert.ok(Math.abs(p.vz)<.02)
  fly(s,4,{forward:1},fps);fly(s,fps,{brake:true},fps)
  assert.equal(p.throttle,0);assert.ok(Math.abs(p.vz)<.01)
 }
})
test('seeker waits for a lock, follows a moving hostile, detonates once, then reloads',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'orbit')
 const a=ship(s,1,-125),friendly=ship(s,2,-115,false)
 fly(s,1,controlPacket({missile:true}));fly(s,22)
 assert.equal(p.missiles,4);assert.equal(p.lockId,1);assert.equal(s.ordnance.length,0)
 fly(s,17);assert.equal(p.missiles,3);assert.equal(s.ordnance.length,1)
 assert.match(cockpit(s).fireControl,/LOCKED/)
 a.x=15;fly(s,35)
 assert.ok(a.dead);assert.equal(friendly.hp,125);assert.equal(p.score,1)
 assert.ok(s.events.some(e=>e.kind==='burst'&&e.big&&!e.impact))
 assert.equal(s.ordnance.length,0)
 fly(s,710);assert.equal(p.missiles,4)
})
test('seeker queue expires without a target and cannot acquire allies',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'orbit');ship(s,1,-100,false)
 fly(s,1,{missile:true});assert.match(cockpit(s).fireControl,/Aim at a hostile/)
 fly(s,116);ship(s,2,-100);fly(s,45)
 assert.equal(p.queued,0);assert.equal(p.missiles,4);assert.equal(s.ordnance.length,0)
})
test('torpedo direct hit, nearby blast damage and ally safety',()=>{
 const s=fresh();encounter(s,'orbit')
 const direct=ship(s,1,-110),wing=ship(s,2,-110),friendly=ship(s,3,-110,false)
 wing.x=22;friendly.x=9
 fly(s,1,controlPacket({torpedo:true}));fly(s,40)
 assert.ok(direct.dead);assert.ok(wing.hp>0&&wing.hp<125);assert.equal(friendly.hp,125)
 assert.equal(s.pilots[0].torpedoes,1);assert.equal(s.pilots[0].hp,125)
 fly(s,1050);assert.equal(s.pilots[0].torpedoes,2)
})
test('Pip protects the rear arc, ignores friendly ships and cannot be bought twice',()=>{
 const s=fresh()
 assert.ok(purchase(s,10));assert.equal(s.credits,150);s.credits+=500
 assert.equal(purchase(s,10),false)
 encounter(s,'orbit')
 const a=ship(s,1,-85),b=ship(s,2,100),c=ship(s,3,67,false)
 c.yaw=Math.PI/2 // Keep the second pilot’s own turret clear of both targets.
 fly(s,4);assert.equal(a.hp,125);assert.equal(b.hp,113);assert.equal(c.hp,125)
 assert.equal(s.pilots[0].gunnerId,2);assert.match(cockpit(s).crew,/FIRING/)
 b.z=220;fly(s,26);assert.equal(b.hp,113)
 s.pilots[0].yaw=Math.PI;fly(s,2)
 assert.equal(a.hp,113);assert.equal(s.pilots[0].gunnerId,1)
})
test('directional shield separates full absorption, penetration, collapse and regeneration',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'orbit')
 ship(s,1,-70)
 tick(s,[{},{fire:true}],1/60)
 assert.ok(p.shield<guardMax(s)&&p.absorbed>0);assert.equal(p.hp,125);assert.equal(p.penetration,0)
 const hud=cockpit(s)
 assert.match(hud.vitals,/HOLDING/);assert.match(hud.vitals,/rotate\(0\)/)
 assert.equal(hud.nodes.shieldFX.hidden,false)
 fly(s,14);p.shield=2;tick(s,[{},{fire:true}],1/60)
 assert.equal(p.shield,0);assert.ok(p.hp<125);assert.match(cockpit(s).vitals,/HULL HIT/)
 fly(s,60);assert.match(cockpit(s).vitals,/OFFLINE/);assert.equal(cockpit(s).nodes.shieldFX.hidden,true)
 fly(s,195);assert.match(cockpit(s).vitals,/CHARGING/)
})
test('the first silo collapses, pays once and the state persists through midair saves',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'air')
 const a=sites(0)[8]
 assert.deepEqual(hostileSites(s,p).map(a=>a.index),[8,9])
 aim(p,a);fly(s,1,{torpedo:true});fly(s,12)
 const saved=restore(JSON.stringify(snapshot(s)));assert.equal(saved.ordnance.length,1)
 fly(saved,60);assert.equal(saved.integrity[0][8],0);assert.equal(saved.credits,830)
 assert.ok(saved.events.some(e=>e.kind==='burst'&&e.site===8))
 const again=restore(JSON.stringify(snapshot(saved)))
 assert.equal(again.integrity[0][8],0);assert.deepEqual(hostileSites(again,again.pilots[0]).map(a=>a.index),[9])
 encounter(again,'ground');assert.equal(hostileSites(again,again.pilots[0]).length,0)
})
test('hostile base roof hits open the ground assault by reducing the next garrison',()=>{
 const s=fresh(),p=s.pilots[0];s.world=1;s.cleared[1]=true;encounter(s,'air')
 const a=sites(1)[6]
 assert.equal(siteDepth(a,{x:a.x,y:90,z:a.z},{x:0,y:-1,z:0}),90-a.h)
 Object.assign(p,{x:a.x,y:75,z:a.z+115,vz:0,throttle:0})
 aim(p,a);fly(s,1,{torpedo:true});fly(s,60);assert.equal(s.integrity[1][6],0)
 encounter(s,'ground');assert.equal(s.bots.length,3)
 const b=sites(1)[2]
 Object.assign(p,{x:b.x,y:1.7,z:b.z+15});aim(p,b)
 fly(s,120,{fire:true});assert.equal(s.integrity[1][2],0)
 encounter(s,'ground');assert.equal(s.bots.length,2)
})
test('ship upgrades persist, legacy campaigns gain equipment, invalid ammo and buildings are rejected',()=>{
 const s=fresh();s.credits=2500
 for(const i of [10,11,12])assert.ok(purchase(s,i))
 encounter(s,'orbit');const p=s.pilots[0]
 assert.equal(p.shield,106);assert.equal(p.missiles,6);assert.equal(p.torpedoes,3)
 p.shield=0;p.hurt=s.time;fly(s,185);assert.ok(p.shield>0)
 const restored=restore(JSON.stringify(snapshot(s)))
 assert.ok(restored.gunner&&restored.rack&&restored.barrier)
 const old=snapshot(fresh());for(const key of ['gunner','rack','barrier','integrity','ordnance'])delete old[key]
 const migrated=restore(JSON.stringify(old))
 assert.equal(migrated.pilots[0].missiles,4);assert.equal(migrated.integrity[5].length,10)
 old.pilots[0].missiles=-1;assert.throws(()=>restore(JSON.stringify(old)))
 migrated.integrity[2][5]=-2;assert.throws(()=>restore(JSON.stringify(migrated)))
})
test('tap a site to line up the torpedo, with immediate manual override and host validation',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'air')
 assert.equal(controlPacket({designate:-5}).designate,undefined)
 fly(s,1,controlPacket({designate:0}));assert.equal(p.siteAim,-1)
 fly(s,1,controlPacket({designate:8}));fly(s,24)
 assert.equal(p.siteAim,8);assert.match(cockpit(s).fireControl,/ON TARGET/)
 fly(s,1,{torpedo:true});fly(s,1,{dx:.12});assert.equal(p.siteAim,-1)
 fly(s,60);assert.equal(s.integrity[0][8],0)
})
