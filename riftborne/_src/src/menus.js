import {picture as scenery} from './art.js'
import {guide} from './guide.js'
import {partyPage} from './command.js'
import {available,payout} from './strike.js'
import {worlds,isAllied,ships,guns,dock,threatened,hullMax,offers,orders} from './campaign.js'
import {icon,brand,emblem} from './icons.js'
import {routes} from './flight.js'
import {paint} from './orbit.js'
const escape=v=>String(v).replace(/[<>&"']/g,ch=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[ch]))
const button=(id,name,ic='',cls='',disabled=false)=>'<button class="button '+cls+'" data-do="'+id+'" '+(disabled?'disabled':'')+'>'+(ic?icon(ic):'')+name+'</button>'
const mini=(id,ic,name)=>'<button class="round" data-do="'+id+'" aria-label="'+name+'" title="'+name+'">'+icon(ic)+'</button>'
const choice=(id,name,active)=>'<button class="choice '+(active?'chosen':'')+'" data-do="'+id+'">'+name+'</button>'
const sheet=(name,group,body,small=false,back='back')=>'<div class="sheet"><section class="panel '+(small?'smallpanel':'')+'"><header><div><div class="over">'+group+'</div><h1>'+name+'</h1></div>'+mini(back,'close','Close')+'</header>'+body+'</section></div>'
const select=(id,options,value)=>'<select id="'+id+'">'+options.map((o,i)=>'<option value="'+i+'" '+(i===value?'selected':'')+'>'+o+'</option>').join('')+'</select>'
const setting=(label,ctrl)=>'<label class="row setting">'+label+ctrl+'</label>'
const keys=(name,k)=>'<div class="row"><span>'+name+'</span><kbd>'+k+'</kbd></div>'
const info=(s)=>'<p class="micro">'+s+'</p>'
const thumbnails=[]
export function page(view,{s,p,canRepeat,save,settings,net,selected,tab,size,mode,local,seed,touch,guideTab,prev}){
 if(view==='guide')return guide({s,save,touch,guideTab,prev,net})
 const guest=net.side==='guest'
 const repeat=canRepeat?button('repeat-orders','Repeat orders','speaker'):''
 if(['multi','room','invited'].includes(view))return partyPage(view,{net,mode,size,local,seed,url:'',lan:false})
 if(view==='home'){
  const menu=(act,ic,name,main=false)=>'<button data-do="'+act+'" '+(main?'class="primary"':'')+'>'+icon(ic)+name+(main?icon('arrow'):'')+'</button>'
  return '<div class="home"><div class="top"><div class="sign">'+emblem+'<span>Helix Command</span></div><div class="corner"><button class="watchIntro" data-do="prologue">'+icon('play')+'Watch intro</button>'+mini('sound',settings.volume?'speaker':'silent',settings.volume?'Mute':'Enable sound')+mini('full','full','Toggle fullscreen')+'</div></div>'+
   '<div class="homebody">'+brand+'<div class="subtitle">FRONTIER</div><div class="menu">'+menu(save?'continue':'frontstart','play',save?'Continue campaign':'Defend Haven',true)+menu('siege','mortar','Rift Siege')+menu('mission-guide','log','Mission guide')+(save?menu('training-haven','bolt','Replay Haven'):'')+menu('multi','team','Play with friends')+menu('brief','target','Quick Strike')+menu('help','book','Field Manual')+menu('prefs','gear','Settings')+'</div></div>'+
   '<div class="bottom"><span><i class="dot"></i>'+(save?'Save ready &nbsp; / &nbsp; '+worlds[save.world][0]+' &nbsp; · &nbsp; '+save.credits+' CR':'System online')+'</span><span>'+icon('map')+'<b>Haven</b> &nbsp; / &nbsp; Helix sector &nbsp; · &nbsp; v3.0</span></div></div>'
 }
 if(view==='brief'){
  const best=s?s.records[s.world].time:Number(settings.strikeBest)||0
  const pay=s&&!s.records[s.world].rank?payout(s):0
  const mission=s?'Fleet contract   /   '+worlds[s.world][0]:'Quick Strike   /   Haven'
  const prize=pay?'+'+pay+' CR on first victory':s?'Replay  /  Bounty claimed':'Practice  /  Campaign save protected'
  return sheet('Blackwake',mission,
   '<div class="briefing"><div class="briefArt"><div class="missionBadge">'+prize+'</div></div>'+
   '<div class="sortie"><h2>Break the blockade</h2><p>A Veyr carrier is jamming the evacuation route. Open a corridor for the civilian fleet.</p>'+
   '<ol><li>Destroy the two orange emitters.</li><li>Close to 132 m. Torpedo the reactor.</li><li>Escape through three blue gates.</li></ol>'+
   '<p>Hold <b>Track</b> or <b>F</b> to follow a target. When the lance turns red, strafe or use <b>Pulse</b> with less than a second left.</p>'+
   '<div class="choiceBar">'+choice('cockpitview','Cockpit',!settings.chase)+choice('chaseview','Chase camera',settings.chase)+'</div>'+
   button(s?'contract':'practice','Launch strike','play','primary')+
   info((best?'Best time  '+best.toFixed(1)+' s   ·   ':'')+'Earn gold in under 60 s with no losses.')+'</div></div>')
 }
 if(view==='debrief'){
  const r=s.report
  const medal=['','Bronze','Silver','Gold'][r.rank]
  return sheet('Corridor open','Blackwake   /   Mission complete',
   '<div class="medal level'+r.rank+'">'+icon('target')+'<b>'+medal+'</b></div>'+
   '<p>The last transport is through. The carrier is gone.</p>'+
   keys('Flight time',r.seconds.toFixed(1)+' s')+keys('Personal best',r.best.toFixed(1)+' s')+
   keys('Targets destroyed',r.kills)+keys('Fighters lost',r.falls)+
   (r.reward?keys('Contract paid','+'+r.reward+' CR'):'')+
   (s.training?button('practice','Fly again','play','primary')+button('quit','Main menu','back'):button('resume','Return to patrol','play','primary')),true,s.training?'quit':'resume')
 }
 if(view==='intro')return sheet('The last free gate','Prologue  /  Haven', '<p>Last night, the Veyr stole five of our six jump gates. Today a distress call came through from Sirocco. Someone on the other side is still fighting.</p><hr><h3>First sortie</h3><p>Take the Kestrel over Haven’s fjords or jump straight to orbit. The star chart in orbit leads to Sirocco. Clear its skies and land to take the relay.</p><br>'+info('Move your mouse to look and steer. Use Tab to move the cursor. On iPad, drag and hold to turn, then lift your finger to stop turning. Set speed with W and S or the left stick. Release to hold speed. Aim at the silo right of the first gold ring. On iPad, tap its label. Fire with B or Torpedo. Buy a rear gunner at the shipyard.')+'<div class="actions">'+button('frontstart','Defend Haven','play','primary')+button('cockpit','Start in cockpit')+button('start','Deploy on foot')+'</div>',true)
 if(view==='pause'&&(s.colony||s.match||s.siege))return sheet('Squad menu',worlds[s.world][0]+(net.code?'  /  '+net.code:''),
  button('resume','Resume','play','primary')+repeat+(s.colony?button('front','Colony command','team'):'')+(net.side==='host'?button('invite',net.peer&&globalThis.location?.protocol!=='https:'?'Invite friend':'Copy invite link','team'):'')+
  (!guest&&!s.drill?button('save','Save progress','save'):'')+button('prefs','Settings','gear')+(s.training||s.operation||s.siege?'':button('mission-guide','Mission guide','log'))+button('help','Field manual','book')+
  button('quit',guest?'Leave room':s.siege?'End run':s.drill?'End match':'Save and quit','back')+info(guest?'The host controls the mission clock.':s.siege?'Ending now discards this run. Your campaign is unchanged.':s.drill?'Practice and versus matches leave your campaign unchanged.':'Autosaves stay on this device.'),true,'resume')
 if(view==='pause')return sheet(guest?'Squad menu':'Flight menu',(net.side!=='solo'?'Room '+net.code+'  /  ':'')+worlds[s.world][0]+'  ·  '+ships[s.ship],
   '<p>'+orders(s,p).join('  ·  ')+'</p><br>'+(net.side==='host'?button('invite',net.peer&&globalThis.location?.protocol!=='https:'?'Invite friend':'Copy invite link','team'):'')+button('resume','Return to flight','play','primary')+repeat+
   (s.operation?(!guest&&!s.training?button('abort','Withdraw to orbit','back'):''):button('map','Star chart','map'))+
   (!guest&&available(s)?button('brief','Blackwake contract','target'):'')+(dock(s)&&!guest?button('shop','Shipyard','shop'):'')+button('log','Mission log','log')+
   (!guest&&!s.training?button('save','Save campaign','save'):'')+(s.training||s.operation?'':button('mission-guide','Mission guide','log'))+button('help','Field manual','book')+button('prefs','Settings','gear')+button('quit',s.training?'Leave Quick Strike':guest?'Leave squad':net.side==='host'?'Save & close room':'Save & quit','back')+'<br><br>'+info(s.training?'Practice paused. Your campaign is unchanged.':guest?'Your host controls jumps, landings and the shared save. The match is live.':net.side==='host'?'The squad is paused while you use this menu.':'Campaign paused. Autosaves are stored in this browser.'),true)
 if(view==='help')return sheet('Field manual','Helix Command  /  Pilot training',
  '<p>The Veyr captured five gates. Defend Haven, rescue four engineers and fly to the occupied worlds to reconnect them. On allied ground, open Command with N. Use 5 for the launcher and 1 for your blaster, or tap Swap. Walk out of red target circles. Face an enemy group and press V or tap Strike for orbital fire every 24 seconds. To escort an engineer, stop within 4 metres for half a second. Press E or tap Escort to call them by radio within 10 metres. Once the roads clear, you have 35 seconds to reach stragglers before the carrier takes them. Under Command → Squad, choose Evacuate to send troops to help. Use Defences to position automatic guns and traps. Approach the service lift to reach the hidden camp. Choose Go to hangar to return to your fighter. In a room, Command stays live.</p><h2>Rift Siege</h2><p>Hold the landing deck for as long as you can. Shift or E dashes, and nothing can hurt you mid-dash. Kills fill the Overdrive meter: press V, or tap Overdrive, for eight seconds of faster fire with no heat. Keep a streak going to raise your score multiplier. Choose one of three upgrades after each wave. Dash as a Lancer’s beam turns white, shoot Bombers while they stand beside other Veyr, and hit Brutes from behind or break their shield. Every fifth wave brings a Harbinger: destroy its shoulder batteries, then fire at the core when it opens. Rift Siege never changes your campaign save.</p><br><div class="grid guide"><div><h2>Flight &amp; combat</h2>'+keys('Camera / pulse in flight','1 · 2')+keys('Throttle / strafe','W S · A D')+keys('Seeker / torpedo','Q · B')+keys('Aim / steer','Mouse · Arrows')+keys('Free or capture cursor','Tab')+keys('Turn around','X')+keys('Boost / sprint','Shift')+keys('Jump / ascend · descend','Space · C')+keys('Bank left / right','Z · V')+keys('Fire or slash · zoom','Click or R · RMB')+keys('Track enemy or gate','Hold F')+keys('Fly planet / return to base','G · L')+keys('Half throttle / stop','T · J')+keys('Change weapon','Q · 1–5')+keys('Board / launch / land','E')+keys('Leave parked cockpit','X')+keys('Star chart · shipyard','M · B')+keys('Save · menu','K · P')+'</div><div><h2>Look and fly</h2><p>Move your mouse to look, steer and aim. Hold the right button to zoom. Press Tab to use the cursor, then Tab to resume aiming. If the pointer stays visible, move to an edge to keep turning. You can also select Free pointer in Settings.</p><p>On foot, S backs up. In flight, S or pulling the left stick back reduces throttle to zero. W and the scroll wheel adjust speed. Release to hold your setting. At half throttle, the fighter changes direction fastest. J or Brake cuts thrust. Press X or tap Turn 180° to face behind you. In a parked ship, X exits the cockpit.</p><h2>Use your weapons</h2><p>Hold F or Track to follow a ship. The reticle turns green after a steady lock. Press Q or tap Seeker. Press B or tap Torpedo to launch a heavy round down the crosshair. On iPad, tap an orange site label to line up the shot. Steering by hand takes over immediately. Both magazines replenish over time.</p><p>Strike the raider silos along a flight circuit or destroy marked enemy facilities. Each of the first two demolished sites removes one guard from the next landing. Blue flashes mean shields are holding. Red means the hull is exposed. Find Pip, a rear gunner, under Ship systems at the shipyard.</p><p>Press 1 or tap the camera to change the view. Press 2 or tap Pulse to clear nearby rounds and absorb the carrier lance. The field lasts 1.55 seconds and recharges in 11 seconds. Fly within 34 m of green salvage to refill boost, cool the guns and recover shields and ammunition.</p><h2>Read the radar</h2><p>Up is ahead. Red diamonds show enemies and blue dots mark allies. A small chevron indicates a contact above or below you. An attacker gets a ring. A red arc near your crosshair points toward incoming fire. Six o’clock is directly behind you.</p><h2>Reclaim the gates</h2><p>Board at the landing pad. Launch, open the chart and choose an occupied world. Destroy the patrol and its strike leader. Close to 85 m for full damage. Fire in bursts to avoid overheating. Strafe to dodge incoming shots and let your shield recharge.</p><p>Fly through the blue entry rings or use assisted landing. Destroy the guards and stay in the glowing relay ring for five seconds. The blue lights mark your ship and station. Gold caches hold weapons. Swing the arc sabre to deflect fire.</p><p>Check raid warnings. Jump back before time runs out and destroy the raiders or lose the colony. If your pilot falls, rescue costs up to 100 credits.</p><p>Each reserve fighter joins you in orbit. Armour and weapon upgrades apply across the fleet. A repair droid restores hull between hits.</p><hr><h3>Touch controls</h3><p>Hold the iPad sideways. Drag on the view to look on foot. In flight, drag and hold for a steady turn. Release to level your wings. Move the stick to strafe and adjust speed. Hold either crosshair to shoot. Drag the right one to aim while firing.</p><p>In the air you start at cruising speed. In orbit you start stationary. Tap Turn 50% for combat speed or Brake to stop. Up and Down change altitude. Track follows the nearest enemy or the gold gate. Each planet has a different 12-gate circuit. Beat your time or leave the route to explore.</p></div></div>')
 if(view==='prefs')return sheet('Settings','Display &amp; campaign',
  setting('Captain Vale',select('radio',['Off','Voice + captions','Captions only'],settings.radio??1))+
  setting('Game volume','<input style="width:45%" id="volume" type="range" min="0" max="1" step=".05" value="'+(settings.volume??.8)+'">')+
  setting('Music','<input style="width:45%" id="music" type="range" min="0" max="1" step=".05" value="'+(settings.music??.55)+'">')+
  setting('Control layout',select('device',['Automatic','Desktop','iPad / touch'],settings.device||0))+
  setting('Flight camera',select('chase',['Cockpit','Chase camera'],+!!settings.chase))+
  setting('Mouse look',select('mouseMode',['Auto capture','Free pointer'],settings.mouseMode||0))+
  setting('Touch steering',select('swipe',['Drag and hold','Swipe'],+!!settings.swipe))+
  setting('Graphics',select('quality',['Performance','Balanced','High detail'],settings.quality))+
  setting('Look sensitivity','<input style="width:45%" id="sensitivity" type="range" min=".35" max="2.5" step=".05" value="'+settings.sensitivity+'">')+
  setting('Camera movement',select('motion',['Reduced','Full'],+settings.motion))+
  setting('Vertical look',select('invert',['Normal','Inverted'],+settings.invert))+
  '<div class="actions">'+button('test','Test sound','speaker','compact')+button('full','Fullscreen','full','compact')+button('back','Done','','primary compact')+'</div>'+
  (!guest&&!s?.training?'<hr><h3>Campaign data</h3>'+info('One autosave on this browser. Export a copy before you change devices or clear browser storage.')+'<div class="actions">'+button('export','Export save','save','compact',!save&&!s)+(!s?button('import','Import save','import','compact')+(save?button('reset','New campaign','','compact alert'):''):'')+'</div>':''),true)
 if(view==='reset')return sheet('Start over?','Campaign data','<p>Deploying a new pilot will replace the current autosave. You can keep a copy first.</p><div class="actions">'+button('export','Export save','save')+button('new','New campaign','play','primary')+'</div>',true)
 if(view==='map'){
  const i=selected,w=worlds[i],evil=p.evil
  const canGo=evil?isAllied(s,i)&&!s.raid&&!s.won:!guest&&s.phase==='orbit'&&i!==s.world&&!p.dead
  let label=evil?s.raid?'Raid in progress':isAllied(s,i)?'Order raid':'Veyr territory':guest?'Host navigates':s.phase!=='orbit'?'Reach orbit first':i===s.world?'Current orbit':'Jump to '+w[0]
  return sheet('Helix system',s.owners.filter(Boolean).length+' / 6 gates held   ·   '+(evil?'Veyr command':'Haven fleet'),
   '<div class="planets">'+worlds.map(([n,,color],j)=>{
    if(!thumbnails[j]){let c=document.createElement('canvas');c.width=240;c.height=120;c.getContext('2d').drawImage(paint(j),0,0,240,120);thumbnails[j]=c.toDataURL('image/jpeg',.9)}
    return '<button class="world '+(j===i?'chosen':'')+'" data-do="world-'+j+'">'+(j===s.world?'<span class="here">◆</span>':'')+'<div class="orb" style="--glow:'+color+'45;background-image:url('+thumbnails[j]+')"></div><b>'+n+'</b><span class="mini '+(threatened(s,j)?'alert':isAllied(s,j)?'bright':'amber')+'">'+(threatened(s,j)?'Under attack':isAllied(s,j)?'Haven':'Veyr')+'</span></button>'
   }).join('')+'</div><div class="details worldArt" style="'+scenery('world-'+i)+'"><div><div class="over">'+w[1]+'</div><h2>'+w[0]+'</h2><p>'+w[3]+(s.districts&&isAllied(s,i)?' · Trust '+s.districts[i].trust+(s.districts[i].trust<40?' · Uprising in '+Math.ceil(90-s.districts[i].unrest)+'s':''):'')+'</p></div>'+button(evil?'orderraid':'jump',label,'arrow','primary',!canGo)+'</div>'+(!guest&&available(s)?'<hr>'+button('brief','Blackwake  ·  '+worlds[s.world][0]+(s.records[s.world].rank?'   /   Replay':'   /   +'+payout(s)+' CR'),'target','opBtn'):'')+'<hr>'+info('◆  Current system location    ·    '+(s.raid?'Defend '+worlds[s.raid.world][0]+' within '+Math.ceil(s.raid.left)+' seconds.':evil?'Select a Haven colony to send a strike group.':'Win in orbit, land and secure the relay.')))
 }
 if(view==='shop'){
  let deals=offers(s)
  return sheet('Shipyard',worlds[s.world][0]+' station    /    '+s.credits.toLocaleString()+' CR',
   '<div class="row"><div><div class="mini">Active ship</div><h2 style="margin-bottom:0">'+ships[s.ship]+'</h2></div><div class="money">'+Math.ceil(s.hulls[s.ship])+' / '+hullMax(s)+' <span class="mini">Hull</span></div></div><div class="tabs">'+['Upgrades','Fleet','Arsenal','Ship systems'].map((v,j)=>choice('tab-'+j,v,tab===j)).join('')+'</div>'+
   info(['Upgrades apply to all ships. Droids automatically restore hull between hits.','Buy a fighter to add it as a wingman. Choose Pilot to switch your active ship.','Weapon caches on the surface also unlock weapons. Press Q to switch.','Your ship comes with seekers and torpedoes. Add a gunner or upgrade the weapons and shields of your fleet.'][tab])+
   '<div class="grid buy">'+deals.map(([n,desc,cost,action],j)=>{
    if((j<5?0:j<8?1:j<10?2:3)!==tab)return ''
    const enabled=['Repair','Buy','Pilot','Upgrade'].includes(action)
    return '<div class="row"><div><h3>'+n+'</h3><p>'+desc+'</p></div>'+button('buy-'+j,enabled&&cost?action+' · '+cost:action,'',enabled&&cost<=s.credits?'primary':'',!enabled||cost>s.credits)+'</div>'
   }).join('')+'</div><div class="actions">'+button('resume','Return to pad','back')+'</div>')
 }
 if(view==='log'||view==='victory')return sheet(s.won?'The gates are open':'Mission log',s.liberated+' captures   /   '+s.defended+' raids stopped   /   '+s.kills+' kills',
  (s.won?'<p>One by one, the six gates answer. A convoy of ships missing since the first night breaks through over Haven. This time the pilots know the way home.</p><hr>':'')+'<h3>Flight records</h3>'+s.routes.map((r,i)=>'<div class="row"><span>'+worlds[i][0]+' · '+routes[i]+'</span><span class="mini">'+(r.best?'Best '+r.best.toFixed(1)+' s · ':'')+(r.next?r.next+' / 12 gates':r.laps?r.laps+' laps':'No time')+'</span></div>').join('')+'<br><h3>Recent activity</h3>'+s.log.map(l=>'<div class="row">'+escape(l)+'</div>').join('')+'<div class="actions">'+button('resume',s.won?'Free flight':'Return','play','primary')+'</div>')
 return ''
}
