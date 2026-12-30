import {applyHouses} from './operations.mjs'
import {move} from './match.mjs'
// Seats, teams and vehicle models are fixed for the entire match.
const keys='off x y z yaw pitch hp shield ride gun ammo reload cd shot last hit kills drop vy walk low dead aim fired fell scan guard reserve down rescue life bag parts builds looted silent ready order leader plates snares fitting slowUntil roleID'.split(' ')
const vehicle='off x y z yaw hp driver vx vz vy bank tilt alt parked landing blocked'.split(' ')
const row=(a,fields)=>fields.map(k=>typeof a[k]==='number'?Math.round(a[k]*1000)/1000:a[k])
function restore(old,data,fields){
 return data.map((values,i)=>{
  const p={...old[i]}
  fields.forEach((k,j)=>p[k]=values[j]??undefined)
  return p
 })
}
export function packet(g,ack){
 const {time,players,rides,boxes,ring,next,until,moving,winner,events,marks,scans,cache}=g
 return {type:'state',mission:g.mission,alpine:g.alpine,traps:g.traps,integrity:g.integrity,time,marks,scans,cache,players:players.map(a=>row(a,keys)),rides:rides.map(a=>row(a,vehicle)),boxes,ring,next,until,moving,winner,events:events.filter(e=>time-e.t<.28),ack}
}
export function unpack(g,m){
 const {type,events,ack,...snap}=m
 applyHouses(g.w,snap.integrity)
 snap.players=restore(g.players,m.players,keys)
 snap.rides=restore(g.rides,m.rides,vehicle)
 return snap
}
// Replay only the guest's unconfirmed movement. Shots, loot, damage and victory
// remain authoritative. The host echoes a client timestamp so clocks needn't agree.
export function prediction(){
 let history=[],confirmed=0,arrived=false
 return {
  reset(){history=[];confirmed=0;arrived=false},
  accept(time){if(Number.isFinite(time)){confirmed=time;arrived=true}},
  frame(g,me,c,now,dt){
   const auth=g.players[me]
   if(auth.dead||auth.down)return g
   history.push({end:now,begin:now-dt*1000,c})
   const from=Math.max(now-260,arrived?confirmed:0)
   while(history.length&&history[0].end<=from)history.shift()
   const players=g.players.slice(),p=players[me]={...auth},rides=g.rides.slice()
   if(p.ride>=0)rides[p.ride]={...rides[p.ride]}
   const result={...g,players,rides}
   for(const a of history){
    let remaining=(a.end-Math.max(from,a.begin))/1000
    p.yaw=a.c.yaw;p.pitch=a.c.pitch
    while(remaining>0){
     const step=Math.min(1/30,remaining)
     move(result,p,a.c,step);remaining-=step
    }
   }
   return result
  }
 }
}
