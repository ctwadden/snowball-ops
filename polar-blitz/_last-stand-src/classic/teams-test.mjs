import assert from 'node:assert/strict'
import {fresh,step,offline,bot,eye,action} from './ops.mjs'
import {zone,ally,total,rival} from './teams.mjs'
import {accuracy} from './support.mjs'
import {blocked,sight,dist} from './fields.mjs'
let rand=8602
Math.random=()=>((rand=Math.imul(rand,1664525)+1013904223>>>0)/4294967296)
const game=(map,hold=false)=>Object.assign(fresh(map,[0,0,0,0,0,0]),{time:0,hold})
const run=(g,n=1,c=[])=>{for(let i=0;i<n;i++)step(g,1/60,c)}
for(let m=0;m<3;m++){
 let g=game(m)
 const [h,p,a,b,d,e]=g.players
 for(const o of g.players){
  assert(!blocked(g,o.x,o.z));assert(!ally(o.i,rival(g,o).i))
  assert(g.players.every(t=>t===o||dist(o,t)>5))
 }
 a.z=190;a.x=19;Object.assign(d,{x:19,z:187});Object.assign(e,{x:19,z:182})
 a.score=3;d.score=3
 run(g,40,[{},{},{fire:true}]);assert.equal(d.hp,125);assert(e.dead);assert.equal(g.win,0);assert.equal(total(g,4),7)
 g=game(m,true)
 const [,p1,p2,p3,p4,p5]=g.players
 Object.assign(p5,{x:0,z:0,score:10});run(g,600);assert.equal(total(g,1),10)
 Object.assign(p4,{x:1,z:0});run(g,600);assert.equal(g.control,3);assert.equal(total(g,1),10);assert.equal(total(g,0),0)
 offline(g,4,true);run(g,120);assert.equal(total(g,1),12)
 offline(g,4,false);run(g,90);assert(!p4.off&&!p4.dead&&p4.shield)
 run(g,2900);assert.equal(g.win,1);assert.equal(total(g,3),60)
 g=game(m)
 for(const r of g.roofs.filter(r=>r.tower)){
  const o=g.players[0]
  for(const x of [r.lx,r.rx]){
   Object.assign(o,{x,z:r.z,y:0,roof:-1})
   assert.equal(action(g,o).label,'Climb sniper tower')
   run(g,1,[{use:true}]);run(g,210);assert.equal(o.y,r.h)
   run(g,1,[{use:true}]);run(g,210);assert.equal(o.roof,-1);assert(Math.abs(o.x-x)<.05)
  }
  const pt={x:r.x,z:r.z-4*r.j}
  assert(sight(g,pt,zone,r.h+1.63,1.5));assert(!sight(g,pt,zone,r.h+.72,1.5))
  for(const target of game(m).players)if(target.z*r.j<0)assert(!sight(g,pt,target,16.13,1.65))
 }
 g=game(m)
 const salvo={x:0,z:-186},drop={x:3,z:-153}
 run(g,1,[{},{},{salvo,drop},{},{salvo,drop}])
 assert.equal(g.barrages.length,1);assert.equal(g.squad.length,3)
 assert.equal(g.dropAt[0],g.dropAt[4]);assert.equal(g.reloadAt[0],g.reloadAt[2])
 run(g,190);assert.equal(g.players[1].hp,125)
 run(g,154);assert(g.players[1].dead);assert.equal(g.players[2].hp,125)
 g=game(m);g.wild=.01
 run(g,1);assert(g.bear)
 Object.assign(g.bear,{x:0,z:74,y:0,think:0,next:0});Object.assign(g.players[0],{x:0,z:76,hp:14,last:g.time})
 run(g,56);assert.equal(g.players[0].hp,1);assert(g.players[0].slow);assert(!g.players[0].dead)
 run(g,1,[{fire:true}]);assert(g.bear.leave<=g.time)
 g=fresh(m);g.hold=true
 for(let i=0;i<3000;i++)step(g,1/60,[{},bot(g)])
 assert(total(g,1)>5)
 console.log('Map',m+1,'six players, team score, contest, rejoin, squad limits, artillery, polar bear, ladders, sightlines and bot capture passed')
}
assert(accuracy(10)<.25&&accuracy(30)<.17&&accuracy(20,true)<accuracy(20))
const g=game(0)
Object.assign(g.players[1],{x:0,z:180})
run(g,1,[{drop:{x:0,z:175}}]);run(g,345)
assert(g.squad.some(q=>q.wing?.x<0)&&g.squad.some(q=>q.wing?.x>0))
console.log('Flanking and accuracy checks passed')
