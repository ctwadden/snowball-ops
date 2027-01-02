import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {fresh,encounter,snapshot,restore} from '../src/campaign.js'
import {visit,issue} from '../src/front.js'
import {defend} from '../src/transmission.js'
import {ordersFor,Captain} from '../src/vale.js'
import {lines} from '../src/lines.js'

const scene=()=>{
 const s=fresh();visit(s)
 return [s,s.pilots[0],s.colony]
}
test('opening is a contiguous 33 second track and all radio cues have transcripts and fit the file',()=>{
 const audio=readFileSync(new URL('../assets/vale.mp3',import.meta.url))
 assert.ok(audio.length<1000000)
 let time=0
 for(const key of ['voice','night','fleet','home','key','promise']){
  assert.ok(Math.abs(lines[key][0]-time)<.001);time+=lines[key][1]
 }
 assert.ok(time>33&&time<34)
 for(const [start,duration,text] of Object.values(lines)){
  assert.ok(text&&start>=0&&duration>1&&start+duration<audio.length/6000)
 }
})
test('briefing follows the selected weapon, defence plan and wave',()=>{
 const [s,p,c]=scene()
 assert.deepEqual(ordersFor(s,p,'signal'),['brief'])
 p.gun=0;assert.deepEqual(ordersFor(s,p,'signal'),[])
 defend(s,true)
 assert.equal(ordersFor(s,p,'front')[0],'prep')
 c.wave=2;assert.equal(ordersFor(s,p,'front')[0],'second')
 c.phase='done';c.outcome={mode:'lost'};assert.equal(ordersFor(s,p,'front')[0],'lost')
 c.outcome.mode='protect';assert.equal(ordersFor(s,p,'front')[0],'won')
})
test('warnings override directions, rescue guidance uses the closest active lane',()=>{
 const [s,p,c]=scene();defend(s,false)
 assert.equal(ordersFor(s,p)[0],'walker')
 c.rounds=[{kind:'siege',to:{x:p.x,z:p.z}}];assert.equal(ordersFor(s,p)[0],'out')
 c.rounds=[];c.people[1].state='taken';assert.equal(ordersFor(s,p)[0],'catch')
 c.people[1].state='waiting';s.bots=[]
 for(const a of c.people){
  p.x=a.x;p.z=a.z;assert.equal(ordersFor(s,p)[0],'escort')
  for(const b of c.people)b.state=b===a?'waiting':'running'
  p.x=0;p.z=0;assert.equal(ordersFor(s,p)[0],['west','north','east'][a.lane])
  for(const b of c.people)b.state='waiting'
 }
 c.sweepAt=30;assert.equal(ordersFor(s,p)[0],'lock')
 c.sweepAt=0;c.people[0].state='safe';assert.equal(ordersFor(s,p)[0],'first')
 c.people.push({state:'safe'});c.people.forEach(a=>a.state='safe')
 assert.equal(ordersFor(s,p)[0],'four')
})
test('co-op directions stay with the local role and stay out of versus, Quick Strike and enemy play',()=>{
 const [s,p]=scene();defend(s,false)
 for(const [duty,key] of [[2,'air'],[3,'orbit']])assert.equal(ordersFor(s,{...p,duty,id:1})[0],key)
 for(const patch of [{dead:1},{evil:true},{under:true}])assert.deepEqual(ordersFor(s,{...p,...patch}),[])
 for(const patch of [{match:{}},{training:true},{operation:{}}])assert.deepEqual(ordersFor({...s,...patch},p),[])
 assert.deepEqual(ordersFor(s,p,'pause'),[])
})
test('from town to a captured relay, directions follow pilot, blockade and progress',()=>{
 const [s,p]=scene();s.districts[0].held=1
 const next=()=>ordersFor(s,p)[0]
 assert.equal(ordersFor(s,p,'front')[0],'hangar')
 assert.equal(next(),'town');issue(s,0,'depart');assert.equal(next(),'ship')
 p.x=0;p.z=4;assert.equal(next(),'board');s.phase='seated';assert.equal(next(),'launch')
 encounter(s,'orbit');assert.equal(next(),'chart')
 s.raid={world:1};assert.equal(next(),'raid');s.raid=null
 s.world=1;encounter(s,'orbit');assert.equal(next(),'fight')
 s.wave=1;assert.equal(next(),'leader');s.bots=[];assert.equal(next(),'land')
 encounter(s,'ground');assert.equal(next(),'guard')
 s.bots=[];assert.equal(next(),'ring');s.won=true;assert.equal(ordersFor(s,p,'victory')[0],'win')
})
test('one audio source at a time, emergency interruption, captions-only, mute, and no save writes',()=>{
 const [s,p,c]=scene();defend(s,false)
 const el={},starts=[],mix=[]
 globalThis.document={body:{classList:{add(){},remove(){}}},getElementById(){return el}}
 let active=0
 const sound={settings:{radio:1,volume:.8},ctx:{currentTime:1,createBufferSource:()=>({
  connect(){},disconnect(){},start(...pos){starts.push(pos);active++;assert.equal(active,1)},stop(){active--}
 })},effects:{gain:{setTargetAtTime(v){mix.push(v)}}}}
 const r=new Captain(sound);r.ready=true;r.buffer={}
 const raw=JSON.stringify(snapshot(s))
 for(let i=0;i<50;i++)r.update(s,p,'',i*16)
 assert.equal(starts.length,1);assert.equal(starts[0][1],lines.walker[0])
 assert.equal(JSON.stringify(snapshot(s)),raw);assert.equal(ordersFor(restore(raw),p)[0],'walker')
 c.rounds.push({kind:'siege',to:{x:p.x,z:p.z}})
 r.update(s,p,'',830);assert.equal(starts.length,2);assert.equal(el.textContent,lines.out[2])
 r.stop();assert.ok(el.hidden);assert.equal(active,0);assert.equal(mix.at(-1),1)
 for(const mode of [2,0]){
  sound.settings.radio=mode;r.reset();r.update(s,p,'',4000)
  assert.equal(starts.length,2);assert.equal(el.hidden,mode===0)
 }
 delete globalThis.document
})

