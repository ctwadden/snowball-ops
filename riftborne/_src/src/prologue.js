import {Vector3} from 'three'
import {fresh,encounter} from './campaign.js'
import {advance} from './front.js'
import {shipyard,beacon} from './carrier.js'
import {fighter} from './models.js'
import {vignette} from './transmission.js'
import {lines} from './lines.js'
import {icon} from './icons.js'

const cuts=['voice','night','fleet','home','key','promise']
const locations=['Helix sector  /  Haven','Outer gates  /  Last night','Stranded fleet','Veyr carrier  /  Haven orbit','Haven  /  North approach','Haven  /  Shelter perimeter']
const duration=lines.promise[0]+lines.promise[1]
const id=k=>document.getElementById(k)
const clamp=n=>Math.min(1,Math.max(0,n))
export const prologueUI=()=>'<section id="prologue"><div id="curtain"></div><div class="slate"><div id="sceneName">Incoming transmission</div><div><button data-do="filmMute" aria-label="Mute sound"></button><button data-do="filmPause">Pause</button><button data-do="filmEnd">Skip intro '+icon('play')+'</button></div></div><div id="filmTitle">The last gate</div><div class="filmText"><strong>Captain Iona Vale</strong><span id="dialogue" aria-live="polite"></span></div><div id="filmTrack"><i></i></div></section>'

function flight(d,t,shot,u){
 function ship(i,type,x,y,z,bank,enemy=false){
  const k='wing'+i+type+enemy,jet=d.item(k,()=>fighter(type,enemy))
  jet.position.set(x,y,z)
  jet.rotation.set(.02*Math.cos(i+t),enemy?Math.PI-.39:-.08,bank)
  jet.userData.animate(t,.92,0,0,false)
  for(let sign of [-1,1]){
   const pt=new Vector3(sign*1.83,1.7,4.95).applyQuaternion(jet.quaternion).add(jet.position)
   d.spark(k+sign,pt,5,enemy?0xff470e:0x44caff,.89)
  }
 }
 if(shot<2){
  const f=shot===0?1:clamp(1-(u-.52)*3.5)
  for(let i=0;i<(shot===0?1:5);i++){
   const gate=d.item('portal'+i,beacon)
   const alive=shot===0?1:clamp(1-(u-.34-.125*i)*12)
   const x=shot===0?-14:(i-2)*35,z=shot===0?-84:-103-Math.abs(i-2)*8
   gate.position.set(x,3,z)
   gate.rotation.set(.07,.2-.08*i,t*.17+i*1.4)
   gate.scale.setScalar(Math.max(.001,alive*(shot===0?1:.49)))
   if(alive>0){
    d.spark('port'+i,gate.position,66*alive,0x46dafe,.43)
    d.spark('shock'+i,gate.position,90*(1-alive),0xff8a32,1-alive)
   }
  }
  if(shot===0)for(let i=0;i<3;i++)ship(i,i,-4+i*9-u*5,-6+3*i,-2-i*15-u*32,.14-.18*i)
  if(shot===1)d.spark('flare',new Vector3(0,3,-99),200,0x468aff,.22*f)
 }else if(shot===2){
  ship(0,0,0,.2,-14-7*u,-.2+.38*u)
  for(let i=1;i<=6;i++)ship(i,i%3,(i%2?1:-1)*(7+i*2),i*1.2-4,-19-i*7-u*13,.09*Math.sin(i+t))
 }else{
  const cruiser=d.item('cruiser',shipyard)
  cruiser.position.set(11-u*19,9,-117+23*u);cruiser.rotation.set(.04,.53,-.1)
  for(let i=0;i<5;i++)ship(i,i%3,-28+i*15+14*u,-2-i*2,-90-i*8+u*89,.34-.1*i,true)
 }
}

// A self-contained scene. The campaign is only created after a new pilot exits the film.
export class Prologue{
 constructor(deploy,radio){
  this.deploy=deploy;this.radio=radio;this.settings=radio.prefs
  this.space=fresh();encounter(this.space,'orbit')
  this.ground=vignette(0)
  this.t=0;this.shot=-1;this.wait=0;this.active=false;this.paused=false
  this.buttons()
 }
 buttons(){
  const button=id('prologue').querySelector('[data-do="filmMute"]')
  button.innerHTML=icon(this.settings.volume?'speaker':'silent')
  button.setAttribute('aria-label',this.settings.volume?'Mute sound':'Enable sound')
  id('prologue').querySelector('[data-do="filmPause"]').textContent=this.paused?'Resume':'Pause'
 }
 sync(){
  this.radio.silence()
  if(!this.paused&&this.active)this.radio.broadcast(this.t,duration-this.t)
  this.base=this.clock()-this.t
  this.buttons()
 }
 clock(){return this.radio.src?this.radio.sound.ctx.currentTime:performance.now()/1000}
 pause(paused){this.paused=paused;this.sync()}
 frame(display,dt){
  if(this.paused)return false
  const last=this.t,radio=this.radio,sound=radio.sound
  if(!this.active){
   this.wait+=dt
   if(!this.warm){this.draw(display,0,0,.016);this.warm=true;return false}
   if(this.settings.radio===1&&this.settings.volume&&sound.ctx&&!radio.ready&&this.wait<2.4)return false
   this.active=true;this.sync()
  }
  // Join at the current syllable if a muted pilot enables sound halfway in.
  if(!radio.src&&radio.buffer&&this.settings.volume&&this.settings.radio===1&&sound.ctx?.state==='running')this.sync()
  this.t=this.clock()-this.base
  if(this.t>=duration)return true
  const idx=cuts.findIndex(k=>this.t<lines[k][0]+lines[k][1])
  const [from,length,text]=lines[cuts[idx]],u=clamp((this.t-from)/length)
  if(this.shot!==idx){
   this.shot=idx
   id('sceneName').textContent=locations[idx]
   id('dialogue').textContent=text
   sound.pulse('lowpass',idx===3?740:285,80,2.5,.32,.33)
   if(idx===2||idx===3)sound.pulse('triangle',idx===2?115:54,34,2,.13,.18)
  }
  for(const at of [6.56,7.31,8.07,8.82,9.60,22.7,25.5,29.25,31.7])
   if(last<at&&this.t>=at)sound.impact(at<10?.49:.83)
  id('filmTitle').style.opacity=idx===0?clamp(Math.min(u*7,(1-u)*6)):0
  id('curtain').style.opacity=1-clamp(Math.min(u,1-u)*(idx===0?6:17))
  id('filmTrack').firstElementChild.style.transform='scaleX('+this.t/duration+')'
  this.draw(display,idx,u,dt)
  return false
 }
 draw(display,i,u,dt){
  const move=this.settings.motion
  const v=move?u:.44,t=move?this.t:lines[cuts[i]][0]+1.8
  const s=i<4?this.space:this.ground
  if(i<4)s.time=t
  else if(move){
   const n=Math.ceil(dt*60)
   for(let j=0;j<n;j++)advance(s,{},dt*.63/n,display.env?.obstacles||[])
  }
  const [x,y,z,a,b,c]=[
   [17-10*v,4+3*v,24-7*v,-4,1,-72],
   [-8+16*v,8-v*4,20-6*v,0,3,-102],
   [-8+11*v,4+v*3,-1-7*v,0,2,-19-8*v],
   [18-28*v,-14+8*v,31-v*15,0,4,-117],
   [21-16*v,26-13*v,6-10*v,0,1,-21],
   [-6.5+v*2.4,1.65+v*.75,-9.8-v*3,-3.5,3.3,-28]
  ][i]
  const p={...s.pilots[0],x,y,z,pitch:Math.atan2(b-y,Math.hypot(a-x,c-z)),yaw:Math.atan2(x-a,z-c),roll:0,moving:0,shot:-20,hurt:-20}
  display.draw(s,p,dt,false,d=>{if(i<4)flight(d,t,i,i===1?u:v)})
 }
}
