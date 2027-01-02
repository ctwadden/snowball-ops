import test from 'node:test'
import assert from 'node:assert/strict'
import {fresh,addPilot,deploy,snapshot} from '../src/campaign.js'
import {visit,advance,issue} from '../src/front.js'
import {match,position,matchStep} from '../src/party.js'
import {control} from '../src/sim.js'
import {encode,decode} from '../src/wire.js'
import {Link} from '../src/link.js'
import {EventEmitter} from 'node:events'
const dt=1/60
test('stop at an engineer to escort, without auto-detaining during occupation',()=>{
 for(const mode of ['protect','occupy']){
  const s=fresh(),p=s.pilots[0]
  visit(s);issue(s,0,'muster-'+mode)
  const a=s.colony.people[0]
  p.x=a.x;p.z=a.z+2
  for(let i=0;i<12;i++)advance(s,{},dt)
  assert.equal(a.state,'waiting')
  for(let i=0;i<30;i++)advance(s,{},dt)
  assert.equal(a.state,mode==='protect'?'running':'waiting')
 }
})
for(const mode of ['duel','dogfight'])test(mode+' trades count for both sides on the last tick in either order',()=>{
 for(const reverse of [true,false]){
  const s=match(mode)
  addPilot(s,1,true);position(s,s.pilots[1])
  if(reverse)s.pilots.reverse()
  for(let j=0;j<4500&&s.match.winner<0;j++)matchStep(s,{0:{fire:true,lock:true},1:{fire:true,lock:true}},dt,[])
  assert.equal(s.match.winner,2)
  assert.deepEqual(s.match.score,[5,5])
 }
})
test('early second tap does not shorten cooldown and clears on save, deployment, or weapon change',()=>{
 const s=fresh(),p=s.pilots[0]
 const frame=(tap=false,gun=-1)=>{s.time+=dt;control(s,p,{tap,gun},dt,[],false)}
 frame(true)
 const first=p.shot
 frame();frame();frame(true)
 assert.equal(p.shot,first)
 assert.ok(p.tapUntil>s.time)
 assert.equal(snapshot(s).pilots[0].tapUntil,undefined)
 for(let i=0;i<20;i++)frame()
 assert.ok(p.shot-first>=.175)
 assert.equal(s.events.filter(e=>e.kind==='ray').length,2)
 p.cool=.1;frame(true);frame(false,1);assert.equal(p.tapUntil,undefined)
 p.cool=.1;frame(true);deploy(s,p);assert.equal(p.tapUntil,undefined)
})
test('compressed frames are independently decodable and guest command packets remain small',()=>{
 let packet={kind:'frame',state:fresh(),paused:false}
 const raw=encode(packet,false),packed=encode(packet,true)
 assert.ok(packed.length<raw.length)
 assert.deepEqual(decode(packed.buffer,true),decode(raw,true))
 assert.throws(()=>decode(packed,false))
 assert.throws(()=>decode(Uint8Array.of(82,255,255,255),true))
 assert.throws(()=>decode(packed.subarray(0,12),true))
 const input={kind:'input',input:{fire:true,gun:4}}
 assert.deepEqual(decode(encode(input,true),false),input)
})
test('one broadcast supports both original and new PeerJS receivers',()=>{
 const h=new Link(()=>{},()=>{},()=>{})
 const outputs=[]
 h.peer={};h.cap=4;h.side='host'
 for(let i=0;i<3;i++){
  const c=Object.assign(new EventEmitter(),{open:true,peer:'guest-'+i,metadata:i?{riftFrames:1}:{},send(data){outputs[i]=data}})
  h.wire(c,true);c.emit('open')
 }
 h.broadcast({kind:'frame',state:fresh()})
 assert.equal(outputs.length,3)
 assert.ok(outputs[1].byteLength<outputs[0].byteLength)
 assert.equal(outputs[2],outputs[1])
 assert.deepEqual(decode(outputs[1],true),decode(outputs[0],true))
})
test('a protective radio order reaches nine metres but cannot rescue someone from across town',()=>{
 const s=fresh(),p=s.pilots[0];visit(s);issue(s,0,'muster-protect')
 const a=s.colony.people[0];p.x=a.x;p.z=a.z-11
 assert.equal(issue(s,0,'interact'),false)
 p.z=a.z-9;assert.equal(issue(s,0,'interact'),true)
 assert.equal(a.state,'running')
})
