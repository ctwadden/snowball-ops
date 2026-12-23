import assert from 'node:assert/strict'
import {start,step,action} from './match.mjs'
import {landingZone} from './operations.mjs'
import {power} from './armory.mjs'
import {unpack,packet} from './motion.mjs'
import {terrain,blocked} from './world.mjs'

const cfg={seed:12,count:2,human:2,seconds:600,skill:'easy',scavenge:true,role:1}
const g=start(cfg),[p,q]=g.players
const tick=(cmd={},n=1)=>{while(n-->0)step(g,[cmd,{}],1/30)}
assert.equal(p.bag,2)
assert.equal(power(p,{}),6)
assert.equal(power(p,{magnify:3}),3)
tick({role:3});assert.equal(p.bag,8)
const v=g.rides.find(v=>v.type==='heli'),h=g.w.homes[0]
assert(g.rides.filter(v=>v.type==='heli').every(v=>landingZone(g,v)))
assert(!landingZone(g,v,h.x,h.z))
Object.assign(p,{drop:false,x:v.x,y:v.y,z:v.z})
tick({use:true});tick({},80);assert(p.y>v.oy||p.y>terrain(p.x,p.z)+20)
assert.equal(action(g,p).label,'Bail out')
tick({land:true});tick({},180)
assert(v.parked);assert.equal(action(g,p).label,'Exit')
tick({land:true});tick({},70);assert(!v.parked&&p.y>terrain(p.x,p.z)+20)
tick({land:true});tick({},180);tick({use:true})
assert.equal(p.ride,-1);assert(!p.drop)
p.shield=0;tick({plate:true});tick({},12);p.hit=.2;tick({},50);assert.equal(p.shield,0);assert.equal(p.plates,2)
tick({plate:true});tick({},60);assert.equal(p.shield,50);assert.equal(p.plates,1)
tick({trap:true});tick({},50);assert.equal(g.traps.length,1)
Object.assign(q,{x:p.x+.5,z:p.z,y:p.y,drop:false,shield:0,guard:0})
tick();assert.equal(g.traps.length,0);assert(q.slowUntil>g.time&&q.hp<125)
Object.assign(p,{x:h.x+10,y:h.y,z:h.z,yaw:-Math.PI/2,pitch:0,gun:6,bag:64})
for(let i=2;i>=0;i--){
 p.ammo[6]=1;p.cd=p.reload=0;tick({trigger:true})
 assert.equal(h.hp,i)
}
assert(!blocked(g.w,h.x+6,h.y,h.z,.3))
const other=start(cfg)
const snap=unpack(other,JSON.parse(JSON.stringify(packet(g,[]))))
assert.equal(other.w.homes[0].hp,0)
assert.equal(snap.players[0].plates,1)
assert.equal(snap.players[0].roleID,3)
console.log('Field gear, cameras’ zoom, landing, takeoff, exit, trap, demolition and sync passed')
