// All ordnance lives on the host clock. Only numeric state crosses the network.
import {clamp,dist,groundDist,mark} from './campaign.js'
export const rack=s=>s.colony?[0,1,2,3,4]:s.guns
export const magazine=3
export const cycle=3.6
const {min,max,sin,cos,atan2,hypot}=Math
const emit=(s,e)=>s.events.push({...e,at:s.time,id:++s.uid})
const pos=p=>({x:p.x,y:p.y,z:p.z})
const bunker={x:0,y:1.2,z:-10.6}
export function prime(s){
 const c=s.colony
 c.rounds??=[];c.scars??=[];c.volleys??=0
 for(const p of s.pilots){p.shells??=magazine;p.loading??=0}
}
export function replenish(p,dt){
 if(p.shells<magazine){
  p.loading-=dt
  if(p.loading<=0){p.shells++;p.loading=p.shells<magazine?cycle:0}
 }
}
export function detonate(s,where,size,source=-1){
 const c=s.colony
 const e={kind:'burst',...pos(where),power:size,source}
 emit(s,e)
 if(where.y>=0&&where.y<6){
  c.scars??=[]
  c.scars.push({x:where.x,z:where.z,at:s.time,size})
  if(c.scars.length>10)c.scars.shift()
 }
}
export function launch(s,start,end,source,kind,target=-1){
 const c=s.colony
 const flight=kind==='rocket'?clamp(dist(start,end)/56,.13,1.9):kind==='flak'?.82:kind==='siege'?1.7:1.18
 const apex=kind==='rocket'?0:kind==='flak'?3:kind==='siege'?6:9
 const round={id:++s.uid,kind,from:pos(start),to:pos(end),at:s.time,flight,apex,source,target}
 ;(c.rounds??=[]).push(round)
 emit(s,{kind:'shell',source,...pos(start),type:kind})
}
export function path(r,t){
 const f=clamp((t-r.at)/r.flight,0,1),a=r.from,b=r.to
 return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f+4*r.apex*f*(1-f),z:a.z+(b.z-a.z)*f}
}
export function fireRocket(s,p,v,target,limit){
 const c=s.colony
 if(p.under){mark(s,'Use the blaster inside the tunnel');p.cool=.65;return}
 if(!p.shells){p.cool=.1;return}
 if(p.shells===magazine)p.loading=cycle
 p.shells--;p.shot=s.time;p.cool=.79;p.firingAt=target?.id??null
 const range=min(89,limit,v.y<-.005?(p.y-.2)/-v.y:Infinity)
 const aim=target||{x:p.x+range*v.x,y:max(.18,p.y+range*v.y),z:p.z+range*v.z}
 const muzzle={x:p.x+.3*cos(p.yaw)+v.x*.86,y:p.y-.19+v.y*.86,z:p.z-.3*sin(p.yaw)+v.z*.86}
 launch(s,muzzle,aim,p.id,'rocket',target?.id)
}
export function resolveShells(s,hurt){
 const c=s.colony,rounds=c.rounds
 if(!rounds?.length)return
 c.rounds=rounds.filter(r=>{
  const flak=r.kind==='flak',evil=r.kind==='siege',rocket=r.kind==='rocket'
  const units=flak?c.sky.bots:s.bots
  const target=units.find(a=>a.id===r.target&&a.hp>0)
  if(target&&(flak||rocket))r.to=pos(target)
  if(s.time-r.at<r.flight)return true
  const hit=r.to
  detonate(s,hit,evil?4.3:flak?6.8:rocket?4.5:3.7,r.source)
  if(evil){
   if(groundDist(bunker,hit)<5){
    const blocked=min(14,c.shield)
    c.shield-=blocked;c.base=max(0,c.base-14+blocked)
   }
   for(const a of [...s.pilots,...s.bots]){
    if(!a.evil&&!a.under&&a.hp>0&&groundDist(hit,a)<5.5)hurt(s,a,38,r.source)
   }
   return false
  }
  const radius=flak?12:rocket?7.6:6
  const shooter=s.pilots.find(p=>p.id===r.source)
  for(const a of units){
   if(!a.evil||a.hp<=0)continue
   const d=dist(hit,a)
   if(d>radius)continue
   const dmg=(rocket?178:flak?62:91)*(1-.79*d/radius)
   // The atmosphere simulation resolves intercepted ships on the next step.
   if(flak)a.hp=max(0,a.hp-dmg)
   else hurt(s,a,dmg,r.source)
   if(shooter)shooter.hit=s.time
  }
  return false
 })
}
export function battery(s,a){
 const flak=a.type===5
 const targets=(flak?s.colony.sky?.bots||[]:s.bots).filter(b=>b.hp>0&&b.evil&&(flak||groundDist(b,a)<36))
 const b=targets.sort((b,d)=>flak?b.eta-d.eta:groundDist(a,b)-groundDist(a,d))[0]
 if(!b)return
 a.yaw=atan2(a.x-b.x,a.z-b.z)
 if(a.cd>0)return
 a.at=s.time;a.cd=flak?4.8:4.2
 launch(s,{x:a.x,y:2.24,z:a.z},b,-10-a.i,flak?'flak':'mortar',b.id)
}
export function deploySiege(s){
 const c=s.colony
 c.volleys=0;c.rounds=[]
 const n=1+Number(c.wave===2)+Number(c.players>=3)
 for(let j=0;j<n;j++){
  const id=++s.uid,x=j===0?-2.15:j===1?10:-11,z=-31-j*5
  const hp=290+45*(c.wave-1)+35*(c.players-1)
  s.bots.push({id,role:'walker',ai:true,evil:true,hp,max:hp,x,y:2.12,z,seed:id,moving:1,yaw:Math.PI,
   cool:3.25+j*2.3,shot:-9,hurt:-9,stun:0,lane:1,slot:-1,carrier:-1,born:s.time})
 }
 // Incoming fire lands within the player's forward field, away from the spawn.
 for(let j=0;j<3;j++){
  const a=[[6.8,-29],[-10.6,-24],[12,-33]][j]
  launch(s,{x:-20+j*14,y:48+j*8,z:-91},{x:a[0],y:.67,z:a[1]},-21,'siege')
  c.rounds.at(-1).flight=.58+j*1.16
 }
}
export function siegeAI(s,b,dt){
 const c=s.colony
 if(b.stun>0){b.stun-=dt;b.moving=0;return}
 b.cool-=dt
 const near=s.pilots.filter(a=>!a.under&&!a.dead).sort((a,d)=>groundDist(a,b)-groundDist(d,b))[0]
 const a=near&&groundDist(near,b)<32&&c.volleys%2===0?near:bunker
 b.yaw=atan2(b.x-a.x,b.z-a.z)
 b.moving=b.z< -21&&b.cool>1?1:0
 if(b.moving)b.z+=.92*dt
 if(b.cool<=0){
  b.shot=s.time;b.cool=6.3;c.volleys++
  launch(s,{...b,y:2.7},{x:a.x,y:.22,z:a.z},b.id,'siege')
 }
}

// Designate the closest threat to the pilot's line of sight, then walk the
// barrage across its road. The host owns the cooldown even during role swaps.
export function support(s,p){
 const c=s.colony,t=s.time
 if(p.dead||p.under||p.duty>1||c.phase!=='raid'||p.supportAt>t)return false
 let target,score=Infinity
 for(const b of s.bots){
  if(!b.evil||b.hp<=0)continue
  const dx=b.x-p.x,dz=b.z-p.z,l=hypot(dx,dz)||1
  const a=(dx*-sin(p.yaw)-dz*cos(p.yaw))/l
  const weight=1-a+l*.002
  if(a>.36&&weight<score){score=weight;target=b}
 }
 if(!target)return false
 p.supportAt=t+24
 for(let j=0;j<5;j++){
  const x=target.x+sin(j*2.51)*4.5,z=target.z+cos(j*2.51)*3.8
  launch(s,{x:x-19,y:65,z:z+9},{x,y:.6,z},p.id,'orbital')
  c.rounds.at(-1).flight=1.1+j*.31
 }
 mark(s,'Orbital strike inbound  /  Five shells')
 return true
}
