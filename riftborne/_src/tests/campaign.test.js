import test from 'node:test'
import assert from 'node:assert/strict'
import * as T from 'three'
import * as C from '../src/campaign.js'
import {tick,entry,cacheSpot} from '../src/sim.js'
import {surface} from '../src/terrain.js'
import {fighter,cockpit,weapon,guard} from '../src/models.js'
import {page} from '../src/menus.js'
import {Link} from '../src/link.js'
function run(s,n,input={},obs=[]){for(let j=0;j<n*60;j++)tick(s,[{...input}],1/60,obs)}
const roundTrip=s=>C.restore(JSON.stringify(C.snapshot(s)))
const travel=(s,i)=>{assert.ok(C.command(s,'travel',i));run(s,3);assert.equal(s.world,i)}
function board(s){
 assert.ok(C.command(s,'use'));run(s,1.8);assert.equal(s.phase,'seated')
 assert.ok(C.command(s,'use'));run(s,3.5);assert.equal(s.phase,'orbit')
}
function battle(s,obs=[]){
 for(let j=0;j<60*140&&s.bots.some(a=>a.evil);j++){
  const k={fire:true,lock:true,strafe:.4*Math.cos(j/105),forward:s.phase==='ground'?.29:0}
  tick(s,[k],1/60,obs)
 }
 assert.equal(s.bots.filter(b=>b.evil).length,0,'Battle on '+s.world+' / '+s.phase)
}
test('walk to ship, board, launch, jump, defeat both waves, land and take relay',()=>{
 let s=C.fresh();run(s,.9,{forward:1});board(s);travel(s,1)
 assert.ok(!C.command(s,'use'))
 run(s,2,{fire:true,lock:true});s=roundTrip(s)
 battle(s);assert.equal(s.wave,1);assert.ok(s.cleared[1]);assert.equal(s.owners[1],0)
 assert.ok(C.command(s,'use'));run(s,4.5);assert.equal(s.phase,'ground')
 battle(s);assert.equal(s.owners[1],0)
 Object.assign(s.pilots[0],{x:0,z:-26});run(s,5)
 assert.equal(s.owners[1],1);assert.ok(s.credits>2000)
 run(s,23);assert.equal(s.raid.world,0)
 Object.assign(s.pilots[0],{x:0,z:10});board(s);travel(s,0);battle(s)
 assert.equal(s.defended,1);assert.equal(s.raid,null);assert.equal(s.owners[0],1)
})
test('all five hostile worlds can be cleared against actual terrain and cover',()=>{
 let s=C.fresh()
 for(let j=1;j<=5;j++){
  s.world=j;C.encounter(s,'orbit');battle(s)
  Object.assign(s.pilots[0],entry);run(s,4.6);assert.equal(s.phase,'ground')
  const sc=new T.Scene(),e=surface(sc,j);e.update(7.4,.016)
  battle(s,e.obstacles)
  Object.assign(s.pilots[0],{x:0,z:-26});run(s,5,{},e.obstacles);assert.equal(s.owners[j],1)
  s=roundTrip(s)
  if(s.raid){s.world=s.raid.world;C.encounter(s,"orbit");battle(s);assert.equal(s.raid,null)}
 }
 assert.ok(s.won);assert.equal(s.liberated,5)
})
test('lost raid can be retaken, no soft lock',()=>{
 const s=C.fresh();C.raid(s,0);s.raid.left=.05;run(s,.2)
 assert.equal(s.owners[0],0);assert.equal(s.bots.length,4)
 battle(s);Object.assign(s.pilots[0],{x:0,z:-26});run(s,5);assert.equal(s.owners[0],1)
})
test('station trades, caps, fleet persistence, repair drone and pickups',()=>{
 const s=C.fresh()
 assert.ok(!C.purchase(s,7));assert.equal(s.credits,650)
 s.credits=30000;s.hulls[0]=10
 for(const i of [0,1,2,3,4,6,7,7,8])assert.ok(C.purchase(s,i))
 assert.ok(!C.purchase(s,8));assert.equal(s.ship,2);assert.equal(s.hulls[2],251)
 C.encounter(s,'orbit');assert.equal(s.bots.length,2);assert.ok(!C.purchase(s,2))
 s.pilots[0].hp=100;run(s,1);assert.ok(s.hulls[2]>103)
 let restored=roundTrip(s);assert.equal(restored.droid,true);assert.deepEqual(restored.hulls,s.hulls)
 C.encounter(s,'ground');Object.assign(s.pilots[0],cacheSpot);run(s,.5);assert.equal(s.pilots[0].gun,3)
})
test('four pilot combat, death, respawn and host-only checkpoint',()=>{
 const s=C.fresh();for(let i=1;i<=3;i++)C.addPilot(s,i,!!(i%2))
 C.raid(s,0);C.encounter(s,'orbit')
 for(let j=0;j<900;j++)tick(s,Array.from({length:4},()=>({fire:true,lock:true})),1/60)
 assert.ok(s.pilots.some(p=>p.score>0))
 assert.equal(roundTrip(s).pilots.length,1)
 s.pilots[0].dead=.4;s.pilots[0].hp=0;run(s,.6);assert.ok(s.pilots[0].hp>0)
 assert.throws(()=>C.restore('{"version":1}'))
})
test('menus render for campaign and player roles with no network',()=>{
 const s=C.fresh(),p=s.pilots[0],net=new Link(()=>{},()=>{},()=>{})
 for(let view of ['home','intro','pause','prefs','help','reset','multi','room','shop','log','victory']){
  let html=page(view,{s,p,net,settings:{quality:1,motion:false,invert:false,sensitivity:1},tab:0,size:2,mode:'coop',seed:'',local:false})
  assert.ok(html.includes('button'));assert.ok(!html.includes('undefined'))
 }
})
test('all craft, weapon and guard animation transforms stay finite',()=>{
 const models=[guard(true),guard(false)]
 for(let i=0;i<3;i++)models.push(fighter(i),fighter(i,true),cockpit(i))
 for(let i=0;i<4;i++)models.push(weapon(i))
 for(let o of models){o.userData.animate?.(7.45,.92,.4,.8);o.updateMatrixWorld();let box=new T.Box3().setFromObject(o)
  assert.ok(!box.isEmpty());assert.ok(box.max.toArray().every(Number.isFinite))}
})
