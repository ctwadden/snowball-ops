import {start,step,action} from './match.mjs'
import {terrain,dist,sites} from './world.mjs'
import assert from 'node:assert/strict'
const fresh=()=>start({seed:61,human:2,count:0,coop:false,seconds:360})
function run(g,n,c={}){for(let i=0;i<n;i++)step(g,[c],1/30)}
const spawn=(p,o,off=0)=>Object.assign(p,{x:o.x+off,z:o.z,y:terrain(o.x+off,o.z),yaw:0,pitch:0,drop:false})
for(const [j,v] of fresh().rides.entries()){
 let g=fresh(),p=g.players[0]
 spawn(p,v,2)
 assert.equal(action(g,p)?.kind,'ride')
 run(g,1,{use:true});assert.equal(p.ride,j);run(g,24,{m:1})
 assert(dist(v,p)>3)
 run(g,1,{use:true});run(g,210)
 assert.equal(p.ride,-1);assert(!p.drop)
}
for(const h of fresh().w.homes){
 let g=fresh(),a=g.players[0]
 spawn(a,h)
 assert.equal(action(g,a)?.kind,'loot')
 run(g,1,{use:true});assert.equal(a.shield,50)
 run(g,1,{use:true});assert.equal(a.y,h.top)
 run(g,75,{m:1,jump:true})
 assert(a.y<h.top-1)
}
{
 let g=fresh(),[p,q]=g.players
 spawn(p,sites[4]);spawn(q,sites[4]);q.z-=20
 p.gun=1;run(g,1,{fire:true,pitch:.004})
 assert(q.dead);assert.equal(g.winner,0)
}
for(let seed=0;seed<18;seed++){
 const g=start({seed,human:seed%2?6:1,count:[12,16,20][seed%3],seconds:seed%3===0?720:360,coop:seed%4===1})
 let r=Infinity
 for(let i=0;i<22000&&g.winner===-1;i++){
  step(g,[],1/30);assert(g.ring.r<=r+.001);r=g.ring.r
 }
 assert.notEqual(g.winner,-1);assert(g.players.every(p=>Number.isFinite(p.y+p.z+p.x+p.hp)))
 assert(g.players.some(p=>p.bot&&p.kills))
}
console.log('20 vehicles, supplies, all roofs, headshot, 18 storm matches and bot combat passed')
