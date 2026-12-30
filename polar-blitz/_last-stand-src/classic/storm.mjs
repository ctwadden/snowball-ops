import assert from 'node:assert/strict'
import {fresh,step,eye,bot,sheltered} from './ops.mjs'
import {bearing,dist,names} from './fields.mjs'
const run=(g,n,c={},d={})=>{for(let i=0;i<n;i++)step(g,1/60,[c,d])}
const game=n=>Object.assign(fresh(n),{time:1})
const aim=(a,b)=>({yaw:bearing(a,b),pitch:Math.atan2(eye(b)-eye(a),dist(a,b)),fire:true})
for(let n=0;n<3;n++){
 for(let i of [0,1]){
  const g=game(n);g.whistle.owner=i
  let c=[{},{}];c[i].call=true;run(g,1,...c)
  let den=g.caves[1]
  assert(dist(g.yeti,den)<.01)
  for(let j=0;j<1900&&!g.yeti?.swing;j++)run(g,1)
  assert(g.yeti?.swing)
  let b=g.players[1-i];assert.equal(b.hp,125)
  c[1-i]={yaw:bearing(b,g.yeti),m:-1,run:true}
  run(g,45,...c);assert.equal(b.hp,125)
  c[1-i]={yaw:bearing(b,g.yeti),fire:true}
  run(g,36,...c);assert.equal(g.yeti.hp,0)
  run(g,85);assert(!g.yeti);assert.equal(b.hp,125)
 }
 {
  let g=game(n),[a,b]=g.players
  for(let k=1;k<=3;k++){
   Object.assign(a,{x:1,z:191});Object.assign(b,{x:1,z:185,shield:0})
   run(g,36,{fire:true,yaw:0});assert.equal(a.streak,k);assert.equal(a.strike,k===3)
   run(g,370)
  }
  Object.assign(b,{x:1,z:185})
  run(g,1,{blizzard:true});assert(!a.strike&&g.storms.length)
  run(g,171);assert.equal(b.hp,125);run(g,235);assert(b.dead&&a.score===4)
 }
 for(const safe of ['cave','roof','escape']){
  let g=game(n),[a,b]=g.players;a.strike=true
  const {x,z}=safe==='cave'?g.caves[1]:safe==='roof'?g.roofs[0]:{x:0,z:194}
  Object.assign(b,{x,z});assert.equal(sheltered(g,b),safe!=='escape')
  run(g,1,{blizzard:true});run(g,430,{},safe==='escape'?{yaw:0,s:1}:{})
  assert.equal(b.hp,125);assert(!g.storms.length)
 }
 for(let variant of ['hit','exit','bot']){
  let g=game(n),[a,b]=g.players
  Object.assign(a,{x:12,z:176});Object.assign(b,{x:-13,z:189})
  run(g,1,{use:true});run(g,155);assert(a.air)
  if(variant==='bot'){
   for(let i=0;i<980&&!a.dead;i++)step(g,1/60,[{},bot(g)])
   assert(a.dead);continue
  }
  run(g,1,{},{launch:true});run(g,70,{},{fire:true,yaw:0});assert(!g.rockets.length)
  run(g,52,{},aim(b,a));assert(g.rockets.length)
  if(variant==='exit')run(g,1,{use:true})
  run(g,60);assert(!a.dead)
  if(variant==='hit'){
   assert.equal(g.vehicles[1].hp,140);assert.equal(a.hp,125)
   run(g,280,{},aim(b,a));assert(a.dead)
  }
  if(a.dead){assert.equal(b.score,1);assert(g.vehicles[1].respawn)}
 }
 console.log(names[n],'lair from both ends, dodge, Yeti defeat, streak award, storm cover/escape, AA lock, landing and bot shootdown passed.')
}
