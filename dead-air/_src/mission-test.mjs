import {start,step} from './match.mjs'
import {dist,terrain,blocked} from './world.mjs'
import {packet,unpack} from './motion.mjs'
import assert from 'node:assert/strict'
const game=(cfg={})=>start({seconds:600,seed:42,route:0,human:1,coop:true,count:2,skill:'easy',...cfg})
const dt=1/30
function run(g,seconds,c={}){for(let i=0;i<Math.round(seconds*30);i++)step(g,[c],dt)}
function place(p,x,z,yaw=0){Object.assign(p,{x,z,y:terrain(x,z),yaw,vy:0})}
for(let route=0;route<3;route++){
 const g=game({route,human:2,count:5})
 for(const p of g.players)assert(!blocked(g.w,p.x,p.y,p.z),'Blocked start '+p.x+','+p.z)
}
{
 const g=game(),[a,b,c]=g.players
 place(b,240,0,0);place(a,240,7);c.dead=true
 g.brains[1].point=5
 run(g,.2);assert.equal(g.mission.report[0].level,0)
 place(a,240,-6);b.yaw=0;run(g,1.7)
 assert(g.mission.alerts>0);assert.equal(g.mission.report[0].state,'Calling')
 place(a,259,-18);run(g,1);assert.equal(g.mission.report[0].state,'Searching')
 assert.equal(g.mission.alarm,0)
 place(a,86,0);run(g,10);assert.equal(g.mission.report[0].state,'Patrol')
 console.log('Rear blind spot, confirmed contact, break sight, interrupt radio, search and escape passed')
}
{
 const g=game({human:2}),guest=game({human:2}),[a,b]=g.players
 place(a,259,-18);place(b,259,-17)
 step(g,[{use:true},{use:true}],dt)
 assert.equal(g.mission.carrier,0)
 a.off=true;step(g,[],dt);assert.equal(g.mission.carrier,-1)
 step(g,[{},{use:true}],dt);assert.equal(g.mission.carrier,1)
 place(b,319,73)
 for(let j=0;j<80;j++){
  step(g,[],dt)
  if(j%2===0)Object.assign(guest,unpack(guest,JSON.parse(JSON.stringify(packet(g,[])))))
 }
 assert.equal(guest.winner,0);assert.equal(guest.mission.carrier,1)
 console.log('Single pickup, disconnect drop, partner recovery and guest extraction at B passed')
}
{
 const g=game({human:2,hunt:true}),[a,b]=g.players
 place(b,259,-18);step(g,[{},{use:true}],dt);assert.equal(g.mission.carrier,-1)
 g.time=599.99;step(g,[],dt);assert.equal(g.winner,1)
 const k=game(),u=k.players[0];place(u,202,0,Math.PI/2);step(k,[{scan:true,yaw:Math.PI/2}],dt)
 assert.equal(k.mission.echo.length,1)
 assert(k.mission.report.some(r=>r.state==='Searching'))
 run(k,7);assert.equal(k.mission.echo.length,0)
 console.log('Manhunt defender restriction, deadline and echo lure passed')
}
function walk(g,path,low=true){
 let p=g.players[0]
 for(let [x,z] of path){
  let start=g.time
  while(dist(p,{x,z})>.4&&g.winner<0){
   if(g.time-start>Math.hypot(x-p.x,z-p.z)/2+65)throw Error('Blocked at '+p.x+','+p.z+' toward '+x+','+z)
   step(g,[{yaw:Math.atan2(x-p.x,p.z-z),m:1,low}],dt)
  }
 }
}
let silent=0
for(let seed=1;seed<=8;seed++){
 const g=game({seed,route:1}),p=g.players[0]
 walk(g,[[140,-65],[204,-64],[259,-63],[259,-18]])
 step(g,[{use:true,low:true}],dt)
 assert.equal(g.mission.carrier,0)
 walk(g,[[259,-33],[292,-59],[319,-74]])
 run(g,3)
 assert.equal(g.winner,0)
 assert.equal(p.kills,0)
 if(!g.mission.alerts)silent++
 console.log('Ridge to exit A',seed,'alerts',g.mission.alerts,'duration',g.time.toFixed(1))
}
assert(silent>0)
for(let seed=1;seed<=18;seed++){
 const g=game({seed,count:5,human:2,hunt:true})
 for(let p of g.players)assert(!blocked(g.w,p.x,p.y,p.z,.5))
}
for(let route of [0,2]){
 let g=game({route,seed:2})
 const p=g.players[0]
 if(route===2)walk(g,[[128,58],[196,58],[232,47],[253,38],[253,28]])
 else walk(g,[[220,0],[259,0]])
 if(route===2){
  step(g,[{use:true,low:true}],dt);assert(g.mission.bonus)
  walk(g,[[259,14]])
 }
 walk(g,[[259,-18]])
 step(g,[{use:true,low:true}],dt)
 assert.equal(g.mission.carrier,0)
 walk(g,[[259,18],[284,35],[319,73]])
 run(g,3);assert.equal(g.winner,0)
 console.log('On foot to B, route',route,'time',g.time.toFixed(1),'flight log',g.mission.bonus)
}
{
 const g=game(),[p,b]=g.players
 place(p,241,0)
 step(g,[{wire:true}],dt);assert.equal(g.alpine.wires.length,1)
 step(g,[{use:true}],dt);assert.equal(g.alpine.wires.length,0)
 step(g,[{trap:true}],dt);assert.equal(g.traps.length,1)
 step(g,[{use:true}],dt);assert.equal(g.traps.length,0)
 step(g,[{wire:true}],dt);run(g,1.6);place(b,241,0)
 step(g,[],dt);assert.equal(g.alpine.flares.length,1)
 console.log('Wire, snare recovery and alarm passed')
}
