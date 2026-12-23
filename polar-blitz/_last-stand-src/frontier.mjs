import assert from 'node:assert/strict'
import {start,step,lineOfFire,action} from './match.mjs'
import {terrain,dist} from './world.mjs'
import {packet,unpack} from './motion.mjs'
import {guns,zoom,capacity,loadTime,contents} from './armory.mjs'
const fresh=(opt={})=>start({seed:302,human:3,count:0,seconds:360,landing:0,support:true,...opt})
const run=(g,n,c=[])=>{for(let i=0;i<n;i++)step(g,c,1/30)}
const place=(p,x,z)=>Object.assign(p,{x,z,y:terrain(x,z),drop:false,yaw:0,pitch:0})
const snapshot=g=>{const guest=start(g.cfg);return Object.assign(guest,unpack(guest,JSON.parse(JSON.stringify(packet(g,[])))))}
{
 const g=fresh(),p=g.players[0],car=g.rides[0]
 place(p,car.x+1,car.z);run(g,1,[{use:true}])
 assert.equal(p.ride,0)
 run(g,17,[{m:1}])
 const first=-car.vz
 assert(first>9&&first<17)
 run(g,16,[{m:1}]);assert(-car.vz>first)
 const a={...p},v=-car.vz
 run(g,13);const coast=dist(a,p)
 assert(coast>4&&-car.vz<v&&-car.vz>4)
 const next=snapshot(g)
 assert(Math.abs(next.rides[0].vz-car.vz)<.01)
 run(g,24,[{low:true}]);assert(Math.abs(car.vz)<1)
 console.log('Sled coast in 0.43 s',coast.toFixed(2),'m')
}
{
 const g=fresh(),[p,q,r]=g.players
 place(p,0,0);place(q,0,-20);place(r,.89,-18)
 p.gun=1;q.bag=127;q.parts=65535;q.builds[5]=3+4+16+64
 const preview=lineOfFire(g,p,0,.005)
 assert.equal(preview.victim,q);assert(preview.head)
 run(g,1,[{touch:true,aim:true,pitch:.005,fire:true}])
 const e=g.events.find(o=>o.k==='shot')
 assert.equal(e.x,preview.end.x);assert.equal(e.z,preview.end.z)
 assert(q.dead)
 run(g,160);place(p,0,-18)
 assert.equal(action(g,p).kind,'body')
 run(g,1,[{use:true},{},{use:true}]);assert.equal(p.bag,127);assert.equal(r.bag,7)
 assert(q.looted);assert.notEqual(action(g,p)?.kind,'body')
 assert.equal(p.parts,65535)
 run(g,1,[{config:{gun:5,builds:p.builds.slice()}}])
 assert.equal(p.gun,5);assert.equal(zoom(p),8);assert.equal(capacity(p),112)
 assert.equal(snapshot(g).players[0].builds[5],87)
 assert(snapshot(g).players[1].looted)
}
{
 const g=fresh(),p=g.players[0]
 run(g,1,[{config:{gun:6,builds:guns.map(()=>255)}}])
 assert.equal(p.gun,0);assert.equal(p.builds[0],0)
 for(const [i,o] of g.w.loot.entries()){
  Object.assign(p,o,{drop:false})
  if(action(g,p)?.kind==='loot')run(g,1,[{use:true}])
 }
 assert.equal(p.bag,127)
 assert.equal(new Set(g.w.loot.map((o,i)=>contents(g,i).part)).size,9)
 assert(g.boxes.filter(Boolean).length<6)
 console.log('Crates',g.boxes.length,'collected',g.boxes.filter(a=>!a).length)
}
{
 const g=fresh({human:2,count:4,coop:true})
 run(g,1,[{},{order:0}]);const team=g.players.filter(o=>o.unit)
 assert.equal(team.length,3);assert(team.every(a=>a.drop&&!a.dead&&a.leader===1))
 run(g,195)
 assert(team.every(a=>!a.drop))
 const [p,q]=g.players
 place(p,0,0);place(q,4,0)
 for(const a of team)place(a,0,2)
 p.hp=36;p.last=g.time-2
 run(g,1,[{},{order:3}]);run(g,45);assert(p.hp>50,'medic')
 run(g,1,[{mark:{x:0,z:-25}}]);run(g,1,[{order:2}]);run(g,80)
 assert(team[1].z< -10,'cover')
 const other=snapshot(g)
 assert(other.players.filter(o=>o.unit).every(a=>a.order===2&&a.leader===0&&!a.dead))
 team[1].dead=true;run(g,1,[{order:1}]);assert(team[1].dead,'no respawn')
}
for(let k=0;k<guns.length;k++){
 const g=fresh(),[p,q]=g.players
 place(p,0,0);place(q,0,-15);p.bag=127;p.gun=k
 run(g,1,[{fire:true,pitch:-.03}]);assert(q.hp+q.shield<175,guns[k].name)
 run(g,1,[{reload:true}]);assert(p.reload>0)
 run(g,Math.ceil(loadTime(p)*30)+1);assert.equal(p.ammo[k],guns[k].cap)
}
{
 const g=fresh(),[p,q]=g.players
 place(p,0,0);place(q,0,-15);p.bag=127;p.gun=6
 q.ride=1;g.rides[1].driver=q.i;run(g,1,[{fire:true}])
 assert.equal(g.rides[1].hp,104)
}
for(const coop of [true,false]){
 const g=fresh({human:6,count:20,coop})
 run(g,1,g.players.slice(0,6).map(()=>({order:1})))
 for(let j=0;j<11500&&g.winner===-1;j++)step(g,[],1/30)
 assert.notEqual(g.winner,-1)
 assert(g.players.every(o=>Number.isFinite(o.hp+o.x+o.y+o.z)))
}
console.log('Shared targeting, pickups, inventory, attachments, squad, full rooms, launcher, weapons and vehicles OK')
