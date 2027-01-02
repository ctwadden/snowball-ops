import {mouseLook} from './mouse.js'
import {clamp} from './campaign.js'
import {icon} from './icons.js'
export function bind(canvas,settings,act,playing,state){
 let keys={},holds=new Map(),dx=0,dy=0,left=false,right=false,tap=false,gun=-1,stickX=0,stickY=0,drag=null,stickId=null,turn=0,tilt=0,mode='',missile=false,torpedo=false,pulse=false,dash=false,over=false,designate,preset,nudge=0
 const mouse=mouseLook(canvas,settings)
 const initialTouch=matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0&&!matchMedia('(pointer:fine)').matches
 let lastTouch=-Infinity,flip=false,touch=false,device=initialTouch
 function profile(actual=device){
  device=actual
  const next=settings.device===2||settings.device!==1&&actual
  if(touch===next)return
  touch=next;document.body.classList.toggle('touch',touch)
  if(touch)mouse.release()
  clear()
 }
 const handle=document.getElementById('touch')
 const hold=(key,text,cls=key)=>'<button data-hold="'+key+'" class="'+cls+'" aria-label="'+key+'">'+text+'</button>'
 handle.innerHTML='<div id="stick"><i></i></div><div id="yoke" hidden><i></i></div>'+
  hold('fire',icon('target'))+hold('fire',icon('target'),'fire port')+hold('lock','Track')+hold('boost','Boost')+
  '<button data-do="switch" class="switch">Swap</button>'+hold('up','Up')+hold('down','Down')+hold('brake','Brake')+
  '<button data-do="cruise" id="cruise">50% speed</button>'
 const stick=document.getElementById('stick'),yoke=document.getElementById('yoke')
 function showTouch(){lastTouch=Date.now();profile(true)}
 profile()
 // Remember the actual device even on the title screen or a hybrid laptop.
 document.addEventListener('pointerdown',e=>{
  if(e.pointerType==='touch'||e.pointerType==='pen')showTouch()
  else if(e.pointerType==='mouse')profile(false)
 },true)
 function clear(){
  mouse.clear();flip=missile=torpedo=pulse=dash=over=false;designate=preset=undefined;nudge=0;keys={};for(const b of holds.values())b.classList.remove('held')
  holds.clear();dx=dy=turn=tilt=stickX=stickY=0;left=right=tap=false;gun=-1;drag=null;stickId=null
  stick.firstChild.style.transform='';yoke.hidden=true
 }
 function sync(){
  const next=state()?.phase||''
  if(next===mode)return
  clear();mouse.resume();mode=next;handle.className=mode
  if(mode==='seated'||mode==='board')mouse.release()

 }
 function lock(){
  if(!touch&&mode!=='seated'&&mode!=='board')mouse.lock()
 }
 function menu(){clear();mouse.resume();mouse.release()}
 function reverseView(){if(['ground','orbit','air'].includes(mode))flip=true}
 function look(x,y,mul=1){
  dx-=x*settings.sensitivity*.00235*mul*(right?.56:1)
  dy-=y*settings.sensitivity*.00235*mul*(settings.invert?-1:1)*(right?.56:1)
 }
 document.addEventListener('keydown',e=>{
  if(e.target?.matches?.('input,select,textarea'))return
  if(e.key==='Escape'||e.code==='KeyP'){if(!e.repeat)act('escape');return}
  if(!playing()||e.metaKey||e.ctrlKey||e.altKey)return
  e.preventDefault();keys[e.code]=true
  if(e.repeat)return
  if(e.code==='Tab'&&!touch){mouse.toggle();clear();return}
  if(mode==='ground'&&state()?.siege){
   if(['ShiftLeft','ShiftRight','KeyE'].includes(e.code)){dash=true;return}
   if(e.code==='KeyV'){over=true;return}
  }
  if(e.code==='KeyV'&&mode==='ground'&&state()?.colony){act('do-strike');return}
  if(e.code==='KeyX'&&mode!=='seated'){reverseView();return}
  if(mode==='orbit'||mode==='air'){
   if(e.code==='Digit1'){act('camera');return}
   if(e.code==='Digit2'){pulse=true;return}
   if(e.code==='KeyQ'){missile=true;return}
   if(e.code==='KeyB'){torpedo=true;return}
  }
  const action={KeyN:'front',KeyM:'map',KeyB:'shop',KeyX:'exit',KeyE:'use',KeyQ:'switch',KeyH:'help',KeyK:'save',KeyG:'fly',KeyL:'land',KeyT:'cruise'}[e.code]
  if(action)act(action)
  if(/^Digit[1-5]$/.test(e.code))gun=+e.code.slice(-1)-1
 })
 document.addEventListener('keyup',e=>keys[e.code]=false)
 for(const node of [canvas,handle])node.addEventListener('contextmenu',e=>e.preventDefault())
 document.addEventListener('gesturestart',e=>{if(playing())e.preventDefault()},{passive:false})
 const capture=(node,e)=>{try{node.setPointerCapture(e.pointerId)}catch{}}
 function steer(e){
  if(drag)return
  const held=(mode==='air'||mode==='orbit')&&!settings.swipe
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,held}
  if(held){yoke.style.left=drag.x+'px';yoke.style.top=drag.y+'px';yoke.firstChild.style.transform='';yoke.hidden=false}
 }
 function mouseButton(e){
  if(!playing()||e.sourceCapabilities?.firesTouchEvents)return
  if(e.type==='mousedown'&&Date.now()-lastTouch<750)return
  profile(false)
  if(mode==='seated'||e.button===0&&left||e.button===2&&right)return
  if(e.button===0){left=true;tap=true}else if(e.button===2)right=true
  if(mouse.free)mouse.resume()
  lock()
 }
 canvas.addEventListener('pointerdown',e=>{
  if(!playing())return
  if(e.pointerType==='touch'||e.pointerType==='pen'){
   showTouch();capture(canvas,e);steer(e)
  }else mouseButton(e)
 })
 canvas.addEventListener('mousedown',mouseButton)
 canvas.addEventListener('wheel',e=>{
  if(!playing()||!['air','orbit'].includes(mode)||e.ctrlKey)return
  e.preventDefault()
  nudge=clamp(nudge-e.deltaY*(e.deltaMode ? .035 : .0016),-1,1)
 },{passive:false})
 document.getElementById('fireControl').addEventListener('pointerdown',e=>{
  if(!playing()||mode!=='air')return
  const label=e.target.closest('[data-site]')
  if(label)designate=Number(label.dataset.site)
 })
 for(const id of ['missile','torpedo','pulse']){
  const button=document.getElementById(id)
  const trigger=()=>{if(playing()&&['air','orbit'].includes(mode)){if(id==='pulse')pulse=true;else if(id==='missile')missile=true;else torpedo=true}}
  button.addEventListener('pointerdown',trigger)
  button.addEventListener('click',e=>{if(e.detail===0)trigger()})
 }
 for(const n of ['pointerlockchange','webkitpointerlockchange'])document.addEventListener(n,()=>{
  if(!mouse.locked()){left=right=tap=false;keys={}}
 })
 document.addEventListener('mouseup',e=>{if(e.button===0)left=false;if(e.button===2)right=false})
 document.addEventListener('mousemove',e=>{
  if(!playing()||e.sourceCapabilities?.firesTouchEvents||Date.now()-lastTouch<750||drag||holds.size||stickId!==null)return
  if(touch&&!(e.movementX||e.movementY))return
  profile(false);mouse.move(e,true)
 })
 document.addEventListener('pointermove',e=>{
  if(!playing())return
  if(drag&&e.pointerId===drag.id){
   const x=e.clientX-drag.x,y=e.clientY-drag.y
   if(drag.held){
    const mag=Math.hypot(x,y)||1
    const gain=clamp((mag-5)*settings.sensitivity/72,0,1)**1.4/mag
    turn=-x*gain;tilt=-y*gain*(settings.invert?-1:1)
    const f=Math.min(1,44/mag)
    yoke.firstChild.style.transform='translate('+x*f+'px,'+y*f+'px)'
   }else{look(x,y,2.18);drag.x=e.clientX;drag.y=e.clientY}
  }else if(e.pointerType==='mouse'&&!drag&&!holds.size&&stickId===null){
   profile(false);mouse.move(e,false)
  }
 })
 function release(e){
  if(e.pointerType==='touch'||e.pointerType==='pen')lastTouch=Date.now()
  if(e.pointerType==='mouse'){
   if(e.type==='pointercancel'){left=right=tap=false;mouse.clear()}
   else{if(e.button===0)left=false;if(e.button===2)right=false}
  }
  if(e.pointerId===drag?.id){drag=null;turn=tilt=0;yoke.hidden=true}
  if(e.pointerId===stickId){stickX=stickY=0;stickId=null;stick.firstChild.style.transform=''}
  const b=holds.get(e.pointerId);holds.delete(e.pointerId)
  if(b&&![...holds.values()].includes(b))b.classList.remove('held')
 }
 for(const n of ['pointercancel','pointerup','lostpointercapture'])document.addEventListener(n,release,true)
 function move(e){
  if(e.pointerId!==stickId)return
  const r=stick.getBoundingClientRect(),radius=r.width*.34
  let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,l=Math.max(radius,Math.hypot(x,y))
  stickX=x/l;stickY=-y/l;stick.firstChild.style.transform='translate('+stickX*radius+'px,'+(-stickY*radius)+'px)'
 }
 stick.onpointerdown=e=>{if(!playing()||stickId!==null)return;showTouch();stickId=e.pointerId;capture(stick,e);move(e)}
 stick.onpointermove=move
 handle.querySelectorAll('[data-hold]').forEach(b=>b.onpointerdown=e=>{
  if(!playing())return
  showTouch();capture(b,e);holds.set(e.pointerId,b);b.classList.add('held')
  if(b.dataset.hold==='boost')dash=true
  if(b.dataset.hold==='fire'){tap=true;if(!b.classList.contains('port'))steer(e)}
 })
 function sample(){
  let held=[...holds.values()].map(b=>b.dataset.hold),press=k=>held.includes(k)
  const axis=(a,b)=>Number(!!keys[a])-Number(!!keys[b])
  const m=mouse.read()
  if(m.dx||m.dy)look(m.dx,m.dy,1.18)
  const data={dx,dy,flip,turn:clamp(turn+m.turn+axis('ArrowLeft','ArrowRight'),-1,1),tilt:clamp(tilt+m.tilt*(settings.invert?-1:1)+axis('ArrowUp','ArrowDown'),-1,1),strafe:clamp(axis('KeyD','KeyA')+stickX,-1,1),forward:clamp(axis('KeyW','KeyS')+stickY,-1,1),up:clamp(+press('up')-press('down')+axis('Space','KeyC'),-1,1),roll:axis('KeyZ','KeyV'),boost:keys.ShiftLeft||keys.ShiftRight||press('boost'),fire:left||keys.KeyR||press('fire'),tap,lock:keys.KeyF||press('lock'),brake:!!keys.KeyJ||press('brake'),preset,nudge,missile,torpedo,designate,pulse,dash,over,gun}
  dx=dy=nudge=0;designate=preset=undefined;missile=torpedo=pulse=dash=over=tap=flip=false;gun=-1;return data
 }
 function setCombatSpeed(){preset=.5}
 return {get touch(){return touch},get mouseStatus(){return mouse.free?'cursor':mouse.locked()?'locked':'free'},menu,reverseView,profile,get zoom(){return right},sample,clear,lock,sync,setCombatSpeed,choose(id){gun=id},overdrive(){over=true}}
}
