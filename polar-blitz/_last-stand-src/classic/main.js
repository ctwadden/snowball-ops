import {launcher,echoes} from '../avalanche-ui.js'
import {warning} from '../alpine.mjs'
import {gunsInPack,options as parts,capacity} from './locker.mjs'
import {homeHeli} from './overwatch.mjs'
import {hud as signalHUD,chart as signalChart} from './signal-view.js'
import {firePath,stroke,orders} from './routes.mjs'
import {exitVector} from './jump.mjs'
import {hallAt} from './lodges.mjs'
import {cameraSwitch} from './perspective.mjs'
import {ally,unit,rival,total,zone} from './teams.mjs'
import {insideHut,equipmentState,syncEquipment} from './outposts.mjs'
import {maxHP,offline,whiteout,sheltered,radius,levels,fresh,step,bot,nearest,arsenal,equipped,trapNames,action,specials,benefits} from './ops.mjs'
import {squadState,insideFire} from './support.mjs'
import {vehicleName,names,descriptions,clamp,terrain,dist,floor} from './fields.mjs'
import {meters} from './meters.js'
import {echoPing} from './tracks.mjs'
const updateMeters=meters()
import {clubUI} from './club-ui.js'
import {room} from './net.js'
import {targeting,previewMaps} from './targeting.js'
import {validTarget,incoming as underFire,footprint} from './artillery.mjs'
import {controls} from './input.js'
import {view} from './view.js'
const $=id=>document.getElementById(id)
let frontier=false,map=0,gun=0,me=0,link,solo=false,playing=false,paused=false,g,v,wide=false,last,lag=0,sendAt=0,latest=0,life=0,marker=0,damageTime=0,bearingTime=0,windAt=0,toast,sound=true,ac,engine,gain,noise,round=0
function preference(k,value){
 try{if(value!==undefined)localStorage.setItem('whiteout-'+k,String(value));return localStorage.getItem('whiteout-'+k)}catch{return null}
}
let level=Number(preference('level'))||0
if(!levels[level])level=0
function difficulty(){
 return btn('difficulty','Bot difficulty <span>'+levels[level].name+' &nbsp; ›</span>','difficulty')
}
function changeLevel(){level=(level+1)%levels.length;preference('level',level)}
let stalled=false,lastEvent=0
const aimMap=targeting()
let aiming=false
const active=()=>playing&&!paused&&!stalled&&!aiming
function connectionStatus(message){
 const overlay=$('network')
 if(!message){
  if(stalled){inputs.clear();sendAt=lag=0;last=performance.now()}
  stalled=false;overlay.hidden=true
  return
 }
 if(stalled&&$('netTitle').textContent===message)return
 closeAim();stalled=true;inputs.clear()
 if(gain)gain.gain.value=0
 document.exitPointerLock?.()
 overlay.hidden=false
 $('netTitle').textContent=message
 const canShare=!me&&link?.url
 $('netHint').textContent=me?'Keep both game tabs in front. The host must keep this room open.':(playing?'Your score and positions are saved in this tab. ':'')+'Keep this tab open. Your friend can reopen the original invite and tap Join match.'
 $('netAction').hidden=!me&&!canShare
 $('netAction').textContent=me?'Retry connection':'Copy same invite'
 $('netAction').onclick=async()=>{
  if(me){location.reload();return}
  if(!link)return
  const url=club.unlocked?club.guestURL():link.url
  try{await navigator.clipboard.writeText(url);$('netAction').textContent='Copied!'}catch{prompt('Copy this invite',url)}
 }
 $('netLeave').onclick=home
}
const inputs=controls(()=>active()&&!wide,pause,tactical,mic),c=inputs.state
cameraSwitch(c,'whiteout',active,notice)
function stickSide(right){
 c.rightStick=right;$('touch').classList.toggle('mirror',right)
}
stickSide(preference('stick')==='right')
function notice(text){$('notice').textContent=text;clearTimeout(toast);toast=setTimeout(()=>$('notice').textContent='',2600)}
function unlock(){
 if(!ac){
  let Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  ac=new Audio()
  noise=ac.createBuffer(1,Math.floor(ac.sampleRate*.55),ac.sampleRate)
  let arr=noise.getChannelData(0);for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
  engine=ac.createOscillator();engine.type='triangle';gain=ac.createGain();gain.gain.value=0;engine.connect(gain).connect(ac.destination);engine.start()
 }
 ac.resume().catch(()=>{})

}
function fx(freq,end,dur,vol,rough=false){
 if(!ac||!sound)return
 let t=ac.currentTime,n=ac.createGain(),s=rough?ac.createBufferSource():ac.createOscillator()
 if(rough){s.buffer=noise;let f=ac.createBiquadFilter();f.frequency.value=freq;f.frequency.exponentialRampToValueAtTime(end,t+dur);s.connect(f).connect(n)}
 else{s.frequency.value=freq;s.frequency.exponentialRampToValueAtTime(end,t+dur);s.connect(n)}
 n.gain.value=vol;n.gain.exponentialRampToValueAtTime(.0001,t+dur);n.connect(ac.destination);s.start();s.stop(t+dur)
}
function toggle(){sound=!sound;$('audio').textContent='Sound '+(sound?'on':'off');fx(800,300,.1,.12)}
function btn(id,label,style=''){return '<button id="'+id+'" class="'+style+'">'+label+'</button>'}
function modal(title,body,events){
 $('veil').hidden=false;$('panel').innerHTML='<small>Whiteout &nbsp; / &nbsp; Adult Mode</small><h3>'+title+'</h3>'+body
 $('panel').scrollTop=0
 for(let [id,fn] of Object.entries(events))if($(id))$(id).onclick=()=>{unlock();fn()}
}
function home(){
 closeAim()
 updateMeters(ac,null,0)
 connectionStatus('');playing=false;paused=false;link?.close();link=null;me=0;solo=false;round=0
 if(gain)gain.gain.value=0
 v?.dispose();v=null;g=null;inputs.clear();document.exitPointerLock?.()
 $('hud').hidden=$('veil').hidden=true;$('home').hidden=false;$('panel').replaceChildren()
 if(club.active){club.entrance();return}
 history.replaceState(null,'',location.href.split('#')[0])
}
function fail(reason){
 if(club.active){home();modal('Match interrupted','<p id="reason"></p>'+btn('retryClub','Back to squad','hot'),{retryClub:home});$('reason').textContent=reason;return}
 const key=me&&location.hash.match(/^#join=([0-9a-f]{32})$/)?.[1]
 home()
 if(key)history.replaceState(null,'','#join='+key)
 modal('Match interrupted','<p id="reason"></p>'+(key?btn('retry','Retry same invite','hot'):'')+btn('okay','Main menu',key?'flat':'hot'),{retry:()=>join(key),okay:home})
 $('reason').textContent=reason
}
function manual(back=home){
 modal('Field manual','<p><b>Air support · 0</b> Pick a patrol centre on the map. A pilot flies your team’s available helicopter there for 30 seconds. It fires in short bursts at exposed opponents. Cover and the launcher counter it. The team can call again after 90 seconds once the helicopter is available. Reinforce (U) still drops three paratroopers.</p><p><b>Demolition · X</b> Centre artillery on W armories or numbered watch houses. Cracks spread with each hit. Leave before collapse, including if you’re on the roof. The building resets after the respawn delay once clear.</p><p><b>Sniping</b> Choose Lynx 6. Tap Aim or Z, then switch between Thermal and Optical with I or the onscreen button. Find a blue Polar scope on the top floor of either building marked 3. Use Take or E. Zoom switches between 6× and 16× with O while aiming. The scope is lost on death. Lynx rounds take time to travel. Lead moving targets at long range.</p><p><b>Covert · 9</b> Equip Knife and move behind an opponent. Fire inside 2.45 m for a silent rear takedown. Other strikes deal 44 damage. Scans and thermal optics can expose you. Tap Rifle or press 9 again to switch back.</p><p><b>Flare wire · 8</b> Face along a route. A wire spans up to 4 m on each side and arms in 1.4 seconds. An enemy crossing sends up a gold flare for 12 seconds. You can set two wires at once. Each lasts 90 seconds.</p><p><b>Gunfire</b> A pulsing red contact marks the firing position for 4 seconds out to 240 m. Loud weapons carry 420 m for 6 seconds. Edge arrows indicate distant shots. Suppressors mask your shots.</p><p><b>Avalanche · T</b> Open the tactical map, choose a pass and fire a rocket. Leave the highlighted area before the snow sweeps down. Snow slows movement, then clears after 37 seconds. Team cooldown is 90 seconds.</p><p><b>Manual flare · Kit then Q</b> Aim to mark a location for your team for 12 seconds. The impact deals 28 damage within 4.5 m. The flare recharges in 25 seconds.</p><p><b>Jump · Space</b> Walk near an edge or window to jump down or vault out. Use E or Climb roof by a watch house wall. A gold ladder marks the top-floor hatch.</p><p><b>Field medicine</b> Wounds leave brief marks. Injured troops seek cover and the medic prioritizes casualties.</p><p><b>Winter patrol</b> You have 125 HP. After 13 seconds without damage, recover 3 HP per second. A field kit heals immediately. A Lynx 6 headshot drops a player on foot even with armour. Spawn shields still protect you.</p><p><b>Damage per body hit</b> Vektor 22 · Lynx 96 · Mistral 15 · Ridge 16 per pellet · Aurora 51 · Tempest 20 · Atlas 79.</p><p><b>Watch houses · 2 and 3</b> The number on the map shows the floors. Open the striped door and follow the gold chevrons up the stairs. Cross the landing to the next flight. Crouch below a window for cover. These houses are reinforced.</p><p><b>Frost vs Ember</b> One host and up to five guests. The lobby alternates teams. Mint diamonds mark teammates and friendly fire is off. Extended matches go to 12 eliminations or 90 seconds at A. Quick matches go to 7 or 60 seconds. Stand inside A on foot to score. Both teams inside stops the clock. Vehicles and reinforcements cannot capture. Voice is team-only with three or more players. In a duel both players can talk. Switch maps in the match setup. Follow the blue cave symbols on your map to find tunnels through the mountains. Each has two exits and a field kit. Try Relaxed in solo training for a slower opponent.</p><p><b>Armories · W on map</b> Each teal-striped building has two sliding doors. Use E or tap the prompt to open or close. Stand to shoot through the windows, crouch to hide. A green kit behind the partition heals you. Take the Aurora 18 marksman rifle or Tempest 60 machine gun from the blue case. Tap ammo to cycle back to your loot after the shotgun. Your original class skill stays with you. Weapon cases restock in 30 seconds.</p><p><b>Demolition</b> A planted C4, two direct tank shells or eight Atlas hits bring down an armory. Grenades and artillery also damage it. The roof and walls rebuild once the rubble is clear. Climbable bunkers and towers are reinforced.</p><p><b>Atlas 12 · G on map</b> Look left of spawn near the sled or in the inner bunkers for the gold case. Take it with E, then use Y or Mount to brace it. Fire either button. Press Y or Pack before moving. You can carry it up ladders. Cases restock in 45 seconds.</p><p><b>Flares · B</b> Each helicopter carries one set until it is destroyed and rebuilt. Tap Flares on a missile warning to divert incoming rockets and break locks for 3 seconds.</p><p><b>View · K</b> Switch between first and third person. Aim to use your sights. Hold comma or period to lean around a corner. L toggles prone for a steady shot. On touch, tap 1P or 3P, the lean arrows or Prone. Tap again to cancel.</p><p><b>WASD</b> move · Shift sprint · C crouch · T map · M voice · P menu. Click to aim with your mouse. Left click or F fires. Right click or Z zooms. R reloads.</p><p><b>E</b> operates striped bunker doors, orange ladders and vehicles. E also returns you to the ladder from a roof. The helicopter climbs automatically. Exit over open ground.</p><p><b>1–4</b> switch weapon. B uses its skill. Rifle rushes, sniper rappels within 12 m of a bunker, tower or crane, SMG camouflages until hit or firing, shotgun grants armour. I or IR activates infrared for 9 seconds. Spot warm targets and devices, plus enemy boot prints within 36 m. Yellow prints cool to red, then fade after 10 seconds. Walls and active whiteouts block the view.</p><p><b>Climb · E</b> Walk within 6 m of a bunker, signal tower (✛) or orange crane (C). Tap Climb once. You automatically line up and go up. Tap Descend anywhere on top. The Lynx extends the range to 12 m with B or Rappel, even beside a door. Try the practice button in the solo pause menu.</p><p><b>Drift Terminal · C</b> The four orange cranes have ladders on both sides and a guarded platform above the cab. Crouch behind the ledge and stand to shoot. The signal towers on all three maps work the same way.</p><p><b>Lynx 6 · Snow camo</b> Stand still outdoors or on a snowy roof for 1.25 seconds. Your rifle turns white. Stay scoped to watch the approaches. Movement, reloading, firing or damage breaks cover. Enemies within 6 m, infrared and tracking beacons can spot you.</p><p><b>Grenade · 6</b> Throw along your aim. Aim higher for distance. It explodes on contact with a rival or vehicle, or after 1.8s. A wall can shield you from the blast.</p><p><b>C4 · 7</b> Face a tank, helicopter or sled and throw from close range. Check for the vehicle name on Detonate. Tap again or press 7 to destroy it, even after it moves. You can also stick C4 to the ground or a wall and wait for a rival. Charges disappear when you die. Green + restores your two grenades and one C4.</p><p><b>G or Kit</b> cycles devices. Use Q or tap the device name to place one at your feet. Devices arm in 1.2s and last up to 75s. Only you see the blue diamond. Rivals can spot the small device on the ground, find it with IR or shoot it. Green + refills your kit and health.</p><p><b>Arc snare</b> Within 3.6 m, deals 58 damage before armour and slows for 3.2s. Place it beyond a doorway.<br><b>Tracker beacon</b> Within 9 m, deals 12 damage and reveals the enemy on your map for 9s.<br><b>Ice trap</b> Deals 24 damage and freezes movement for 3s within 3.6 m.<br><b>Echo decoy</b> Mimics gunfire on enemy radar with a red dot every 3s. Place it and move away. It can distract the solo bot.<br><b>Door charge</b> Rig a closed striped door for 70 damage. Leave by the other exit.</p><p><b>Voice chat</b> To opt in, tap Mic off or press M and allow microphone access. Speak in turn. You shows your input and the second meter shows incoming audio. Tap Enable audio if prompted. Tap Voice live or press M to mute. After a reconnect, both players must opt in again.</p><p><b>Polar bear</b> A roaming bear occasionally leaves a cave. Gunfire draws it toward either team. Its swipe slows and takes up to 15 HP, but cannot eliminate you. Shoot to scare it away or climb to safety.</p><p><b>Secret whistle</b> Search the outer valley or ridge. A gold star appears nearby. Walk over the whistle, then press H to send the Abominable Snowman after your rival. It emerges from the gold Y cave every time. Shoot it for 120 damage or sidestep its raised arms.</p><p><b>Blink · J</b> On foot, tap Blink or press J to teleport up to 24 metres in your movement direction. Stand still to jump forward. If blocked, it searches nearby for a clear landing. It clears ice and snares, works in a whiteout and leaves a brief blue trail. Recharges in 30 seconds.</p><p><b>Armour</b> The tank is on the T pad to the left of spawn, past the sled. Board using E or Ride. Aim to steer, zoom with Z or Aim, and fire the main gun with either Fire button. Tank hull 480 HP, helicopter 320, sled 100. Hull absorbs damage first. Destruction eliminates the driver. Pad timers are 60, 45 and 30 seconds respectively, independent of respawns.</p><p><b>Reinforce · U</b> Tap the map to select a drop zone for three allies. They have 110 HP each and serve for 80 seconds. Only player eliminations score. Tap Orders or U again. Cover holds a point. Attack sends the rifleman and flanker forward. Pick the position on the map. Protect escorts you. Medic calls the green cross to you for 14 HP per second after 1.5 seconds out of fire. Stay close and on foot. The medic also seeks injured teammates. The team shares a 90-second cooldown.</p><p><b>Napalm · N</b> Earn a charge at four eliminations in a row. Draw up to 60 m on the map with your finger or mouse. Tap for a straight 34 m line. After 2.4 seconds it burns for 9 seconds. Escape sideways, use Blink or take shelter. Try it in the solo pause menu.</p><p><b>Artillery · X</b> Each player starts with six missiles in one salvo. Tap Artillery or press X for a snapshot of the opponent. Drag the orange circle to aim or use the arrow keys. Tap Fire 6 missiles or press Enter. The match keeps running. Your marker refreshes on reopening after 15s. The first missile lands 3.2s after launch. Move out of the circle or shelter in a bunker or cave. Artillery recharges in 75s per team.</p><p><b>Blizzard strike · V</b> Earn a strike every three eliminations in a row. One charge can be saved through a respawn. Press V or tap Blizzard to mark the enemy’s current location. The storm hits after 3 seconds and follows anyone caught for up to 2 seconds. It blinds the target for up to 4 seconds, including infrared and radar. Try the escape drill in the solo pause menu. Leave the 16 m circle or get under a bunker or cave roof.</p><p><b>Frostbite · 5</b> On foot, press 5 or tap Launcher when the helicopter takes off. Keep it in the crosshairs and hold Fire through lock. Two direct hits bring down a fresh helicopter. Press 5 again to switch back. If you’re flying, break sight behind a peak or land over clear snow with E.</p><p><b>Touch</b> Hold either Fire button and drag to aim. In the pause menu, tap Move stick to change sides. With the stick on the right, drag left to look. Tap the weapon to switch and Kit to change devices. Tap the device to deploy it. Use handles doors, loot, ladders and vehicles.</p>'+btn('back','Back','hot'),{back})
}
function setup(){
 let buttons=arsenal.slice(0,4).map((w,i)=>btn('gun'+i,w.name,gun===i?'selected':''))
 let handlers={frontier:()=>{frontier=!frontier;setup()},back:home,difficulty:()=>{changeLevel();setup()},go:()=>solo?start():host()}
 let body=''
 if(!me){
  const choices=names.map((name,i)=>{
   handlers['pick'+i]=()=>{map=i;setup()}
   return '<button id="pick'+i+'" class="sector '+(map===i?'selected':'')+'" aria-pressed="'+(map===i)+'"><canvas aria-hidden="true" width="400" height="176" id="sector'+i+'"></canvas><b>'+name+'</b></button>'
  })
  body='<small>Choose map &nbsp; · &nbsp; 400 × '+(frontier?224:176)+' m</small><div class="mapGrid">'+choices.join('')+'</div><p class="sectorDesc">'+descriptions[map]+'</p>'
 }else body='<p>'+names[map]+' · '+descriptions[map]+'</p>'
 for(let i=0;i<4;i++)handlers['gun'+i]=()=>{gun=i;setup()}
 if(!me){
  body+='<div class="row rules">'+btn('kills','Eliminations',hold?'':'selected')+btn('hold','Hold centre',hold?'selected':'')+'</div>'
  body+='<div class="row rules">'+btn('quick','Quick · '+(hold?'60s':'7 KO'),long?'':'selected')+btn('extended','Extended · '+(hold?'90s':'12 KO'),long?'selected':'')+'</div>'
  handlers.quick=()=>{long=false;setup()};handlers.extended=()=>{long=true;setup()}
  handlers.kills=()=>{hold=false;setup()};handlers.hold=()=>{hold=true;setup()}
 }
 if(!me)body+=btn('frontier',frontier?'Frontier  ✓   /   Expanded + loot':'Try Frontier   /   Expanded + loot',frontier?'selected':'')
 if(frontier)body+='<p class="brief">Frontier · One starting gun. Search W cases for weapons and parts. Open Pack from Pause or Tab. Your class skill stays with you. Loot resets on death.</p>'
 body+='<p class="brief">'+(hold?'Hold the centre on foot for '+(long?90:60)+' seconds total. Both teams inside stops the clock.':'First team to '+(long?12:7)+' eliminations wins. Shooting reinforcements earns no points.')+'</p>'
 if(me)handlers.go=()=>{link.send({type:'ready',gun});wait('Ready','Waiting for the host to start.')}
 modal(me?'Join match':solo?'Solo training':club.unlocked?'Host squad':'Private match',body+(solo?difficulty():'')+'<small>Starting weapon</small><div class="row">'+buttons.slice(0,2).join('')+'</div><div class="row">'+buttons.slice(2).join('')+'</div><p class="perk"><b>'+arsenal[gun].type+' &nbsp; / &nbsp; '+specials[gun]+'</b>'+benefits[gun]+'</p>'+btn('go',me?'Ready up':solo?'Deploy':club.unlocked?'Open lobby':'Create invite','hot')+btn('back','Cancel','flat'),handlers)
 if(!me)previewMaps(frontier)
}
function wait(title,text){modal(title,'<p>'+text+'</p>'+btn('cancel','Cancel'),{cancel:home})}
const rules=()=>(frontier?'Frontier · ':'')+matchRules()
const matchRules=()=>hold?'Hold the centre · '+(long?90:60)+'s':'Eliminations · First to '+(long?12:7)
let long=true,hold=false,roster=new Map(),guns=[],peers=[],received=[],alarmAt=0
function lobby(){
 const entries=[...roster].sort((a,b)=>a[0]-b[0])
 const ready=entries.length&&entries.every(([,v])=>v!=null)
 const card=(i,v)=>'<div class="seat '+(i%2?'ember':'')+'"><b>'+unit(i)+'</b><span>'+(i===0?'Host':v==null?'Choosing…':'Ready')+'</span></div>'
 const rows=[card(0,gun),...entries.map(([,v],j)=>card(j+1,v))].join('')
 if(club.unlocked){
  club.publish(link.url)
  modal('Squad lobby','<p>'+names[map]+' · '+rules()+'</p><div class="lineup">'+rows+'</div><p>'+(entries.length+1)+' / 6 players · Keep this tab open while you play.</p>'+btn('start',ready?'Start match':'Waiting for players…','hot')+btn('lockClub','Close room & sign out','flat'),{
   lockClub:home,start:()=>{if(!ready)return;guns=[gun,...entries.map(([,v])=>v)];link.lock();start()}
  })
  $('start').disabled=!ready
  club.links()
  return
 }
 modal('Squad lobby','<p>'+names[map]+' · '+rules()+'</p><div class="lineup">'+rows+'</div><p>'+(entries.length+1)+' / 6 players · Share this link with up to five friends. Keep this tab open. Teams alternate as players join.</p><input readonly aria-label="Private invite"><div class="row">'+btn('copy','Copy link','selected')+(navigator.share?btn('share','Share'):'')+'</div>'+btn('start',ready?'Start match':'Waiting for players…','hot')+btn('cancel','Cancel','flat'),{
 cancel:home,copy:async()=>{try{await navigator.clipboard.writeText(link.url);notice('Invite copied')}catch{document.querySelector('input').select();notice('Copy the selected link')}},
 share:()=>navigator.share({title:'Whiteout',url:link.url}).catch(()=>{}),
 start:()=>{if(!ready)return;guns=[gun,...entries.map(([,v])=>v)];link.lock();start()}
 })
 $('start').disabled=!ready
 document.querySelector('input').value=link.url
}
function host(){
 roster.clear();wait('Private room',club.unlocked?'Opening squad lobby…':'Creating invite…')
 link=room(null,lobby,receive,fail,notice,connectionStatus)
}
function join(key){
 me=1;wait('Connecting','Looking for your host…')
 link=room(key,()=>{},receive,fail,notice,connectionStatus)
}
const taps=['slide','fit','knife','power','patrol','jump','signal','directive','mount','frag','plastic','command','change','swap','reload','use','select','skill','infra','call','launch','blink','blizzard','salvo','drop','burn']
function snapshot(resume=false){
 const {players,vehicles,med,traps,time,win,whistle,yeti,storms,rockets,barrages,reloadAt,dropAt,fires}=g
 const events=resume||!link.modern?g.events:g.events.filter(e=>e.id>lastEvent)
 const doors=g.doors.map(o=>o.open?1:0).join("")
 return {...equipmentState(g),alpine:g.alpine,signals:g.signals,bear:g.bear,control:g.control,clock:g.clock,bombs:g.bombs,players,vehicles,events,med,traps,time,win,whistle,yeti,storms,rockets,barrages,reloadAt,dropAt,fires,squad:g.squad.map(squadState),doors}
}
function restore(data,resume){
 for(let k of ['players','vehicles','time','traps','med','win','whistle','yeti','storms','rockets'])g[k]=data[k]
 g.control=data.control;g.clock=data.clock;g.bear=data.bear
 g.alpine=data.alpine;g.signals=data.signals||[];g.bombs=data.bombs||[]
 g.squad=data.squad||[];g.dropAt=data.dropAt||[Infinity,Infinity];g.fires=data.fires||[]
 g.barrages=data.barrages||[];g.reloadAt=data.reloadAt||[Infinity,Infinity]
 syncEquipment(g,data)
 g.doors.forEach((d,i)=>d.open=!!d.broken||data.doors[i]==="1")
 g.events=resume||!link.modern?data.events:g.events.concat(data.events).slice(-48)
 if(resume){
  const a=g.players[me]
  inputs.clear();Object.assign(c,{yaw:a.yaw,pitch:a.pitch,seq:a.seq,prone:a.prone,low:a.low,flying:a.air})
  life=a.life;seen=g.events.at(-1)?.id||0
 }
 latest=performance.now()
}
function deploy(i,resume=false){
 link.send({type:'deploy',round,map,hold,long,frontier,guns,seat:i,resume:resume?snapshot(true):null},i)
}
function receive(m,i){
 if(!me){
  if(m.type==='left'){
   if(!round){roster.delete(i);lobby();return}
   if(!g?.players[i])return
   offline(g,i,true);peers[i]={};notice(unit(i)+' disconnected')
   if(playing&&!g.players.some(o=>o.i%2&&!o.off)){
    link.send({type:'waiting'});connectionStatus('Waiting for the other team…')
   }
   return
  }
  if(m.type==='joined'){
   if(g&&round>0){
    offline(g,i,false);received[i]=performance.now();peers[i]={yaw:g.players[i].yaw};sendAt=0
    deploy(i,true)
    if(g.players.some(o=>o.i%2&&!o.off))connectionStatus('')
    if(playing)notice(unit(i)+' rejoined')
   }else{
    roster.set(i,null);link.send({type:'offer',map,hold,long,frontier},i);lobby()
   }
  }
  if(m.type==='ready'&&!round&&roster.has(i)&&Number.isInteger(m.gun)&&m.gun>=0&&m.gun<4){
   roster.set(i,m.gun);lobby()
  }
  if(playing&&m.type==='input'&&m.round===round&&g.players[i]&&!g.players[i].off){
   let u=m.c,remote=peers[i]
   if(!u||!['yaw','pitch','m','s','seq'].every(k=>Number.isFinite(u[k])))return
   received[i]=performance.now()
   for(let k of ['low','prone','zoom','fire','run','touch'])remote[k]=!!u[k]
   for(let k of taps)if(u[k]){
    if(['salvo','burn','drop','directive','patrol'].includes(k)){
     const p=u[k];if(!validTarget(p,g.span))continue
     const target={x:p.x,z:p.z}
     if(k==='burn'){target.line=firePath(p,g.span);if(!target.line.length)continue}
     if(k==='directive'){if(!orders.includes(p.job))continue;target.job=p.job}
     remote[k]=target
    }
    else if(k==='slide'){if(Number.isInteger(u.slide)&&u.slide>0&&u.slide<=2)remote.slide=u.slide}
    else if(k==='fit'){const {life,gun,bits}=u.fit;if([life,gun,bits].every(Number.isInteger))remote.fit={life,gun,bits}}
    else remote[k]=k==='select'?clamp(Math.round(Number(u[k])||1),1,4):true
   }
   Object.assign(remote,{lean:clamp(Number(u.lean)||0,-1,1),s:clamp(u.s,-1,1),m:clamp(u.m,-1,1),yaw:u.yaw,pitch:u.pitch,seq:u.seq})
  }
 }else{
  if(m.type==='offer'&&names[m.map]){map=m.map;hold=m.hold;long=!!m.long;frontier=!!m.frontier;setup()}
  if(m.type==='waiting')connectionStatus('Waiting for the other team…')
  if(m.type==='deploy'&&names[m.map]){
   me=m.seat;guns=m.guns;hold=m.hold;long=!!m.long;frontier=!!m.frontier;connectionStatus('')
   if(!m.resume||!playing||map!==m.map||round!==m.round){map=m.map;round=m.round-1;start()}
   if(playing&&m.resume){restore(m.resume,true);notice('Back in the match · Voice off')}
  }
  if(m.type==='state'&&playing&&m.round===round){
   if(stalled)connectionStatus('')
   restore(m,false)
  }
 }
}
function start(){
 alarmAt=0;lastEvent=0;inputs.clear();round++;life=0;marker=damageTime=bearingTime=0;$('hud').classList.remove('blinded');lag=0;sendAt=0;seen=0;wide=false
 Object.assign(c,{yaw:me%2?Math.PI:0,pitch:0,seq:0,low:false})
 if(solo)guns=[gun,0]
 g=fresh(map,guns,frontier);g.level=level;g.hold=hold;g.long=long;g.wild=22+Math.random()*23
 peers=g.players.map(a=>({yaw:a.yaw}));received=g.players.map(()=>performance.now())
 if(link&&!me)for(let i=1;i<guns.length;i++)if(!link.online(i))offline(g,i,true)
 try{v?.dispose();v=view($('world'),g)}catch(e){console.error(e);v=null;fail('Could not load the 3D scene. Try a browser with WebGL 2.');return}
 playing=true;paused=false
 $('veil').hidden=$('home').hidden=true;$('hud').hidden=false;$('panel').replaceChildren();$('touch').hidden=!c.touch
 $('mic').hidden=solo;$('zone').textContent=names[map];$('plot').classList.remove('wide');slideMenu(g,g.players[me],false);$('legend').hidden=true
 $('notice').textContent='';$('marker').style.opacity=0
 if(!me){if(link)for(let i=1;i<guns.length;i++)deploy(i);lock()}
 $('goal').textContent=hold?'HOLD · '+(long?90:60)+'s':'FIRST TO '+(long?12:7)
 $('levels').lastElementChild.textContent=guns.length>2?'Team':'Friend'
 $('objective').hidden=!hold
 if(!solo)notice(unit(me)+' · '+rules()+(guns.length>2?' · Team voice':''))
 if(!me&&link&&!g.players.some(p=>p.i%2&&!p.off))connectionStatus('Waiting for the other team…')
 latest=last=performance.now()
}
function lock(){if(!c.touch)$('world').requestPointerLock?.()?.catch?.(()=>{})}
function closeAim(relock=false){
 if(!aiming)return
 aiming=false;$('targeting').hidden=true;inputs.clear()
 if(relock)lock()
}
function openAim(mode='salvo'){
 if(!active()||g.time<0||g.win>=0)return
 const a=g.players[me],b=rival(g,a)
 if(mode==='patrol'&&$('patrol').disabled)return
 if(mode==='drop'&&g.squad.some(q=>ally(q.i,me)))mode='directive'
 if(a.dead||whiteout(g,a)||a.climb||mode==='salvo'&&g.time<g.reloadAt[me]||mode==='burn'&&!a.napalm||mode==='drop'&&g.time<g.dropAt[me])return
 if(mode!=='patrol'&&mode!=='drop'&&mode!=='directive'&&(b.dead||b.shield)){notice('Wait for the enemy shield to clear');return}
 if(wide)tactical()
 aiming=mode;inputs.clear();document.exitPointerLock?.()
 aimMap.open(g,me,mode);aimMap.tick(g.time);fx(690,1350,.13,.1)
}
function authorize(){
 if(!aiming||$('sendStrike').disabled)return
 const p=aimMap.point,mode=aiming
 closeAim(true);c[mode]=p
}
$('artillery').onclick=()=>openAim()
$('patrol').onclick=()=>openAim('patrol')
$('blade').onclick=()=>{c.knife=true;c.zoom=false}
$('power').onclick=()=>c.power=true
$('reinforce').onclick=()=>openAim('drop')
$('napalm').onclick=()=>openAim('burn')
$('sendStrike').onclick=authorize
$('abort').onclick=()=>closeAim(true)
addEventListener('keydown',e=>{
 if(wide)return
 if(!aiming){
  if(e.code==='Tab'&&active()&&g.frontier){e.preventDefault();if(!e.repeat)locker();return}
  const mode={Digit0:'patrol',KeyX:'salvo',KeyU:'drop',KeyN:'burn'}[e.code]
  if(mode&&!e.repeat&&active()){
   e.preventDefault()
   if(mode==='burn'&&!g.players[me].napalm)notice('Earn Napalm with 4 eliminations in a row')
   else openAim(mode)
  }
  return
 }
 const dir={ArrowUp:[0,-2],ArrowDown:[0,2],ArrowRight:[2,0],ArrowLeft:[-2,0]}[e.code]
 if(dir){e.preventDefault();aimMap.nudge(...dir)}
 else if(!e.repeat&&['Escape','KeyX','KeyP'].includes(e.code)){e.preventDefault();closeAim(true)}
 else if(!e.repeat&&e.code==='Enter'&&document.activeElement?.id!=='abort'&&document.activeElement?.id!=='recenter'){e.preventDefault();authorize()}
})
const slideMenu=launcher(id=>{tactical();c.slide=id;sendAt=0})
function tactical(){
 if(!g||!playing||paused||!wide&&whiteout(g,g.players[me]))return
 wide=!wide;inputs.clear();radarTime=0;$('plot').classList.toggle('wide',wide);$('legend').hidden=!wide
 slideMenu(g,g.players[me],wide)
 if(wide)document.exitPointerLock?.();else if(!aiming)lock()
}
addEventListener('keydown',e=>{
 if(!wide||!playing||paused)return
 if(['KeyT','Escape','KeyP'].includes(e.code)&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();tactical()}
},true)
async function mic(){
 if(!link)return
 unlock()
 if(link.voice.state==='Enable audio')await link.listen()
 else await link.toggle()
}
function locker(){
 const a={...g.players[me]}
 if(!g.frontier||a.dead||a.ride>=0||a.mounted||a.climb||g.time<0)return notice('Open Pack on foot after deployment')
 paused=true;document.exitPointerLock?.();inputs.clear()
 let gun=a.special?a.rare:a.gun,bits=a.build[gun]
 function paint(){
  const events={cancelKit:pause,fit:()=>{
   const now=g.players[me]
   if(now.life===a.life&&!now.dead)c.fit={gun,bits,life:a.life}
   else notice('Loadout expired')
   paused=false;$('veil').hidden=true;lock()
  }}
  let html='<p>'+specials[a.classId]+'  /  '+(solo?'Training paused':'Match continues')+' · Find more weapons and parts at W markers.</p><div class="packGuns">'
  for(const k of gunsInPack){
   const own=a.weapons&(1<<k)
   html+=own?btn('equip'+k,arsenal[k].name,k===gun?'selected':''):'<span>'+arsenal[k].name+' · Locked</span>'
   if(own)events['equip'+k]=()=>{gun=k;bits=a.build[k];paint()}
  }
  html+='</div><small>'+arsenal[gun].name+' · Select parts to fit or remove</small><div class="packParts">'
  for(const [slot,name,desc,bit] of parts){
   const own=a.parts&bit
   const label='<b>'+name+'</b> · '+(own?desc:'Find in a case')
   html+=own?btn('part'+bit,label,bits&bit?'selected':''):'<span>'+label+'</span>'
   if(own)events['part'+bit]=()=>{
    const remove=!!(bits&bit)
    for(const [other,,,value] of parts)if(other===slot)bits&=~value
    if(!remove)bits|=bit
    paint()
   }
  }
  modal('Field pack',html+'</div>'+btn('fit','Equip '+arsenal[gun].name,'hot')+btn('cancelKit','Back'),events)
 }
 paint()
}
function pause(){
 if(!playing||stalled)return
 paused=true;document.exitPointerLock?.();inputs.clear()
 modal(solo?'Paused':'Live match','<p>'+names[map]+' · '+rules()+(solo?'':' · Match continues while this menu is open')+'</p><div class="lineup">'+g.players.map(o=>'<div class="seat '+(o.i%2?'ember':'')+'"><b>'+unit(o.i)+(o.i===me?' · You':'')+'</b><span>'+(o.off?'Away':o.score+' KO')+'</span></div>').join('')+'</div>'+btn('resume','Resume','hot')+(g.frontier?btn('workbench','Pack · Weapons and parts'):'')+btn('tips','Field manual')+(solo?difficulty()+(g.time>=0&&!g.players[0].dead&&!g.players[0].climb&&g.players[0].ride<0&&g.vehicles[1].flares&&!g.vehicles[1].patrol&&!g.vehicles[1].respawn?btn('flareDrill','Practice flares'):'')+(!g.players[0].dead&&!g.players[0].climb&&g.players[0].ride<0&&g.time>=0?btn('opticDrill','Practice Polar scope')+btn('summitDrill','Practice roof jumps')+btn('houseDrill','Practice stairs')+btn('squadDrill','Practice squad orders')+btn('armoryDrill','Practice armory & cannon')+btn('climbDrill',map===1?'Practice crane climb':'Practice tower climb'):'')+(!g.players[0].dead&&!g.players[0].shield&&!g.storms.length&&g.time>=0?btn('drill','Blizzard escape drill')+(!g.fires.length&&!g.players[1].dead&&!g.players[1].shield?btn('practiceFire','Practice napalm strike'):''):''):'')+btn('touchMode','Touch controls '+(c.touch?'on':'off'))+(c.touch?btn('hand','Move stick · '+(c.rightStick?'Right':'Left')+'  ›'):'')+(solo?'':btn('chat',link.muted?'Turn mic on':'Turn mic off'))+btn('audioMode','Sound '+(sound?'on':'off'))+btn('leave','Leave match','flat'),{
 workbench:locker,
 opticDrill:()=>{
  const a=g.players[0],p=g.loot.find(p=>p.k===10&&g.halls[p.hall].hp)
  if(!p)return notice('Wait for the watch houses to rebuild')
  p.at=0
  Object.assign(a,{x:p.x-1.55,z:p.z,y:p.y,yaw:Math.PI,pitch:-.07,roof:-1,lean:0,mounted:false,aim:false,prone:false,low:false,leap:null,knife:false,superScope:false})
  Object.assign(c,{yaw:Math.PI,pitch:-.07,low:false,prone:false,zoom:false})
  paused=false;$('veil').hidden=true;lock()
  notice('Take the Polar scope · Aim to switch zoom and thermal')
 },
 summitDrill:()=>{
  const a=g.players[0],r=g.roofs.find(o=>o.hall!=null&&g.halls[o.hall].hp)
  if(!r)return notice('Wait for a clear watch house')
  Object.assign(a,{x:r.x,z:r.z-4,y:r.h,roof:g.roofs.indexOf(r),yaw:0,pitch:-.24,lean:0,mounted:false,aim:false,prone:false,low:false,leap:null,jumpAt:0,signalAt:0})
  Object.assign(c,{yaw:0,pitch:-.24,low:false,prone:false,zoom:false})
  paused=false;$('veil').hidden=true;lock()
  notice('Jump down · Walk to the side wall to climb back')
 },
 houseDrill:()=>{
  const a=g.players[0],h=g.halls[0]
  Object.assign(a,{x:h.x+4,z:h.z+4.63,y:0,yaw:0,pitch:.22,roof:-1,leap:null,lean:0,mounted:false,aim:false,prone:false,low:false})
  Object.assign(c,{yaw:0,pitch:.22,low:false,prone:false,zoom:false})
  paused=false;$('veil').hidden=true;lock()
  notice('Walk up · Cross left on the landing for floor 3')
 },
 squadDrill:()=>{
  const a=g.players[0]
  g.squad=[];g.dropAt[0]=0
  Object.assign(a,{x:0,z:186,y:0,yaw:0,pitch:.05,roof:-1,leap:null,lean:0,mounted:false,aim:false,prone:false,low:false,hp:42,last:g.time})
  Object.assign(c,{yaw:0,pitch:.05,low:false,prone:false,zoom:false,drop:{x:0,z:175}})
  paused=false;$('veil').hidden=true;lock()
  notice('Tap Orders or U to direct your squad')
 },
 armoryDrill:()=>{
  const a=g.players[0],h=g.huts.find(h=>h.hp&&h.j===1)
  if(!solo||!h)return notice('Wait for an armory to rebuild')
  Object.assign(a,{x:h.x,z:h.z+h.d+2.25,y:0,yaw:0,pitch:-.04,roof:-1,leap:null,low:false,prone:false,lean:0,mounted:false,cannon:true,launcher:false,shield:0,aim:false,reload:0,charges:1})
  a.clips[7]=arsenal[7].cap
  Object.assign(c,{yaw:0,pitch:-.04,low:false,prone:false,zoom:false})
  paused=false;$('veil').hidden=true;lock()
  notice('Atlas packed · Open the door or mount and fire')
 },
 flareDrill:()=>{
  if(!solo)return
  const a=g.players[0],v=g.vehicles[1]
  if(!v.flares||v.respawn||v.patrol||v.driver>=0)return
  Object.assign(v,{driver:0,y:30,speed:0,yaw:0})
  Object.assign(a,{x:v.x,z:v.z,y:30,air:true,tank:false,ride:1,flight:g.time,roof:-1,leap:null,mounted:false,launcher:false,lock:0,shield:0,aim:false,prone:false,low:false,lean:0,reload:0})
  Object.assign(c,{yaw:0,pitch:-.2,low:false,prone:false,zoom:false})
  g.rockets.push({i:1,target:0,ride:1,flight:a.flight,x:v.x,z:v.z-186,y:32,life:5})
  paused=false;$('veil').hidden=true;lock()
  notice(c.touch?'Tap Flares now':'B · Release flares now')
 },
 climbDrill:()=>{
  if(!solo)return
  const a=g.players[0],r=g.roofs.find(o=>map===1?o.crane:o.tower)
  if(!r||a.ride>=0||a.dead||a.climb)return
  const x=r.crane?r.x:r.lx-3,z=r.crane?r.z+7:r.z
  const yaw=Math.atan2(r.x-x,z-r.z)
  Object.assign(a,{x,z,y:floor(x,z,g.map),mounted:false,roof:-1,leap:null,yaw,pitch:.38,aim:false,low:false,lean:0,prone:false})
  Object.assign(c,{yaw,pitch:.38,low:false,prone:false,zoom:false})
  paused=false;$('veil').hidden=true;lock()
  notice(c.touch?'Tap Climb once · No need to aim':'Press E once · No need to aim')
 },
 practiceFire:()=>{
  if(!solo)return
  g.players[0].napalm=true;paused=false;$('veil').hidden=true;openAim('burn')
 },
 drill:()=>{
  const a=g.players[0]
  g.storms.push({i:1,x:a.x,z:a.z,y:floor(a.x,a.z,g.map),timer:3,pulses:0})
  fx(410,970,.34,.16);paused=false;$('veil').hidden=true;lock()
 },
 difficulty:()=>{changeLevel();g.level=level;g.lock=null;pause()},hand:()=>{stickSide(!c.rightStick);preference('stick',c.rightStick?'right':'left');pause()},
 resume:()=>{paused=false;$('veil').hidden=true;lock()},leave:home,tips:()=>manual(pause),touchMode:()=>{c.touch=!c.touch;$('touch').hidden=!c.touch;pause()},chat:async()=>{await mic();if(paused&&playing)pause()},audioMode:()=>{toggle();pause()}})
}
function finish(){
 closeAim()
 if(link&&!link.muted)link.toggle();updateMeters(ac,null,0)
 playing=false;paused=false;document.exitPointerLock?.();inputs.clear();if(gain)gain.gain.value=0
 modal(ally(g.win,me)?'Victory':'Defeat','<p>'+names[map]+' &nbsp; / &nbsp; '+rules()+'</p><p>'+total(g,me)+' – '+total(g,me+1)+' · Your eliminations '+g.players[me].score+'</p>'+(me?'<p>Waiting for a rematch from your host.</p>':btn('again','Rematch','hot')+btn('next','Next map'))+btn('leave','Leave match','flat'),{again:start,next:()=>{map=(map+1)%3;start()},leave:home})
}
$('ascend').onclick=()=>{if(active())c.use=true}
$('host').onclick=()=>{unlock();solo=false;setup()}
$('solo').onclick=()=>{unlock();solo=true;setup()}
$('audio').onclick=()=>{unlock();toggle()}
$('how').onclick=()=>manual();$('plot').onclick=tactical;$('menu').onclick=pause;$('mic').onclick=mic
for(let k of ['jump','signal','mount','use','reload','change','skill','infra','call','launch','blink','blizzard'])$(k).onclick=()=>c[k]=true
const club=clubUI({modal,btn,home,setup,join,unlock})
if(club.active)club.entrance()
addEventListener('hashchange',()=>{if(!playing&&(club.active||/^#(captain|squad)=/.test(location.hash)))location.reload()})
let invite=location.hash.match(/^#join=([0-9a-f]{32})$/)
if(invite)modal('Private invite','<p>Join a private match with up to six players. In groups of three or more, voice chat is for teammates. Your mic starts off. Only join someone you know.</p>'+btn('enter','Join match','hot')+btn('cancel','Cancel','flat'),{enter:()=>join(invite[1]),cancel:home})

let seen=0,radarTime=0
function chart(a,b){
 let cv=$('radar'),h=wide?1200:560
 if(cv.height!==h)cv.height=h
 let x=cv.getContext('2d')
 x.resetTransform();x.clearRect(0,0,560,h)
 if(wide)x.setTransform(g.frontier?2.42:2.91,0,0,2.91,280,600)
 else x.setTransform(4.1,0,0,4.1,280-a.x*4.1,280-a.z*4.1)
 x.fillStyle='#152f40';x.fillRect(-g.span,-200,g.span*2,400)
 for(let i=-g.span;i<g.span;i+=4)for(let j=96;j<160;j+=4){
  let h=terrain(i+2,j+2,g.map)
  x.fillStyle=h>10?'#7396a8':h>6?'#4a6b7d':h>2?'#2c5265':h<-.8?'#0a526c':'#152f40'
  x.fillRect(i,j,4,4);x.fillRect(-i-4,-j-4,4,4)
 }
 x.strokeStyle='#d6e7ff41';x.lineWidth=.46
 for(let i=-g.span;i<=g.span;i+=g.span/4)x.strokeRect(i,-200,.05,400)
 for(let i=-200;i<=200;i+=20)x.strokeRect(-g.span,i,g.span*2,.05)
 for(let o of g.walls){
  x.fillStyle=o.k==='cliff'?'#516982':o.k==='pine'?'#467778':o.k==='freight'?'#728d9d':o.k==='barrier'?'#8b8274':'#a2b2be'
  x.fillRect(o.x-o.w,o.z-o.d,2*o.w,2*o.d)
 }
 let text=(o,t,color)=>{x.fillStyle=color;x.font='bold '+(wide?8:9)+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(t,o.x,o.z)}
 for(let p of g.caves){
  x.fillStyle='#18677d';x.fillRect(p.x-5.8,p.z-p.d,11.6,2*p.d)
  for(let s of [-1,1])text({x:p.x,z:p.z+s*p.d},'◉','#70f5ff')
 }
 if(hold){
  x.beginPath();x.arc(0,0,zone.r,0,Math.PI*2);x.fillStyle='#ffd85b48';x.fill()
  x.strokeStyle='#ffdf65';x.lineWidth=1.3;x.stroke();text(zone,'A','#fff5a1')
 }
 for(let p of g.posts)text(p,p.type==='tower'?'✛':p.type==='deck'?'△':'▣','#ffc46a')
 for(let m of g.med)if(!m.cool)text(m,'+','#6bffac')
 for(const h of g.huts)if(h.hp)text({x:h.x+1,z:h.z},'W',h.hp<=100?'#ff9863':'#7ffff1')
 for(const p of g.loot)if(p.at<=g.time){
  if(p.k===10)continue
  if(p.k===7)text(p,'G','#ffce55')
  else if(!insideHut(g,p))text(p,'W','#7ffff1')
 }
 for(let v of g.vehicles){
  const letter={heli:'H',tank:'T',sled:'S'}[v.type]
  if(v.respawn)text({x:v.ox,z:v.oz},letter+Math.ceil(v.respawn),'#ffbb7d')
  else if(v.patrol)text(v,'H',ally(v.patrol.i,me)?'#68dfff':'#ff8245')
  else if(v.driver<0)text(v,letter,'#fff')
 }
 for(const h of g.halls)text(h,h.hp?String(h.levels):'×',h.hp<h.maxHP?'#ff8253':'#ffc767')
 for(const q of g.squad)if(ally(q.i,me)){
  text(q,q.slot?'▲':'+',q.slot?'#6fffdc':'#63ff78')
  if(q.mark&&['Cover','Attack'].includes(q.order))text(q.mark,'◎','#fff')
 }
 for(const s of g.fires)stroke(x,s.line,ally(s.i,me)?'#ffb337ae':'#ff3e20c2')
 for(const p of g.bombs)if(p.i===me&&p.sticky)text(p,'C4','#ffca62')
 for(let t of g.traps)if(t.i===me)text(t,'◆','#67f8ff')
 signalChart(g,me,x,text)
 for(let o of g.roofs){if(o.building)continue;if(o.crane){text(o,'C','#ffbc52');continue}if(o.tower){x.fillStyle='#ff9538';x.fillRect(o.rx-1.4,o.lz-1.4,2.8,2.8)}x.fillStyle='#ff9538';x.fillRect(o.lx-1.4,o.lz-1.4,2.8,2.8)}
 for(let t of g.traps)if(echoPing(t,me))text(t,'●','#ff5248')
 if(g.whistle.owner===-1&&dist(a,g.whistle)<46)text(g.whistle,'★','#ffcc33')
 text(g.caves[1],'Y','#ffba40')
 if(g.bear&&dist(g.bear,a)<45)text(g.bear,'B','#ffda8b')
 if(g.yeti?.hp)text(g.yeti,'Y','#ff6652')
 for(const s of g.barrages){
  x.beginPath();x.arc(s.x,s.z,footprint,0,Math.PI*2)
  x.fillStyle=ally(s.i,me)?'#ffad353d':'#ff352c65';x.fill()
  x.strokeStyle=ally(s.i,me)?'#ffba54':'#ff5248';x.lineWidth=1.4;x.stroke()
  for(const p of s.shots.slice(s.landed))x.fillRect(p.x-1.4,p.z-1.4,2.8,2.8)
 }
 for(const q of g.storms){
  x.beginPath();x.arc(q.x,q.z,radius,0,Math.PI*2);x.fillStyle='#73e7ff55';x.fill()
  x.strokeStyle=ally(q.i,me)?'#73f3ff':'#ff6434';x.lineWidth=1.6;x.stroke()
 }
 for(const b of g.players){
 if(b.i===me||b.off||b.dead)continue
 if(ally(b.i,me)){text(b,'◆','#52ffcb');continue}
 if(b.air||b.tank)text(b,b.air?'H':'T','#ff8043')
 if(!b.dead&&b.scan)text(b,'●','#ff5248')
 }
 echoes(g,a,x,wide,text)
 x.save();x.translate(a.x,a.z);x.rotate(a.yaw);x.beginPath();x.moveTo(0,-8);x.lineTo(5,5);x.lineTo(0,3);x.lineTo(-5,5);x.closePath();x.fillStyle='#5bf7ff';x.strokeStyle='#091826';x.lineWidth=1;x.stroke();x.fill();x.restore()
}
function hud(dt,now){
 let a=g.players[me],b=rival(g,a),k=equipped(a),w=arsenal[k],car=g.vehicles[a.ride],near=g.vehicles[nearest(g,a)]
 const blind=whiteout(g,a),hut=insideHut(g,a)
 const jam=!!(a.air&&car?.jam>g.time),inbound=a.air&&g.rockets.some(r=>r.target===me&&!r.decoy)
 const locking=a.air&&g.players.some(o=>!ally(o.i,me)&&o.lock&&o.lockTarget===me)
 if(aiming){
  if(blind||a.dead||aiming!=='patrol'&&aiming!=='drop'&&aiming!=='directive'&&(b.dead||b.shield)||g.win>=0||a.climb||a.hit>0||underFire(g,a))closeAim()
  else aimMap.tick(g.time)
 }
 if(blind&&wide)tactical()
 if(wide)slideMenu(g,a,true)
 $('hud').classList.toggle('blinded',blind);$('hud').classList.toggle('inTank',!!a.tank)
 if(blind&&now>=windAt){windAt=now+300;fx(1800,300,.54,.47,true)}
 const cave=g.caves.find(o=>Math.abs(a.x-o.x)<=o.w&&Math.abs(a.z-o.z)<=o.d+3&&a.y<6)
 $('zone').textContent=hut&&!wide?'Armory · '+hut.hp+' HP':cave&&!wide?(cave===g.caves[1]?'Yeti lair':cave.name):names[g.map]
 if(a.life!==life){life=a.life;inputs.clear();Object.assign(c,{yaw:me%2?Math.PI:0,pitch:0,low:false})}
 if(a.air&&!c.flying&&Math.abs(c.pitch)<.15)c.pitch=-.33;else if(!a.air&&c.flying)c.pitch=0
 // Ease a raised gaze down to the sightline as the player clears the lip.
 if(a.climb&&!a.climb.down&&c.pitch>-.115){
  const t=a.climb.elapsed/a.climb.duration
  if(t>.55)c.pitch+=(-.115-c.pitch)*Math.min(1,dt*12)
 }
 c.flying=a.air;c.precise=k===1;c.far=k===1&&a.superScope&&a.longZoom;if(a.knife)c.zoom=false
 for(let e of g.events)if(e.id>seen){
  seen=e.id;v.event(e,me)
  if(e.k==='sortie')notice(ally(me,e.i)?'Pilot inbound · 30s on station':'Enemy helicopter inbound · Equip launcher')
  if(e.k==='slash'&&e.i===me){fx(1300,92,.16,.2,true);if(e.hit){fx(172,37,.2,.35);if(e.rear)notice('Silent takedown')}}
  if(e.k==='alarm'&&ally(e.i,me)){fx(530,1840,.46,.24);notice('Wire tripped · Check the gold flare')}
  if(e.k==='rumble'&&dist(e,a)<170)fx(150,22,2,.41,true)
  if(e.k==='signal'&&ally(e.i,me))fx(450,1800,.4,.21)
  if(e.k==='fire'){
   if(e.gun===1){
    const own=e.i===me,volume=own?.56:Math.max(.03,.34-dist(a,e)/800)
    fx(89,28,.59,volume);fx(3400,380,.089,volume,true)
    const round=g;setTimeout(()=>{if(g===round&&playing)fx(810,86,.47,volume*.39,true)},138)
    if(own)setTimeout(()=>{if(g===round&&playing){fx(1350,480,.09,.16,true);fx(680,148,.12,.13)}},530)
   }
   let vol=e.i===me?.47:.19
   if(e.gun===7){fx(116,29,.58,vol*1.5);fx(4400,85,.44,vol,true)}
   fx(148,35,.22,vol);fx(6600,210,e.gun===1?.51:.21,vol,true)
  }
  if(e.k==='flares'&&dist(a,e)<90){fx(5100,155,.89,.39,true);fx(2200,120,.61,.16)}
  if(e.k==='collapse'&&dist(a,e)<95){fx(104,22,1.47,.56);fx(1450,70,1.18,.52,true);if(e.i===me)notice(e.house?'Watch house destroyed':'Armory destroyed')}
  if(e.k==='ice'&&e.i===me){$('marker').style.color='#83edff';marker=.18;fx(1820,760,.11,.13)}
  if(e.k==='slain'){notice('Yeti defeated');fx(144,34,.78,.28);fx(2150,100,.5,.21,true)}
  if(e.k==='blink'){
   if(e.i===me||Math.min(dist(a,e),Math.hypot(a.x-e.X,a.z-e.Z))<36){
    fx(320,1740,.21,.18);fx(3300,170,.42,.45,true)
   }
   if(e.i===me){
    $('hud').animate?.([{boxShadow:'inset 0 0 19vmin #4edfff'},{boxShadow:'inset 0 0 0 transparent'}],390)
    notice('Blink · '+Math.round(Math.hypot(e.x-e.X,e.z-e.Z))+' m')
   }
  }
  if(e.k==='drop'||e.k==='napalm'){
   const own=ally(e.i,me)
   notice(e.k==='drop'?(own?'Squad inbound · Tap Orders or press U':'Enemy paratroopers inbound'):(own?'Napalm inbound':'Enemy napalm inbound'))
   fx(520,980,.43,.16)
  }
  if(e.k==='squadFire'&&dist(e,a)<70)fx(1200,160,.16,.21,true)
  if(e.k==='trooper'&&!ally(e.i,me)){
   marker=.18;$('marker').style.color='#ffb64e'
   if(e.down)notice('Enemy trooper down')
  }
  if(e.k==='toss'&&dist(e,a)<20){fx(710,230,.24,.14,true);if(e.i===me&&e.sticky)notice('C4 thrown · Tap Detonate to trigger')}
  if(e.k==='barrage'){
   if(e.i===me)notice('Artillery inbound · 6 missiles')
   if(e.i===me||dist(e,a)<35){fx(830,410,.47,.22);fx(126,47,.52,.25,true)}
  }
  if(e.k==='storm'||e.k==='launch'){fx(340,80,.6,.3,true);fx(410,970,.34,.16)}
  if(e.k==='roar'&&dist(a,e)<70){fx(133,35,.82,.33);fx(490,110,.8,.4,true)}
  if(e.k==='whistle'){fx(1200,2300,.46,.18);fx(76,30,.76,.37);notice(ally(e.i,me)?'Yeti summoned':g.yeti?.target===me?'The Yeti is hunting you':'Enemy Yeti released')}
  if(e.k==='door'&&dist(e,a)<25){fx(340,60,.32,.25,true);fx(90,36,.28,.13)}
  if(e.k==='message'&&e.i===me)notice(e.text)
  if(e.k==='hit'&&e.source===me){
   marker=.22;damageTime=.61
   const precision=e.kind==='Headshot'
   $('damage').textContent=(precision?'Headshot · ':e.armoured?'Armour · ':'')+e.value
   $('damage').style.color=$('marker').style.color=precision?'#ffbe50':e.armoured?'#89eeff':'#fff'
   fx(e.armoured?2270:1400,650,.13,.14);fx(275,63,.17,.19)
  }else if(e.k==='hit'&&e.i===me){
   fx(460,55,.19,.37,true)
   if(arsenal.some(w=>w.name===e.kind)||e.kind==='Headshot'){
    bearingTime=.66;$('bearing').style.transform='translate(-50%,-50%) rotate('+(e.from-a.yaw)+'rad)'
   }
  }
  if(e.k==='down'&&e.source===me){marker=.42;$('marker').style.color='#ff6b41';fx(864,191,.32,.13)}
  if(e.k==='down'&&e.source===me)notice(a.streak===4?'Napalm ready · 4 streak':a.streak%3===0?'Blizzard strike ready':'Elimination  /  '+e.kind)
  if(['pulse','blast','burst'].includes(e.k)){
   let volume=.75/(1+dist(a,e)*.025)
   fx(170,29,.89,volume);fx(4700,130,.54,volume,true);fx(69,31,1.41,volume*.59)
   if(e.vehicle)notice(vehicleName[e.vehicle]+' destroyed · See map for return time')
   if(e.k==='pulse'&&e.i===me)notice(trapNames[e.type]+' triggered')}
 }
 if(gain){
  gain.gain.value=car&&sound&&!paused?.1:0
  if(car)engine.frequency.value=(a.air?47+Math.sin(now*.047)*9:a.tank?39:59)+Math.abs(car.speed)*2
 }
 marker=Math.max(0,marker-dt)
 $('marker').style.opacity=Math.min(1,marker*16)
 $('marker').style.scale=marker?String(1+Math.max(0,marker-.16)*1.42):'1'
 damageTime=Math.max(0,damageTime-dt);bearingTime=Math.max(0,bearingTime-dt)
 $('damage').style.opacity=Math.min(1,damageTime*6)
 $('damage').style.transform='translateY('+Math.round(damageTime*30-18)+'px)'
 $('bearing').style.opacity=Math.min(1,bearingTime*4)
 $('blood').style.opacity=a.hit*2.8+(a.hp<30?.25:0)
 const scoped=a.aim&&k===1&&!a.dead&&!a.knife
 $('scopeMask').hidden=!scoped
 $('glassLabel').textContent=(a.longZoom&&a.superScope?'POLAR 16×':a.build?.[1]&1?'RECON 8×':'LYNX 6×')+(a.thermal||a.ir?'  /  THERMAL':'  /  OPTICAL')
 $('power').hidden=!scoped||!a.superScope||blind
 $('power').textContent=(c.touch?'':'O  ')+(a.longZoom?(a.build?.[1]&1?'Zoom 8×':'Zoom 6×'):'Zoom 16×')
 $('blade').hidden=!!a.dead||a.mounted||!!a.climb||a.ride>=0||g.time<0||scoped
 $('blade').textContent=(c.touch?'':'9  ')+(a.knife?'Rifle':'Knife')
 $('blade').classList.toggle('live',a.knife)
 $('us').textContent=total(g,me);$('them').textContent=total(g,me+1)
 if(hold){
  const here=dist(zone,a)<=zone.r,angle=Math.atan2(-a.x,a.z)-a.yaw
  const direction=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8]
  $('objective').textContent='A  ·  '+(g.control===3?'Contested':g.control?(g.control===(1<<(me%2))?'Holding':'Enemy holding'):'Neutral')+(here?(a.ride>=0?' · Exit vehicle':''):'  '+direction+' '+Math.round(dist(zone,a))+' m')
  $('objective').classList.toggle('hostile',!!(g.control&(1<<((me+1)%2))))
 }
 $('count').textContent=g.win>=0?'':g.time<0?Math.ceil(-g.time):a.dead?'DEPLOY IN '+Math.ceil(a.dead):''
 $('hp').textContent=Math.ceil(a.hp)+' HP';$('line').firstElementChild.style.width=100*a.hp/maxHP+'%'
 $('posture').hidden=a.mounted||!c.touch||a.ride>=0||!!a.dead||!!a.climb||g.time<0
 if(a.ride>=0||a.climb||a.mounted){c.tilt=0;c.prone=false}
 if(a.climb||a.mounted)c.low=false
 if(c.touch)for(const [id,on] of [['leftPeek',c.lean<0],['rightPeek',c.lean>0],['prone',!!c.prone]])$(id).setAttribute('aria-pressed',String(on))
 const hall=hallAt(g,a),medic=g.squad.find(q=>!q.slot&&q.patient===me)
 $('condition').textContent=[a.knife?'Covert · Rear strike':a.superScope&&k===1?'Polar 16×':'',medic&&a.hp<maxHP?medic.healing?'Medic healing +14/s':'Medic '+Math.round(dist(medic,a))+' m':'',hall?'Floor '+(Math.round(a.y/4)+1)+' / '+hall.levels:'',g.time<0?'Descending · '+Math.ceil(10*-g.time)+' m':'',a.blend>=1?'Snow camo active':a.blend?'Snow camo '+Math.floor(a.blend*100)+'%':'',a.leap?'Jump':a.roof>=0?(g.roofs[a.roof].crane?'Crane platform':g.roofs[a.roof].tower?'Sniper tower':'Rooftop'):'',a.camo?'Camo':'',a.freeze?'Frozen':'',a.armour?'Armour':'',a.rush?'Rush':'',a.prone?'Prone':a.low?'Crouched':'',a.shield?'Shield':'',a.scan?'Tracked':'',a.slow?'Slowed':'',a.ir?'IR · 10s trail':''].filter(Boolean).join('  /  ')
 const wreck=g.vehicles.find(v=>v.respawn&&Math.hypot(v.ox-a.x,v.oz-a.z)<10)
 $('ride').textContent=car?vehicleName[car.type]+' · '+Math.ceil(car.hp)+'/'+car.max+' HP · '+Math.round(Math.abs(car.speed)*3.6)+' km/h · '+Math.round((car.yaw*180/Math.PI%360+360)%360)+'°'+(a.air?' · '+Math.round(a.y-floor(a.x,a.z,g.map))+' m':''):wreck?vehicleName[wreck.type]+' returns in '+Math.ceil(wreck.respawn)+'s':''
 $('optic').hidden=!a.tank||c.third&&!c.zoom
 if(a.tank){
  $('sightMode').textContent='BOREAL 90   /   '+(a.aim?'3×':'1×')+'   /   '+String(Math.round((a.yaw*180/Math.PI%360+360)%360)).padStart(3,'0')+'°'
  $('breech').textContent=a.reload?'RELOADING':a.cd?'CYCLING':'READY'
 }
 const canJump=!a.mounted&&a.ride<0&&!a.dead&&!a.climb&&!a.leap&&g.time>=0
 const vault=canJump&&exitVector(g,a,c)
 $('jump').hidden=!canJump||(!c.touch&&!vault)
 $('jump').textContent=(c.touch?'':'Space · ')+(vault?a.roof>=0?'Jump down':'Vault out':'Jump')
 signalHUD(g,a,c,blind)
 let interact=action(g,a),ir=!!(a.ir||scoped&&a.thermal)&&!a.dead&&!blind
 $('world').classList.toggle('thermal',ir);$('hud').classList.toggle('thermal',ir)
 let countdown=t=>t?' '+Math.ceil(t)+'s':''
 $('skill').hidden=!!a.mounted
 $('skill').disabled=a.air&&!car.flares
 $('skill').classList.toggle('pilot',a.air)
 $('hud').classList.toggle('braced',!!a.mounted)
 $('skill').classList.toggle('inbound',!!inbound&&!!car?.flares)
 $('skill').textContent=(c.touch?'':'B  ')+(a.air?(car.flares?'Flares × 1':jam?'Flares active':'Flares spent'):specials[a.classId??a.gun]+((a.classId??a.gun)===1?'':countdown(a.cool)))
 $('mount').hidden=!a.cannon||a.ride>=0||a.dead||!!a.climb||g.time<0
 $('mount').textContent=(c.touch?'':'Y  ')+(a.mounted?'Pack cannon':'Mount cannon')
 $('infra').textContent=(c.touch?'':'I  ')+(scoped?(a.thermal?'Optical':'Thermal'):'IR'+countdown(a.ir||a.irCool))
 $('infra').classList.toggle('live',ir);$('skill').classList.toggle('live',!!(a.rush||a.camo||a.armour||a.climb))
 const jump=Math.ceil((a.blinkAt||0)-g.time)
 $('blink').hidden=a.mounted||a.ride>=0||!!a.climb||a.dead||g.time<0
 $('blink').disabled=jump>0
 $('blink').textContent=(c.touch?'':'J  ')+'Blink'+(jump>0?' '+jump+'s':'')
 $('call').hidden=g.whistle.owner!==me;$('call').textContent=c.touch?'Whistle':'H  Whistle'
 let nearWhistle=g.whistle.owner===-1&&dist(a,g.whistle)<46
 const y=g.yeti
 $('hunt').hidden=!y&&!nearWhistle
 $('hunt').style.setProperty('--life',y?y.hp/1.2+'%':'0%')
 $('hunt').textContent=y?(!y.hp?'Yeti defeated':(y.wake?g.caves[1].name:ally(y.owner,me)?'Your Yeti':y.swing?'Dodge now':'Yeti')+' · '+y.hp+' HP · '+Math.round(dist(a,y))+' m · '+Math.ceil(y.life)+'s'):nearWhistle?'★ Secret whistle · '+Math.round(dist(a,g.whistle))+' m':''
 $('run').textContent=a.napalm?'NAPALM READY':a.streak===3?'NAPALM 3 / 4':a.strike?'STRIKE READY':'STREAK '+a.streak%3+' / 3'
 const readyDrop=Math.ceil(g.dropAt[me]-g.time),friends=g.squad.filter(q=>ally(q.i,me))
 $('reinforce').hidden=blind||a.dead||!!a.climb||g.time<0||!Number.isFinite(readyDrop)
 $('reinforce').disabled=!friends.length&&readyDrop>0
 $('reinforce').textContent=(c.touch?'':'U  ')+(friends.length?'Orders · '+friends[0].order+' '+friends.length:readyDrop>0?'Squad '+readyDrop+'s':'Reinforce')
 $('napalm').hidden=blind||!a.napalm||a.dead
 $('napalm').textContent=(c.touch?'':'N  ')+'Napalm'
 const pilot=g.players.find(o=>!ally(o.i,me)&&o.air)||g.vehicles.find(v=>v.patrol&&!ally(v.patrol.i,me))
 const chopper=homeHeli(g,me),mission=chopper?.patrol,waitPilot=Math.ceil((chopper?.nextPatrol||0)-g.time)
 const airButton=$('patrol')
 airButton.hidden=blind||!!a.dead||!!a.climb||g.time<0||!chopper||a.air
 airButton.disabled=!!mission||chopper.driver>=0||!!chopper.respawn||waitPilot>0
 airButton.textContent=mission?(!mission.until?'Pilot inbound':mission.until<=g.time?'Returning':'Pilot '+Math.ceil(mission.until-g.time)+'s'):chopper.driver>=0?'Heli in use':chopper.respawn?'Heli '+Math.ceil(chopper.respawn)+'s':waitPilot>0?'Pilot '+waitPilot+'s':(c.touch?'':'0  ')+'Air support'
 $('launch').hidden=a.mounted||a.ride>=0||a.dead||(!pilot&&!a.launcher)
 $('launch').textContent=(c.touch?'':'5  ')+(a.launcher?'Primary':'Launcher')
 $('blizzard').hidden=blind||!a.strike||a.dead
 $('blizzard').textContent=(c.touch?'':'V  ')+'Blizzard'
 const cooldown=Math.ceil(g.reloadAt[me]-g.time),battery=$('artillery')
 battery.hidden=blind||a.dead||g.time<0||!!a.climb||!Number.isFinite(cooldown)
 battery.disabled=cooldown>0
 battery.textContent=(c.touch?'':'X  ')+'Artillery'+(cooldown>0?' '+cooldown+'s':'')
 const planted=g.bombs.find(p=>p.i===me&&p.sticky),mounted=g.vehicles[planted?.mount]
 const unavailable=blind||a.dead||!!a.climb||g.time<0||a.frags==null
 $('frag').hidden=unavailable||a.ride>=0
 $('frag').disabled=!a.frags||g.time<a.throwAt||!!a.shield||!!a.freeze
 $('frag').textContent=(c.touch?'':'6  ')+'Grenade × '+a.frags
 $('plastic').hidden=unavailable||a.ride>=0&&!planted
 $('plastic').disabled=planted?g.time<planted.at||!!mounted&&a.ride===planted.mount:!a.charges||g.time<a.throwAt||!!a.shield||!!a.freeze
 $('plastic').classList.toggle('armed',!!planted)
 $('plastic').textContent=(c.touch?'':'7  ')+(planted?(mounted&&a.ride===planted.mount?'Exit to trigger':g.time<planted.at?'Arming…':'Detonate'+(mounted?' · '+(mounted.type==='heli'?'Heli':mounted.type==='tank'?'Tank':'Sled'):'')):'C4 × '+a.charges)
 const threat=g.bombs.find(p=>!ally(p.i,me)&&(p.sticky?p.mount>=0&&p.mount===a.ride:Math.hypot(dist(p,a),p.y-a.y)<7))
 const barrage=underFire(g,a),outgoing=g.barrages.find(s=>s.i===me)
 let alert='',danger=false
 const shelter=hut||hall||[...g.halls,...g.huts].find(h=>h.hp&&Math.abs(h.x-a.x)<h.w&&Math.abs(h.z-a.z)<h.d&&!a.air)
 const fire=g.fires.find(s=>!ally(s.i,me)&&insideFire(s,a))
 const incoming=g.storms.find(s=>!ally(s.i,me)&&dist(a,s)<radius)||g.storms.find(s=>!ally(s.i,me))
 if(blind){
  danger=true;alert='Move to escape · '+Math.max(0,4+incoming.timer).toFixed(1)+'s'
 }else if(inbound||locking||jam){
  danger=!jam
  if(inbound&&now>=alarmAt){alarmAt=now+290;fx(1480,780,.21,.3)}
  alert=jam?'Lock broken · '+Math.ceil(car.jam-g.time)+'s':(inbound?'Missile inbound':'Enemy locking on')+' · '+(car.flares?(c.touch?'Tap Flares':'B for flares'):'Break sight or land')
 }else if(warning(g,a)){
  alert=warning(g,a);danger=!alert.startsWith('Deep')
 }else if(threat){
  danger=true;alert=threat.sticky?'Enemy C4 attached · Exit now':'Grenade · Move! '+Math.max(0,threat.at-g.time).toFixed(1)+'s'
 }else if(fire&&!sheltered(g,a)&&!a.air){
  danger=true;alert='Napalm · Move off the line · '+(fire.start>g.time?(fire.start-g.time).toFixed(1)+'s':Math.ceil(fire.end-g.time)+'s left')
 }else if(shelter&&shelter.hp<shelter.maxHP){
  danger=true;alert='Evacuate · '+Math.ceil(100*shelter.hp/shelter.maxHP)+'% structure'+(barrage?' · Artillery':'')
 }else if(barrage){
  danger=(!!shelter||!sheltered(g,a))&&!a.shield&&!a.air
  const eta=barrage.shots[0].at-g.time
  if(danger&&now>=alarmAt){alarmAt=now+460;fx(1260,610,.3,.33);fx(840,410,.32,.17)}
  alert='⚠ ARTILLERY · '+(danger?'Move '+Math.ceil(footprint-dist(a,barrage))+' m':'In cover')+' · '+(eta>0?eta.toFixed(1)+'s':(6-barrage.landed)+' left')
 }else if(incoming){
  danger=dist(incoming,a)<radius&&!sheltered(g,a)
  alert='Blizzard · '+(danger?'Move '+Math.ceil(radius-dist(incoming,a))+' m to escape':'Clear')+(incoming.timer>0?' · '+incoming.timer.toFixed(1)+'s':'')
 }else if(a.launcher){
  alert=!pilot?'No airborne target':a.reload?'Reloading launcher':a.lock===1?'Locked · Fire':a.lock?'Hold fire · '+Math.floor(a.lock*100)+'%':'Aim at heli · Hold fire'
 }else if(g.bear&&dist(g.bear,a)<19&&g.bear.leave>g.time&&a.ride<0){
  danger=g.bear.target===me
  alert='Polar bear · '+Math.ceil(dist(g.bear,a))+' m · '+(danger&&g.bear.swipe?'Dodge!':'Shoot to scare away')
 }else if(outgoing)alert='Artillery · '+outgoing.landed+' / 6 impacts'
 else if(g.storms.length)alert='Blizzard · '+(g.storms[0].timer>0?g.storms[0].timer.toFixed(1)+'s':'Impact')
 $('warning').hidden=!alert||a.dead;$('warning').textContent=alert;$('warning').classList.toggle('danger',danger)
 const ready=(interact.roof>=0||interact.door>=0||!!interact.pickup)&&g.time>=0&&!a.dead&&!blind
 const climbButton=$('ascend')
 climbButton.hidden=!ready||a.aim
 if(ready)climbButton.textContent=(interact.roof>=0?a.roof>=0?'↓  ':'↑  ':'')+interact.label+(c.touch?'':'  ·  E')
 $('use').classList.toggle('ready',ready)
 $('hint').textContent=ready||a.dead?'':a.climb?interact.label:a.reload?'RELOADING':interact.label?(c.touch?'Use · ':'E · ')+interact.label:k===1&&!c.touch?(a.aim?'I thermal'+(a.superScope?' · O change zoom':''):'Z or hold right click to scope'):g.time<1&&!a.aim&&!c.touch?'K view · L prone · E use · P manual':''

 $('ammo').textContent=a.knife?'Knife  /  Covert':w.name+'  /  '+a.clips[k]+' · '+capacity(a,k,w)
 $('order').hidden=a.tank||a.mounted||a.air
 $('order').textContent=(c.touch?'':'Q  ')+trapNames[a.trap]+(a.trap===5?'':(' × '+a.kit))
 $('deviceHint').textContent=a.air?(car.flares?'COUNTERMEASURES · 1':'COUNTERMEASURES · 0'):a.mounted?(a.cd>.35?'BRACING…':'MOUNTED · PACK TO MOVE'):a.tank?'BOREAL 90 · MAIN GUN':['58 DMG + SLOW · 3.6 M','REVEAL · 9 M / 9 S','FREEZE · 3 S','FALSE RADAR PING','RIG CLOSED DOOR','AIM TO MARK · 12 S'][a.trap]
 if(link)updateMeters(ac,link,now)
 if(c.touch){for(let [id,val] of [['scope',a.aim],['dash',c.dash],['duck',a.low]])$(id).setAttribute('aria-pressed',String(val));$('use').textContent=car?'Exit':interact.pickup?'Take':interact.door>=0?'Door':ready?(a.roof>=0?'Down':'Climb'):near?'Ride':'Use'}
 if(!blind&&now-radarTime>80){chart(a,b);radarTime=now}
}
function frame(now){
 requestAnimationFrame(frame)
 if(!playing)return
 let dt=clamp((now-last)/1000,0,.1);last=now
 if(solo&&paused){if(gain)gain.gain.value=0;return}
 if(!solo){
  if(!link.connected)return
  const silence=now-latest
  if(me&&silence>3000&&!stalled&&g.win<0)connectionStatus('Waiting for the host…')
  if(!link.modern&&silence>25000){link.reset();return}
  if(!me&&stalled)return
 }
 let local=inputs.read()
 if(me){
  if(now>sendAt&&!link.busy){link.send({type:'input',round,c:local});inputs.spend();sendAt=now+33}
  if(stalled)return
 }else{
  lag+=dt
  peers[0]=local
  for(let i=1;i<peers.length;i++)if(now-received[i]>550)peers[i]={yaw:g.players[i].yaw,pitch:g.players[i].pitch}
  while(lag>=1/60&&g.win<0){
   if(solo)peers[1]=bot(g)
   step(g,1/60,peers);lag-=1/60
   inputs.spend();if(link)for(let i=1;i<peers.length;i++)for(let k of taps)peers[i][k]=false
  }
  if(link&&!g.ending&&(g.win>=0||now>sendAt&&!link.busy)){
   if(link.send({type:'state',round,...snapshot()}))lastEvent=g.id
   sendAt=now+(guns.length>2?66:45)
  }
 }
 hud(dt,now);v.draw(g,me,c,dt)
 if(g.win>=0&&(g.ending=(g.ending||0)+dt)>1.48)finish()
}
requestAnimationFrame(frame)
