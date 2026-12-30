import {path,dist,blocked,sight,floor,bearing} from './fields.mjs'
// A neutral nuisance. No points, fatal blows, or spawning in a player's view at close range.
export function wildlifeStep(g,dt,log){
 if(!g.wild)return
 const valid=p=>!p.off&&!p.dead&&!p.shield&&!p.climb&&p.ride<0&&p.roof<0&&Math.abs(p.z)<161
 if(!g.bear){
  if(g.time<g.wild)return
  const choices=g.caves.flatMap(c=>[-1,1].map(s=>({x:c.x,z:c.z+s*(c.d+1)})))
   .filter(p=>!blocked(g,p.x,p.z,1)&&g.players.every(b=>b.dead||dist(p,b)>23))
  if(!choices.length){g.wild=g.time+8;return}
  const den=choices[Math.floor(Math.random()*choices.length)]
  g.bear={...den,den,y:floor(den.x,den.z,g.map),walk:0,yaw:0,swipe:0,next:g.time+1,leave:g.time+38,target:-1,think:0}
  log(g,'roar',-1,den)
 }
 const b=g.bear
 if(g.time>=b.think){
  b.think=g.time+.38
  const loud=p=>p.ping&&g.time-p.ping.at<4
  const score=p=>dist(p,b)-(loud(p)?32:0)
  const target=g.time<b.leave&&g.players.filter(valid).filter(p=>dist(p,b)<(loud(p)?115:75)&&(!p.camo&&p.blend<1||loud(p)||dist(p,b)<5)).sort((p,q)=>score(p)-score(q))[0]
  b.target=target?target.i:-1
  const dest=target||(g.time<b.leave?{x:0,z:0}:b.den)
  b.yaw=path(g,b,dest)
  b.still=dist(b,dest)<2.4
 }
 if(g.time>=b.leave&&(dist(b,b.den)<3||g.time>b.leave+15)){
  g.bear=null;g.wild=g.time+35+Math.random()*40;return
 }
 const a=g.players[b.target]
 const close=a&&valid(a)&&dist(b,a)<3.15&&Math.abs(b.y-a.y)<2.2&&sight(g,b,a,b.y+1,a.y+1)
 if(b.swipe>0){
  b.swipe=Math.max(0,b.swipe-dt)
  if(!b.swipe&&close){
   a.slow=Math.max(a.slow,1.35);a.hit=.25;a.blend=a.camo=0
   a.hp=Math.max(1,a.hp-15);a.last=g.time
   log(g,'message',a.i,{text:'Bear swipe · Slowed!'})
  }
 }else if(close){
  b.yaw=bearing(b,a)
  if(g.time>b.next){b.swipe=.85;b.next=g.time+4;log(g,'roar',a.i,{x:b.x,z:b.z})}
 }else if(!b.still){
  const speed=dt*(a?8.4:6.6),x=b.x+Math.sin(b.yaw)*speed,z=b.z-Math.cos(b.yaw)*speed
  if(!blocked(g,x,b.z,.43))b.x=x
  if(!blocked(g,b.x,z,.43))b.z=z
  b.y=floor(b.x,b.z,g.map);b.walk+=dt*9
 }
}
