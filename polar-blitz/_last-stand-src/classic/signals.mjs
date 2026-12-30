import {ally} from './teams.mjs'
import {floor,dist,ray,clamp,sight} from './fields.mjs'
export function signal(g,a,eye,damage,hurt,log){
 if(a.dead||a.ride>=0||a.freeze||a.shield||a.mounted||a.signalAt>g.time)return
 const y=eye(a),vx=Math.sin(a.yaw),vz=-Math.cos(a.yaw)
 const limit=a.pitch>1?0:clamp(42+55*a.pitch,4,82)
 let x=a.x,z=a.z,Y=y
 for(let k=0;k<limit;k+=.5){
  const u=Math.min(.5,limit-k)
  const slope=Math.tan(a.pitch)+.13-(k+u*.5)*.0095
  const d=ray(g,x,Y,z,vx,slope,vz,u,.04)
  if(d<u){const step=Math.max(0,d-.18);x+=vx*step;Y+=slope*step;z+=vz*step;break}
  x+=vx*u;z+=vz*u;Y+=slope*u
  if(Y<=floor(x,z,g.map)+.18||Math.abs(x)>=g.span-1||Math.abs(z)>=199)break
 }
 // Let a high shot settle on the first surface below the mark.
 const ground=floor(x,z,g.map)
 Y=Math.max(ground+.17,Y)
 let base=ground+.17
 for(const o of g.solid)if(!o.open&&Math.abs(o.x-x)<o.w&&Math.abs(o.z-z)<o.d&&o.h<Y+.12)base=Math.max(base,o.h+.17)
 const p={i:a.i,x,z,y:base,start:g.time,end:g.time+12}
 let top=base+24
 for(const o of g.solid)if(!o.open&&Math.abs(o.x-x)<o.w&&Math.abs(o.z-z)<o.d&&o.base>base)top=Math.min(top,o.base-.18)
 p.high=Math.max(base,top)
 g.signals.push(p);a.signalAt=g.time+25;a.camo=a.blend=0
 log(g,'signal',a.i,{x,z,y:base})
 const hit=b=>!ally(b.i,a.i)&&Math.hypot(dist(p,b),base-b.y)<4.5&&sight(g,p,b,base+.16,b.y+.86)
 for(const b of g.players)if(!b.off&&!b.dead&&b.ride<0&&hit(b))damage(g,b.i,28,a.i,'Signal flare',p)
 for(const q of g.squad)if(q.hp&&hit(q))hurt(g,q,28,log)
}

export function drift(g,s,dt,sheltered){
 // The warning fixes the initial impact point. Only chase someone actually caught.
 const a=g.players[s.target]
 if(!a||s.timer>0||s.timer<=-2||s.lost)return
 const d=dist(a,s)
 if(a.off||a.dead||a.shield||a.life!==s.life||d>=16||sheltered(g,a)){s.lost=true;return}
 const f=Math.min(1,dt*5.6/(d||1))
 s.x+=(a.x-s.x)*f;s.z+=(a.z-s.z)*f
 s.y=floor(s.x,s.z,g.map)
}
