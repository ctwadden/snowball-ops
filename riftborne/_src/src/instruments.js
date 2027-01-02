import {clamp,guardMax,hullMax,ships,dist,facing} from './campaign.js'
import {relative} from './radar.js'
import {hostileSites,siteDepth} from './sites.js'
const pct=v=>Math.round(100*clamp(v,0,1))
const gauge=(v,c)=>'<i class="fillGauge"><i style="background:'+c+';width:'+pct(v)+'%"></i></i>'
const key=(k,touch)=>touch?'':'<kbd>'+k+'</kbd>'
const ship='<path d="M0 -21 5 -8 19 9 19 15 7 10 4 17H-4L-7 10 -19 15 -19 9 -5 -8Z" stroke="#97ebff" fill="#12455e" stroke-width="1.5"/><path d="M0 -13V13M-12 8 -4 4V-3M12 8 4 4V-3" stroke="#d0fbff" fill="none"/>'
const pip='<svg viewBox="0 0 28 26" width="26" height="24"><path d="M14 6V1m-9 5h18v15H5zM2 10v8m24-8v8M9 24h10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 13h12" stroke="currentColor" stroke-width="4"/></svg>'
function shield(s,p){
 const elapsed=s.time-p.hurt,remaining=p.shield/guardMax(s)
 const hit=elapsed<.8,absorbed=hit&&p.absorbed>0,breach=hit&&p.penetration>0
 const charging=remaining<.999&&elapsed>(s.barrier?2.8:4)
 const tint=breach||remaining<=0?'#ff6549':absorbed?'#e3ffff':remaining<.25?'#ffc553':'#68eaff'
 const state=breach?'HULL HIT':!remaining?'OFFLINE':absorbed?'HOLDING':charging?'CHARGING':'SHIELD'
 const angle=p.attacker?relative(p,p.yaw,p.attacker).bearing*180/Math.PI:0
 const graphic='<svg viewBox="-40 -40 80 80" width="82" height="82" class="aegis">'+
  '<circle r="36" fill="#0a2230" stroke="#386379" stroke-width="3"/>'+
  '<circle r="36" fill="none" stroke="'+tint+'" stroke-width="3" pathLength="100" stroke-dasharray="'+pct(remaining)+' 100" transform="rotate(-90)"/>'+
  '<circle r="29" fill="none" stroke="#86dffa" stroke-dasharray="2 4" opacity=".74"/>'+ship+
  (hit&&p.attacker?'<path transform="rotate('+angle+')" d="M-22 -21Q0 -42 22 -21" stroke="'+tint+'" stroke-width="6" fill="none"/>':'')+'</svg>'
 return graphic+'<div class="hullGauge"><div style="color:'+tint+'">'+state+' <b>'+Math.ceil(p.shield)+'</b></div>'+gauge(remaining,tint)+'<div>HULL <b>'+Math.ceil(p.hp)+'</b></div>'+gauge(p.hp/hullMax(s),p.hp>35?'#edf9ff':'#f74')+'</div>'
}
function speed(s,p,touch){
 const air=s.phase==='air',velocity=Math.round(Math.hypot(p.vx,p.vy,p.vz)),level=p.throttle
 const label=p.braking?'BRAKE':p.thrust>1?'BOOST':air&&p.assist===2?'TURN BACK':air&&p.assist?'LIFT ASSIST':!air&&Math.hypot(p.x,p.y,p.z)>307?'LIMIT':!level?'IDLE':level>=.4&&level<=.6?'TIGHT TURN':'THROTTLE'
 return '<div class="powerRow"><strong>'+velocity+' M/S</strong><span>'+label+'</span><b>'+pct(level)+'%</b></div><div class="powerScale"><i style="width:'+pct(level)+'%"></i><em></em><b style="left:'+pct(level)+'%"></b></div>'
}
export function instruments(s,p,view,touch,html,el){
 const active=(s.phase==='air'||s.phase==='orbit')&&!p.dead
 el('salvo').hidden=!active;el('arms').hidden=active
 el('vitals').className=active?'inShip':''
 const shieldHit=active&&p.absorbed>0&&s.time-p.shieldAt<.64
 el('shieldFX').hidden=!shieldHit
 if(shieldHit){
  const fx=el('shieldFX'),angle=p.attacker?relative(p,p.yaw,p.attacker).bearing:0
  fx.style.opacity=clamp(1-(s.time-p.shieldAt)/.64,0,1)**1.4
  fx.style.background='radial-gradient(ellipse at '+(50+48*Math.sin(angle))+'% '+(50-48*Math.cos(angle))+'%,#7ff7ff99,transparent 53%)'
 }
 if(!active){html('crew','');html('fireControl','');return}
 html('vitals',shield(s,p))
 html('instruments',speed(s,p,touch))
 html('laser','<div><b>'+ships[s.ship]+'</b> · '+(p.jam?'COOLING':'LASER')+'<span>'+pct(p.boost)+'% BOOST</span></div>'+gauge(p.heat,p.jam?'#ff523b':'#ffad66'))
 const lock=p.lockTime>=1&&p.lockId!==null
 const weapon=(name,letter,count,wait)=>{
  const delay=count?p.launcher:wait
  return key(letter,touch)+name+' <b>'+(count||Math.ceil(wait)+'s')+'</b>'+
   (delay?'<i class="rearming" style="width:'+pct(1-delay/(count?p.lastCooldown||1.45:letter==='Q'?12:18))+'%"></i>':'')
 }
 const remaining=Math.max(0,(p.readyAt||0)-s.time),up=p.fieldUntil>s.time
 html('pulse',key('2',touch)+(up?'Active':remaining?'Pulse '+Math.ceil(remaining)+'s':'Pulse')+(remaining?'<i class="rearming" style="width:'+pct(1-remaining/11)+'%"></i>':''))
 el('pulse').className=up?'armed':remaining?'cool':''
 html('missile',weapon('Seeker','Q',p.missiles,p.missileTime))
 html('torpedo',weapon('Torpedo','B',p.torpedoes,p.torpedoTime))
 el('missile').className=p.launcher||!p.missiles?'cool':lock?'armed':p.queued?'pending':''
 el('torpedo').className=p.launcher||!p.torpedoes?'cool':''
 html('crew',s.gunner&&!p.evil?pip+'<span>PIP &nbsp; / &nbsp; '+(s.time-p.gunnerShot<.41?'FIRING':p.gunnerId!==null?'TRACKING':'REAR GUARD')+'</span>':'')
 const target=[...s.bots,...s.pilots].find(a=>a.id===p.lockId&&a.hp>0&&!a.dead)
 let rings=''
 if(target){
  const b=view.project(target.x,target.y,target.z)
  if(!b.off){
   const col=lock?'#8bffb6':'#ffe1a5'
   rings='<div class="tracking" style="left:'+b.x+'%;top:'+b.y+'%;color:'+col+'"><svg viewBox="-36 -36 72 72"><circle r="30" stroke="currentColor" stroke-dasharray="8 8" fill="none" opacity=".52"/><circle r="30" stroke="currentColor" stroke-width="2" pathLength="100" stroke-dasharray="'+pct(p.lockTime)+' 100" transform="rotate(-90)" fill="none"/></svg><b>'+(lock?'LOCKED':pct(p.lockTime)+'%')+'</b></div>'
  }
 }else if(p.queued)rings='<span class="acquiring">Aim at a hostile ship</span>'
 const v=facing(p)
 const candidates=hostileSites(s,p).map(a=>({a,d:dist(p,a),screen:view.project(a.x,a.y,a.z),aim:siteDepth(a,p,v)}))
  .filter(c=>!c.screen.off&&c.d<560).sort((a,b)=>a.aim-b.aim||a.d-b.d)
 const drawn=[]
 for(const {a,screen,aim,d} of candidates){
  if(drawn.length===2)break
  if(drawn.some(b=>Math.abs(b.x-screen.x)<14&&Math.abs(b.y-screen.y)<10))continue
  drawn.push(screen)
  const targeted=Number.isFinite(aim)
  rings+='<div data-site="'+a.index+'" class="baseMark '+(targeted?'hot':'')+'" style="left:'+screen.x+'%;top:'+screen.y+'%"><span>'+(p.siteAim===a.index&&targeted?'ON TARGET':a.name)+' · '+Math.round(d)+' m'+gauge(s.integrity[s.world][a.index]/a.max,'#ffa06c')+'</span><i></i></div>'
 }
 html('fireControl',rings)
}
