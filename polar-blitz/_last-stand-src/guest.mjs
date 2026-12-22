import {start,step,grace} from './match.mjs'
import {dist} from './world.mjs'
import {prediction,packet,unpack} from './motion.mjs'
import assert from 'node:assert/strict'
for(let count of [16,8]){
 let dead=0,health=0,min=Infinity
 for(let seed=1;seed<=25;seed++){
  let g=start({seed,human:2,coop:true,count,seconds:360}),a=g.players[1]
  for(let j=0;j<180;j++)step(g,[],1/30)
  const before={...a}
  for(let j=0;j<30;j++)step(g,[{},{m:1}],1/30)
  assert(dist(a,before)>2)
  for(let j=0;j<50*30;j++){
   step(g,[],1/30)
   if(g.time<grace(g))assert.equal(a.hp+a.shield,175)
  }
  if(a.dead)dead++
  min=Math.min(min,a.hp);health+=a.hp
 }
 console.log({count,dead,health:health/25,min})
 assert(dead<=2)
}
const cfg={seed:7,human:6,count:8,coop:true,seconds:360},host=start(cfg),guest=start(cfg),view=prediction()
const inputs=[],states=[]
let who=1,pos,maxError=0,origin
for(let i=1;i<=660;i++){
 const now=i*1000/60
 const c={m:i>360&&i<450?1:0,s:0,yaw:host.players[who].yaw,pitch:0}
 if(i%2===0)inputs.push({stamp:now,c})
 if(i%2===0){
  if(inputs.length>2)pos=inputs.shift()
  step(host,[{},pos?.c],1/30)
  if(i%4===0){
   const m=JSON.parse(JSON.stringify(packet(host,[0,pos?.stamp])))
   if(i===360)console.log('Snapshot bytes',JSON.stringify(m).length)
   states.push(m)
   if(states.length>1){
    const data=states.shift()
    Object.assign(guest,unpack(guest,data));view.accept(data.ack[who])
   }
  }
 }
 const auth=guest.players[who],old=auth.x
 const local=view.frame(guest,who,c,now,1/60).players[who]
 assert.equal(auth.x,old)
 if(i===360)origin={...local}
 if(i===361)assert(dist(local,origin)>.09)
 if(i===445)assert(dist(local,origin)>8)
 if(i>360)maxError=Math.max(maxError,dist(local,host.players[who]))
 if(i>500)assert(dist(local,host.players[who])<.002)
}
assert(maxError<1.5)
console.log('Guest starts, travels and stops with 133 ms simulated latency. Max deviation in meters',maxError)
