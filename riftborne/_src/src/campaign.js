import {newRecords,validateStrike,exitGate} from './strike.js'
import {newSites,sites,destroyed} from './sites.js'
import {freshRoutes,placeInAir,airScene,routes,nextGate,course} from './flight.js'
// Campaign snapshots are plain data. Angles are radians, forward is -Z.
export const worlds=[
 ['Haven','Kestrel fjords','#56cddf','The last free shipyard. Six colonies once shared a gate network. The Veyr severed five links overnight. Bring them back.'],
 ['Sirocco','The glass dunes','#f4a160','A convoy is buried under the salt flats. Take the refinery beacon and let the dig crews go home.'],
 ['Nivalis','Permafrost shelf','#b3e6ff','The listening station is still transmitting a distress call. It carries the same timestamp as the first raid.'],
 ['Vesper','Spore canopy','#d399ff','A forest of living antennas holds an echo of the missing fleet. Recover the signal from the relay.'],
 ['Cinder','Magma basin','#ff6946','The Veyr feed their warships from this volcanic forge. Break the blockade and shut down the foundry.'],
 ['Aurelia','The crown spires','#ffce65','Here the gates were first opened. Turn the citadel beacon back toward Haven and reunite the scattered colonies.']
]
export const ships=['Kestrel','Meridian','Vanguard'], guns=['Pulse blaster','Arc sabre','Scatter laser','Rail lance','Rift launcher']
export const clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
export const dist=(p,q)=>Math.hypot(q.x-p.x,q.y-p.y,q.z-p.z)
export const groundDist=(p,q)=>Math.hypot(p.x-q.x,p.z-q.z)
export const pad={x:0,y:0,z:4},storeAt={x:10,y:0,z:7},relay={x:0,y:0,z:-26}
export const hullMax=s=>[125,160,216][s.ship]+s.armor*35
export const guardMax=s=>[68,89,110][s.ship]+s.armor*10+(s.barrier?38:0)
export const space=s=>s.phase==='orbit'||s.phase==='jump'
export const mark=(s,t)=>{s.msg=t;s.msgAt=s.time}
export const isAllied=(s,i=s.world)=>s.owners[i]===1
export const threatened=(s,i=s.world)=>s.raid?.world===i
export const secure=s=>isAllied(s)&&!threatened(s)
export const dock=s=>s.phase==='ground'&&secure(s)
export const facing=(p)=>({x:-Math.sin(p.yaw)*Math.cos(p.pitch),y:Math.sin(p.pitch),z:-Math.cos(p.yaw)*Math.cos(p.pitch)})
export function pilot(id,evil=false){return {id,evil,x:-6.4,y:1.7,z:13,vx:0,vy:0,vz:0,yaw:-.61,pitch:0,roll:0,hp:100,shield:50,gun:0,cool:0,heat:0,jam:0,hurt:-10,shot:-10,hit:-10,dead:0,moving:0,boost:1,score:0}}
export function fresh(){return {version:1,pods:[],records:newRecords(),operation:null,integrity:newSites(),gunner:false,barrier:false,rack:false,ordnance:[],routes:freshRoutes(),time:0,world:0,phase:'ground',timer:0,trip:0,epoch:1,wave:0,credits:650,ship:0,hulls:[125,0,0],armor:0,laser:0,drive:0,droid:false,guns:[0,1],owners:[1,0,0,0,0,0],cleared:[true,false,false,false,false,false],pilots:[pilot(0)],bots:[],bolts:[],events:[],uid:10,raid:null,nextRaid:0,defended:0,liberated:0,kills:0,falls:0,won:false,progress:0,cache:2,log:['Haven Shipyard  •  Kestrel commissioned'],msg:'',msgAt:-30,grace:0}}
export const capacities=s=>s.rack?[6,3]:[4,2]
export function arm(s,p){
 const [missiles,torpedoes]=capacities(s)
 Object.assign(p,{throttle:s.phase==='air' ? .61 : 0,missiles,torpedoes,missileTime:0,torpedoTime:0,launcher:0,
  readyAt:0,fieldUntil:0,lockId:null,lockTime:0,queued:0,siteAim:-1,siteUntil:0,gunnerTime:0,gunnerShot:-10,gunnerId:null,shieldAt:-10,absorbed:0,penetration:0,boostCut:false})
}
export function deploy(s,p){
 delete p.tapUntil;delete p.tapTool
 arm(s,p)
 const e=p.evil,sky=space(s)||airScene(s)
 Object.assign(p,{pan:0,lean:0,turnLeft:0,spooling:false,braking:false,reverse:false,attacker:null,x:e?(p.id-1)*3:p.id*2,y:sky?0:1.7,z:e?(sky?-96:-22):sky?0:14,yaw:e?Math.PI:0,pitch:0,roll:0,moving:0,vx:0,vy:0,vz:0,hp:sky?(p.id===0?s.hulls[s.ship]:hullMax(s)):100,shield:sky?guardMax(s):50,boost:1,heat:0,jam:0,cool:0,dead:0,hurt:-50})
 if(s.phase==='air')placeInAir(s,p)
}
export function addPilot(s,id,evil){const p=pilot(id,evil);deploy(s,p);s.pilots.push(p)}
export function record(s,t){mark(s,t);s.log.unshift(t);s.log.length=Math.min(14,s.log.length)}
export function phase(s,kind,duration=0){
 s.phase=kind;s.wave=0;s.timer=duration;s.epoch++;s.pods=[];s.ordnance=[];s.events=[];s.bolts=[];s.bots=[];s.progress=0
}
export function encounter(s,kind){
 phase(s,kind)
 const sky=space(s)||s.phase==='air'
 for(let p of s.pilots) deploy(s,p)
 s.grace=1.55
 if(!sky){let p=s.pilots[0];p.x=-6.4;p.z=12;p.yaw=-.46}
 if(!sky)s.cache=s.guns.includes(2)?s.guns.includes(3)?-1:3:2
 if(kind!=='air'&&!secure(s)&&(!sky||!s.cleared[s.world])){
  const n=(sky?3:4-Math.min(2,destroyed(s)))+Math.floor(s.world*.72)+Math.max(0,s.pilots.filter(p=>!p.evil).length-1)*2
  for(let i=0;i<n;i++){
   const hp=(sky?142:78)+s.world*(sky?12:9)+(i===n-1?34:0)
   let x=[0,-15,18,-9,10,24,-24,5,-5,15,-18,1,26][i],z=-15-(i%3)*7
   s.bots.push({id:++s.uid,evil:true,x:sky?x*3:x,y:sky?[0,12,-9,25,-18][i%5]:1.3,z:sky?-92-i*14:z,yaw:Math.PI,pitch:0,hp,max:hp,cool:1+i*.46,shot:-100,hurt:-100,ai:true,seed:i+1})
  }
 }
 if(sky)for(let j=0;j<3;j++)if(s.hulls[j]>0&&j!==s.ship){
  let side=s.bots.some(b=>!b.evil)?1:-1
  s.bots.push({id:++s.uid,evil:false,ai:true,hp:s.hulls[j],max:[125,160,216][j]+s.armor*35,x:17*side,y:1,z:-16,yaw:0,pitch:0,cool:.8,shot:-100,hurt:-100,seed:side,type:j})
 }
}
export function raid(s,i){
 if(s.operation||s.raid||!isAllied(s,i)||s.won||s.pilots[0].dead)return false
 s.raid={world:i,left:210};s.cleared[i]=false
 if(s.world===i&&s.phase==='orbit')encounter(s,'orbit')
 record(s,'Veyr raid on '+worlds[i][0]+'  /  Intercept in orbit')
 return true
}
export function capture(s){
 const i=s.world
 // The full bounty is paid once per world. Losing Haven and taking it back
 // used to earn twice as much as holding it.
 s.freed??=s.owners.map((o,j)=>!j||!!o)
 const first=!s.freed[i]
 s.freed[i]=true;s.owners[i]=1;s.cleared[i]=true;s.liberated++;s.progress=0
 const bounty=first?1150+150*i+150*s.owners.filter(Boolean).length:300
 s.credits+=bounty
 record(s,worlds[i][0]+(first?' liberated':' retaken')+'   +'+bounty+' CR')
 if(s.owners.every(Boolean)&&!s.raid){s.won=true;record(s,'All six gates restored. The fleet is coming home.')}
 else if(!s.raid&&s.owners.filter(Boolean).length>1)s.nextRaid=22
}
export function orders(s,p){
 const danger=threatened(s),foes=s.bots.filter(b=>b.evil).length
 if(s.operation){
  const o=s.operation
  if(p.evil)return ['Protect Blackwake','Intercept the attacking pilots']
  if(o.stage==='escape')return ['Escape gate '+(o.gate+1)+' / 3',Math.round(dist(p,exitGate(s)))+' m  ·  Hold F to track and accelerate']
  if(o.stage==='arrays')return ['Break the carrier shield',s.bots.filter(a=>a.part).length+' emitters left  ·  Hold F to track']
  const core=s.bots.find(b=>b.part===3)
  return core&&dist(p,core)>132?['Close to the reactor',Math.ceil(dist(p,core))+' m  ·  Get inside 132 m']:['Destroy the reactor','Aim for the orange core  ·  Fire torpedoes']
 }
 if(p.evil)return ['Veyr strike team',secure(s)?'Open chart to order a raid':'Stop the Haven pilots']
 if(s.phase==='seated')return ['Flight plan','Explore the surface or go to space']
 if(s.phase==='air'){
  const r=s.routes[s.world]
  if(foes)return ['Veyr scouts',foes+' airborne  ·  Track or evade']
  return [routes[s.world],'Gate '+(r.next+1)+' / '+course(s.world).length+'  ·  '+Math.round(dist(p,nextGate(s)))+' m']
 }
 if(airScene(s))return [{lift:'Taking off',descent:'Entering atmosphere',climb:'Climbing to orbit',approach:'Returning to base'}[s.phase],worlds[s.world][0]]
 if(s.phase==='orbit'){
  if(foes)return [s.wave?'Destroy the strike leader':danger?'Defend '+worlds[s.world][0]:'Break the blockade',foes+' hostile craft  ·  '+(s.wave?'Target the flagship':'Hold F to track')]
  if(!isAllied(s))return ['Orbital control','Fly to entry or use assisted landing']
  return [s.raid?'Intercept the raid':'Helix system','Select a destination on the chart']
 }
 if(s.phase!=='ground')return [{launch:'Ascending',jump:'Gate transit',land:'Atmospheric entry',board:'Boarding fighter'}[s.phase],worlds[s.trip][0]]
 if(!isAllied(s))return foes?['Ground assault','Eliminate '+foes+' Veyr guards']:['Capture relay','Stand inside the beacon ring']
 if(s.raid)return ['Scramble fighters','Board your ship and launch']
 return [s.won?'Network restored':'Flight orders','Approach your fighter to board']
}
export function context(s,p){
 if(p.id!==0)return ''
 if(s.phase==='ground'){
  if(dock(s)&&groundDist(p,storeAt)<4)return 'Open shipyard'
  if(groundDist(p,pad)<7.9)return 'Open canopy & board'
 }else if(s.phase==='seated')return 'Jump to orbit'
 else if(s.phase==='orbit'&&!s.bots.some(b=>b.evil)&&!threatened(s))return 'Auto-land on '+worlds[s.world][0]
 return ''
}
export function command(s,cmd,to){
 if(s.operation||s.pilots[0].dead)return false
 if(cmd==='fly'&&s.phase==='seated'){phase(s,'lift',2.45);return true}
 if(cmd==='fly'&&s.phase==='orbit'&&s.cleared[s.world]&&!threatened(s)&&!s.bots.some(b=>b.evil)){phase(s,'descent',3.25);return true}
 if(s.phase==='air'&&(cmd==='orbit'||cmd==='use')){phase(s,'climb',2.2);return true}
 if(s.phase==='air'&&cmd==='land'){
  if(threatened(s)||!s.cleared[s.world])return false
  phase(s,'approach',3.8);return true
 }
 if(cmd==='exit'&&s.phase==='seated'){s.phase='ground';return true}
 if(cmd==='use'&&context(s,s.pilots[0])){
  if(s.phase==='ground'){if(groundDist(s.pilots[0],storeAt)<4&&dock(s))return false; s.phase='board';s.timer=1.65;for(const p of s.pilots){p.pan=p.lean=p.turnLeft=0}}
  else if(s.phase==='seated'){s.phase='launch';s.timer=3.3}
  else {s.phase='land';s.timer=4.2;s.epoch++;s.pods=[];s.ordnance=[];s.bots=[];s.bolts=[];s.events=[]}
  return true
 }
 if(cmd==='travel'&&s.phase==='orbit'&&Number.isInteger(to)&&worlds[to]&&s.world!==to){
  s.trip=to;phase(s,'jump',2.8);return true
 }
 return false
}
export function offers(s){
 const p=s.pilots[0], cost=Math.ceil((hullMax(s)-s.hulls[s.ship])*2)
 return [
 ['Hull service','Restore your active fighter',cost,cost<=0?'Full':'Repair',()=>{s.hulls[s.ship]=hullMax(s)}],
 ['Repair droid','Repairs your hull between hits',800,s.droid?'Fitted':'Buy',()=>s.droid=true],
 ...[['armor','Armour','+35 hull and +10 shield'],['laser','Cannons','+30% base laser power'],['drive','Thrusters','Faster flight and boost']].map(([id,title,desc])=>[title+'  '+s[id]+'/3',desc,450+s[id]*350,s[id]===3?'Max':'Upgrade',()=>{s[id]++;if(id==='armor')s.hulls=s.hulls.map(v=>v>0?v+35:0)}]),
 ...ships.map((n,i)=>[n,['Light interceptor','Strike fighter','Heavy gunship'][i]+'  ·  '+([125,160,216][i]+s.armor*35)+' hull',s.hulls[i]?0:[0,2000,3800][i],s.ship===i?'Active':s.hulls[i]?'Pilot':'Buy',()=>{if(s.hulls[i])s.ship=i;else s.hulls[i]=[125,160,216][i]+s.armor*35}]),
 ...[2,3].map(i=>[guns[i],i===2?'Short range burst':'Long range precision',i===2?520:920,s.guns.includes(i)?'Owned':'Buy',()=>{s.guns.push(i);p.gun=i}]),
 ['Pip · Rear gunner','A turret droid covers your tail within 170 m',500,s.gunner?'Fitted':'Buy',()=>s.gunner=true],
 ['Heavy rack','Six seekers, three torpedoes and 25% more explosive damage',700,s.rack?'Fitted':'Buy',()=>s.rack=true],
 ['Flux shield','+38 shield and faster recharge after hits',650,s.barrier?'Fitted':'Buy',()=>s.barrier=true]
 ]
}
export function purchase(s,id){
 let row=offers(s)[id]
 if(!row||!dock(s)||s.credits<row[2]||!['Buy','Repair','Pilot','Upgrade'].includes(row[3]))return false
 row[4]();s.credits-=row[2]
 const done={Buy:'Purchased',Repair:'Repaired',Pilot:'Ready to fly',Upgrade:'Upgraded'}[row[3]]
 record(s,offers(s)[id][0]+'  /  '+done);return true
}
export function snapshot(s){
 const out=JSON.parse(JSON.stringify(s));out.pilots=out.pilots.slice(0,1);delete out.pilots[0].tapUntil;delete out.pilots[0].tapTool;out.events=[];delete out.report;out.ordnance=out.ordnance.filter(m=>m.owner===0);out.bolts=out.bolts.filter(b=>b.owner===0||b.owner>4)
 return out
}
export function restore(json){
 const s=JSON.parse(json),arr=(a,n)=>Array.isArray(a)&&a.length===n
 if(!s||s.version!==1||!arr(s.owners,6)||!arr(s.cleared,6)||!arr(s.hulls,3)||!arr(s.pilots,1)||!['ground','board','seated','launch','orbit','jump','land','lift','air','approach','climb','descent'].includes(s.phase)||!Number.isInteger(s.world)||!worlds[s.world]||!ships[s.ship]||!s.hulls[s.ship]||!Number.isInteger(s.trip)||!worlds[s.trip]||!Array.isArray(s.events)||!Array.isArray(s.bots)||s.bots.length>32||!Array.isArray(s.bolts)||s.bolts.length>512||!Array.isArray(s.log)||!Array.isArray(s.guns)||![0,1].every(i=>s.guns.includes(i))||s.guns.some(i=>!guns[i]||i>3)||s.pilots[0].id!==0||s.pilots[0].evil)throw Error('Invalid campaign')
 if(s.pods===undefined)s.pods=[]
 if(!Array.isArray(s.pods)||s.pods.length>12||s.pods.some(a=>!a||![a.x,a.y,a.z,a.until,a.id].every(Number.isFinite)))throw Error('Invalid salvage')
 validateStrike(s)
 if(s.freed!==undefined&&(!arr(s.freed,6)||s.freed.some(v=>typeof v!=='boolean')))throw Error('Invalid bounty record')
 delete s.report
 if(s.integrity===undefined)s.integrity=newSites()
 if(!arr(s.integrity,6)||s.integrity.some((row,i)=>!arr(row,10)||row.some((n,j)=>!Number.isFinite(n)||n<0||n>sites(i)[j].max)))throw Error('Invalid outpost')
 for(const name of ['rack','barrier','gunner']){
  if(s[name]===undefined)s[name]=false
  if(typeof s[name]!=='boolean')throw Error('Invalid equipment')
 }
 if(s.ordnance===undefined)s.ordnance=[]
 if(!Array.isArray(s.ordnance)||s.ordnance.length>32||s.ordnance.some(m=>![m.id,m.x,m.y,m.z,m.vx,m.vy,m.vz,m.life,m.owner].every(Number.isFinite)))throw Error('Invalid ordnance')
 const defaults={};arm(s,defaults)
 const pilotState=s.pilots[0]
 for(const [key,v] of Object.entries(defaults)){
  if(pilotState[key]===undefined)pilotState[key]=v
  if(typeof v==='number'&&!Number.isFinite(pilotState[key]))throw Error('Invalid instrument')
 }
 if(pilotState.throttle<0||pilotState.throttle>1||!Number.isInteger(pilotState.missiles)||pilotState.missiles<0||pilotState.missiles>6||!Number.isInteger(pilotState.torpedoes)||pilotState.torpedoes<0||pilotState.torpedoes>3)throw Error('Invalid magazine')
 if(s.routes===undefined)s.routes=freshRoutes()
 if(!arr(s.routes,6)||s.routes.some((r,i)=>!r||!Number.isInteger(r.next)||r.next<0||r.next>=course(i).length||!Number.isInteger(r.laps)||r.laps<0||!Number.isFinite(r.seconds)||!Number.isFinite(r.best)))throw Error('Invalid flight record')
 for(let [k,v] of Object.entries(fresh()))if(typeof v==='number'&&!Number.isFinite(s[k]))throw Error('Invalid number')
 for(let [k,v] of Object.entries(pilot(0)))if(typeof v==='number'&&!Number.isFinite(s.pilots[0][k]))throw Error('Invalid pilot')
 if(!Number.isInteger(s.ship)||s.ship<0||s.ship>2||!Number.isInteger(s.pilots[0].gun)||s.pilots[0].gun<0||s.pilots[0].gun>(s.colony?4:3)||s.guns.some(n=>!Number.isInteger(n)||n<0||n>3)||s.log.some(l=>typeof l!=='string')||[s.armor,s.laser,s.drive].some(n=>!Number.isInteger(n)||n<0||n>3))throw Error('Invalid loadout')
 if(!s.owners.every(v=>v===0||v===1)||!s.hulls.every(Number.isFinite)||!s.cleared.every(t=>typeof t==='boolean')||(!s.colony&&!s.guns.includes(s.pilots[0].gun))||s.raid&&(!Number.isInteger(s.raid.world)||!worlds[s.raid.world]||!Number.isFinite(s.raid.left)))throw Error('Invalid save')
 for(let o of [...s.bots,...s.bolts])if(![o.id,o.x,o.y,o.z].every(Number.isFinite))throw Error('Invalid encounter')
 return s
}
