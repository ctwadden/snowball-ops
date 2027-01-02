import {picture} from './art.js'
import {Captain,ordersFor} from './vale.js'
import {Prologue,prologueUI} from './prologue.js'
import {guideRequested} from './guide.js'
import {dispatch,vignette,trailer,defend} from './transmission.js'
import {rack} from './battery.js'
import {downloadInvite} from './invite.js'
import {opening,visit,perspective,issue,joinDuty,advance,ensure} from './front.js'
import {match,position,arena,enemySeat,roomUrl,readInvite,matchStep,options} from './party.js'
import {commandPage,partyPage,matchPage} from './command.js'
import {lanGame} from './link.js'
import {available,startStrike,practice,abortStrike} from './strike.js'
import {newSiege,joinSiege,siegeStep,choose} from './siege.js'
import {siegePage,draftPage,fallenPage,recordRun} from './siegepages.js'
import {fresh,restore,snapshot,addPilot,command,context,purchase,raid,worlds,dock} from './campaign.js'
import {tick} from './sim.js'
import {Display} from './render.js'
import {Link,controlPacket} from './link.js'
import {page} from './menus.js'
import {hud} from './hud.js'
import {FlightSound} from './audio.js'
import {bind} from './input.js'
const el=id=>document.getElementById(id)
const slot='riftborne.frontier.v2',prefs='riftborne.prefs.v1'
let settings={music:.55,chase:false,device:0,mouseMode:0,radio:1,volume:.8,swipe:false,quality:1,motion:!matchMedia('(prefers-reduced-motion: reduce)').matches,invert:false,sensitivity:1}
let save=null,s=null,display=null,view='home',selected=1,tab=0,mode='coop',size=4,local=false,seed='',noticeTimer,prev='',paused=false,guestPause=false
let tuneAt=0,last=0,sendAt=0,checkpoint=0,inputs={},lastInput={},previousState
const invitation=readInvite(location.search)||readInvite(document.querySelector?.('meta[name=squad]')?.content||'')
let reel=null,previewAt=0
let arenaWorld=0,logged=null
let guideTab=0,panel=0,kit=2,uiAt=0,remote=false
const current=()=>perspective(s,net.id)
const inviteURL=()=>remote&&lanGame()?'':roomUrl(location.href,net.code,net.mode,local)
const finished=()=>s?.colony?.phase==='done'||s?.match?.winner>=0||s?.siege?.phase==='done'
try{
 const stored=localStorage.getItem(slot)||localStorage.getItem('riftborne.helix.v1');if(stored)save=restore(stored)
 const opts=JSON.parse(localStorage.getItem(prefs));if(opts)Object.assign(settings,opts)
}catch{notify('Save data unavailable. Export a backup from Settings.')}
const net=new Link(()=>{if(view==='room')render()},receive,id=>{
 if(net.side==='guest'){if(s){s=null;playing(false);show('room')}}
 else if(s){s.pilots=s.pilots.filter(p=>p.id!==id);delete inputs[id];notify('Pilot '+(id+1)+' left the squad')}
})
const myPilot=()=>s?.pilots.find(p=>p.id===net.id)||s?.pilots[0]
const live=()=>s&&!view&&!guestPause
const sound=new FlightSound(settings)
const captain=new Captain(sound)
captain.preload()
let film=null
const input=bind(el('game'),settings,act,live,current)
for(const n of ['pointerdown','touchend','keydown','click'])document.addEventListener(n,()=>{if(sound.unlock())captain.unlock()},{capture:true,passive:true})
function storePrefs(){try{localStorage.setItem(prefs,JSON.stringify(settings))}catch{}}

function notify(msg){
 clearTimeout(noticeTimer);el('toast').textContent=msg;el('toast').style.opacity=1
 noticeTimer=setTimeout(()=>el('toast').style.opacity=0,3200)
}
function saveGame(loud=false){
 if(s?.training||s?.drill){if(loud)notify(s.training?'Quick Strike records your best time separately':'Quick battles leave your campaign save unchanged');return}
 if(!s||net.side==='guest')return
 if(s.pilots[0].dead&&s.phase==='orbit'&&!s.hulls[s.ship])return
 try{save=snapshot(s);localStorage.setItem(slot,JSON.stringify(save));if(loud)notify('Campaign saved on this device')}
 catch{notify('Browser storage unavailable. Export your save in Settings.')}
}
function render(){
 const old=el('ui').querySelector?.('.panel'),scroll=old?.scrollTop||0
 const options={s,p:myPilot(),canRepeat:view==='pause'&&settings.radio&&ordersFor(s,myPilot()).length>0,save,settings,net,touch:input.touch,guideTab,prev,selected,tab,size,mode,local,seed,url:inviteURL(),lan:lanGame(),remote}
 el('ui').innerHTML=view==='cinema'?prologueUI():view==='siege'?siegePage(arenaWorld,settings,input.touch):view==='draft'&&s?.siege?draftPage(s,myPilot(),net.side!=='solo',input.touch):view==='fallen'&&s?.siege?fallenPage(s,myPilot(),settings,net):view==='signal'?dispatch(s,myPilot(),input.touch):['multi','room','invited'].includes(view)?partyPage(view,options):view==='front'&&s?.colony?commandPage(s,myPilot(),panel,kit,net.side!=='solo'):view==='scored'&&s?.match?matchPage(s,net):page(view,options)
 const node=el('ui').querySelector?.('.panel')
 if(['signal','front','victory'].includes(view)){
  const anchor=el('ui').querySelector?.(view==='signal'?'.transcript h1':'header')
  anchor?.insertAdjacentHTML('afterend','<div id="valePanel" role="status" hidden></div>')
  captain.reattach()
 }
 if(node&&scroll&&view==='front')node.scrollTop=scroll
 el('hud').hidden=!s||!!view
}
function show(next){
 if(view!==next){prev=view;captain.stop()}
 if(next!=='signal')reel=null
 view=next;input.clear();if(view){
  sound.quiet()
  if(s&&net.side!=='guest'){delete s.pilots[0].tapUntil;delete s.pilots[0].tapTool}
 }
 if(view)input.menu()
 if(s&&net.side!=='guest')paused=!!view&&!(['front','draft'].includes(view)&&net.side==='host'&&!finished())
 render()
}
function playing(active){
 captain.reset();sound.reset();sound.quiet();document.body.classList.toggle('playing',active)
 if(!active){display?.reset();guestPause=false;paused=false;inputs={};previousState=null}
}
function boot(){
 if(display)return true
 try{display=new Display(el('game'),settings);return true}
 catch(e){console.error(e);notify('WebGL 2 is required. Open in Chrome or Safari with graphics acceleration.');return false}
}
function arrive(id){
 if(s.siege){joinSiege(s,id);return}
 addPilot(s,id,enemySeat(net.mode,id))
 const p=s.pilots.at(-1)
 if(s.colony)joinDuty(s,p)
 if(s.match)position(s,p)
}
function start(state){
 if(!boot())return
 s=state;ensure(s);input.sync();previousState=null;checkpoint=0;inputs={};lastInput={};guestPause=false
 if(net.side==='host')for(let c of net.connections.values())arrive(c.id)
 playing(true);panel=0
 if(s.colony){for(const p of s.pilots){p.shells??=3;p.loading??=0}}
 // A reload can land between winning and reading the ending. Show it once.
 show(s.won&&!s.finale?'victory':opening(s)?'signal':s.colony?'front':'');saveGame();if(!view)input.lock()
}
function quit(){
 saveGame();net.close();s=null;playing(false);show('home')
}
function receive(id,m){
 if(net.side==='host'&&s){
  if(m.kind==='connect'){arrive(id);notify('Pilot '+(id+1)+' joined')}
  if(m.kind==='front'&&!paused&&s.colony&&typeof m.action==='string'){
   if(issue(s,id,m.action)&&view==='front')render()
   return
  }
  if(m.kind==='card'&&!paused&&s.siege&&Number.isInteger(m.index)){choose(s,id,m.index);return}
  if(m.kind==='input'){
   const k=controlPacket(m.input||{}),old=inputs[id]||{}
   k.dx=Math.max(-2,Math.min(2,k.dx+(old.dx||0)));k.dy=Math.max(-2,Math.min(2,k.dy+(old.dy||0)));k.tap=k.tap||old.tap;k.flip=k.flip||old.flip
   k.pulse=k.pulse||old.pulse;k.dash=k.dash||old.dash;k.over=k.over||old.over
   k.missile=k.missile||old.missile;k.torpedo=k.torpedo||old.torpedo
   k.designate=k.designate??old.designate
   k.preset=k.preset??old.preset;k.nudge=Math.min(1,Math.max(-1,k.nudge+(old.nudge||0)))
   if(k.gun===-1&&old.gun!==undefined)k.gun=old.gun
   inputs[id]=k;lastInput[id]=performance.now()
  }
  if(!s.match&&!s.colony&&m.kind==='raid'&&s.pilots.some(p=>p.id===id&&p.evil)&&Number.isInteger(m.world)&&worlds[m.world]&&!paused)raid(s,m.world)
 }else if(net.side==='guest'&&m.kind==='frame'&&m.state?.pilots?.some(p=>p.id===net.id)){
  if(!s){if(!boot())return;playing(true);view='';render();notify(m.state.siege?'Rift Siege · Survive together':m.state.match?(net.id%2?'Veyr team · First to five':'Haven team · First to five'):net.mode==='rivals'&&net.id%2?'Veyr pilot  ·  Open the chart to order a raid':'Haven squad  ·  Your flight leader controls travel')}
  const prior=s
  s=m.state
  if(view==='front'&&!s.colony||['scored','fallen'].includes(view)&&!finished())show('')
  if(s.colony?.phase==='done'&&prior?.colony?.phase!=='done')show('front')
  if(!prior?.colony&&s.colony){panel=3;show('front')}
  if(prior&&!prior.won&&s.won)show('victory')
  if(s.colony?.phase==='raid'&&prior?.colony?.phase!=='raid'&&view==='front')show('')
  if(guestPause!==m.paused){guestPause=m.paused;input.clear();sound.quiet()}
  if(view==='room')show('')
  el('hud').hidden=!!view
  if(guestPause&&!view&&!s.siege?.over)el('toast').textContent='Flight leader paused the squad'
  if(guestPause&&!view&&!s.siege?.over)el('toast').style.opacity=1
  if(!guestPause&&el('toast').textContent==='Flight leader paused the squad')el('toast').style.opacity=0
 }
}
function resume(){if(s?.report)delete s.report;if(view==='victory'&&s&&net.side!=='guest'){s.finale=true;saveGame()};show('');input.lock()}
function launchRoom(){
 if(net.side!=='host'||!net.online)return
 if(enemySeat(net.mode,1)&&!net.connections.size)return notify('Wait for a friend to join.')
 if(net.mode==='siege'){siege(arenaWorld);return}
 if(arena(net.mode)){
  start(match(net.mode,net.mode==='duel'?3:0));return
 }
 if(net.mode==='coop'){
  const a=fresh();a.drill=true;a.guns=[0,1,2,3];a.rack=true;a.barrier=true;a.gunner=true
  visit(a);start(a);return
 }
 const a=save?restore(JSON.stringify(save)):fresh()
 if(net.mode==='rivals'&&a.colony)return notify('Go to the hangar in solo first, or choose a versus round.')
 if(net.mode==='campaign'&&!save)visit(a)
 start(a)
}
function siege(world){arenaWorld=world;start(newSiege(world,Math.floor(Math.random()*4294967295)+1));notify(input.touch?'Dash to dodge. Fill the meter for Overdrive.':'Shift to dash. V for Overdrive.')}
// Siege screens follow the simulation, so the host and every guest see the same moment.
function siegeViews(){
 const g=s.siege,p=myPilot()
 if(g.phase==='done'){
  if(logged!==g.over.score+'/'+g.over.seconds){logged=g.over.score+'/'+g.over.seconds;recordRun(settings,s);storePrefs()}
  if(view!=='fallen')show('fallen');return
 }
 logged=null
 if(g.phase==='draft'&&!p.picked){if(!view)show('draft')}
 else if(view==='draft'||view==='fallen')show('')
}
function pickCard(n){
 if(view!=='draft'||!s?.siege)return
 if(net.side==='guest'){net.broadcast({kind:'card',index:n});return}
 if(choose(s,0,n)){sound.click();sound.score?.stinger('levelup');resume()}
}
function copyInvite(action){
 const link=action==='copy'?net.code:inviteURL()
 if(!link){if(net.peer&&downloadInvite(net))notify('Send the downloaded HTML file to your friend.');else notify('Share room code  '+net.code);return}
 if(action==='share'&&navigator.share){navigator.share({title:'Riftborne',text:'Join my squad',url:link}).catch(()=>{});return}
 const manual=()=>{
  const node=el('inviteUrl')
  if(node&&action!=='copy'){node.focus();node.select();node.setSelectionRange(0,link.length);try{if(document.execCommand?.('copy')){notify('Invite link copied');return}}catch{}notify('Link selected. Choose Copy to share.')}
  else if(typeof prompt==='function')prompt('Copy to share',link)
 }
 if(!navigator.clipboard?.writeText){manual();return}
 navigator.clipboard.writeText(link).then(()=>notify(action==='copy'?'Room code copied':'Invite link copied'),manual)
}
function openFilm(deploy){
 if(s||!boot())return
 playing(true);show('cinema')
 film=new Prologue(deploy,captain)
}
function endFilm(){
 const deploy=film.deploy
 captain.stop();film=null
 if(deploy){const a=fresh();visit(a);start(a)}
 else{playing(false);show('home')}
}
function act(action){
 if(film){
  if(action==='filmEnd'||action==='escape')endFilm()
  else if(action==='filmPause')film.pause(!film.paused)
  else if(action==='filmMute'){
   if(settings.volume){settings.previousVolume=settings.volume;settings.volume=0}
   else settings.volume=settings.previousVolume||.8
   sound.level();storePrefs();captain.unlock();film.sync()
  }
  return
 }
 let n=Number(action.split('-')[1]),p=myPilot(),guest=net.side==='guest'
 if(finished()&&action==='escape')return
 if(action.startsWith('card-')){pickCard(n);return}
 if(action.startsWith('arena-')){arenaWorld=n;render();return}
 if(action==='siegestart'){siege(arenaWorld);return}
 if(action==='siegeagain'){if(net.side==='host')launchRoom();else siege(s.world);return}
 if(action==='over'){if(live())input.overdrive();return}
 if(view==='draft'&&action==='escape'){show('pause');return}
 if(view==='signal'&&action==='escape')action='explore'
 if(action.startsWith('equip-')&&s?.colony&&rack(s).includes(n)){
  if(guest)net.broadcast({kind:'front',action:action})
  else{issue(s,0,action);saveGame()}
  if(view==='signal')render()
  else if(view)resume()
  return
 }
 if(view==='signal'&&(action==='prepare'||action==='defend')){
  if(guest)return
  if(!defend(s,action==='prepare'))return
  saveGame()
  if(action==='prepare'){panel=2;kit=4;show('front')}else resume()
  return
 }
 if(action==='explore'&&s?.colony){panel=0;show('front');return}
 if(action==='training-haven'){
  const a=fresh();a.drill=true;visit(a);start(a);return
 }
 if(action==='escape'){
  if(view==='home')return
  if(view==='room')action='leaveroom'
  else if(view)action='back'
  else action='pause'
 }
 if(action==='mission-guide'){
  guideTab=s?.match?2:s&&!s.colony?1:0
  show('guide');return
 }
 if(view==='guide'&&action.startsWith('chapter-')&&[0,1,2].includes(n)){
  guideTab=n;render()
  el('ui').querySelector('[aria-pressed="true"]')?.focus({preventScroll:true})
  return
 }
 if(action.startsWith('panel-')){panel=n;render();return}
 if(action.startsWith('kit-')){kit=n;render();return}
 if((s?.match||s?.siege)&&action==='front')return
 if(action==='front'||s?.colony&&(action==='map'||action==='shop')){
  if(!s)return
  if(!s.colony){if(guest||net.side==='host'&&net.mode==='rivals'||!visit(s)){notify('Command opens on allied ground in co-op.');return}saveGame()}
  panel=0;show('front');return
 }
 if((s?.match||s?.siege)&&['map','shop','use','fly','land','orbit','exit','front'].includes(action))return
 if(s?.colony&&['use','fly','land','orbit','exit'].includes(action)){
  if(action==='use')action='do-interact'
  else if(action==='fly'&&s.colony.phase==='prepare'&&!guest)action='do-attack'
  else return
 }
 if(action.startsWith('do-')&&s?.colony){
  const cmd=action.slice(3)
  if(cmd.startsWith('role-')&&Number(cmd.slice(5))!==p.duty&&(p.dead||s.colony.phase==='raid'&&p.changeAt>s.time)){notify(p.dead?'Wait for recovery to switch role':'Wait '+Math.ceil(p.changeAt-s.time)+'s to change role');return}
  if(guest)net.broadcast({kind:'front',action:cmd})
  else{
   if(!issue(s,0,cmd)){notify(cmd==='strike'?'Face a red target to call the strike.':'Unavailable. Check your role, supplies or distance.');return}
   saveGame()
  }
  if(cmd.startsWith('muster'))panel=2
  if(cmd==='return')panel=0
  if(!s.colony||cmd==='attack'||cmd.startsWith('role-')||cmd==='interact'&&!live()){resume();return}
  if(view)render()
  return
 }
 switch(action){
  case 'frontstart':openFilm(true);break
  case 'prologue':openFilm(false);break
  case 'rematch':launchRoom();break
  case 'share':copyInvite(action);break
  case 'package':notify(downloadInvite(net)?'Send the downloaded HTML file to your friend.':'Use Copy code and share the game file.');break
  case 'brief':
   if(!s||!guest&&available(s))show('brief')
   break
  case 'practice':
   if(!s||s.training)start(practice())
   break
  case 'contract':
   if(s&&!guest&&startStrike(s)){saveGame();resume()}
   break
  case 'abort':
   if(s?.operation&&!guest&&!s.training){abortStrike(s);saveGame();resume()}
   break
  case 'cockpitview':case 'chaseview':
   settings.chase=action==='chaseview';storePrefs();render();break
  case 'camera':
   if(live()&&['air','orbit'].includes(current().phase)){
    settings.chase=!settings.chase;storePrefs()
   }
   break
  case 'back':
   if(view==='guide'&&s){show(prev==='signal'?'signal':'pause');break}
   if(view==='debrief'){if(s.training)quit();else resume();break}
   if(view==='brief'&&s){show(prev==='map'?'map':'pause');break}
   if(view==='reset'){show('prefs');break}
   if(s&&prev==='pause'&&view!=='pause'){show('pause');break}
   if(s)resume();else show('home');break
  case 'new':show('intro');break
  case 'cockpit':{const next=fresh();next.phase='seated';start(next);break}
  case 'sound':
   if(settings.volume){settings.previousVolume=settings.volume;settings.volume=0}
   else settings.volume=settings.previousVolume||.8
   sound.level();storePrefs();if(view)render()
   if(settings.volume){captain.unlock();sound.click()}
   notify(settings.volume?'Sound on':'Sound muted')
   break
  case 'test':
   if(!sound.unlock()){notify('Audio unavailable. Open in Safari or Chrome.');break}
   if(!settings.volume){settings.volume=.8;storePrefs();sound.level();render()}
   sound.laser(0,true);break
  case 'about':if(live())input.reverseView();break
  case 'cruise':
   if(['air','orbit'].includes(current()?.phase))input.setCombatSpeed()
   break
  case 'start':start(fresh());break
  case 'continue':if(save)start(restore(JSON.stringify(save)));break
  case 'quit':quit();break
  case 'repeat-orders':
   if(view==='pause'&&s){captain.reset();resume()}break
  case 'resume':if(s)resume();break
  case 'pause':if(s)show('pause');break
  case 'siege':show('siege');break
  case 'prefs':case 'help':case 'log':case 'multi':case 'reset':show(action);break
  case 'full':
   try{if(document.fullscreenElement)document.exitFullscreen();else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>notify('Use your browser’s fullscreen control.'));else notify('Use your browser’s fullscreen control.')}catch{notify('Fullscreen unavailable.')}break
  case 'save':if(!guest)saveGame(true);else notify('The host saves this campaign.');break
  case 'export':{
   if(s&&!guest)saveGame()
   if(!save)return
   let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(save)],{type:'application/json'}))
   link.download='Riftborne-'+worlds[save.world][0]+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000);break
  }
  case 'import':el('file').click();break
  case 'host':case 'join':{
   let val=(el('room')?.value||seed||'').toUpperCase().trim()
   if(action==='join'&&!/^[A-Z2-9]{6}$/.test(val))return notify('Enter a six-character room code.')
   seed=val;show('room')
   try{net.open(action==='host',val,size,mode,local,remote)}catch(e){net.fail('Unable to open a room on this browser.')}
   break
  }
  case 'begin':launchRoom();break
  case 'leaveroom':net.close();show('multi');break
  case 'copy':case 'invite':copyInvite(action);break
  case 'map':
   if(!s)return
   if(s.operation){show('pause');break}
   selected=s.raid?.world??(p.evil?s.owners.findIndex(Boolean):s.owners.findIndex((o,i)=>!o&&s.world!==i))
   if(selected<0)selected=s.world;show('map');break
  case 'jump':
   if(!guest&&command(s,'travel',selected)){saveGame();resume()}break
  case 'orderraid':
   if(guest&&p.evil){net.broadcast({kind:'raid',world:selected});resume()}break
  case 'shop':
   if(!s||guest||!dock(s)){notify(guest?'Only the host manages fleet purchases.':'Land on a secure allied planet to open the shipyard.');break}
   tab=0;show('shop');break
  case 'switch':
   if(s){const list=rack(s);input.choose(list[(list.indexOf(p.gun)+1)%list.length])};break
  case 'fly':case 'land':case 'orbit':case 'exit':case 'use':
   if(!s||guest)break
   if(s.operation){notify('Finish the strike or open the flight menu');break}
   if(action==='land'&&s.phase==='orbit')action='use'
   if(action==='use'&&context(s,p)==='Open shipyard')act('shop')
   else if(command(s,action)){input.sync();saveGame();input.lock()}
   else if(s.phase==='air')notify('Reach orbit and clear the blockade to land.')
   else if(s.phase==='orbit')notify('Clear the blockade before landing, or jump with M.')
   else notify('Move closer to the fighter or shipyard.')
   break
  default:
   if(action.startsWith('world-')){selected=n;render()}
   if(action.startsWith('tab-')){tab=n;render()}
   if(action.startsWith('buy-')&&!guest&&purchase(s,n)){saveGame();render();notify('Fleet updated  ·  '+s.credits+' CR remaining')}
 }
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-do]');if(b&&!b.disabled){b.blur();if(!['sound','test'].includes(b.dataset.do))sound.click();act(b.dataset.do)}})
el('ui').addEventListener('change',e=>{
 let id=e.target.id,v=+e.target.value
 if(id==='mode')mode=options[v]||'coop'
 else if(id==='size')size=v?4:2
 else if(id==='local'){seed=el('room')?.value||seed;local=v===1;remote=v===2;render()}
 else if(id in settings){settings[id]=['motion','invert','swipe','chase'].includes(id)?!!v:v;if(id==='volume'){sound.level();captain.unlock();sound.click()}else if(id==='radio')captain.unlock();else if(id==='device')input.profile();else if(id==='quality')display?.resize();storePrefs()}
})
el('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 try{
  if(file.size>1000000)throw Error()
  const state=restore(await file.text())
  if(save&&!confirm('Replace your current campaign with the imported save?'))return
  localStorage.setItem(slot,JSON.stringify(state));save=state;show('home');notify('Campaign imported')
 }catch{notify('Unable to import. Choose a valid Riftborne save file.')}
 finally{e.target.value=''}
}
document.addEventListener('keydown',e=>{if(view==='draft'&&!e.repeat&&/^Digit[1-3]$/.test(e.code)){e.preventDefault();act('card-'+(+e.code.slice(-1)-1))}})
window.addEventListener('resize',()=>{input.clear();display?.resize()})
window.addEventListener('pagehide',()=>{captain.stop();sound.quiet();saveGame();net.close()})
window.addEventListener('blur',()=>{input.clear();if(live()&&net.side==='solo')show('pause')})
document.addEventListener('visibilitychange',()=>{sound.level(document.hidden);if(document.hidden){film?.pause(true);captain.stop();input.clear();saveGame();if(live()&&net.side==='solo')show('pause')}})
el('game').addEventListener('webglcontextlost',e=>{e.preventDefault();saveGame();notify('Graphics interrupted. Your last checkpoint has been saved.')})
el('game').addEventListener('webglcontextrestored',()=>{display=null;if(s||film)boot()})
function frame(now){
 const elapsed=Math.min(.096,(now-last)/1000||.016);last=now
 if(now>tuneAt&&!document.hidden){tuneAt=now+90;sound.music(film?null:s&&current(),myPilot(),view,!!(captain.current||film&&settings.radio===1))}
 if(film&&display&&!document.hidden){
  if(film.frame(display,elapsed))endFilm()
  requestAnimationFrame(frame);return
 }
 if(s&&display){
  if(net.side==='guest'){
   if(now-sendAt>=30){net.broadcast({kind:'input',input:live()?input.sample():{}});sendAt=now}
  }else{
   if(!paused){
    display.prepare(current())
    for(let id of Object.keys(lastInput))if(now-lastInput[id]>350)inputs[id]={}
    inputs[0]=live()?input.sample():{}
    let oldFront=s.colony?.phase,win=s.won,freed=s.liberated,old=s.phase,credits=s.credits,split=Math.ceil(elapsed/.017)||1
    for(let i=0;i<split;i++)(s.siege?siegeStep:s.match?matchStep:advance)(s,inputs,elapsed/split,display.env.obstacles)
    if(oldFront!==s.colony?.phase){
     saveGame()
     if(s.colony?.phase==='done')show('front')
     if(s.colony&&(!oldFront||s.colony.phase==='prepare')){panel=oldFront?2:0;show('front')}
    }
    if(s.report){
     if(s.training){
      s.report.best=Math.min(Number(settings.strikeBest)||Infinity,s.report.seconds)
      settings.strikeBest=s.report.best;storePrefs()
     }
     saveGame();show('debrief')
    }
    if(!win&&s.won){delete s.finale;show('victory')}
    else if(s.liberated!==freed)notify(s.msg)
    if(s.phase!==old||credits!==s.credits||now-checkpoint>5000){checkpoint=now;saveGame()}
   }
   if(net.side==='host'&&now-sendAt>=(s.colony?52:39)){
    net.broadcast({kind:'frame',state:s,paused});sendAt=now
   }
  }
  if(s.siege)siegeViews()
  else if(finished()&&view!==(s.match?'scored':'front'))show(s.match?'scored':'front')
  if(view==='front'&&now>uiAt&&net.side!=='solo'&&!finished()){
   uiAt=now+900
   if(!el('ui').querySelector?.('button:active'))render()
  }
  if(!document.hidden&&!guestPause)captain.update(s,myPilot(),view,now)
  else if(captain.current)captain.stop()
  if(view==='signal'){
   if(!reel||reel.time>9){reel=vignette(s.world);previewAt=0}
   if(!previewAt||settings.motion&&now-previewAt>43){
    trailer(display,reel,previewAt?Math.min(.12,(now-previewAt)/1000):.001,settings.motion)
    previewAt=now
   }
   requestAnimationFrame(frame);return
  }
  const here=current()
  input.sync()
  if(live()&&!document.hidden)sound.update(here,myPilot())
  if(!view||previousState!==s){
   display.pace(elapsed);display.draw(here,myPilot(),elapsed,input.zoom);hud(here,myPilot(),display,input.touch,net.code,settings,input.mouseStatus);previousState=s
  }
 }
 requestAnimationFrame(frame)
}
for(let j=0;j<39;j++){
 let dot=document.createElement('i'),r=1+Math.random()*2
 dot.style.cssText='width:'+r+'px;height:'+r+'px;left:'+Math.random()*100+'%;top:'+(60+Math.random()*55)+'%;animation-duration:'+(8+Math.random()*14)+'s;animation-delay:-'+Math.random()*14+'s'
 el('cinders').append(dot)
}
if(invitation){seed=invitation.code;mode=invitation.mode;local=invitation.local;view='invited'}
else if(guideRequested(location.search))view='guide'
render();requestAnimationFrame(frame)
// Test builds can inspect and stage a run. Released builds never define this.
el('valeHUD').style.cssText=picture('vale').replace('background-image','--face')
if(__PROBE__)globalThis.rift={get s(){return s},get d(){return display},get view(){return view},act,settings,input,sound}
