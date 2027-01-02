import {siegeHud} from './siegehud.js'
import {objective} from './transmission.js'
import {contextual,roles,hatch,exit as lift} from './front.js'
import {count,roads,refuge} from './colony.js'
import {exitGate,lanceRange,coreReach} from './strike.js'
import {hostileSites} from './sites.js'
import {instruments} from './instruments.js'
import {picture} from './radar.js'
import {airScene,altitude,nextGate} from './flight.js'
import {icon} from './icons.js'
import {worlds,guns,ships,hullMax,guardMax,space,dist,pad,storeAt,relay,secure,isAllied,orders,context,clamp} from './campaign.js'
import {cacheSpot,nearest,entry} from './sim.js'
const el=id=>document.getElementById(id)
const texts={}
function text(key,name){if(texts[key]!==name){texts[key]=name;el(key).textContent=name}}
function html(key,name){if(texts[key]!==name){texts[key]=name;el(key).innerHTML=name}}
const bar=(amount,color)=>'<div class="bar"><i style="background:'+color+';width:'+Math.round(clamp(amount,0,1)*100)+'%"></i></div>'
const tool=(id,k,label)=>'<button class="round" data-do="'+id+'" title="'+label+'" aria-label="'+label+'">'+icon(k)+'</button>'
const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
export function hud(s,p,display,touch,room,settings,mouseStatus){
 const air=s.phase==='air',sky=space(s)||air,orbit=s.phase==='orbit',onFoot=s.phase==='ground',seat=s.phase==='seated',o=orders(s,p),t=s.time,isHost=p.id===0
 const op=s.operation
 const blast=op?.blast
 const warning=blast&&!p.evil&&!p.dead&&lanceRange(blast,p)<11
 el('lance').hidden=!warning
 if(warning){
  const left=Math.max(0,blast.at-t)
  const defending=p.fieldUntil>blast.at
  el('lance').className=defending?'safe':''
  text('lance',defending?'FIELD HOLDING':('LANCE  '+left.toFixed(1)+' s  /  '+(left>1.28?'GET READY':p.readyAt>t?'STRAFE':touch?'PULSE NOW':'PRESS 2')))
 }
 const sight=display.sight
 for(const id of ['reticle','hitmark']){
  const node=el(id);node.style.left=(sight?.x??50)+'%';node.style.top=(sight?.y??50)+'%'
 }
 const c=s.colony,m=s.match,g=s.siege,plan=c?.phase==='prepare',peace=c?.phase==='peace'
 if(c){
  const [goal,hint]=objective(s,p,touch)
  text('place',worlds[s.world][0]+' / '+(peace?'Town':plan?'Prepare':'Wave '+c.wave+'/2')+'  ·  '+roles[p.duty])
  text('order',goal);text('task',hint)
 }else if(g){
  text('place',worlds[s.world][0]+'   /   Rift Siege')
  text('order',g.wave?'Wave '+g.wave:'Get ready')
  text('task',g.phase==='wave'?(g.queue.length+s.bots.length)+' hostiles left':g.phase==='draft'?'Waiting for your squad':'Next wave in '+Math.max(1,Math.ceil(g.timer)))
 }else if(m){
  text('place',(p.evil?'VEYR':'HAVEN')+'  / First to '+m.limit)
  text('order','Haven '+m.score[0]+'  ·  Veyr '+m.score[1])
  text('task',!s.pilots.some(a=>a.evil)?'Waiting for rival':m.go>0?'Launch in '+Math.ceil(m.go):touch?'Track · Fire':'F to track · Click to fire')
 }else{
 text('place',op?'Blackwake   /   '+clock(t-op.started):worlds[s.world][0]+'   /   '+(airScene(s)?'Atmosphere':sky?'Orbit':onFoot?'Surface':'Flight deck')+(room?'   ·   P'+(p.id+1):''))
 text('order',o[0]);text('task',touch?o[1].replace('Hold F to track','Hold Track'):o[1])
 }
 const plot=display.radar
 el('scanner').hidden=!plot
 el('incoming').hidden=!plot?.warning
 if(plot){
  const w=plot.warning
  html('plot',picture(plot))
  text('radarStatus',w?(plot.seeker?'MISSILE':plot.hit?'HIT':'FIRE')+' · '+w.clock+' O’CLOCK':plot.count?plot.count+' HOSTILE'+(plot.count>1?'S':''):'CLEAR')
  el('radarStatus').className=w?'danger':plot.count?'dangerLight':''
  text('scale',String(plot.heading).padStart(3,'0')+'°  /  '+plot.range+' M')
  el('turnBack').hidden=seat
  if(w)el('incoming').style.transform='translate(-50%,-50%) rotate('+w.bearing+'rad)'
 }
 const mouse=!touch&&plot?(mouseStatus==='cursor'?'TAB  ·  Resume aiming':mouseStatus==='locked'?'Mouse aim  ·  Tab for cursor':'Mouse aim  ·  Tab to pause aim'):''
 el('controlStatus').className=c?'rescueProgress':''
 text('controlStatus',c?(peace?c.supply+' supply  ·  Trust '+c.trust:'Shelter '+Math.ceil(c.base)+'%  ·  '+count(s)+(count(s)>=4?' secured  ✓':' of 4 secured')):mouse)
 const readyIn=Math.ceil((p.supportAt||0)-t)
 const strike=c&&onFoot&&!p.under&&!p.dead&&c.phase==='raid'
 html('support',g?(p.over>=100&&!p.dead?'<button data-do="over" class="overdrive">'+icon('bolt')+(touch?'Overdrive':'Overdrive [V]')+'</button>':''):strike?'<button data-do="do-strike" aria-label="Call orbital strike" title="Fire five shells at a group in front of you" '+(readyIn>0?'disabled':'')+'>'+icon('target')+(readyIn>0?'Strike '+readyIn+'s':touch?'Strike':'Strike [V]')+'</button>':'')
 if(c||m||g)html('toolbar',(c?'<button class="round commandKey" data-do="front">Command</button>':'')+(sky?tool('camera','camera','Camera'):'')+tool('sound',settings.volume?'speaker':'silent','Sound')+tool('pause','pause','Menu'))
 else html('toolbar',(s.training?'':'<span class="balance">'+s.credits.toLocaleString()+' CR</span>')+((orbit||air)?tool('camera','camera',settings.chase?'Cockpit [1]':'Chase view [1]'):'')+(secure(s)&&isHost&&onFoot?tool('shop','shop','Shipyard [B]'):'')+(op?'':tool('map','map','Star chart [M]'))+tool('sound',settings.volume?'speaker':'silent',settings.volume?'Mute':'Enable sound')+tool('pause','pause','Menu [P]'))
 text('raid',s.raid?'RAID  /  '+worlds[s.raid.world][0].toUpperCase()+'   '+clock(s.raid.left):'')
 text('message',warning?'':t-s.msgAt<(op?2.8:4.3)?s.msg:!isHost&&seat?'Waiting for flight leader':'')
 const btn=(cmd,key,label,primary=false)=>'<button data-do="'+cmd+'" class="'+(primary?'primary':'')+'">'+(touch?'':'<kbd>'+key+'</kbd>')+label+'</button>'
 const interaction=context(s,p),clear=s.cleared[s.world]&&s.raid?.world!==s.world
 let choices=''
 if(c&&!p.dead){
  const label=contextual(s,p)
  if(label)choices=btn('use','E',label,true)
  else if(plan&&isHost)choices=btn('fly','G','Start wave',true)
 }else if(!m&&!g&&isHost&&!p.dead&&!op){
  if(seat)choices=btn('fly','G','Fly planet',true)+btn('use','E','Jump to orbit')+btn('exit','X','Exit')
  else if(air)choices=btn('orbit','E','Jump to orbit')+(clear?btn('land','L',isAllied(s)?'Return to base':'Land for assault'):'')
  else if(orbit&&interaction&&clear)choices=btn('fly','G','Fly planet')+btn('use','E','Land')+btn('map','M','Star chart',true)
  else if(onFoot&&interaction)choices=btn('use','E',interaction,true)
  else if(onFoot&&secure(s)&&s.time<35)choices='<span>'+(touch?'Left stick to approach your fighter':'W A S D  ·  Move to your fighter')+'</span>'
 }
 if(!c&&!m&&!g&&!op&&onFoot&&isHost&&!p.dead&&s.owners[s.world]&&!s.pilots.some(a=>a.evil))choices+=btn('front','N','Colony')
 html('interact',choices)
 el('interact').className=air?'air':seat?'seated':''
 el('fireControl').className=touch||mouseStatus==='cursor'?'canPick':''
 instruments(s,p,display,touch,html,el)
 if(!air&&!orbit||p.dead)html('instruments',onFoot&&p.reverse?'BACKPEDAL':'')
 if(air&&!c){
  const course=s.routes[s.world],height=Math.round(p.y-Math.max(-1.75,altitude(p.x,p.z,s.world)))
  text('task',o[1]+'  ·  '+height+' m AGL  ·  '+clock(course.seconds))
 }
 html('capture',s.progress?'LINKING RELAY  '+Math.floor(s.progress*100)+'%'+bar(s.progress,'var(--orange)'):'')
 const hull=sky?hullMax(s):p.vital||100,shield=sky?guardMax(s):p.guard||50
 if(!air&&!orbit||p.dead)html('vitals','<small>'+ (sky?'HULL':'VITALS')+'</small> &nbsp; <b>'+Math.ceil(p.hp)+'</b> &nbsp; <small>'+Math.ceil(p.shield)+' SHD</small>'+bar(p.shield/shield,'#89eaff')+bar(p.hp/hull,p.hp>33?'#fff':'#fa6646'))
 if((c||g)&&onFoot&&p.gun===4){
  const n=p.shells??3
  html('arms','<b>Rift launcher</b><div class="ammo">'+[0,1,2].map(j=>'<i class="'+(n>j?'loaded':'')+'"></i>').join('')+'</div><small>'+n+'/3  ·  '+(n===3?'ROCKETS':(p.loading||0).toFixed(1)+'s RELOAD')+'</small>')
 }else html('arms','<b>'+(sky?ships[s.ship]:guns[p.gun])+'</b>'+bar(p.heat,p.jam?'#ff523b':'#ffad66')+'<small>'+(p.jam?'COOLING':sky?Math.round(Math.hypot(p.vx,p.vy,p.vz))+' M/S  ·  '+Math.floor(p.boost*100)+'% BOOST':p.gun===1?'DEFLECT  /  MELEE':'ENERGY  '+Math.round(100-p.heat*100)+'%')+'</small>')
 text('tips',g?'Shift  Dash  ·  V  Overdrive  ·  1–5  Weapons  ·  Space  Jump':c&&onFoot?'Q  Swap  ·  N  Command  ·  E  Escort  ·  V  Orbital strike':air||orbit?'W/S  Speed  ·  T  50%  ·  J  Brake  ·  F  Track  ·  1  View':seat?'Move mouse to look around':onFoot?'Click  Fire   ·   Right click  Zoom   ·   X  Turn 180°':'')
 el('reticle').style.display=(onFoot||orbit||air)?'grid':'none'
 el('hitmark').style.opacity=clamp((.16-t+p.hit)*10,0,1)
 el('damage').style.opacity=sky&&!p.penetration?0:clamp((.5-t+p.hurt)*1.5,0,1)
 el('fade').style.opacity=s.phase==='jump'?clamp(1-s.timer*1.7,0,1):['launch','climb'].includes(s.phase)?clamp(1-s.timer*1.6,0,1):['land','descent','approach'].includes(s.phase)?clamp(1-(({land:4.2,approach:3.8,descent:3.25})[s.phase]-s.timer)*1.8,0,1):0
 text('death',p.dead?'Recovery drone inbound  ·  '+Math.ceil(p.dead)+'s'+(isHost&&!c&&!m&&!g?'  /  −100 CR':''):'')
 document.body.classList.toggle('inSiege',!!g)
 siegeHud(s,p,display,touch,settings)
 let marks=''
 function pin(a,h,label,col,enemy=false,active=false){
  let b=display.project(a.x,h,a.z)
  let x=b.x,y=b.y
  if(b.off&&enemy&&plot)return
  if(b.off&&!enemy&&label==='SUPPLY')return
  if(c&&b.off&&!enemy&&onFoot&&label!=='SHELTER'){
   const dx=a.x-p.x,dz=a.z-p.z,theta=Math.atan2(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw),-dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw))
   x=50+38*Math.sin(theta);y=50-27*Math.cos(theta);b.angle=theta-Math.PI/2
  }
  if(!b.off)y-=enemy?2:1
  let title=label+(enemy&&!active?'':'  '+Math.round(dist(p,a))+' m')
  marks+='<div class="flag" style="left:'+x.toFixed(2)+'%;top:'+y.toFixed(2)+'%;--color:'+col+'">'+
    (b.off?'<em style="transform:rotate('+b.angle+'rad)">›</em>':(title?'<b>'+title+'</b>':'')+(enemy?bar(a.hp/(a.max||hull),'#ff685e'):'<i></i>'))+'</div>'
 }
 if(!g&&(onFoot||orbit||air)){
  let target=nearest(s,p,true)
  for(let a of [...s.bots,...s.pilots]){
   if(a.id===p.id||a.dead||p.under||a.under)continue
   if(c&&a.ai){
    if(a.evil)pin(a,a.y+(a.role==='transport'?6:a.role==='walker'?2.65:1.38),a.role==='walker'?'WALKER':a.role==='transport'?'DROP '+Math.ceil(a.eta)+'s':a.carrier>=0?'CAPTOR':a.role==='rebel'?'JAMMER':'VEYR','#ff8e7a',true,target===a)
    continue
   }
   if(a.part){
    const label=a.part!==3?'EMITTER '+a.part:dist(p,a)>coreReach?'CLOSE IN':'REACTOR'
    pin(a,a.y+14,label,'#ffba68',true,true)
    continue
   }
   const hostile=a.evil!==p.evil
   pin(a,a.y+(sky?(a.leader?14:5.5):1.32),a.ai?(hostile?(a.leader?'STRIKE LEADER':target===a?'VEYR':''):'WING'):('P'+(a.id+1)),hostile?'#ff8e7a':'#99f4ff',hostile,target===a)
  }
  if(!p.evil&&(air||orbit)&&s.pods.length){
   const a=s.pods.reduce((prev,next)=>dist(p,prev)<dist(p,next)?prev:next)
   if(dist(p,a)<165&&!display.project(a.x,a.y,a.z).off)pin(a,a.y+5,'SALVAGE','#82ffd3')
  }
  if(!c&&!p.evil&&air){
   const gate=nextGate(s),b=display.project(gate.x,gate.y,gate.z)
   if(b.off||dist(p,gate)>490)pin(gate,gate.y,'GATE '+(s.routes[s.world].next+1),'#ffca63')
  }
  if(op?.stage==='escape'&&!p.evil){
   const g=exitGate(s)
   pin(g,g.y+23,'GATE '+(op.gate+1),'#97ffed')
  }
  if(!c&&!m&&!op&&!p.evil&&orbit&&s.cleared[s.world])pin(entry,entry.y,'ENTRY','#97f0fd')
  if(c&&onFoot){
   if(p.under){pin(lift,-6,'NORTH','#ffdb78');pin(hatch,-6,'TOWN','#8affdb')}
   else{
    for(const a of c.people)if(a.state==='waiting'||a.state==='taken')pin(a,2.55,String(a.name).replace(/[^a-z]/gi,'').toUpperCase(),'#ffdb78')
    if(peace&&!c.jammed)pin(c.found?c.camp:hatch,2.7,c.found?'UPLINK':'LIFT','#ffc768')
    if(dist(p,refuge)>10)pin(refuge,2.6,'SHELTER','#8affdb')
   }
  }else if(onFoot&&!m){
   for(const a of hostileSites(s,p)){
    const screen=display.project(a.x,a.y,a.z)
    if(!screen.off&&Math.abs(screen.x-50)<12&&Math.abs(screen.y-50)<18)pin({...a,hp:s.integrity[s.world][a.index]},a.h+.4,a.name.toUpperCase(),'#ffb581',true,true)
   }
   if(!p.evil&&(secure(s)||dist(p,pad)<15||s.raid||!s.bots.length))pin(pad,3.65,ships[s.ship].toUpperCase(),'#adf6ff')
   if(secure(s))pin(storeAt,3.3,'SHIPYARD','#c2f8ff')
   if(!isAllied(s))pin(relay,5.1,'RELAY','#ffbd71')
   if(s.cache>0&&!p.evil&&(!secure(s)||dist(p,cacheSpot)<14))pin(cacheSpot,2.25,'SUPPLY','#ffd37c')
  }
 }
 html('markers',marks)
}
