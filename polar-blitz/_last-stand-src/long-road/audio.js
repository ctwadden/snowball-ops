// Two recorded clips plus synthesised wind, engines, rotors, radio and score.
export function createAudio(){
 let c=null,out=null,clips={},loops={},muted=localStorage.getItem('longroad.mute')==='1',noise=null,next=0,beat=0,me={x:0,z:0,yaw:0}
 const now=()=>c.currentTime
 function start(){
  if(c){c.resume?.();return}
  const A=window.AudioContext||window.webkitAudioContext;if(!A)return
  c=new A();out=c.createDynamicsCompressor();out.threshold.value=-14;out.ratio.value=5;const v=c.createGain();v.gain.value=muted?0:.9;out.master=v;out.connect(v).connect(c.destination)
  noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  for(const k of ['shot','blast'])fetch('../last-stand/'+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>c.decodeAudioData(b)).then(b=>clips[k]=b).catch(()=>{})
  loops.wind=loop('noise',420,.6);loops.engine=loop('sawtooth',210,1.1,42);loops.ride=loop('sawtooth',520,1,70);loops.drone=loop('sawtooth',1500,2,185);loops.rotor=loop('noise',180,1);loops.fire=loop('noise',700,.4)
  const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=11;lg.gain.value=.5;lfo.connect(lg).connect(loops.rotor.trem.gain);lfo.start()
 }
 function loop(type,freq,q,hz){
  const f=c.createBiquadFilter(),g=c.createGain(),trem=c.createGain();f.type='lowpass';f.frequency.value=freq;f.Q.value=q;g.gain.value=0;let s
  if(type==='noise'){s=c.createBufferSource();s.buffer=noise;s.loop=true}else{s=c.createOscillator();s.type=type;s.frequency.value=hz}
  s.connect(f).connect(trem).connect(g).connect(out);s.start();return {s,f,g,trem}
 }
 const level=(l,v,t=.15)=>l.g.gain.setTargetAtTime(v,now(),t)
 function place(x,z){const dx=x-me.x,dz=z-me.z,d=Math.hypot(dx,dz)||1;return {d,pan:Math.max(-.85,Math.min(.85,(dx*Math.cos(me.yaw)+dz*Math.sin(me.yaw))/d))}}
 function clip(k,{x,z,vol=.5,rate=1,self}){
  if(!c||!clips[k])return
  const q=self?{d:0,pan:0}:place(x,z);const s=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter(),p=c.createStereoPanner?.()
  s.buffer=clips[k];s.playbackRate.value=rate*(.95+Math.random()*.1);f.type='lowpass';f.frequency.value=Math.max(500,16000/(1+q.d*.03));g.gain.value=vol/(1+q.d*(k==='blast'?.009:.02));if(g.gain.value<.004)return
  s.connect(f).connect(g);if(p){p.pan.value=q.pan;g.connect(p).connect(out)}else g.connect(out);s.start(now()+Math.min(1.1,q.d/340))
 }
 function tone(f,t=.1,{type='sine',vol=.12,to,at=0}={}){if(!c)return;const o=c.createOscillator(),g=c.createGain(),n=now()+at;o.type=type;o.frequency.setValueAtTime(f,n);if(to)o.frequency.exponentialRampToValueAtTime(to,n+t);g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.0008,n+t);o.connect(g).connect(out);o.start(n);o.stop(n+t+.02)}
 function hiss(t,freq,vol,at=0,type='bandpass'){if(!c)return;const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),n=now()+at;s.buffer=noise;f.type=type;f.frequency.value=freq;g.gain.setValueAtTime(vol,n);g.gain.exponentialRampToValueAtTime(.0008,n+t);s.connect(f).connect(g).connect(out);s.start(n,Math.random());s.stop(n+t)}
 const ev={
  shot(e){clip('shot',{x:e.x,z:e.z,self:e.mine,vol:e.mine?(e.quiet?.16:.55):.5,rate:(e.quiet?1.5:1)*({0:1,1:.62,5:.5,7:.55,9:.85}[e.gun]||1)});if(e.mine&&e.gun===1&&!e.quiet){clip('shot',{self:true,vol:.14,rate:.36});hiss(1.3,300,.06,.16,'lowpass')}},
  blast(e){clip('blast',{x:e.x,z:e.z,vol:Math.min(1.1,.55+.3*e.size),rate:1.12-.14*Math.min(2.4,e.size)})},
  whizz(){hiss(.13,2600,.13)},kill(e){tone(e.head?1480:980,.09,{vol:.1,type:'triangle'});tone(e.head?1960:1310,.13,{vol:.09,type:'triangle',at:.06})},flesh(e){if(e.mine)tone(e.head?900:620,.05,{vol:.08,type:'square'})},
  ping(){tone(1900+Math.random()*500,.07,{vol:.05,type:'triangle'})},reload(e){for(const t of [.3,.9,e.t-.35])hiss(.06,1700,.16,t)},dry(){hiss(.04,2600,.12)},swap(){hiss(.07,1300,.1)},
  place(){hiss(.1,700,.2);tone(640,.07,{at:.25,vol:.06});tone(880,.07,{at:.95,vol:.06})},step(e){hiss(.09,e.run?520:380,e.run?.09:.055,0,'lowpass')},land(){hiss(.16,260,.25,0,'lowpass')},
  radio(){hiss(.07,2100,.05);tone(1250,.04,{vol:.03,at:.05});hiss(.05,2100,.03,.3)},contact(){tone(110,.9,{type:'sawtooth',vol:.14,to:55});tone(220,.4,{type:'square',vol:.05})},spring(){tone(520,.07,{vol:.08});tone(780,.12,{vol:.09,at:.07})},
  fell(e){clip('blast',{x:e.t.x,z:e.t.z,vol:.3,rate:1.9});hiss(1.1,420,.16,.6,'lowpass')},slide(){hiss(4,170,.6,0,'lowpass');hiss(3,520,.2,.5,'lowpass')},bridge(){hiss(2.4,200,.5,0,'lowpass');tone(190,1.6,{type:'sawtooth',vol:.08,to:45})},
  tag(){tone(1700,.03,{vol:.035})},drone(e){tone(e.on?500:900,.18,{to:e.on?1000:420,vol:.07})},died(){tone(160,1.4,{type:'sawtooth',vol:.16,to:38})},bank(){[523,659,784,1046].forEach((f,i)=>tone(f,.2,{at:i*.09,vol:.1,type:'triangle'}))},
  horn(){tone(196,1.3,{type:'sawtooth',vol:.05});tone(247,1.3,{type:'sawtooth',vol:.04})},order(){tone(700,.05,{vol:.06});tone(930,.06,{vol:.06,at:.06})},grenade(){tone(1050,.1,{type:'square',vol:.07});tone(1050,.1,{type:'square',vol:.07,at:.16})},
  over(e){(e.good?[392,523,659,784]:[330,277,220,165]).forEach((f,i)=>tone(f,.5,{at:i*.16,vol:.1,type:'triangle'}))},crash(){clip('blast',{self:true,vol:.3,rate:2.2})},thud(){hiss(.12,200,.4,0,'lowpass')},bombaway(){tone(1400,1,{to:380,vol:.05})},
 }
 function frame(g,o){
  if(!c)return;me=o;const p=g.player,storm=g.op.sky==='storm';level(loops.wind,(storm?.2:.06)+.025*Math.sin(now()*.4)+(p.y>25?.03:0),.5)
  let near=1e9,sp=0;for(const v of g.vehicles)if(v.state==='drive'||v.state==='halt'&&v.hp>0){const d=Math.hypot(v.x-o.x,v.z-o.z);if(d<near&&v!==p.ride){near=d;sp=v.speed}}
  level(loops.engine,near<420?.3/(1+near*.028):0);loops.engine.s.frequency.setTargetAtTime(38+sp*2.6,now(),.2)
  const r=p.ride;level(loops.ride,r&&!o.menu?.075:0);if(r){loops.ride.s.frequency.setTargetAtTime((r.cargo!=null?40:62)+Math.abs(r.speed)*(r.cargo!=null?3:5.5),now(),.1)}
  const d=g.drone;level(loops.drone,d.on?.022:0);if(d.on)loops.drone.s.frequency.setTargetAtTime(185+Math.hypot(d.vx,d.vz)*3+d.vy*6,now(),.1)
  const h=g.heli;level(loops.rotor,h&&h.hp>0?1.5/(1+Math.hypot(h.x-o.x,h.z-o.z)*.02):0);let f=1e9;for(const q of g.fires)if(g.time<q.end)f=Math.min(f,Math.hypot(q.x-o.x,q.z-o.z));level(loops.fire,f<80?.12/(1+f*.12):0)
  // A pulse under the approach that turns into drums once shots are fired.
  const hotT=g.contact&&g.calm<9&&!g.over&&!o.menu,close=g.launched&&!g.contact&&near<380;if(now()>next){const step=hotT?.27:.62;next=Math.max(now(),next)+step;beat++
   if(hotT){if(beat%4===1||beat%8===4)tone(92,.2,{to:42,vol:.24});if(beat%4===3)hiss(.09,1700,.07);const n=[55,55,65.4,49][(beat>>4)%4];tone(n*(beat%8===6?1.5:1),.22,{type:'sawtooth',vol:.045})}else if(close){tone(58,.26,{to:46,vol:.15});tone(58,.2,{to:46,vol:.09,at:.2})}}
 }
 return {start,frame,on(k,e={}){if(c&&!muted)ev[k]?.(e)},get muted(){return muted},mute(v=!muted){muted=v;localStorage.setItem('longroad.mute',v?'1':'0');if(out)out.master.gain.value=v?0:.9},hush(){if(c)for(const l of Object.values(loops))level(l,0,.05)}}
}
