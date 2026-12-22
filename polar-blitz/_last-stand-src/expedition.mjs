import assert from 'node:assert/strict'
import {terrain} from './world.mjs'
import {start,step,action} from './match.mjs'
const game=()=>start({seed:41,human:3,count:0,coop:false,landing:0,recovery:true,seconds:360})
const spawn=(a,x,z)=>Object.assign(a,{x,z,y:terrain(x,z),drop:false,yaw:0,pitch:0})
const run=(g,n,c=[])=>{for(let i=0;i<n;i++)step(g,c,1/30)}
for (const d of game().w.decks){
 const g=game(),a=g.players[0]
 spawn(a,d.x+d.w+1,d.z)
 assert.equal(action(g,a)?.kind,'deck')
 run(g,1,[{use:true}])
 assert.equal(a.y,d.top)
 run(g,22,[{s:1}])
 assert(a.y<d.top,d.k)
}
let g=game(),[p,q,r]=g.players
spawn(p,0,0);spawn(q,0,-20);spawn(r,3,-20);p.gun=1;q.team=r.team=1;g.cfg.coop=true
run(g,1,[{fire:true,pitch:.004,scan:true,mark:{x:7,z:9}}])
assert(q.down,'down')
assert.equal(g.scans[0].spots.length,2)
assert.equal(g.marks[0].x,7)
run(g,78)
assert(!q.down&&q.hp>=85,'rescue')
g=game()
spawn(g.players[0],0,0);spawn(g.players[1],0,-20);g.players[0].gun=1
run(g,1,[{fire:true,pitch:.004}])
assert(g.players[1].down,'reserve')
run(g,130)
assert(!g.players[1].dead&&!g.players[1].reserve&&g.players[1].drop,'redeploy')
g=game()
run(g,970)
assert(g.cache,'cache')
Object.assign(g.players[0],g.cache,{drop:false})
run(g,1,[{use:true}])
assert.equal(g.cache,null)
assert.equal(g.players[0].shield,100)
