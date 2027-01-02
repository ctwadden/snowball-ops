// Real-time game feedback. Control signals come directly from the running simulation.
// Create the graph inside a gesture so Safari can unlock its output device.
import {Score} from './music.js'
export class FlightSound{
 constructor(settings){
  this.settings=settings
  this.reset()
 }
 reset(){
  this.phase='';this.seen=0;this.hurt=-1;this.step=0;this.gun=-1
  this.jammed=false;this.boosting=false;this.raid=-1;this.lastShot=-1;this.airborne=false;this.nearby=new Set()
 }
 unlock(){
  try{
   if(!this.ctx){
    const Context=globalThis.AudioContext||globalThis.webkitAudioContext
    if(!Context)return false
    try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
    const c=this.ctx=new Context({latencyHint:'interactive'})
    this.master=c.createGain()
    this.effects=c.createGain();this.effects.connect(this.master)
    this.bed=c.createGain();this.bed.gain.value=0;this.bed.connect(this.master)
    const limit=c.createDynamicsCompressor()
    limit.threshold.value=-12;limit.ratio.value=5;limit.attack.value=.004;limit.release.value=.14
    this.master.connect(limit);limit.connect(c.destination)
    this.master.gain.value=this.settings.volume
    this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
    const data=this.noise.getChannelData(0)
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
    this.motor=this.layer('triangle',90);this.turbine=this.layer('bandpass',300)
    this.wind=this.layer('lowpass',700);this.blade=this.layer('sawtooth',96)
    this.ambient=[this.motor,this.turbine,this.wind,this.blade]
   }
   if(this.ctx.state!=='running')this.ctx.resume()?.catch(()=>{})
   return true
  }catch{return false}
 }
 layer(type,hz,pan=0){
  const c=this.ctx,out=c.createGain()
  let src,frequency
  if(type.endsWith('pass')){
   src=c.createBufferSource();src.buffer=this.noise;src.loop=true
   const filter=c.createBiquadFilter();filter.type=type;filter.Q.value=type==='bandpass'?3:.5
   frequency=filter.frequency;src.connect(filter);filter.connect(out)
  }else{
   src=c.createOscillator();src.type=type;frequency=src.frequency;src.connect(out)
  }
  frequency.value=hz;out.gain.value=0
  if(pan&&c.createStereoPanner){
   const spread=c.createStereoPanner();spread.pan.value=pan;out.connect(spread);spread.connect(this.effects)
  }else out.connect(this.effects)
  src.start()
  return {src,frequency,gain:out.gain}
 }
 level(hidden=false){
  if(this.master)this.master.gain.setTargetAtTime(hidden?0:this.settings.volume,this.ctx.currentTime,.018)
 }
 // Music follows the same plain state as the HUD. It is silent until the first tap or key.
 music(s,p,view,talking){
  if(!this.ctx||this.ctx.state!=='running')return
  const amount=this.settings.music??.55,t=this.ctx.currentTime
  if(!amount&&!this.score)return
  this.score??=new Score(this.ctx,this.bed)
  this.bed.gain.setTargetAtTime(amount*(talking?.3:view&&s?.siege?.62:1),t,.25)
  let state='menu',intensity=.3
  const g=s?.siege,c=s?.colony,foes=s?s.bots.filter(b=>b.evil&&b.hp>0).length:0
  if(g){
   const boss=s.bots.some(b=>b.type==='harbinger')
   state=g.phase==='done'?'defeat':boss?'boss':g.phase==='wave'?'combat':'tension'
   intensity=Math.min(1,.28+foes/16+g.wave*.03+(p&&p.hp<(p.vital||100)*.35?.15:0))
  }else if(c){state=c.phase==='raid'?'combat':c.phase==='prepare'?'tension':c.phase==='done'?c.outcome?.mode==='lost'?'defeat':'victory':'calm';intensity=Math.min(1,.35+foes/14)}
  else if(s){state=s.operation?'boss':s.match?'combat':foes?'combat':s.phase==='orbit'||s.phase==='air'?'space':'calm';intensity=Math.min(1,.35+foes/8)}
  this.score.set({state,intensity,world:s?.world??0});this.score.update()
 }
 drive(node,hz,amplitude){
  const t=this.ctx.currentTime
  node.gain.setTargetAtTime(amplitude,t,.063)
  node.frequency.setTargetAtTime(hz,t,.087)
 }
 quiet(){
  if(!this.ambient)return
  for(const n of this.ambient)n.gain.setTargetAtTime(0,this.ctx.currentTime,.04)
 }
 pulse(type,from,to,length,amount,attack=.006,pan=0){
  if(!this.ambient||!this.settings.volume)return
  const n=this.layer(type,from,pan),time=this.ctx.currentTime
  n.gain.setValueAtTime(0,time);n.gain.linearRampToValueAtTime(amount,time+attack)
  n.gain.exponentialRampToValueAtTime(.00005,time+length)
  n.frequency.setValueAtTime(from,time);n.frequency.exponentialRampToValueAtTime(to,time+length)
  n.src.stop(time+length+.01)
 }
 click(){this.pulse('bandpass',3800,920,.066,.24);this.pulse('triangle',570,230,.065,.095)}
 laser(g=0,ship=false,level=1){
  const from=ship?790:[1450,390,640,2510][g],length=ship?.23:[.22,.39,.41,.54][g]
  this.pulse('triangle',from,g===1?73:106,length,.25*level)
  this.pulse('lowpass',g===1?1150:7200,200,length*.84,level*(g===2?.72:.37),g===1?.084:.003)
  if(ship||g===3)this.pulse('sine',172,42,.32,.18*level)
 }
 impact(amount=1){
  this.pulse('lowpass',4300,90,.87,.72*amount)
  this.pulse('triangle',165,42,.48,.25*amount)
 }
 siege(e,p){
  const own=e.source===p.id,dx=(e.x??p.x)-p.x,dz=(e.z??p.z)-p.z,d=Math.hypot(dx,dz),pan=.8*(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))/(d||1),near=1/(1+d*.055)
  if(e.kind==='dash'&&own){this.pulse('bandpass',620,3400,.24,.62,.02);this.pulse('sine',120,58,.2,.2)}
  else if(e.kind==='dmg'&&own)this.pulse(e.crit?'triangle':'sine',e.crit?1900:1050,e.crit?2600:820,e.crit?.11:.045,e.crit?.14:.06,.002)
  else if(e.kind==='kill'){this.pulse('lowpass',2600,70,e.big?1.3:.46,(e.big?.8:.5)*near,.004,pan);this.pulse('sawtooth',e.big?150:310,38,e.big?.9:.3,.11*near,.004,pan);if(own)this.pulse('sine',520,1040,.1,.09,.004)}
  else if(e.kind==='block'){this.pulse('bandpass',e.broken?900:2700,e.broken?180:1900,e.broken?.7:.12,e.broken?.8:.3,.002,pan);if(e.broken)this.pulse('triangle',740,92,.6,.2,.003,pan)}
  else if(e.kind==='warp')this.pulse('sawtooth',58,e.big?34:190,e.big?1.9:.8,(e.big?.3:.1)*near,.3,pan)
  else if(e.kind==='overdrive'&&own){this.pulse('sawtooth',110,880,.65,.15,.05);this.pulse('lowpass',400,6000,.7,.5,.1);this.pulse('sine',60,42,.9,.34)}
  else if(e.kind==='pickup'&&own){this.pulse('sine',e.type==='heal'?620:460,e.type==='heal'?930:1180,.16,.14);this.pulse('triangle',1240,1660,.2,.05,.05)}
  else if(e.kind==='evade'&&own)this.pulse('bandpass',5200,1400,.3,.34,.02)
  else if(e.kind==='deflect')this.pulse('triangle',1500,2900,.18,.17,.002,pan)
  else if(e.kind==='stomp'){this.impact(1.1*near+.25);this.pulse('sine',64,24,1,.5*near,.006,pan)}
  else if(e.kind==='alarm')this.pulse('sawtooth',92,420,1.3,.2,.5,pan)
  else if(e.kind==='chain'||e.kind==='rift')this.pulse('bandpass',4800,900,.19,.34,.002)
  const call={wave:e.boss?'boss':'wave',streak:'killstreak'}[e.kind]
  if(call&&(this.settings.music??.55))this.score?.stinger(call)
  if(e.kind==='pickup'&&own&&e.type!=='heal')this.score?.stinger('pickup')
 }
 shift(kind){
  if(['launch','lift','climb','jump'].includes(kind)){
   this.pulse('bandpass',140,2800,2.35,.83,.97);this.pulse('triangle',64,354,2.16,.17,.6)
  }else if(['descent','approach','land'].includes(kind)){
   this.pulse('lowpass',3700,160,3.25,.48,.35);this.pulse('triangle',235,54,2.95,.11,.31)
  }else if(kind==='board'||kind==='seated'){
   this.pulse('bandpass',680,3530,.67,.51,.077);this.pulse('sine',162,64,.26,.16)
  }else if(kind==='ground'&&this.phase)this.impact(.55)
  else if(kind==='orbit'||kind==='air')this.pulse('lowpass',1850,290,.95,.34,.068)
 }
 update(s,p){
  if(!this.ambient||!this.settings.volume||this.ctx.state!=='running')return
  const air=s.phase==='air',orbit=s.phase==='orbit',foot=s.phase==='ground',speed=Math.min(1.8,Math.hypot(p.vx,p.vy,p.vz)/(air?86:42))
  if(this.phase!==s.phase){this.shift(s.phase);this.phase=s.phase;this.step=s.time;this.airborne=false}
  const t=s.time,engine=!foot&&!p.dead,load=air?Math.max(speed,Math.abs(p.thrust||0)):orbit?speed:s.phase==='seated'?.02:.77
  const boost=air?p.thrust>1:orbit&&speed>1.3
  this.drive(this.motor,87+load*72+Math.cos(t*10)*1.7,engine?.063+load*.047:0)
  this.drive(this.turbine,250+load*520+Math.abs(p.roll)*107,engine?.16+load*.09:0)
  this.drive(this.wind,360+speed*1210,air?.045+speed*.098:foot?.044:0)
  this.drive(this.blade,101+(foot&&p.gun===1?Math.max(0,1-(t-p.shot)*3)*98:0),foot&&p.gun===1&&!p.dead?.036:0)
  if(boost&&!this.boosting)this.pulse('lowpass',250,3550,.82,.53,.14)
  this.boosting=boost
  if(foot&&!p.dead){
   if(this.gun!==p.gun&&this.gun!==-1)this.pulse('bandpass',360,2600,.42,.6,.025)
   if(this.airborne&&p.y<=1.701)this.impact(.29)
   this.airborne=p.y>1.701
   if(!this.airborne&&p.moving>.27&&t>this.step){
    this.step=t+.394/Math.max(.87,p.moving)
    this.pulse('lowpass',1350,108,.22,.25);this.pulse('sine',97,55,.1,.08)
   }
  }
  this.gun=p.gun
  if(p.jam>0&&!this.jammed)this.pulse('bandpass',3800,350,.9,.52)
  this.jammed=p.jam>0
  if(s.raid&&this.raid!==s.raid.world)this.pulse('sawtooth',385,923,.77,.089,.08)
  this.raid=s.raid?.world??-1
  if(p.hurt>this.hurt&&t-p.hurt<.2&&(foot||p.penetration)){this.impact(.63);this.pulse('sine',1270,152,.19,.12)}
  this.hurt=p.hurt
  const near=new Set()
  for(const b of s.bots){
   const x=b.x-p.x,z=b.z-p.z,d=Math.hypot(x,b.y-p.y,z)
   const pan=.9*(x*Math.cos(p.yaw)-z*Math.sin(p.yaw))/(d||1)
   if((air||orbit)&&b.evil&&d<(this.nearby.has(b.id)?70:39)){
    near.add(b.id)
    if(!this.nearby.has(b.id))this.pulse('bandpass',1800,190,.83,.54,.12,pan)
   }
   if(b.shot>this.lastShot&&t-b.shot<.14){
    this.pulse('triangle',512,86,.21,Math.min(.11,7/(10+d)),.005,pan)
    this.lastShot=b.shot
   }
  }
  this.nearby=near
  for(const e of s.events){
   if(e.id<=this.seen)continue
   this.seen=e.id
   if(t-e.at>.24)continue
   if(e.kind==='shell'){
    const dx=e.x-p.x,dz=e.z-p.z
    const pan=(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))/(Math.hypot(dx,dz)||1)
    const close=e.source===p.id,vol=close?1:.43
    if(e.type==='siege')this.pulse('bandpass',2450,198,.82,.28,.44,pan)
    else{
     this.pulse('lowpass',5100,154,.53,.91*vol,.006,pan)
     this.pulse('sine',165,42,.38,.33*vol,.012,pan)
     this.pulse('bandpass',1050,3260,.61,.17*vol,.05,pan)
    }
   }
   if(s.siege)this.siege(e,p)
   if(e.kind==='alarm')this.pulse('sawtooth',240,690,.68,.058,.12)
   if(e.kind==='beep')this.pulse('sine',660,590,.15,.12)
   if(e.kind==='signal')this.pulse('triangle',520,1250,.36,.15)
   if(e.kind==='transport'){
    const dx=e.x-p.x,dz=e.z-p.z
    const side=(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))/(Math.hypot(dx,dz)||1)
    this.pulse('lowpass',1350,64,1.89,.36,.42,side)
    this.pulse('triangle',171,49,1.46,.106,.36,side)
   }
   if(e.kind==='snare'||e.kind==='jammer'){
    this.pulse('bandpass',4200,240,.65,.5)
    this.pulse('sawtooth',e.kind==='snare'?670:248,81,.4,.095)
   }
   if(e.kind==='lance')this.impact(.86)
   if(e.kind==='pulse'&&e.source===p.id)this.impact(.4)
   if(e.kind==='burst'){
    this.impact(e.big?1:.75)
    if(e.power){
     const dx=e.x-p.x,dz=e.z-p.z
     const pan=(dx*Math.cos(p.yaw)-dz*Math.sin(p.yaw))/(Math.hypot(dx,dz)||1)
     this.pulse('sine',108,31,.83,.42,.014,pan)
     this.pulse('lowpass',930,77,1.83,.68,.116,pan)
     this.pulse('bandpass',4600,710,.79,.16,.046,-pan)
    }
    if(e.big&&!e.impact){this.pulse('lowpass',1350,50,1.85,.47,.17);this.pulse('triangle',95,34,1.08,.19,.12)}
   }
   if(e.source===p.id){
    if(e.kind==='lock'||e.kind==='salvage')this.pulse('sine',810,1350,.13,.105)
    if(e.kind==='shield'&&e.absorbed){
     this.pulse('bandpass',2000,260,.34,.42)
     this.pulse('triangle',e.broken?670:320,e.broken?54:820,e.broken?.73:.19,.14)
    }
    if(e.kind==='gunner')this.pulse('triangle',510,97,.18,.105,.005,.33)
    if(e.kind==='launch'){this.pulse('lowpass',2950,115,.92,.58);this.pulse('triangle',e.heavy?170:310,45,.46,.18)}
   }
   if(e.kind==='gate'){this.pulse('bandpass',850,3700,.6,.64,.11);this.pulse('sine',440,1790,.31,.13,.018)}
   if(!e.secondary&&(e.kind==='ray'||e.kind==='arc')){
    this.laser(e.g,e.big,e.source===p.id?1:.34)
    if(e.hit&&e.source===p.id)this.pulse('bandpass',6500,1220,.13,.34)
   }
  }
 }
}
