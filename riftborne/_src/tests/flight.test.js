import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,restore,snapshot,encounter,command,raid,addPilot} from '../src/campaign.js'
import {tick} from '../src/sim.js'
import {nextGate,safeY} from '../src/flight.js'
import {controlPacket} from '../src/link.js'
const fly=(s,n,k={})=>{for(let i=0;i<n;i++)tick(s,{0:{...k}},1/60)}
test('original save, two takeoff choices, atmospheric return, orbital descent and touchdown',()=>{
 const old=fresh();delete old.routes;old.phase='seated'
 const s=restore(JSON.stringify(old))
 assert.equal(s.routes.length,6)
 assert.ok(command(s,'fly'));fly(s,160);assert.equal(s.phase,'air')
 fly(s,295);assert.equal(s.routes[0].next,1);assert.equal(s.credits,720)
 const back=restore(JSON.stringify(snapshot(s)))
 assert.equal(back.pilots[0].z,s.pilots[0].z);assert.equal(back.routes[0].next,1)
 assert.ok(command(back,'orbit'));fly(back,150);assert.equal(back.phase,'orbit')
 assert.ok(command(back,'fly'));fly(back,201);assert.equal(back.phase,'air')
 assert.ok(command(back,'land'));fly(back,235);assert.equal(back.phase,'ground')
 assert.ok(command(old,'use'));fly(old,205);assert.equal(old.phase,'orbit')
 const broken=snapshot(s);broken.routes[0].next=-1;assert.throws(()=>restore(JSON.stringify(broken)))
})
test('all six circuits fly end to end using normal controls, including scout combat and lap credit',()=>{
 for(let i=0;i<6;i++){
  const s=fresh(),p=s.pilots[0];s.world=i;encounter(s,'air')
  const route=s.routes[i]
  for(let j=0;j<60*240&&!route.laps;j++){
   fly(s,1,{lock:true,fire:!!s.bots.length})
   assert.ok(Number.isFinite(p.y)&&p.y>=safeY(p.x,p.z,i))
  }
  assert.equal(s.kills,2);assert.equal(s.falls,0);assert.equal(route.laps,1);assert.equal(route.next,0)
  assert.equal(s.credits,650+70*12+420+240);assert.ok(route.best>0)
  const checkpoint=restore(JSON.stringify(snapshot(s)))
  assert.equal(checkpoint.routes[i].best,route.best)
 }
})
test('hover, bank, boost, descent, formation scoring and a raid while airborne',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'air')
 fly(s,60,{brake:true});assert.ok(Math.abs(p.vz)<.5)
 fly(s,60,{up:1});assert.ok(p.y>105)
 fly(s,60,{turn:-.5,up:-1,boost:true});assert.ok(p.roll<-.2&&p.y<105&&p.boost<1&&p.yaw<0)
 addPilot(s,1,false);addPilot(s,2,true)
 Object.assign(s.pilots[2],nextGate(s));fly(s,1);assert.equal(s.routes[0].next,0)
 Object.assign(s.pilots[1],nextGate(s));fly(s,1);assert.equal(s.routes[0].next,1)
 assert.ok(raid(s,0));assert.equal(command(s,'land'),false)
 command(s,'orbit');fly(s,140);assert.ok(s.bots.some(b=>b.evil))
 assert.equal(command(s,'fly'),false)
 const k=controlPacket({brake:true,preset:.5,tilt:6,turn:-5})
 assert.ok(k.brake&&k.preset===.5&&k.tilt===1&&k.turn===-1)
})
test('orbital throttle starts at zero, banks into turns, brakes and does not drift with missing input',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'orbit')
 fly(s,25,controlPacket({}));assert.equal(p.z,0)
 fly(s,60,controlPacket({preset:.5,turn:.24}))
 assert.ok(p.z<-12&&p.roll>.05)
 fly(s,60,controlPacket({brake:true}))
 assert.ok(Math.abs(p.vz)<.1)
})
