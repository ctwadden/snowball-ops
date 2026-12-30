import assert from 'node:assert/strict'
import {fresh,step} from './ops.mjs'
import {floor} from './fields.mjs'
import {routes,warning,drag} from '../alpine.mjs'
const tick=(g,n,c={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,{},{}])}
for(const map of [0,1,2])for(const frontier of [true,false]){
 const g=fresh(map,[0,1,0],frontier),[a,b,c]=g.players
 g.time=1
 Object.assign(c,{x:a.x,z:a.z});tick(g,1,{signal:true});tick(g,89)
 assert.equal(g.alpine.wires.length,1)
 Object.assign(b,{x:a.x+2,z:a.z});tick(g,1)
 assert.equal(g.alpine.flares.length,1);assert.equal(g.alpine.wires.length,0)
 tick(g,1,{fire:true});assert.equal(g.alpine.shots.length,1)
 a.trap=5;tick(g,1,{command:true});assert.equal(g.signals.length,1)
 const i=frontier?1:0,q=routes(g)[i]
 Object.assign(b,{x:q.x,z:q.z,y:floor(q.x,q.z,map)})
 Object.assign(c,{x:q.x+2,z:q.z,y:floor(q.x+2,q.z,map)})
 tick(g,1,{slide:i+1});assert(warning(g,b).includes('Avalanche'))
 tick(g,265);assert.equal(b.hp,125);tick(g,110)
 assert(b.dead);assert.equal(a.score,1);assert.equal(c.hp,125)
 assert(drag(g,c)<.5)
 tick(g,160);assert.equal(a.score,1)
 g.time+=34;tick(g,2);assert(!g.alpine.slides.length)
}
console.log('Classic and Frontier, all three maps, ally immunity, trigger, manual flare, gunfire and slides passed')
