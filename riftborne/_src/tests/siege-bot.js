// A deliberately imperfect pilot used for tests and for tuning difficulty.
import {siegeStep,choose,foes} from '../src/siege.js'
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
export function play(s,seconds,{skill=.6,dt=1/30,obs=[],stop=99}={}){
 let ex=0,ey=0,seed=5;const r=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)
 const end=s.time+seconds
 while(s.time<end&&s.siege.phase!=='done'&&s.siege.wave<stop){
  const g=s.siege,keys={}
  for(const p of s.pilots){
   if(g.phase==='draft'&&!p.picked){choose(s,p.id,Math.floor(r()*p.offer.length));continue}
   const list=s.bots.filter(b=>s.time>b.ready),t=list.sort((a,b)=>score(a,p)-score(b,p))[0],k=keys[p.id]={strafe:Math.sin(s.time*.9+p.id)>0?1:-1,forward:0,gun:-1}
   if(p.over>=100&&list.length>2)k.over=true
   const red=g.rounds.some(a=>a.kind==='siege'&&Math.hypot(a.to.x-p.x,a.to.z-p.z)<4),beam=s.bots.some(b=>b.type==='lancer'&&b.charge>.85),near=list.some(b=>['bomber','skitter'].includes(b.type)&&b.charge>.6&&Math.hypot(b.x-p.x,b.z-p.z)<6)
   const wave=g.waves.some(w=>Math.abs(Math.hypot(w.x-p.x,w.z-p.z)-(s.time-w.at)*13)<2.6)
   if((red||beam||near)&&r()<skill*.12)k.dash=true
   if(wave&&r()<skill*.25)k.up=1
   if(!t)continue
   if(r()<.1){ex=(r()-.5)*.11*(1-skill);ey=(r()-.5)*.06*(1-skill)}
   const d=Math.hypot(t.x-p.x,t.z-p.z),yaw=Math.atan2(p.x-t.x,p.z-t.z)+ex,pitch=Math.atan2(t.y+(foes[t.type].head&&skill>.7?foes[t.type].head:0)-p.y,d)+ey
   k.dx=Math.max(-.16,Math.min(.16,wrap(yaw-p.yaw)*.4*(.4+skill)));k.dy=Math.max(-.1,Math.min(.1,(pitch-p.pitch)*.5))
   k.forward=d<9?-1:d>24?.6:0;k.fire=Math.abs(wrap(yaw-p.yaw))<.12&&!p.jam&&p.heat<.85
   const want=p.shells>0&&(t.type==='brute'||t.type==='harbinger'||list.length>7)?4:d<9?2:t.type==='lancer'?3:0
   if(p.gun!==want&&r()<.08)k.gun=want
  }
  siegeStep(s,keys,dt,obs)
 }
 return s.siege
}
const score=(b,p)=>Math.hypot(b.x-p.x,b.z-p.z)-(b.type==='bomber'?8:b.type==='lancer'?12:0)
