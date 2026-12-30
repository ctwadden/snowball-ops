import {dist,bearing,wrap} from './fields.mjs'
export const ally=(i,j)=>(i&1)===(j&1)
export const side=i=>i%2?-1:1
export const unit=i=>(i%2?'Ember':'Frost')+' '+(1+(i>>1))
export const total=(g,i)=>g.hold?Math.floor(g.clock[i%2]+1e-7):g.players.reduce((v,a)=>v+(ally(i,a.i)?a.score:0),0)
export const zone={x:0,z:0,r:13}
export function objective(g,dt){
 if(!g.hold||g.win>=0)return
 let mask=0
 for(const a of g.players)if(!a.off&&!a.dead&&!a.shield&&!a.climb&&a.ride<0&&a.y<3&&dist(a,zone)<=zone.r)mask|=1<<(a.i%2)
 g.control=mask
 if(mask===1||mask===2){
  const t=mask-1,limit=g.long?90:60
  g.clock[t]=Math.min(limit,g.clock[t]+dt)
  if(g.clock[t]>=limit-1e-7){g.clock[t]=limit;g.win=t}
 }
}
// Select an active opponent first. Targeted weapons favour the crosshair.
export function rival(g,a,aim=false,air=false){
 let best,score=Infinity
 for(const b of g.players)if(!ally(a.i,b.i)){
  let cost=dist(a,b)+(b.off?5000:b.dead?3000:b.shield?2000:0)+(air&&!b.air?1300:0)
  if(aim)cost+=310*Math.abs(wrap(bearing(a,b)-a.yaw))
  if(cost<score){score=cost;best=b}
 }
 return best
}
