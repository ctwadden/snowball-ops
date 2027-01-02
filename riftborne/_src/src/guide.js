// Pure menu view. Reading or linking to a briefing never creates a character.
import {icon} from './icons.js'
import {worlds} from './campaign.js'
export const guideRequested=query=>new URLSearchParams(query).get('mission')==='haven'
const nav=['Hold Haven','Next planet','With friends']
const point=(x,y)=>'<g transform="translate('+x+' '+y+')" fill="#ffc953"><path d="M0-15 15 0 0 15-15 0Z" opacity=".17"/><path d="M0-9 9 0 0 9-9 0Z" stroke="#ffe397" stroke-width="1.5"/></g>'
const map=`<g fill="none" stroke="#608fa5" stroke-width="20" opacity=".28"><path d="M-5 141 69 141 196 198 328 141H405M200 196 220 119 200 66V0"/></g>
<g stroke="#ffcc66" stroke-width="2.4" fill="none" stroke-dasharray="6 5"><path d="M54 141H69L183 192M220 98V119L202 181M355 141H328L215 192"/></g>
<g fill="#ffcc66"><path d="m145 170 13 11-18-1M304 149l-13 11 18-1M209 157l-9-13 17 4"/></g>
<g fill="none" stroke="#ff7065" stroke-width="3" transform="translate(163 58)"><path d="m-11-7 5-4H8l4 5v10H-11zM-8 6l-6 4-1 8h-6M8 6l6 4 1 8h6M-6-3h12"/><circle r="26" stroke-width="1.3" stroke-dasharray="8 4"/></g>
<path d="M141 45H117L100 29H26" stroke="#ff8375" fill="none"/><text x="64" y="22" fill="#ff9485">WALKER</text>
${point(55,141)}${point(220,98)}${point(351,141)}
<g fill="#ffe09a"><text x="55" y="116">WEST</text><text x="275" y="103">NORTH</text><text x="351" y="116">EAST</text></g>
<g transform="translate(199 201)"><circle r="28" fill="#57e6f0" opacity=".15"/><circle r="22" stroke="#96fbff" fill="#0b394d"/><path d="M0-13 11-8 10 3 0 13-10 3-11-8Z" fill="#93f3fc"/><path d="M0-8v14M-7-1H7" stroke="#0c3740" stroke-width="3"/></g>
<text x="199" y="249" fill="#9df9ff">SHELTER</text>`
function planets(){
 const positions=[[63,155],[156,88],[287,49],[338,155],[233,197],[119,216]]
 return '<path d="M63 155 156 88 287 49 338 155 233 197 119 216Z" fill="none" stroke="#addef1" stroke-dasharray="4 6" opacity=".45"/><path d="M63 155 156 88" stroke="#91f3fc" stroke-width="2"/><path d="M119 115l-16 3 8 10Z" fill="#91f3fc"/>'+positions.map(([x,y],i)=>{
  const [name,,color]=worlds[i],r=i<2?23:13
  return '<g transform="translate('+x+' '+y+')"><circle r="'+(r+7)+'" fill="none" stroke="'+color+'" opacity=".45"/><circle r="'+r+'" fill="'+color+'"/><circle r="'+r+'" fill="url(#guideShade)"/><text y="'+(r+24)+'" fill="'+color+'">'+name.toUpperCase()+'</text></g>'
 }).join('')
}
const squad=`<path d="M-20 259Q196 101 420 259" stroke="#90efff" fill="#28546855" stroke-width="3"/>
<path d="M-20 220Q196 62 420 220M-20 123Q196-35 420 123" fill="none" stroke="#78aec9" stroke-dasharray="6 6"/>
<path d="M200 10V158" stroke="#ff877e" stroke-width="2.4" stroke-dasharray="5 6"/>
<path d="M189 20L200 31 211 20M189 90 200 101 211 90M189 150 200 161 211 150" fill="none" stroke="#ff877e" stroke-width="3"/>
<g fill="#a9f8ff"><text x="77" y="54">ORBIT</text><text x="311" y="114">AIR SUPPORT</text><text x="94" y="227">COMMAND</text><text x="314" y="227">RESCUE</text>
<path d="M129 52l42 2-37-19 7 11zM266 122l-40-1 35-17-7 10z"/>
<path d="M137 204v-18l11-7 12 7v18zm4-8h16v-2h-16Z"/></g>${point(252,192)}
<path d="M236 194h-63m10 6-10-6 10-6" fill="none" stroke="#ffcc66" stroke-width="2"/>`
function diagram(i){
 const alt=['Three engineers follow the west, north and east roads back to the shelter. The first walker approaches from the north.','Haven is the starting point. Sirocco is a suggested first jump. The other gates are Nivalis, Vesper, Cinder and Aurelia.','Orbit and Air support intercept transports above Command and Rescue on the surface.'][i]
 return `<figure class="guideDiagram"><svg viewBox="0 0 400 270" role="img" aria-label="${alt}" text-anchor="middle"><defs>
 <radialGradient id="guideShade" cx=".25" cy=".2" r=".85"><stop stop-color="#fff" stop-opacity=".4"/><stop offset=".5" stop-color="#183154" stop-opacity=".3"/><stop offset="1" stop-color="#02121c" stop-opacity=".97"/></radialGradient>
 <pattern id="guideGrid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 25V0H25" fill="none" stroke="#a3e0f6" opacity=".16"/></pattern></defs>
 <rect width="400" height="270" fill="url(#guideGrid)"/>${[map,planets(),squad][i]}</svg>
 <figcaption>${['Gold diamonds mark engineers. They run to the shelter once you call them.','Restore all six gates and repel any active raid to bring the fleet home.','Every transport that gets through both flight crews sends troops into town.'][i]}</figcaption></figure>`
}
function line(n,title,body){
 return '<li><span>0'+n+'</span><div><h3>'+title+'</h3><p>'+body+'</p></div></li>'
}
export function guide({s,save,touch,guideTab=0,prev,net}){
 const i=guideTab
 const title=['Get four engineers to safety','Reclaim the other five gates','Choose a side'][i]
 const story=['The Veyr cut off five worlds. Six engineers carry pieces of the key to Haven’s last open gate. Three arrive in each wave. Save at least four in total and keep the shelter standing through both waves.',
 'Haven’s gate is open. A convoy is trapped beneath the glass dunes of Sirocco. Start there or choose any world marked Veyr on the star chart.',
 'Choose Co-op to protect Haven together. Pick Rivals to fight each other. The first friend to join a rival match fights for the Veyr.'][i]
 const steps=[
  line(1,'Destroy the walker', 'Keep the <b>Rift launcher</b> and choose <b>Defend now</b> for automatic defences. '+(touch?'Hold <b>Track</b> and a crosshair button. Move with the left stick and drag to look.':'Hold <b>F</b> to track and click to fire. Move with <b>WASD</b> and aim with the mouse.')+' Dodge red circles.')+
  line(2,'Follow the gold markers','Stop beside an engineer for half a second or '+(touch?'tap <b>Escort</b>':'press <b>E</b>')+' within 10 m. To send help, '+(touch?'tap <b>Command</b>':'press <b>N</b>')+' and choose <b>Squad → Evacuate</b>.')+
  line(3,'Watch the rescue count','Shoot anyone carrying an engineer away. When <b>Carrier lock</b> appears, get stragglers moving within <b>35 seconds</b>. Losing three engineers or the shelter ends the mission.'),
  line(1,'Board your Kestrel','After victory, choose <b>Return to town → Go to hangar</b>. Walk to the fighter and '+(touch?'tap <b>Open canopy &amp; board</b>.':'press <b>E</b> to board.')+' Pick <b>Fly planet</b> to explore or <b>Jump to orbit</b> to travel.')+
  line(2,'Break the blockade','In orbit, '+(touch?'open the <b>Star chart</b>':'press <b>M</b> for the star chart')+' and select <b>Sirocco → Jump to Sirocco</b>. Destroy the patrol and its strike leader, then choose <b>Land</b>.')+
  line(3,'Capture the relay','Defeat the guards on foot. Stay inside the glowing relay ring until it fills. Watch for raid warnings and fly back to defend your gates before time runs out.'),
  line(1,'Send a room link','Open <b>Play with friends</b>, pick a mode and 2 or 4 seats. Choose <b>Online · internet → Create room</b>. Send the <b>invite link</b>. Friends tap <b>Join friend</b>. The host keeps the game open and selects <b>Launch squad</b>.')+
  line(2,'Share the invasion','In <b>Command → Squad</b>, Rescue escorts engineers and Command orders evacuations. Orbit stops incoming transports. Air support catches any that get through.')+
  line(3,'Play a quick round or a campaign','In rival dogfights and ground battles, the first team to five wins. Quick rounds leave saves alone. Choose <b>Host campaign</b> to play on the host’s save.')
 ][i]
 const close=prev==='signal'?'Back to briefing':s?'Back to menu':'Main menu'
 const btn=(action,label,sym,primary=false)=>'<button data-do="'+action+'" class="button'+(primary?' primary':'')+'">'+icon(sym)+label+'</button>'
 const launch=s?btn('back',close,'back',true):i===2?btn('multi','Play with friends','team',true):btn(save?'continue':'frontstart',save?'Continue campaign':'Defend Haven','play',true)
 const extra=!s&&save&&i===0?btn('training-haven','Replay Haven','bolt'):''
 const tips=['Between waves, spend your supply on defences, then choose Start wave 2. After victory, open Next planet for your flight orders.','Use the shipyard at an allied base to repair your fighter, buy upgrades and grow your fleet.','Share the room invite to join the same match. The regular game link opens the main menu.'][i]
 return `<div class="sheet guideSheet"><section class="panel missionGuide" aria-label="Mission guide">
 <header><div class="over">${icon('log')} Mission guide &nbsp; / &nbsp; Helix Command</div><button class="round" aria-label="Close mission guide" data-do="back">${icon('close')}</button></header>
 <nav aria-label="Mission chapters">${nav.map((t,k)=>'<button data-do="chapter-'+k+'" aria-pressed="'+(i===k)+'">'+t+'</button>').join('')}</nav>
 <div class="guideBody"><div><h1>${title}</h1><p>${story}</p><ol>${steps}</ol></div>
 <aside>${diagram(i)}<p>${tips}</p></aside></div>
 <div class="guideLaunch">${launch}${extra}${!s?btn('back','Main menu','back'):''}${net?.side==='guest'?'<span>Only the host can pause the squad.</span>':''}</div>
 </section></div>`
}
