// A match between friends. Two teams take turns: one runs the convoy, the other ambushes it, then
// they swap. Every supply truck that reaches the fortress is a point for the team that ran it.
import {DUEL} from './sim.mjs'
import {hostLink,guestLink,roundSim} from './link.mjs'
import {room} from './net.js'
const clean=s=>String(s??'').replace(/[<>&"]/g,'').trim().slice(0,14)
export const LIMIT=480
// `team` is the side someone plays in the first round: 1 ambushes, -1 drives the convoy.
export const roleIn=(team,round)=>round%2?-team:team
export function createMatch({invite,me,start,changed,failed,status,world}){
 const M={phase:'lobby',round:0,rounds:2,sky:'day',seats:[],score:{a:0,b:0},far:{a:0,b:0},log:[]},mine={...me}
 let link=null,sim=null,seat=invite?-1:0,url='',spec=null,sentT=0,heard=0,serial=0,dead=false
 if(!invite)M.seats[0]={name:clean(me.name)||'Host',team:1,drop:me.drop||0,on:true}
 const net=room({invite,status,failed:m=>{dead=true;failed(m)},ready:u=>{url=u;changed()},receive(m,i){
  if(invite){
   if(m.type==='hello'){seat=m.i;net.send({type:'me',...mine})}
   else if(m.type==='lobby'){Object.assign(M,m.M);if(M.phase!=='round'){sim=null;link=null}changed()}
   else if(m.type==='round'){spec=m.spec;serial=m.n;const k=spec.players.findIndex(q=>q.seat===seat);if(k<0)return;world.reset();sim=roundSim(world,spec,k,true);link=guestLink(sim);heard=performance.now();start(sim,spec);net.send({type:'loaded',n:serial})}
   else if(m.type==='state'&&link&&m.n===serial){heard=performance.now();link.receive(m.m)}
   return
  }
  const s=M.seats[i]
  if(m.type==='joined'){if(s){s.on=true;const t=M.seats.filter(q=>q?.on);tell();if(t&&M.phase==='round')again(i)}}
  else if(m.type==='left'){if(s)s.on=false;const k=at(i);if(k>=0)link?.leave(k);tell();if(s&&sim)sim.ev.push({k:'radio',text:s.name+' lost connection.'})}
  else if(m.type==='me'){
   const first=!s,q=M.seats[i]||={on:true,team:M.seats.filter(q=>q?.on&&q.team>0).length>M.seats.filter(q=>q?.on&&q.team<0).length?-1:1}
   q.on=true;q.name=clean(m.name)||'Player '+(i+1);q.drop=Math.max(0,Math.min(world.drops.length-1,m.drop|0));if(!first&&M.phase==='lobby'&&(m.team===1||m.team===-1))q.team=m.team
   tell()
  }
  else if(m.type==='loaded'){const k=at(i);if(k>0&&m.n===serial&&M.phase==='round')link.join(k)}
  else if(m.type==='input'){const k=at(i);if(k>0&&m.n===serial&&link)link.input(k,m.m)}
 }})
 const at=i=>spec&&sim?spec.players.findIndex(q=>q.seat===i):-1
 const again=i=>{if(at(i)>=0)net.send({type:'round',spec,n:serial},i)}
 const tell=()=>{if(!invite)net.send({type:'lobby',M});changed()}
 const names=t=>M.seats.filter(q=>q?.on&&q.team===t).map(q=>q.name)
 return {
  M,net,names,host:!invite,
  get seat(){return seat},get url(){return url},get sim(){return sim},get link(){return link},get dead(){return dead},
  get me(){return M.seats[seat]},get silent(){return invite&&link?performance.now()-heard:0},
  set(o){
   Object.assign(mine,o);if(invite){net.send({type:'me',...mine});return}
   const q=M.seats[0];if(o.name!=null)q.name=clean(o.name)||'Host';if(o.drop!=null)q.drop=o.drop;if(o.team&&M.phase==='lobby')q.team=o.team;tell()
  },
  rule(o){if(!invite&&M.phase==='lobby'){Object.assign(M,o);tell()}},
  // Host only: begin the next round, or a fresh match after the last one.
  next(){
   if(invite||M.phase==='round')return
   if(M.phase==='end'){M.round=0;M.score={a:0,b:0};M.far={a:0,b:0};M.log=[]}
   M.phase='round';serial++
   const players=M.seats.map((q,i)=>q?.on?{seat:i,name:q.name,team:roleIn(q.team,M.round),drop:q.drop}:null).filter(Boolean)
   spec={op:{name:'Round '+(M.round+1),sky:M.sky,convoy:DUEL,wait:75},level:'normal',limit:LIMIT,players}
   world.reset();sim=roundSim(world,spec,0,false);link=hostLink(sim);for(const q of players)if(q.seat)sim.players[at(q.seat)].remote=true
   start(sim,spec);tell();for(const q of players)if(q.seat)net.send({type:'round',spec,n:serial},q.seat)
  },
  finish(o){
   if(invite||M.phase!=='round')return
   const t=roleIn(1,M.round)<0?'a':'b';M.score[t]+=o.got;M.far[t]+=o.far;M.log.push({t,got:o.got,of:o.of,far:Math.round(o.far*100/o.of),list:o.list});M.round++
   M.phase=M.round>=M.rounds?'end':'between';sim=null;link=null;tell()
  },
  lobby(){if(!invite&&M.phase!=='round'){Object.assign(M,{phase:'lobby',round:0,score:{a:0,b:0},far:{a:0,b:0},log:[]});tell()}},
  // 1 for the team that started as ambushers, -1 for the other, 0 for a dead heat.
  winner(){const d=M.score.a-M.score.b||Math.round((M.far.a-M.far.b)*50);return Math.sign(d)},
  before(){if(invite)link?.advance(1/60)},
  after(inp){
   if(!link)return
   if(invite){const m=link.packet(inp,performance.now()/1000);if(m)net.send({type:'input',n:serial,m});return}
   link.gather();const t=performance.now();if(t-sentT<48)return;sentT=t
   for(const q of spec.players)if(q.seat){const k=at(q.seat);if(link.has(k)&&net.clear(q.seat))net.send({type:'state',n:serial,m:link.packet(k)},q.seat)}
  },
  close(){net.close()},
 }
}
