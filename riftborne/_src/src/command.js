import {locker} from './transmission.js'
import QRCode from '../ipad/support/QRCode/index.js'
import correction from '../ipad/support/QRCode/QRErrorCorrectLevel.js'
let last='',svg=''
function inviteQR(url){
 if(!url||url.length>460)return ''
 if(last===url)return svg
 try{
  const qr=new QRCode(-1,correction.M)
  qr.addData(url);qr.make()
  const w=qr.getModuleCount()+8
  let path=''
  qr.modules.forEach((row,y)=>row.forEach((cell,x)=>{if(cell)path+='M'+(x+4)+' '+(y+4)+'h1v1h-1z'}))
  last=url
  svg='<svg class="inviteQR" role="img" aria-label="Scan to join the room" viewBox="0 0 '+w+' '+w+'" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="white"/><path d="'+path+'" fill="black"/></svg>'
  return svg
 }catch{return ''}
}
import {worlds} from './campaign.js'
import {roles,houses,cultures,commands} from './front.js'
import {count,locations,kit,roads,locals} from './colony.js'
import {icon} from './icons.js'
import {modeLabel,options,titles,versus,arena,enemySeat} from './party.js'
const btn=(a,name,cls='',off=false)=>'<button class="button '+cls+'" data-do="'+a+'" '+(off?'disabled':'')+'>'+name+'</button>'
const group=items=>'<div class="actions">'+items+'</div>'
const tag=(txt)=>'<div class="over">'+txt+'</div>'
const shell=(label,name,inside,back='resume')=>'<div class="sheet console"><section class="panel"><header><div>'+tag(label)+'<h1>'+name+'</h1></div>'+btn(back,icon('close'),'square')+'</header>'+inside+'</section></div>'
const choice=(a,name,on)=>btn(a,name,on?'chosen':'')
const rows=(items,cls='')=>'<div class="crows '+cls+'">'+items+'</div>'
const safe=t=>String(t).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]))
export function commandPage(s,p,tab,selected,network){
 const c=s.colony,isHost=!p.id,can=isHost||p.duty===1,peace=c.phase==='peace',ready=c.phase==='prepare'
 const intro=worlds[s.world][0]+'  /  '+locations[s.world]+'  ·  '+cultures[s.world],squad=s.pilots
 if(c.phase==='done'){
  const ok=c.outcome.mode!=='lost'
  return shell(intro,ok?'Colony held':'Colony overrun',
    '<p>'+(ok?c.mode==='protect'?'The engineers rebuilt the gate key. Return to town, choose Go to hangar and board your fighter. Jump to orbit and open the star chart to choose an occupied world.':'Your forces seized the gate. Deliver relief before you leave to prevent a revolt.':'The Veyr seized the gate. '+(c.lost>2?'Too many engineers were captured. Next time, use Squad → Evacuate early. ':'The shelter fell. Deploy a mortar and target walkers first. ')+'Clear the guards on foot and stand inside the relay ring to retake it.')+'</p><p>'+count(s)+' secured · '+c.lost+' lost · '+c.recovered+' freed · '+c.stopped+' transports intercepted · '+c.landed+' landed.</p>'+
    '<p>Trust '+c.trust+' / 100. '+(!ok?'Retake the settlement at its relay.':c.trust<40?'A rebellion will begin when you leave. Send relief before travelling.':'Your crews can rebuild damaged structures.')+'</p>'+
    rows(c.people.map(a=>'<div><b>'+safe(a.name)+'</b><small>'+({safe:c.mode==='protect'?'Sheltered':'Detained',taken:'Captured',running:'Fleeing',waiting:'Stranded',lost:'Lost'}[a.state]||'Missing')+'</small></div>').join(''))+
    group((isHost?btn('do-return',ok?'Return to town':'Retake relay','primary'):'<p>Waiting for the host</p>')+btn('quit','Main menu')),isHost?'do-return':'quit')
 }
 const status=(network?'Live squad':'Time paused')+(c.sweepAt>s.time?' · Carrier lock '+Math.ceil(c.sweepAt-s.time)+'s':'')+' · '+(peace?'Town':(ready?Math.ceil(c.timer)+'s':'Wave '+c.wave+' / 2'))
 const line='<div class="metrics"><b>'+status+'</b><span>'+c.supply+' SUPPLY</span><span>Trust '+c.trust+'</span><span>Base '+Math.ceil(c.base)+'%</span></div>'
 const header='<div class="tabs">'+['Mission','Build','Defences','Squad','Armoury'].map((n,j)=>choice('panel-'+j,n,tab===j)).join('')+'</div>'
 let body=''
 const lead=(c.key+c.wave-1)%3
 if(tab===0){
  if(peace)body='<h2>'+(s.districts?.[s.world]?.held?'Your gate is secure':'Hold the gate')+'</h2><p>'+(s.districts?.[s.world]?.held?'Go to the hangar to fly to the next world. You can also rebuild, trade or defend this gate again.':'The Veyr want the access key held by six engineers. Choose Protect residents. Bring at least four to shelter across two waves. Use the Armoury to pick your weapon.')+'</p><p>Find the amber lift west of the shelter. Follow the tunnel north to sabotage the hidden uplink. This optional mission cuts two reinforcements per wave. You can also trade with residents and build here before calling the battle.</p>'+
   '<div class="intel">'+(c.jammed?'Uplink disabled · Enemy reinforcements reduced':c.found?'Camp located · Disable the uplink':'Optional · Find the Veyr camp')+'</div>'+
   (isHost?rows(btn('do-muster-protect','<b>Protect residents</b><small>+12 trust · +2 supply<br>High trust earns scouts.</small>','allied')+btn('do-muster-occupy','<b>Occupy colony</b><small>−22 trust · +7 supply<br>Low trust brings saboteurs.</small>','hostile'),'two'):'<p>Your host chooses when to start the invasion.</p>')
  else body='<h2>'+(ready?roads[lead]+' road first':'Intercept the transports')+'</h2><p>Hold the shelter and secure four of six engineers. Order Squad → Evacuate or reach gold markers to '+(c.mode==='protect'?'escort':'detain')+' them. Stop a captor to free a prisoner. If a turret makes the rescue, escort the freed engineer. Transports that survive orbit enter the atmosphere, then land troops. When the roads clear, you have 35 seconds to get anyone still outside moving before the carrier takes them.</p>'+
   '<div class="intel">'+(c.trust<40?locals[s.world].join(' and ')+' jam side defences below 40 trust.':c.trust>=58?locals[s.world].join(' and ')+' will defend the town.':'Build trust for volunteer scouts.')+'</div>'+
   rows(['Orbit','Atmosphere','Shelter'].map((k,j)=>'<div><b>'+k+'</b><small>'+[c.orbit.bots.length+' transports',c.sky.bots.length+' transports',count(s)+' secured · '+c.lost+' lost'][j]+'</small></div>').join(''))
  body+='<p class="smallprint">Select Squad to change role. N opens command. Use E near a marker or tap its prompt. Hold Track and Fire in combat.</p>'
 }else if(tab===1){
  body='<p>Industry uses fixed plots. Crews rebuild in town between invasions. Supply and surviving buildings stay here when you depart.</p>'+
    rows(houses.map(([n,cost,x,z,desc],j)=>{
     const hp=c.works[j],price=hp<0?cost:2
     return btn('do-house-'+j,'<b>'+n+'</b><small>'+desc+'</small><em>'+(hp>=100?'Operational':(hp<0?'Build':'Repair · '+Math.ceil(hp)+'%')+' / '+price)+'</em>',hp>0?'allied':'',!can||!peace&&!ready||hp>=100||c.supply<price)
    }).join('')+btn('do-aid','<b>Relief shipment</b><small>+10 trust and shelter health</small><em>Deliver / 2</em>','',!can||!peace&&!ready||c.supply<2||c.trust>95))
  body+='<p class="smallprint">Below 40 trust, 90 seconds away triggers an overthrow. Return and send aid before time runs out.</p>'
 }else if(tab===2){
  const active=ready||peace
  body='<p>'+(ready?'Three engineers per wave. Secure four in total. ':'')+'Pick a weapon and a post, or use Auto deploy. Mortars hit groups. Skyguard intercepts landing craft.</p>'+rows(kit.map((a,i)=>choice('kit-'+i,icon(a.icon)+'<b>'+a.name+' · '+a.cost+'</b>',i===selected)).join(''),'batteryGrid')+
   '<p class="smallprint">'+kit[selected].text+' Pick a post to place it. Select the same weapon and post again to refund it.</p>'+
   rows(roads.map((name,j)=>'<section><h3>'+(lead===j?'◆ ':'')+name+'</h3>'+[1,0].map(offset=>{
    const k=2*j+offset,post=kit[c.built[k]?.type]
    return btn('do-slot-'+k+'-'+selected,'<small>'+(offset?'Forward':'Inner')+'</small><b>'+(post?.name||'+ Place')+'</b>',post?'allied':'',!can||!active)
   }).join('')+'</section>').join(''))+
   group(btn('do-auto','Auto deploy','',!can||!active)+(active?'':'<p>Reinforce between waves.</p>'))+
   (ready?'<p class="smallprint">'+(network?'The clock is running. Prepare on foot to escort the first arrivals.':'Prepare on foot starts the countdown. Escort engineers now or choose Start wave to skip ahead.')+'</p>':'')
 }else if(tab===4){
  body='<h2>Colony armoury</h2><p>Colony weapons are free to use here. Your personal weapons return at the hangar.</p>'+
   (p.duty>1?'<p>Choose Rescue or Command in Squad to use ground weapons.</p>':locker(p)+
   '<p>Press 1–5 to select a weapon or tap Swap. Hold Track and Fire on iPad. On desktop, hold F and click. Aim at a group and tap Strike or press V to call five orbital shells every 24 seconds.</p>')
 }else{
  body='<p>Pick your role. Every pilot fights in the same invasion. '+(network?'Your squad is live while this panel is open.':'You can switch during battle.')+'</p>'+
   rows(roles.map((name,j)=>btn('do-role-'+j,'<b>'+name+'</b><small>'+['Escort residents','Direct squads','Strafe attackers','Stop transports'][j]+'</small><em>'+(squad.filter(q=>q.duty===j).map(q=>'P'+(q.id+1)).join(' · ')||'Open')+'</em>',p.duty===j?'chosen':'')).join(''),'four')+
   '<h2>Ground orders</h2><p class="smallprint">'+(can?'Evacuate sends troops to collect engineers before the carrier takes them. Defend holds a road.':'Switch to Command to issue orders.')+'</p>'+
   rows(roads.map((r,j)=>btn('do-order-0-'+j,'Defend '+r,c.order===0&&c.lane===j?'chosen':'',!can)).join('')+commands.slice(1).map((r,j)=>btn('do-order-'+(j+1),r,c.order===j+1?'chosen':'',!can)).join(''))
 }
 return shell(intro,peace?'Colony command':ready?'Prepare the settlement':'Under attack',line+header+body+group(btn('resume',peace?'Explore town':ready?'Prepare on foot':'Return to battle','primary')+(tab===0&&ready?btn('panel-2','Place defences'):'')+(isHost&&ready?btn('do-attack','Start wave '+c.wave):'')+(isHost&&peace?btn('do-depart','Go to hangar'):'')+(network&&isHost?btn('invite','Invite friend'):'' )+btn('pause','Menu')))
}
export function partyPage(view,{net,mode,size,local,seed,url,lan,remote=false}){
 const guest=net.side==='guest'
 const select=(id,labels,value)=>'<select id="'+id+'">'+labels.map((l,j)=>'<option value="'+j+'" '+(j===value?'selected':'')+'>'+l+'</option>').join('')+'</select>'
 const portable=!local&&(remote||globalThis.location?.protocol==='file:')
 if(view==='multi')return shell('Squad link   /   2–4 pilots','Play with friends',
  '<div class="party"><section><h2>Create a room</h2><p>'+(portable?'Send the invite file to a friend on a computer, or share your room code.':local?'Open two tabs in this browser and join by code.':'Send the invite link or show the QR code. Launch when your friend joins.')+'</p>'+
  select('mode',titles,options.indexOf(mode))+select('size',['2 players','4 players'],size===2?0:1)+btn('host','Create room','primary')+'</section>'+
  '<section><h2>Join a friend</h2><p>Open their invitation or enter the six-character code here.</p><input id="room" maxlength="6" type="text" autocapitalize="characters" placeholder="Room code" aria-label="Room code" value="'+safe(seed)+'">'+btn('join','Join room')+'</section></div>'+
  '<div class="actions">'+select('local',lan?['Wi-Fi · same network','Same browser · test tabs','Online · other networks']:['Online · internet','Same browser · test tabs'],remote?2:+local)+'</div><p class="smallprint">Rift Siege, colony invasion and versus rounds leave campaign saves alone. Campaign modes use the host’s progress. Rivals alternate sides in join order. Online play uses a peer connection. Share only with trusted friends.</p>','back')
 if(view==='invited')return shell('Incoming invitation',modeLabel(mode),'<p>Join room <b>'+safe(seed)+'</b>. Your host must keep the game open. Your campaign is safe.</p>'+group(btn('join','Join friend','primary')+btn('back','Cancel')),'back')
 const ready=net.online&&!net.error,full=net.connections.size+1
 const qr=!guest&&ready&&!local?inviteQR(url):''
 return shell(guest?'Squad invite':modeLabel(net.mode),guest?net.id?'You’re connected':'Joining room':'Invite your squad',
  (qr?'<div class="pair">'+qr+'<div>':'')+'<div class="code">'+safe(net.code)+'</div><p class="'+(net.error?'alert':'bright')+'">'+safe(net.error||net.status)+'</p>'+
  (qr?'<p>Scan to join'+(lan?' on this Wi-Fi':'')+' or send the invite link.</p></div></div>':'')+
  (guest?'<p>'+(net.id?modeLabel(net.mode)+' · Pilot '+(net.id+1)+' · '+(enemySeat(net.mode,net.id)?'Veyr team':'Haven team')+'. Waiting for launch.':'Check that the host still has the room open.')+'</p>':
   '<p>'+full+' / '+net.cap+' connected. '+(versus(net.mode)?'The first friend joins the Veyr against you.':'Friends join your team.')+'</p>'+
   (url?'<input id="inviteUrl" aria-label="Invite link" readonly value="'+safe(url)+'">':portable?'<p>Send the downloaded game file to your friend. They can open it in a desktop browser and select Join friend. If they have the game already, just send the code.</p>':'<p>Share the room code with someone who has this build.</p>')+
   group((portable?btn('package','Download invite file','',!ready):'')+(url?btn('invite','Copy invite link','',!ready)+(globalThis.navigator?.share?btn('share','Share','',!ready):''):'')+btn('copy','Copy code','',!ready)+btn('begin','Launch squad','primary',!ready||versus(net.mode)&&full<2)))+
  group(btn('leaveroom','Leave room')),'leaveroom')
}
export function matchPage(s,net){
 const m=s.match
 return shell(modeLabel(m.mode),m.winner===2?'Draw · Simultaneous takedowns':'Victory · '+(m.winner?'Veyr':'Haven'),'<p>Haven '+m.score[0]+' · Veyr '+m.score[1]+'</p>'+group((net.side==='guest'?'<p>Waiting for rematch</p>':btn('rematch','Rematch','primary'))+btn('quit','Leave room')),'quit')
}
