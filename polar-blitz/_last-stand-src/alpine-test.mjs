import assert from 'node:assert/strict'
import {routes,drag,cooldown,warning,report,audible,advance,launchSlide} from './alpine.mjs'
import {step,start} from './match.mjs'
import {terrain} from './world.mjs'
import {packet,unpack} from './motion.mjs'
const cfg={seed:17,human:3,count:0,coop:false,seconds:600}
const run=(g,n,c={})=>{for(let i=0;i<n;i++)step(g,[c,{},{}],1/30)}
const place=(a,x,z)=>Object.assign(a,{x,z,y:terrain(x,z),yaw:0,drop:false})
{
 const g=start(cfg),[a,b,c]=g.players;c.team=a.team
 place(a,0,48);place(b,0,48);place(c,2,48)
 run(g,1,{wire:true});run(g,20)
 assert.equal(g.alpine.flares.length,0)
 place(b,1,52);run(g,25);assert.equal(g.alpine.wires.length,1)
 place(b,2,48.3);run(g,1);assert.equal(g.alpine.flares.length,1)
 assert(!g.alpine.wires.length)
 const ping=g.alpine.flares[0];place(b,18,46);run(g,3,{wire:true})
 assert.equal(ping.x,2);assert(!g.alpine.wires.length)
 assert.deepEqual(unpack(start(cfg),JSON.parse(JSON.stringify(packet(g,[])))).alpine,g.alpine)
 run(g,370);assert.equal(g.alpine.flares.length,0)
}
{
 const g=start(cfg),[a,b,c]=g.players;c.team=a.team
 place(a,0,48);place(b,0,-150)
 run(g,1,{trigger:true})
 const shot=g.alpine.shots[0]
 assert(audible(g,b,shot));assert(!audible(g,c,shot))
 place(a,-12,56);assert.equal(shot.z,48)
 run(g,126);assert(!g.alpine.shots.length)
 a.builds[0]=4;run(g,1,{trigger:true});assert(!g.alpine.shots.length)
 report(g,a,true);place(b,0,-302);assert(audible(g,b,g.alpine.shots[0]))
 run(g,186);assert(!g.alpine.shots.length)
}
for(const [i,q] of routes({w:true}).entries()){
 const g=start(cfg),[a,b,c]=g.players
 c.team=a.team;place(a,0,48);place(b,q.x,q.z);place(c,q.x+1,q.z)
 assert(!launchSlide(g,a,7))
 run(g,1,{slide:i+1})
 assert.equal(g.alpine.slides.length,1)
 assert(!launchSlide(g,c,i===0?2:1))
 assert(!launchSlide(g,b,i+1))
 assert(warning(g,b).startsWith('Avalanche'));assert.equal(cooldown(g,c),90)
 run(g,128);assert.equal(b.hp,125)
 run(g,65);assert(b.dead);assert.equal(c.hp,125)
 g.time+=.25;assert(drag(g,c)<.5)
 g.time+=38;advance(g,[],()=>true,()=>false,()=>{},()=>{})
 assert.equal(drag(g,c),1);assert.equal(g.alpine.slides.length,0)
}
console.log('Last Stand wire, teams, frozen pings, suppressors, snapshot, six valley sweeps and thaw passed')
