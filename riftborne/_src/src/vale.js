import {lines} from './lines.js'
import {context} from './campaign.js'
import {count} from './colony.js'

// Read only the local pilot's situation. No scripts are put into a save or network frame.
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const urgent=new Set(['out','catch','lock'])
const roads=['west','north','east']
export function ordersFor(s,p,view=''){
 if(!p||p.evil||p.dead||s.match||s.siege||s.operation||s.training)return []
 const c=s.colony,host=p.id===0
 if(view==='victory')return ['win']
 if(view==='signal')return host&&p.gun===4?['brief']:[]
 if(view&&view!=='front')return []
 if(c){
  if(c.phase==='done')return !host?[]:c.outcome?.mode==='lost'?['lost']:c.mode==='protect'?['won']:[]
  if(c.phase==='peace')return host&&!p.under&&s.districts?.[s.world]?.held?[view?'hangar':'town']:[]
  if(c.phase==='prepare'&&view)return !host?[]:c.wave===2?['second','prep']:['prep']
  if(view||p.under)return []
  const waiting=c.people.filter(a=>a.state==='waiting').sort((a,b)=>distance(a,p)-distance(b,p))
  const calls=[],n=count(s),protect=c.mode==='protect',target=waiting[0]
  if(p.duty>1)return c.phase==='raid'?[p.duty===3?'orbit':'air']:[]
  if(c.rounds?.some(r=>r.kind==='siege'&&distance(r.to,p)<5.5))calls.push('out')
  if(c.people.some(a=>a.state==='taken'))calls.push('catch')
  if(target&&c.sweepAt>s.time)calls.push('lock')
  // An artillery strike or a kidnapping takes priority over normal directions.
  if(calls.includes('out')||calls.includes('catch'))return calls
  if(protect&&n===4)calls.push('four')
  if(protect&&n===1&&c.wave===1)calls.push('first')
  const walker=s.bots.some(b=>b.role==='walker'&&b.hp>0)
  if(walker&&p.gun===4&&p.shells>0){
   calls.push('walker')
   if(!target||distance(target,p)>=10)return calls
  }
  if(target){
   if(distance(target,p)<10){if(protect)calls.push('escort')}
   else {
    calls.push(roads[target.lane])
    if(c.order!==2&&(host||p.duty===1)&&(c.raidTime>12||c.sweepAt>s.time))calls.push('order')
   }
  }else if(s.bots.some(b=>b.evil&&b.hp>0)&&c.phase==='raid')calls.push('hold')
  return calls
 }
 const foes=s.bots.some(b=>b.evil&&b.hp>0)
 if(s.phase==='orbit'){
  if(foes)return [s.wave?'leader':'fight']
  if(!host)return []
  if(s.raid)return ['raid']
  if(!s.owners[s.world])return ['land']
  return s.won?[]:['chart']
 }
 if(s.phase==='ground'&&!s.owners[s.world])return [foes?'guard':'ring']
 if(!host)return []
 if(s.phase==='seated')return ['launch']
 if(s.phase==='air'&&!foes)return ['route']
 if(s.phase==='ground'&&!s.won)return [context(s,p)==='Open canopy & board'?'board':'ship']
 return []
}

const delay={out:8,catch:10,escort:14,hold:30,lock:24,walker:20,west:26,north:26,east:26,guard:34,ring:24,board:25,ship:35,chart:40,land:30}
export class Captain {
 constructor(sound){
  this.sound=sound;this.prefs=sound.settings
  this.ready=false;this.reset()
 }
 preload(){
  if(this.decoding||this.bytes||this.prefs.radio!==1||!this.prefs.volume||typeof __VALE__==='undefined'||typeof fetch!=='function')return
  this.bytes=fetch(__VALE__).then(r=>{if(!r.ok)throw Error('Radio offline');return r.arrayBuffer()}).catch(()=>null)
 }
 unlock(){
  this.preload()
  const ctx=this.sound.ctx
  if(!ctx||!this.bytes||this.decoding)return
  this.decoding=true
  this.bytes.then(data=>data&&ctx.decodeAudioData(data)).then(b=>{this.buffer=b}).catch(()=>{}).finally(()=>{this.ready=true;this.bytes=null})
 }
 reset(){
  this.stop();this.log=new Map();this.zone='';this.cool=0
 }
 silence(){
  if(this.src){this.src.stop();this.src.disconnect();this.src=null}
  this.sound.effects?.gain.setTargetAtTime(1,this.sound.ctx.currentTime,.12)
 }
 stop(){
  this.silence()
  if(this.caption){this.caption.hidden=true;this.caption=null}
  document.body.classList.remove('onAir')
  this.current='';this.held='';this.cool=0
 }
 broadcast(offset,length){
  this.silence()
  const sound=this.sound,ctx=sound.ctx
  if(!ctx||ctx.state==='suspended'||ctx.state==='interrupted'||!this.buffer||!this.prefs.volume||this.prefs.radio!==1||length<=0)return
  const source=this.src=ctx.createBufferSource()
  source.buffer=this.buffer;source.connect(sound.master)
  sound.effects.gain.setTargetAtTime(.27,ctx.currentTime,.035)
  source.start(0,offset,length)
 }
 reattach(){
  if(!this.current&&!this.held)return
  const el=this.caption=document.getElementById('valePanel')
  if(el){el.textContent=lines[this.current||this.held][2];el.hidden=false}
 }
 update(s,p,view,now){
  if(!this.prefs.radio){if(this.current||this.held)this.stop();return}
  const c=s.colony,zone=[s.world,c?.created,c?.phase,c?.wave,p?.duty,s.phase,s.wave,s.epoch].join('/')
  if(this.zone!==zone){this.stop();this.log.clear();this.zone=zone;this.since=now}
  if(!p||p.evil||p.dead||s.match||s.operation||s.training||view&&!['signal','front','victory'].includes(view)){
   if(this.current||this.held)this.stop()
   return
  }
  const options=ordersFor(s,p,view)
  const next=options.find(key=>key&&now>=(this.log.get(key)??0))
  if(this.held&&!options.includes(this.held))this.stop()
  if(this.current){
   // Drop directions immediately if a target disappears or an urgent warning takes over.
   const danger=urgent.has(next)&&(!urgent.has(this.current)||next==='out')
   const valid=options.includes(this.current)||['out','first','four'].includes(this.current)&&!p.dead
   if(now<this.until&&valid&&!danger)return
   const complete=now>=this.until
   if(complete&&view&&valid){
    this.silence();this.held=this.current;this.current=''
   }else this.stop()
   this.cool=now+(complete?1150:180)
  }
  if(!next||(!urgent.has(next)&&now<this.cool))return
  if(this.prefs.radio===1&&this.prefs.volume&&this.sound.ctx&&!this.ready&&now-this.since<1800)return
  const [offset,len,text]=lines[next]
  this.held='';this.current=next;this.until=now+len*1000
  this.log.set(next,now+(delay[next]??Infinity)*1000)
  if(roads.includes(next))for(const road of roads)if(road!==next)
   this.log.set(road,Math.max(this.log.get(road)||0,now+6800))
  this.broadcast(offset,len)
  const el=this.caption=document.getElementById(view?'valePanel':'valeHUD')
  if(el){
   el.textContent=text;el.hidden=false
   if(!view)document.body.classList.add('onAir')
  }
 }
}
