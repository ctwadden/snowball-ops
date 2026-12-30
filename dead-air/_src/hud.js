import {target} from './mission.mjs'
import {alarm,echoes} from './avalanche-ui.js'
import {warning} from './alpine.mjs'
import {classes,landingZone} from './operations.mjs'
import {power,zoom,capacity} from './armory.mjs'
import {orders} from './unit.mjs'
import {terrain,dist,sites,roads,clamp} from './world.mjs'
import {guns,action,types,names,grace} from './match.mjs'
export const $=id=>document.getElementById(id)
export const atlas=document.createElement('canvas')
atlas.width=atlas.height=800
export function baseMap(w){
 const x=atlas.getContext('2d')
 x.setTransform(1,0,0,1,400,400)
 for(let i=-400;i<400;i+=4)for(let j=-400;j<400;j+=4){
  const h=terrain(i,j),diff=terrain(i+3,j+2)-h,c=clamp(Math.floor(18+1.45*h+diff*9+(h%9<.65?10:0)),8,165)
  x.fillStyle='rgb('+c+','+(c+22)+','+(c+33)+')';x.fillRect(i,j,4,4)
 }
 x.fillStyle='#296883';x.beginPath();x.arc(0,277,80,0,Math.PI*2);x.fill()
 x.strokeStyle='#86a7b1';x.lineWidth=4
 for(let [a,b] of roads){x.beginPath();x.moveTo(a.x,a.z);x.lineTo(b.x,b.z);x.stroke()}
 x.fillStyle='#112d32'
 for(let tree of w.trees)x.fillRect(tree.x-2,tree.z-2,4,4)
 x.fillStyle='#829eab'
 for(let b of w.blocks)if(b.k!=='tree')x.fillRect(b.x-b.w,b.z-b.d,b.w*2,b.d*2)
 x.lineWidth=1;x.strokeStyle='#ddf6ff21'
 for(let n=-400;n<=400;n+=100){x.strokeRect(n,-400,.1,800);x.strokeRect(-400,n,800,.1)}
}
function radar(g,p,big,mark){
 const canvas=$(big?'full':'mini'),n=canvas.width,x=canvas.getContext('2d'),scale=big?n/800:1.75
 x.setTransform(1,0,0,1,0,0);x.fillStyle='#0c1a27';x.fillRect(0,0,n,n)
 x.translate(n/2,n/2);x.scale(scale,scale);if(!big)x.translate(-p.x,-p.z)
 x.drawImage(atlas,-400,-400)
 const line=(o,c)=>{x.beginPath();x.arc(o.x,o.z,o.r,0,Math.PI*2);x.strokeStyle=c;x.lineWidth=2;x.stroke()}
 line(g.ring,'#74d7ff');x.rect(-500,-500,1000,1000);x.fillStyle='#549dde7d';x.fill('evenodd')
 x.setLineDash([5,3]);line(g.next,'#ffbc63');x.setLineDash([])
 x.textAlign='center';x.textBaseline='middle'
 const label=(o,str,c,size=14,y=0)=>{x.font='900 '+size+'px Arial';x.lineWidth=3;x.strokeStyle='#06131e';x.strokeText(str,o.x,o.z+y);x.fillStyle=c;x.fillText(str,o.x,o.z+y)}
 if(big)for(let o of sites)label(o,o.name.toUpperCase(),'#edf8ff',13,-50)
 for(let [i,o] of g.w.loot.entries())if(g.boxes[i])label(o,'+','#85ffd6',big?11:16)
 for(const h of g.w.homes)if(!h.hp)label(h,'×','#f7a367',14)
 for(const o of g.traps)if(g.players[o.i].team===p.team)label(o,'×','#66ffca',12)
 for(let v of g.rides)if(v.hp&&v.driver<0)label(v,big?v.type[0].toUpperCase():'◇','#ffcc77',big?13:18)
 for(let o of g.players)if(!o.off&&!o.dead&&o!==p){
  if(p.team===o.team)label(o,'◆','#91f8ff',15)

 }
 for(const o of g.players)if(o.dead&&!o.ready&&!o.looted&&dist(o,p)<65)label(o,'▣','#ffcc83',14)
 for(const o of g.w.decks)label(o,'△','#f4fbff',big?14:11)
 if(g.cache)label(g.cache,'⬢','#ffab36',big?26:20)
 for(const s of g.scans)if(s.team===p.team){
  line({...s,r:clamp((7-s.until+g.time)*130,0,155)},'#69efd9')
  for(const o of s.spots)label(o,'◆','#ff6656',16)
 }
 for(const o of g.players)if(o.team===p.team&&o.down)label(o,'✚','#ffb45e',24)
 echoes(g,p,x,big,label)
 const m=g.mission
 if(!m.bonus&&!p.team)label(m.log,big?'LOG':'✦','#ffc877',big?17:23)
 if(m.carrier<0)label(m.tape,'◎', '#ffb64c',28)
 for(const [j,o] of m.exits.entries())label(o,big?'EXIT '+(j?'B':'A'):j?'B':'A','#8effdf',big?14:21)
 for(const e of m.echo)if(dist(p,e)<100)label(e,g.players[e.i].team===p.team?'♪':'●','#ff9960',16)

 if(mark)label(mark,'⚑','#ffb445',24)
 x.save();x.translate(p.x,p.z);x.rotate(p.yaw);x.fillStyle='#77efe4';x.strokeStyle='#051c2a';x.lineWidth=1.5;x.beginPath();x.moveTo(0,-10);x.lineTo(7,8);x.lineTo(0,4);x.lineTo(-7,8);x.closePath();x.fill();x.stroke();x.restore()
}
const directions=['N','NE','E','SE','S','SW','W','NW']
function way(p,o){
 const a=Math.atan2(o.x-p.x,p.z-o.z)-p.yaw
 return '↑↗→↘↓↙←↖'[(Math.round(a*4/Math.PI)%8+8)%8]+' '+Math.round(dist(p,o))+' m'
}
export function hud(g,p,input,mark,watching,touch){
 const v=g.rides[p.ride],alive=g.players.filter(o=>!o.dead&&!o.unit).length
 $('counts').textContent=alive+' ALIVE   /   '+p.kills+' KILLS'
 const t=Math.max(0,Math.ceil(g.until*g.cfg.seconds-g.time))
 const out=dist(p,g.ring)-g.ring.r
 $('storm').textContent=(out>0?'IN STORM':g.moving?'CLOSING':'STORM IN')+'  '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'  ·  '+Math.round(g.ring.r)+' m'
 $('storm').style.color=out>0?'#ff916d':'white'
 $('heading').textContent=directions[(Math.round(p.yaw*4/Math.PI)%8+8)%8]+'   '+Math.round((p.yaw*180/Math.PI%360+360)%360)+'°'
 const rescue=g.players.find(o=>o.team===p.team&&o!==p&&o.down)
 const ally=g.players.filter(o=>!o.unit&&o.team===p.team&&!o.off&&!o.dead&&o!==p).sort((a,b)=>dist(a,p)-dist(b,p))[0]
 const cache=g.cache
 const scan=g.scans.find(o=>o.team===p.team)
 const wayHome=out>0?'Safety '+way(p,g.ring):dist(p,g.next)>g.next.r?'Next circle '+way(p,g.next):''
 const contact=scan?.spots.slice().sort((a,b)=>dist(a,p)-dist(b,p))[0]
 $('guide').textContent=watching?'Watching '+p.name:p.down?(p.rescue?'Rescue '+Math.floor(p.rescue*40)+'%':(p.reserve&&g.time<g.cfg.seconds*.6?'Redeploy':'Bleed out')+' · '+Math.max(0,Math.ceil(p.down-g.time))+'s'):(out>0||g.moving?wayHome:'')|| (rescue?(rescue.rescue?'Reviving '+rescue.name+' · '+Math.floor(rescue.rescue*40)+'%':'Rescue '+rescue.name+' '+way(p,rescue)):p.drop?'Steer · '+Math.max(0,Math.ceil(p.y-terrain(p.x,p.z)))+' m':mark?'Squad mark '+way(p,mark):contact?'Last contact '+way(p,contact):cache?'Elite cache '+way(p,cache):wayHome)
 $('buddy').textContent=ally?(ally.down?'✚ ':'◆ ')+ally.name+' '+way(p,ally):''
 $('buddy').hidden=!ally
 $('scan').hidden=watching||!!p.down
 $('scan').disabled=p.scan>g.time
 $('scan').textContent=(touch?'':'Q  ')+(p.scan>g.time?'Scan '+Math.ceil(p.scan-g.time)+'s':'Scan')
 $('returnLife').textContent=p.reserve&&g.time<g.cfg.seconds*.6?'↻  1 RETURN':''
 const protectedFor=Math.ceil(grace(g)-g.time)
 $('safe').textContent=p.guard>g.time?'Protected · '+Math.ceil(p.guard-g.time)+'s':!watching&&protectedFor>0?'Bot protection · '+protectedFor+'s':''
 $('frost').style.opacity=out>0?.92:0
 $('hurt').style.opacity=Math.min(1,p.hit*3.5)
 $('health').textContent=Math.ceil(p.hp)+' HP  /  '+p.shield+' ARMOR'
 $('life').style.width=p.hp/1.25+'%';$('armor').style.width=Math.min(100,p.shield)+'%'
 const heli=v?.type==='heli',sled=v?.type==='sled'
 $('engine').textContent=v?types[v.type]+' · '+v.hp+' HP · '+Math.round(Math.hypot(v.vx||0,v.vz||0)*3.6)+' km/h':''
 $('duck').textContent=heli?'Down':v?'Brake':'Low'
 $('jump').textContent=heli?'Up':'Jump'
 $('jump').hidden=!!v&&!heli
 $('run').hidden=!!v&&!sled;$('run').textContent=sled?'Boost':'Run'
 $('load').hidden=!!v
 const team=g.players.filter(o=>o.unit&&o.team===p.team)
 const aliveUnit=team.filter(o=>!o.dead)
 $('orders').hidden=$('pack').hidden=watching||!!p.down
 $('orders').textContent=(touch?'':'V  ')+(team[0]?.ready?'Orders':aliveUnit.length?orders[aliveUnit[0].order]+' · '+aliveUnit.length:'Unit lost')
 $('orders').disabled=!aliveUnit.length&&!team[0]?.ready
 $('pack').textContent=(touch?'':'B  ')+'Pack · '+guns.filter((o,i)=>p.bag&(1<<i)).length
 $('kit').textContent=v?(v.type==='tank'?'Cannon':v.type==='heli'?'Minigun':guns[p.gun].name):p.reload?'Loading…':guns[p.gun].name+'  /  '+p.ammo[p.gun]+' · '+capacity(p)
 $('scope').hidden=!!p.down||watching||!input.aim||!!v||zoom(p)<4||p.drop
 $('scope').dataset.label=guns[p.gun].name+'   /   '+power(p,input)+'×'
 $('cross').hidden=!!p.down||watching||!$('scope').hidden||p.drop
 let u=action(g,p)
 $('use').hidden=!u||watching
 if(u)$('use').textContent=(touch?'':'E  ')+u.label
 const hide=!!p.down||watching
 $('roleNow').hidden=hide||!p.drop||!!p.life||g.time>=5.5
 $('roleNow').textContent=(touch?'':'1–4  ')+classes[p.roleID]+'  ↻'
 $('plate').hidden=$('trap').hidden=hide||p.drop||!!v||!$('scope').hidden
 $('wire').hidden=$('trap').hidden
 const wireWait=Math.max(0,Math.ceil((g.alpine.wireAt[p.i]||0)-g.time))
 $('wire').disabled=!!wireWait
 $('wire').textContent=(touch?'':'8  ')+'Flare wire'+(wireWait?' '+wireWait+'s':'')
 $('plate').disabled=!p.plates||p.shield>=100||!!p.reload||p.hit>0||!!p.fitting
 $('plate').textContent=p.fitting?'Fitting '+p.fitting.toFixed(1)+'s':(touch?'':'H  ')+'Plate · '+p.plates
 $('trap').disabled=!p.snares||!!p.fitting
 $('trap').textContent=(touch?'':'T  ')+'Snare · '+p.snares
 $('landHeli').hidden=hide||!heli
 if(heli){
  $('landHeli').textContent=(touch?'':'X  ')+(v.parked?'Take off':v.landing?'Abort':'Land')+' · '+Math.max(0,Math.round(v.y-terrain(v.x,v.z)))+' m'
  if(!v.landing&&!v.parked){
   const ok=landingZone(g,v)
   $('landHeli').classList.toggle('blocked',!ok)
   if(!ok)$('guide').textContent='Landing blocked · Move to open snow'
  }else $('landHeli').classList.remove('blocked')
 }
 const danger=warning(g,p),tripped=alarm(g,p)
 $('aviso').textContent=tripped&&danger.startsWith('Deep')?tripped:danger||tripped
 $('aviso').hidden=watching||!danger&&!tripped
 $('lensZoom').hidden=$('scope').hidden
 $('lensZoom').textContent=power(p,input)+'×   ↻'
 $('keys').textContent=heli?'Space climb   ·   C descend   ·   X land / take off   ·   K camera':zoom(p)>=4?'Z or hold right click to scope   ·   Wheel or + / − zoom   ·   K camera   ·   P help':'WASD move   ·   Z aim   ·   G switch   ·   R reload   ·   K camera   ·   M avalanche   ·   P help'
 $('keys').hidden=touch||watching
 $('pad').hidden=$('touch').hidden=!touch||watching||!!p.down
 $('place').textContent=dist(p,{x:144,z:7})<65?'East Pass':sites.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b).name
 $('feed').textContent=g.events.filter(o=>o.k==='out'&&g.time-o.t<5).slice(-2).map(o=>(o.storm?'Storm':g.players[o.i].name)+'  ›  '+g.players[o.v].name).join('   /   ')
 const obj=target(g,p),m=g.mission
 $('counts').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'  /  '+m.alerts+' ALERTS'
 $('orders').hidden=true
 $('scan').textContent=(touch?'':'Q  ')+'Echo'+(p.scan>g.time?' '+Math.ceil(p.scan-g.time)+'s':'')
 $('storm').textContent=p.team===1?(m.carrier<0?'Defend Relay Six':'Block extraction'):m.progress?'Extracting '+Math.floor(m.progress*40)+'%':m.carrier<0?'Recover recorder':m.carrier===p.i?'Reach exit A or B':'Escort '+g.players[m.carrier].name
 if(!p.down&&!rescue&&!watching)$('guide').textContent=(obj?way(p,obj)+'  ·  ':'')+(m.wind?'Wind cover':v?'Engine noise':m.noise[p.i]>16?'Loud':m.noise[p.i]>4?'Moving':'Quiet')
 const reports=m.report.filter((r,i)=>!g.players[g.cfg.human+i].dead).sort((a,b)=>b.level-a.level)
 const first=reports[0]
 $('intel').textContent=p.team===1?'':first?.level>0?first.state+'  '+(first.state==='Calling'?'· break sight':Math.ceil(first.level*100)+'%'):reports.some(r=>r.state==='Searching')?'Searching · stay hidden':''
 $('intel').style.color=first?.level>=1?'#ff9679':'#ffe2a9'
 if(!v)$('keys').textContent='C crouch   ·   Q echo   ·   8 wire   ·   T snare   ·   E use   ·   Z aim   ·   M map   ·   P help'
 radar(g,p,false,mark)
 if(!$('map').hidden)radar(g,p,true,mark)
}
