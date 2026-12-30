import assert from 'node:assert/strict'
import {fresh,step,bot,eye,nearest,arsenal} from './ops.mjs'
import {sight,blocked,names,floor} from './fields.mjs'
let testSeed=14
Math.random=()=>((testSeed=Math.imul(testSeed,1664525)+1013904223>>>0)/4294967296)
const run=(g,n,c={})=>{for(let j=0;j<n;j++)step(g,1/60,[c,{}])}
for(let n=0;n<3;n++){
 let g=fresh(n)
 for(let o of g.doors)o.open=true
 const nav=new Set(['0,76']),q=[[0,76]]
 for(let [x,z] of q)for(let [dx,dz] of [[0,1],[1,0],[-1,0],[0,-1]]){
  let p=[x+dx,z+dz];if(!nav.has(p.join())&&!blocked(g,...p,.46)){q.push(p);nav.add(p.join())}
 }
 for(let pt of [...g.vehicles,...g.med,...g.posts,...g.roofs.map(r=>({x:Math.round(r.lx),z:Math.round(r.lz)})),...g.players]){
  assert(nav.has([pt.x,pt.z].join()),'unreachable '+JSON.stringify(pt))
 }
 for(let j of [1,-1]){
  let a={x:-27*j,z:39*j},b={x:a.x,z:8*j}
  assert(sight(g,a,b,1.63,1.63));assert(!sight(g,a,b,.72,1.63))
  a={x:48*j,z:38*j};b={x:a.x,z:4*j}
  assert(sight(g,a,b,6.63,1.63));assert(!sight(g,a,b,5.72,1.63))
  for(let z=38;z<=72;z++){assert(!blocked(g,a.x,z*j));assert(floor(a.x,z*j)<=5)}
 }
 for(let i of [0,1]){
  g=fresh(n);g.time=0
  let a=g.players[0],v=g.vehicles[i];a.x=v.x;a.z=v.z
  assert.equal(nearest(g,a),i);run(g,1,{use:true});assert.equal(a.ride,i)
  run(g,164);if(i===1)assert.equal(a.y,30)
  run(g,10,{m:1});assert(a.z<v.oz)
  run(g,1,{use:true});assert.equal(a.ride,-1);assert.equal(a.y,0)
 }
 for(let type of [0,1]){
  g=fresh(n);g.time=0
  let [a,b]=g.players;a.trap=type;run(g,1,{command:true});assert.equal(a.kit,3)
  b.x=0;b.z=184;run(g,20);assert.equal(b.hp,125)
  run(g,60);assert(type?b.scan>8:b.hp===67&&b.slow>0)
 }
 for(let k=0;k<4;k++){
  g=fresh(n,[k,0]);g.time=0
  let [a,b]=g.players;b.z=181
  run(g,1,{fire:true});assert(b.hp<125);assert.equal(a.clips[k],arsenal[k].cap-1)
  run(g,1,{reload:true});run(g,158);assert.equal(a.clips[k],arsenal[k].cap)
 }
 g=fresh(n);g.time=0;g.players[0].z=60;g.players[1].z=50;run(g,40,{fire:true});assert.equal(g.players[1].hp,125)
 g=fresh(n)
 for(let i=0;i<9000;i++)step(g,1/60,[{},bot(g)])
 assert(g.players[1].score>0)
 console.log(names[n],q.length,'connected cells. Sniping, cover, devices, vehicles, weapons and bot passed.')
}
for(let map=0;map<3;map++){
 let g=fresh(map);g.time=0
 let [a,b]=g.players
 a.hp=20;a.kit=0
 Object.assign(a,{x:g.med[0].x,z:g.med[0].z})
 run(g,1);assert.equal(a.hp,125);assert.equal(a.kit,4);assert(g.med[0].cool>0)
 for(let point=1;point<=7;point++){
  Object.assign(a,{x:0,z:76});Object.assign(b,{x:0,z:72})
  run(g,60,{fire:true});assert.equal(a.score,point)
  if(point<7){run(g,360);assert.equal(b.life,point);assert.equal(b.hp,125);assert.equal(b.shield,0)}
 }
 assert.equal(g.win,0)
 console.log(names[map],'supply, respawns, shields, auto reload and match finish passed.')
}

for(let map=0;map<3;map++){
 let g=fresh(map,[1,0]);g.time=0
 let [a,b]=g.players
 for(let [n,r] of g.roofs.entries()){
  if(r.building)continue // tested with the window and roof exits in summit-test.mjs
  Object.assign(a,{x:r.lx,z:r.lz,y:0})
  run(g,1,{use:true});assert(a.climb);run(g,r.tower?205:105);assert.equal(a.roof,n);assert.equal(a.y,r.h)
  run(g,1,{use:true});run(g,r.tower?205:105);assert.equal(a.roof,-1);assert(!blocked(g,a.x,a.z))
  Object.assign(a,{x:r.x,z:r.z+(r.crane?7:9)*r.j,cool:0})
  run(g,1,{skill:true});assert(a.climb?.rope);run(g,246);assert.equal(a.roof,n)
  run(g,1,{skill:true});assert(a.climb?.rope);run(g,62);assert.equal(a.roof,-1);assert(!blocked(g,a.x,a.z))
 }
 for(let d of g.doors.filter(d=>!d.base)){
  const j=d.j??g.roofs[d.roof].j,x=d.w<1?2*j:0,z=d.d<1?2*j:0
  Object.assign(a,{x:d.x+x,z:d.z+z,y:0,trap:4,kit:4})
  Object.assign(b,{x:d.x-x,z:d.z-z,y:0,hp:125})
  assert(blocked(g,d.x,d.z));assert(!sight(g,a,b,1.63,1.63))
  run(g,1,{use:true});assert(d.open);assert(sight(g,a,b,1.63,1.63));assert(!blocked(g,d.x,d.z))
  run(g,1,{use:true});assert(!d.open)
  run(g,1,{command:true});run(g,80)
  step(g,1/60,[{},{use:true}]);assert.equal(b.hp,55);assert(d.open);assert(!g.traps.length)
 }
 g=fresh(map,[2,3]);g.time=0;[a,b]=g.players
 step(g,1/60,[{skill:true,infra:true},{skill:true}]);assert(a.camo>9&&a.ir===9&&b.armour>7)
 run(g,1,{fire:true});assert(!a.camo);run(g,600);assert(!a.ir&&a.irCool>0)
 a.trap=2;run(g,1,{command:true});run(g,85);b.x=a.x;b.z=a.z-1;run(g,1)
 assert(b.freeze>2);let z=b.z;step(g,1/60,[{},{m:1}]);assert.equal(b.z,z)
 a.x=10;a.trap=3;run(g,1,{command:true});run(g,90);assert(g.traps.some(t=>t.type===3))
 a.x=g.whistle.x;a.z=g.whistle.z;a.y=g.whistle.y
 run(g,1);assert.equal(g.whistle.owner,0);run(g,1,{call:true});assert(g.yeti)
 run(g,1100);assert(b.dead||a.score>0||b.hp<125,'Yeti failed to reach target')
 console.log(names[map],'all ladders, rappels, doors, door charges, ice, decoy, IR, camouflage and Yeti passed.')
}
