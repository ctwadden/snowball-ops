import {launcher} from './avalanche-ui.js'
import {friendly} from './alpine.mjs'
import {preload,playEffect} from './sound.js'
import {packPanel,orderPanel} from './fieldkit.js'
import {power,zoom,guns,describe} from './armory.mjs'
import {orders} from './unit.mjs'
import {planner} from './landing.js'
import {sites} from './world.mjs'
const plan={role:0,landing:0,recovery:true}
let clickOrigin=null,rideId=-1,planning=false,feedback,turnOff=0
import {clubUI} from './club-ui.js'
import {prediction,packet,unpack} from './motion.mjs'
const preview=prediction()
let ack=[],origin=null
import {room} from './net.js'
import {clamp,dist} from './world.mjs'
import {step,start,names} from './match.mjs'
import {renderer} from './scene.js'
import {$,baseMap,hud} from './hud.js'
let g,view,me=0,online,solo=false,paused=false,players=new Set(),coop=true,over=false,watch=0,mark,wait=false
let sound,muted=false,third=false,vehicleThird=true,touch=navigator.maxTouchPoints>0||matchMedia("(pointer:coarse)").matches,last=0,acc=0,next=0,mapAt=0,recent=0,toastTimer,wipe,inviteURL=''
let controls=[],input={},held=new Set(),pointers=new Map(),fire=new Set(),pad=null,seen=[],ping=0
const guide=`<p><strong>Loot</strong> · Use E or tap the prompt near green crates and fallen players. Everything goes into Pack (B). Select a weapon, customize its sight, muzzle, magazine and rounds, then Equip. Only one player can claim a pack.</p>
<p><strong>Orders</strong> · Tap Orders (V) to drop a medic, raider and gunner. Mark the map first to direct Attack or Cover. Use Protect to regroup. A team shares one unit. Online matches continue while menus are open.</p>
<p><strong>Drive</strong> · Steer with the stick relative to the camera. Release to coast. Low (C) toggles brakes, Run (Shift) boosts a sled. Helicopters climb on Jump (Space) and descend on Low (C). X or Land settles onto open snow. X again aborts or takes off. Wait for Exit before pressing E to leave safely. K switches cockpit and chase views.</p><p>Land in Kestrel Basin. Choose a drop zone. Second Chance gives you one return flight during the first 60% of a round. In squads stand within 4 m of a fallen friend for 2.5 seconds to revive. The last player or allied squad alive wins. Choose a starter in the planner or press 1–4 during the initial drop. Fit spare plates with H (+50 up to 100). Stay out of combat for 1.8 seconds. Crates refill plates and traps. T places a snare. Three direct tank or rocket hits collapse a house. Wounded players leave tracks for 12 seconds. Bots hold fire against players for 45 seconds on Easy or 25 on Regular. Orange dashes mark the next circle. The blue wall damages you outside it.</p>
<p><strong>Flare wire · 8</strong> Face along a path. The wire stretches up to 4 m to either side, arms after 1.4 seconds and lasts 90 seconds. An enemy crossing launches a gold flare. The last position stays on your squad radar for 12 seconds. A red pulse shows unsuppressed gunfire for 4 seconds within 240 m or 6 seconds within 420 m for loud weapons. Edge arrows indicate distant shots.</p>
<p><strong>Avalanche</strong> Open the map with M. Choose a letter and Fire rocket. Evacuate the highlighted pass or get to high ground. Snow starts sliding after 4 seconds, slows movement and clears after 37 seconds. One launch per team every 90 seconds.</p>
<p><strong>Map</strong> · M or tap the radar. Tap the map to share a waypoint for 60 seconds. Scan (Q) reveals nearby enemy positions for 7 seconds. Collect an amber drop for 100 armor and a fresh scan. Reach a tower or crane and use Ascend. Jump down to deploy a parachute. H helicopter, T tank, S sled, + health and armor. Red dots show nearby gunfire.</p>
<p><strong>Move</strong> · WASD or arrows, Shift sprint, Space jump, C crouch. Drag to look. E enters a vehicle, takes a supply or climbs a building. Walk off the edge to drop. Helicopters climb automatically. Exit in flight to parachute.</p>
<p><strong>Fight</strong> · Click or F to fire, hold right-click or toggle Z to aim. Scroll or use + / − to zoom with a 4× or stronger optic. On touch tap Aim, then the magnification. G cycles weapons, R reloads. A Lynx headshot eliminates an exposed opponent. K changes view. P pauses solo play.</p>
<p><strong>Touch</strong> · Drag the stick or slide your thumb on the left to move. Drag on the right to look. Either Fire button shoots. Tap the weapon to switch, then Aim with the Lynx for a scope.</p>`
function button(id,label,hot=false){return '<button id="'+id+'"'+(hot?' class="hot"':'')+'>'+label+'</button>'}
function panel(title,body,actions={}){
 release();$('veil').hidden=false
 $('panel').innerHTML='<small>Whiteout &nbsp; / &nbsp; Last Stand</small><h2>'+title+'</h2>'+body
 $('panel').scrollTop=0
 for(let [id,fn] of Object.entries(actions))$(id).onclick=fn
}
function notice(msg){
 $('notice').textContent=msg;clearTimeout(toastTimer)
 toastTimer=setTimeout(()=>$('notice').textContent='',2900)
}
function audio(){
 try{sound??=new (window.AudioContext||window.webkitAudioContext)();sound.resume();preload(sound)}catch{}
}
function beep(f,end,duration,gain=.075,kind='sine'){
 if(!sound||muted)return
 const o=sound.createOscillator(),vol=sound.createGain(),t=sound.currentTime
 o.type=kind;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+duration)
 vol.gain.setValueAtTime(gain,t);vol.gain.exponentialRampToValueAtTime(.0001,t+duration)
 o.connect(vol).connect(sound.destination);o.start();o.stop(t+duration)
}
function release(){
 clickOrigin=null;held.clear();fire.clear();pointers.clear();pad=null
 Object.assign(input,{wire:false,slide:0,role:null,land:false,trap:false,plate:false,config:null,trigger:false,order:null,s:0,m:0,run:false,fire:false,scan:false,mark:null,aim:false,low:false,jump:false,use:false,swap:false,reload:false})
 resetStick();next=0
 for(let id of ['aim','run','duck'])$(id).classList.remove('live')
}
function home(){
 planning=false;clearTimeout(feedback);$('impact').hidden=true
 online?.close();online=null;players.clear();over=wait=paused=false;g=null;me=0
 $('home').hidden=false;$('map').hidden=$('veil').hidden=$('hud').hidden=true;document.exitPointerLock?.();release()
 inviteURL=''
 if(club.active){club.entrance();return}
 if(location.hash)history.replaceState(null,'',location.pathname+location.search)
}
function showGuide(back){
 panel('Field guide',guide+button('return','Back',true),{return:back})
}
$('help').onclick=()=>showGuide(home)
function active(){return !!g&&!paused&&!wait&&!over&&$('map').hidden}
function lock(){if(!touch&&active())$('world').requestPointerLock?.()?.catch?.(()=>{})}
function resume(){paused=false;$('veil').hidden=true;last=performance.now();lock()}
function menu(){
 if(!g||over||wait)return
 paused=true;document.exitPointerLock?.()
 panel(solo?'Paused':'Match in progress',(solo?'':'<p>The match continues while this menu is open.</p>')+button('resume','Resume',true)+button('manual','Field guide')+button('sound',muted?'Sound off':'Sound on')+button('mode','Graphics · '+$('detail').selectedOptions[0].text)+button('controls',touch?'Touch controls on':'Touch controls off')+button('leave','Leave match'),{resume,manual:()=>showGuide(menu),sound:()=>{muted=!muted;menu()},mode:()=>{$('detail').selectedIndex=($('detail').selectedIndex+1)%3;resize();menu()},controls:()=>{touch=!touch;menu()},leave:home})
}
const slideMenu=launcher(id=>{toggleMap();input.slide=id;next=0})
function toggleMap(){
 if(!g||paused||over)return
 const chosen=input.mark;release();input.mark=chosen;$('map').hidden=!$('map').hidden
 slideMenu(g,g.players[me],!$('map').hidden)
 if(!$('map').hidden)document.exitPointerLock?.();else lock()
}
$('chart').onclick=$('closeMap').onclick=toggleMap
$('full').onclick=e=>{
 const b=$('full').getBoundingClientRect()
 mark={x:(e.clientX-b.left)*800/b.width-400,z:(e.clientY-b.top)*800/b.height-400}
 input.mark=mark;next=0
 toggleMap()
}
$('pause').onclick=menu
$('cam').onclick=()=>{if(g.players[me].ride>=0)vehicleThird=!vehicleThird;else third=!third}
$('roleNow').onclick=()=>{input.role=(g.players[me].roleID+1)%4;next=0}
function magnify(step){
 if(!active()||!input.aim)return
 const p=g.players[me],max=zoom(p)
 if(p.ride>=0||max<4)return
 const n=power(p,input)+step
 input.magnify=step===0?(power(p,input)>=max?2:power(p,input)+1):Math.max(2,Math.min(max,n))
}
$('lensZoom').onclick=()=>magnify(0)
addEventListener('wheel',e=>{
 if(!active()||!input.aim||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 if(e.deltaY)magnify(-Math.sign(e.deltaY))
},{passive:false})
$('voice').onclick=()=>{online?.listen();online?.toggle()}
function fail(msg){home();panel('Connection ended','<p id="error"></p>'+button('return','Back',true),{return:home});$('error').textContent=msg}
function status(msg){
 wait=!!msg
 if(msg){paused=false;$('map').hidden=true}
 if(msg)panel('Connecting','<p id="retry"></p>'+button('quit','Leave'),{quit:home}),$('retry').textContent=msg
 else if(g&&!over&&!paused)$('veil').hidden=true
 else if(!g&&!me&&inviteURL)lobby()
}
const settings=()=>({support:true,scavenge:true,role:plan.role,landing:plan.landing,recovery:plan.recovery,seed:Math.floor(Math.random()*2147483646)+1,skill:$('skill').value,count:+$('bots').value,seconds:+$('length').value,human:solo?1:players.size+1,coop:!solo&&coop})
function planDrop(){
 planning=true;plan.online=!solo
 const done=()=>{planning=false;if(solo){audio();launch(settings())}else lobby()}
 planner(panel,plan,done,()=>{planning=false;solo?home():lobby()})
}
const dropButton=()=>button('pickZone',(coop?'Squad drop · ':'Host drop · ')+sites[plan.landing].name+'   ›')
function lobby(){
 if(planning)return
 const n=players.size+1
 if(club.unlocked){
  club.publish(inviteURL)
  panel('Squad lobby','<p>'+n+' / 6 connected · '+$('bots').value+' bots · '+$('skill').selectedOptions[0].text+' · '+$('length').selectedOptions[0].text+'</p>'+dropButton()+button('team',coop?'Squad vs bots · Switch':'Free for all · Switch')+button('start',players.size?'Deploy '+n+' players':'Waiting for players…',true)+button('lockClub','Close room & sign out'),{
   pickZone:planDrop,team:()=>{coop=!coop;lobby()},start:deploy,lockClub:home
  })
  $('start').disabled=!players.size
  club.links()
  return
 }
 panel('Private match','<p>Share this link with up to five friends. Keep this tab open. Start once everyone has joined.</p><input id="share" readonly aria-label="Invite link">'+button('copy','Copy invite')+dropButton()+button('team',coop?'Squad vs bots · Switch':'Free for all · Switch')+'<p style="margin:18px 0 0">'+n+' / 6 connected · '+$('bots').value+' bots · '+$('skill').selectedOptions[0].text+' · Room voice optional</p>'+button('go','Deploy '+n+' '+(n===1?'player':'players'),true)+button('quit','Leave'),{
  pickZone:planDrop,team:()=>{coop=!coop;lobby()},copy:async()=>{try{await navigator.clipboard.writeText(inviteURL);$('copy').textContent='Copied'}catch{$('share').select();notice('Copy the selected link')}},
  go:deploy,quit:home
 })
 $('share').value=inviteURL
}
function deploy(){
 if(!players.size){notice('Waiting for a friend · Use Play Solo for bots only');return}
 audio();online.lock();launch(settings());if(g)online.send({type:'deploy',cfg:g.cfg})
}
function squadSetup(){
 const settings=['bots','skill','length','detail']
 const options=settings.map(id=>{
  const copy=$(id).parentElement.cloneNode(true)
  copy.querySelector('select').id='club-'+id
  return copy.outerHTML
 }).join('')
 panel('Host Last Stand','<p>Kestrel Basin · 800 × 800 m<br>Keep the game open while your friends join.</p><div class="clubOptions">'+options+'</div>'+button('openClub','Open lobby',true)+button('backClub','Back'),{
  openClub:()=>{
   for(const id of settings)$(id).value=$('club-'+id).value
   $('host').click()
  },backClub:home
 })
 for(const id of settings)$('club-'+id).value=$(id).value
}
function joinMatch(key){
 solo=false;me=1;status('Looking for the host…')
 online=room(key,()=>{},receive,fail,notice,status)
}
function pack(){return {...packet(g,ack),seed:g.cfg.seed}}
function receive(m,i){
 if(m.type==='seat'){me=m.i;return}
 if(m.type==='joined'){
  players.add(i)
  if(g){online.send({type:'deploy',cfg:g.cfg},i);online.send(pack(),i);notice(names[i]+' rejoined')}
  else lobby()
 }else if(m.type==='left'){
  players.delete(i)
  if(g){controls[i]={};notice(names[i]+' disconnected')}else lobby()
 }else if(m.type==='hello'){
  me=m.i;wait=false
  if(!g)panel('In the lobby','<p>You’re '+names[me]+'. Waiting for the host to deploy.</p>'+button('quit','Leave'),{quit:home})
 }else if(m.type==='deploy'){if(!g||m.cfg.seed!==g.cfg.seed)launch(m.cfg);else{wait=false;$('veil').hidden=true}}
 else if(m.type==='state'&&g){
  const {events}=m
  if(m.seed!==g.cfg.seed||m.time<g.time)return
  const snap=unpack(g,m)
  preview.accept(m.ack?.[me])
  if(wait){wait=paused=false;$('veil').hidden=true}
  if(g.time===0&&m.time>.1){input.yaw=snap.players[me].yaw;input.pitch=snap.players[me].pitch}
  Object.assign(g,snap);g.events=g.events.filter(e=>g.time-e.t<5).concat(events.filter(e=>e.id>recent));ping=performance.now()
 }else if(m.type==='input'&&g&&m.c&&g.players[i]&&!g.players[i].bot){
  seen[i]=performance.now();ack[i]=Number.isFinite(m.stamp)?m.stamp:0
  let u=controls[i]||{}
  for(let key of ['m','s','yaw','pitch'])u[key]=Number.isFinite(m.c[key])?clamp(m.c[key],-10000,10000):0
  for(let key of ['low','run','aim','fire'])u[key]=!!m.c[key]
  u.touch=!!m.c.touch
  u.trigger||=!!m.c.trigger
  if(Number.isInteger(m.c.order)&&orders[m.c.order])u.order=m.c.order
  if(m.c.config&&Array.isArray(m.c.config.builds)&&m.c.config.builds.length===guns.length)u.config=m.c.config
  if(m.c.mark&&Number.isFinite(m.c.mark.x)&&Number.isFinite(m.c.mark.z))u.mark={x:clamp(m.c.mark.x,-396,396),z:clamp(m.c.mark.z,-396,396)}
  if(Number.isInteger(m.c.slide)&&m.c.slide>0&&m.c.slide<=6)u.slide=m.c.slide
  if(Number.isInteger(m.c.role))u.role=m.c.role
  for(let key of ['use','swap','jump','reload','scan','plate','land','trap','wire'])u[key]||=!!m.c[key]
  controls[i]=u
 }
}
$('host').onclick=()=>{
 audio();solo=false;me=0;inviteURL=''
 status('Opening a private room…')
 online=room(null,url=>{wait=false;inviteURL=url;lobby()},receive,fail,notice,status)
}
const club=clubUI({mode:'last-stand',modal:panel,btn:(id,label,style)=>button(id,label,style==='hot'),home,setup:squadSetup,join:joinMatch,unlock:audio})
if(club.active)club.entrance()
addEventListener('hashchange',()=>{if(!g&&(club.active||/^#(captain|squad)=/.test(location.hash)))location.reload()})
const key=location.hash.match(/^#join=([0-9a-f]{32})$/)
if(key)panel('Private invite','<p>Join your friend in Kestrel Basin. Voice is optional and shared with everyone in the room.</p>'+button('join','Join match',true)+button('quit','Back'),{
 join:()=>{audio();joinMatch(key[1])},quit:home
})
$('solo').onclick=()=>{audio();solo=true;me=0;planDrop()}
function resize(){view?.resize(+$('detail').value)}
addEventListener('resize',resize)
function launch(cfg){
 try{
  g=start(cfg);over=paused=wait=false;mark=null;watch=me;controls=[];seen=[];ack=[];preview.reset()
  const a=g.players[me];input={yaw:a.yaw,pitch:a.pitch};release()
  view??=renderer($('world'));view.init(g);resize();baseMap(g.w)
  $('home').hidden=$('veil').hidden=$('map').hidden=true;$('hud').hidden=false;$('voice').hidden=solo
  $('impact').hidden=true;$('direction').hidden=true
  recent=next=acc=mapAt=0;ping=last=performance.now();notice(a.name+' · '+(touch?'Slide left thumb to move · Drag right to look':'WASD move · M avalanche map · 8 flare wire'))
  beep(260,730,.33);lock()
 }catch(err){console.error(err);fail('Could not open the 3D scene. Check WebGL 2 support and try refreshing.')}
}
function replay(){
 if(players.size+1!==g.cfg.human){notice('Wait for your squad to reconnect or open a new lobby');return}
 launch(settings())
 if(g)online.send({type:'deploy',cfg:g.cfg})
}
function results(){
 over=true;document.exitPointerLock?.();$('map').hidden=true
 const p=g.players[me],won=p.team===g.winner,who=g.players.find(o=>o.team===g.winner)
 panel(won?'Last standing':g.winner===-2?'Whiteout':'Eliminated','<p>'+(won?'Your team held the basin.':who?who.name+' held the basin.':'No survivors.')+'<br>'+p.kills+' eliminations · '+Math.floor(p.fell??g.time)+' seconds survived</p>'+(solo?button('again','Drop again',true)+button('replan','Change drop'):me?'<p>Waiting for the host to start a rematch.</p>':button('again','Squad rematch',true))+button('quit','Main menu'),{...(solo?{again:()=>launch(settings()),replan:planDrop}:me?{}:{again:replay}),quit:home})
 beep(won?300:160,won?860:54,.9)
}
function fieldPanel(ordersMode){
 if(!active()||g.players[me].dead||g.players[me].down)return
 paused=true;document.exitPointerLock?.()
 if(ordersMode)orderPanel(g,g.players[me],panel,k=>{resume();input.order=k;next=0},resume,()=>{resume();toggleMap()})
 else packPanel(g.players[me],panel,config=>{resume();input.config=config;next=0},resume)
}
$('pack').onclick=()=>fieldPanel(false)
$('orders').onclick=()=>fieldPanel(true)
const tap=k=>{
 if(k==='plate'){input.run=false;$('run').classList.remove('live')}
 if(k==='land'){input.low=false;$('duck').classList.remove('live')}
 input[k]=true;next=0}
const toggle=(k,id)=>$(id).classList.toggle('live',input[k]=!input[k])
for(let [id,k] of [['wire','wire'],['landHeli','land'],['plate','plate'],['trap','trap'],['scan','scan'],['jump','jump'],['kit','swap'],['use','use'],['load','reload']])$(id).onclick=()=>tap(k)
for(let [id,k] of [['run','run'],['duck','low'],['aim','aim']])$(id).onclick=()=>toggle(k,id)
function resetStick(){
 const b=$('pad')
 b.firstElementChild.style.transform=''
 b.style.transform=''
 origin=null
}
function steer(e){
 if(!origin)return
 let x=(e.clientX-origin.x)/origin.r,y=(e.clientY-origin.y)/origin.r
 const len=Math.hypot(x,y),scale=len>.07?Math.min(1,(len-.07)/.93)/len:0
 input.s=x*scale;input.m=-y*scale
 $('pad').firstElementChild.style.transform='translate('+input.s*72+'%,'+-input.m*72+'%)'
}
addEventListener('pointerdown',e=>{
 if(!active())return
 const id=e.target.closest('button')?.id
 const finger=e.pointerType==='touch'||e.pointerType==='pen'
 if(finger){touch=true;if(!id||id==='left'||id==='fire')try{e.target.setPointerCapture(e.pointerId)}catch{}}
 if(id==='left'||id==='fire'){
  fire.add(e.pointerId);input.fire=input.trigger=true;next=0
  if(finger)pointers.set(e.pointerId,[e.clientX,e.clientY])
  return
 }
 if(id)return
 if(g.players[me].dead){watch=(watch+1)%g.players.length;return}
 const fixed=e.target.closest('#pad')
 if(pad===null&&(fixed||finger&&e.clientX<innerWidth*.44&&e.clientY>innerHeight*.25)){
  const el=$('pad');el.hidden=false
  const b=el.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2
  origin={x:fixed?x:e.clientX,y:fixed?y:e.clientY,r:clamp(b.width*.34,28,52)}
  el.style.transform='translate('+(origin.x-x)+'px,'+(origin.y-y)+'px)'
  pad=e.pointerId;next=0;steer(e);return
 }
 if(fixed)return
 if(e.button===2){input.aim=true;$('aim').classList.add('live');return}
 if(e.pointerType==='mouse'){
  if(!document.pointerLockElement){
   clickOrigin={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()}
   pointers.set(e.pointerId,[e.clientX,e.clientY]);lock();return
  }
  fire.add(e.pointerId);input.fire=input.trigger=true
 }else pointers.set(e.pointerId,[e.clientX,e.clientY])
})
function up(e){
 if(clickOrigin?.id===e.pointerId){
  if(e.type==='pointerup'&&active()&&performance.now()-clickOrigin.t<340&&Math.hypot(clickOrigin.x-e.clientX,clickOrigin.y-e.clientY)<6)tap('trigger')
  clickOrigin=null
 }
 if(e.pointerId===pad){pad=null;input.s=input.m=0;resetStick();next=0}
 pointers.delete(e.pointerId);fire.delete(e.pointerId)
 if(e.button===2){input.aim=false;$('aim').classList.remove('live')}
}
addEventListener('pointermove',e=>{
 if(!active())return
 if(e.pointerId===pad)return steer(e)
 let dx=e.movementX,dy=e.movementY
 if(clickOrigin&&Math.hypot(clickOrigin.x-e.clientX,clickOrigin.y-e.clientY)>6)clickOrigin=null
 if(!document.pointerLockElement){
  const prev=pointers.get(e.pointerId);if(!prev)return
  dx=e.clientX-prev[0];dy=e.clientY-prev[1];pointers.set(e.pointerId,[e.clientX,e.clientY])
 }
 const p=g.players[me],magnification=input.aim?(p.ride>=0?1.8:power(p,input)):1
 const fine=touch&&input.aim?.56+.44*Math.min(1,Math.hypot(dx,dy)/14):1
 const speed=(touch?3.8/Math.max(innerWidth,580):.0027)*fine/magnification
 input.yaw+=dx*speed;input.pitch=clamp(input.pitch-dy*speed,-1.46,1.46)
})
for(let k of ['pointerup','pointercancel','lostpointercapture'])addEventListener(k,up)
addEventListener('contextmenu',e=>e.preventDefault())
document.addEventListener('visibilitychange',()=>{if(document.hidden)release()})
addEventListener('blur',()=>{release();if(solo&&active())menu()})
addEventListener('keydown',e=>{
 if(!g||e.repeat||over||wait||planning)return
 if(e.code==='KeyM'||e.code==='Escape'&&!$('map').hidden)return toggleMap()
 if(e.code==='KeyP'||e.code==='Escape')return paused?resume():menu()
 if(!active())return
 if(e.code.startsWith('Arrow'))e.preventDefault()
 held.add(e.code);next=0
 if(/^Digit[1-4]$/.test(e.code)&&g.players[me].drop)input.role=Number(e.code.at(-1))-1
 if(!e.metaKey&&!e.ctrlKey&&['Equal','Minus','NumpadAdd','NumpadSubtract'].includes(e.code))magnify(['Equal','NumpadAdd'].includes(e.code)?1:-1)
 const k={Digit8:'wire',KeyX:'land',KeyH:'plate',KeyT:'trap',KeyF:'trigger',KeyQ:'scan',Space:'jump',KeyG:'swap',KeyR:'reload',KeyE:'use'}[e.code]
 if(k){e.preventDefault();tap(k)}
 if(e.code==='KeyB')fieldPanel(false)
 if(e.code==='KeyV')fieldPanel(true)
 if(e.code==='KeyK')$('cam').click()
 if(e.code==='KeyC')$('duck').click()
 if(e.code==='KeyZ'||e.key?.toLowerCase()==='z'){e.preventDefault();toggle('aim','aim')}
})
addEventListener('keyup',e=>{held.delete(e.code);next=0})
function read(){
 const k=n=>Number(held.has(n))
 return {...input,touch,m:input.m+k('KeyW')-k('KeyS')+k('ArrowUp')-k('ArrowDown'),s:input.s+k('KeyD')-k('KeyA')+k('ArrowRight')-k('ArrowLeft'),fire:input.fire||fire.size>0||!!k('KeyF'),run:input.run||k('ShiftLeft')||k('ShiftRight')}
}
function spend(o){o.slide=0;o.wire=false;o.role=null;o.land=o.plate=o.trap=false;o.order=o.config=null;o.trigger=false;o.mark=null;o.scan=o.jump=o.reload=o.swap=o.use=o.fire=false}
function effects(p){
 for(const e of g.events){
  if(e.id<=recent)continue
  recent=e.id;view.burst(e)
  if(e.i===me){
   if(e.k==='wired')notice('Flare wire set · Arms in 1.4s')
   if(e.k==='noWire')notice('Wire unavailable · Find level ground')
   if(e.k==='launched')notice('Avalanche rocket fired')
   if(e.k==='noSlide')notice('Route unavailable · Check map')
   if(e.k==='denied')notice('Landing blocked · Move to flat open snow')
   if(e.k==='plated')notice('Plate fitted · '+p.shield+' armor')
   if(e.k==='set')notice('Snare deployed · Arms in 1.4 s')
   if(e.k==='structure')notice(e.left?'Structure hit · '+e.left+' more to collapse':'Building collapsed')
  }
  if(e.k==='alarm'&&friendly(g,p,e.i)){beep(650,1700,.43,.26);notice('Enemy crossed a flare wire · Check radar')}
  if(e.k==='rumble'&&dist(e,p)<170)beep(115,23,2,.33,'sawtooth')
  if(e.k==='supply')notice('Air drop inbound · Look for amber smoke')
  if(e.k==='gold'&&e.i===me)notice('Launcher + Vigil · 8× · Piercing · Open Pack')
  if(e.k==='scan'&&e.i===me)notice(e.value?e.value+' contacts · Last positions on map':'No contacts within 155 m')
  if(e.k==='returned'&&e.i===me){release();notice('Back in the fight · Last flight')}
  if(e.k==='revived'&&(e.i===me||e.v===me))notice('Squad rescue · '+g.players[e.v].name+' is back')
  if(e.k==='down'&&e.i===me)notice('Downed · '+g.players[e.v].name)
  if(e.k==='hit'&&e.v===me){
   const o=g.players[e.i]
   $('direction').hidden=false;turnOff=g.time+1.35
   $('direction').style.transform='translate(-50%,-50%) rotate('+(Math.atan2(o.x-p.x,p.z-o.z)-input.yaw)+'rad)'
  }
  if(e.k==='shot'&&dist(p,{x:e.sx,z:e.sz})<170&&!playEffect(sound,e,dist(p,{x:e.sx,z:e.sz}),muted))beep(e.tank?121:330,41,.15,e.i===me?.18:.029,'sawtooth')
  if(e.k==='blast'&&dist(p,e)<150&&!playEffect(sound,e,dist(p,e),muted))beep(149,25,.65,.24,'triangle')
  if(e.k==='radio'&&g.players[e.i].team===p.team)notice('Squad · '+orders[e.order])
  if(e.k==='heal'&&e.v===me)notice('Medic restoring health')
  if(e.k==='taken'&&e.i===me)notice('Salvaged '+g.players[e.v].name+' · Check Pack')
  if(e.k==='loot'&&e.i===me){notice(guns[e.gun].name+' + '+describe(e.part)+' · Open Pack');beep(450,960,.26)}
  if(e.k==='hit'&&e.i===me){
   const node=$('impact');node.hidden=false;node.textContent=(e.head?'HEADSHOT  ':e.broken?'ARMOR BREAK  ':'')+(e.value||'HIT')
   clearTimeout(feedback);feedback=setTimeout(()=>node.hidden=true,630)
   $('hit').style.opacity=1;clearTimeout(wipe);wipe=setTimeout(()=>$('hit').style.opacity=0,135);beep(1190,580,.13)}
  if(e.k==='out'&&e.i===me&&!e.storm)notice((e.head?'Headshot · ':'Eliminated · ')+g.players[e.v].name)
  if(e.k==='out'&&e.v===me){if(!solo)notice('Eliminated · P for menu');document.exitPointerLock?.()}
 }
}
function frame(now){
 requestAnimationFrame(frame)
 if(!g||over||solo&&paused)return
 let dt=clamp((now-last)*.001,0,.15);last=now
 let render=g
 if(me===0){
  acc+=dt
  for(let i=1;i<g.cfg.human;i++)if(now-seen[i]>500)controls[i]={}
  while(acc>=1/30){
   controls[0]=read();step(g,controls,1/30);spend(input)
   for(let i=1;i<controls.length;i++)if(controls[i]){let c=controls[i];const heldFire=c.fire;spend(c);c.fire=heldFire}
   acc-=1/30
  }
  if(online&&(now>next||g.winner!==-1)){online.send(pack());next=now+68}
 }else if(online){
  const c=read()
  if(now>next&&!online.busy&&online.send({type:'input',c,stamp:now})){
   next=now+32;spend(input)
  }
  if(now-ping>4800&&!wait)status('Waiting for host signal…')
  if(!wait&&now-ping<700)render=preview.frame(g,me,c,now,dt)
 }
 const mine=g.players[me]
 if(mine.ride!==rideId){
  $('hud').classList.toggle('driving',mine.ride>=0)
  rideId=mine.ride
  input.run=input.low=false
  for(const id of ['duck','run'])$(id).classList.remove('live')
 }
 if(mine.dead)for(let j=0;j<g.players.length&&(g.players[watch].dead||g.players[watch].unit);j++)watch=(watch+1)%g.players.length
 if(g.time>turnOff)$('direction').hidden=true
 if(!mine.dead)watch=me
 const p=render.players[watch]
 effects(p)
 if(input.lastGun!==p.gun){input.lastGun=p.gun;input.magnify=0}
 const chase=p.ride>=0?vehicleThird:third
 const mode=chase?'1P':'3P'
 if($('cam').textContent!==mode)$('cam').textContent=mode
 view.draw(render,p,mine.dead?p:input,dt,chase||mine.dead)
 if(now>mapAt){
  if(!$('map').hidden)slideMenu(g,mine,true)
  hud(render,p,input,render.marks.find(o=>o.team===p.team),mine.dead,touch)
  if(online)$('voice').textContent=online.voice.state
  mapAt=now+64
 }
 if(g.winner!==-1)results()
 else if(solo&&mine.dead&&!paused&&!mine.seenDeath){mine.seenDeath=true;paused=true;$('map').hidden=true;panel('Eliminated','<p>'+mine.kills+' eliminations · '+Math.floor(mine.fell)+' seconds survived</p>'+button('again','Drop again',true)+button('replan','Change drop')+button('watch','Spectate')+button('quit','Main menu'),{again:()=>launch(settings()),replan:planDrop,watch:resume,quit:home})}
}
requestAnimationFrame(frame)
