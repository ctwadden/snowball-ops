import {worlds,guns,fresh} from './campaign.js'
import {visit,issue,advance} from './front.js'
import {count} from './colony.js'
import {icon} from './icons.js'

// The briefing is a separate simulation. Watching it cannot cost a single life.
export function vignette(world){
 const demo=fresh()
 demo.world=world;demo.owners[world]=1;demo.cleared[world]=true
 visit(demo);defend(demo,false)
 for(let i=0;i<60;i++)advance(demo,{},1/60)
 return demo
}
export function defend(s,custom){
 if(!issue(s,0,'muster-protect'))return false
 if(custom)return true
 issue(s,0,'auto')
 return issue(s,0,'attack')
}
export function trailer(d,s,elapsed,motion){
 if(motion)for(let i=0,n=Math.ceil(elapsed*60);i<n;i++)advance(s,{},elapsed*.69/n,d.env?.obstacles||[])
 const p=s.pilots[0],t=s.time,pan=Math.sin(.33*t)
 const camera={...p,x:-4.66+pan*1.14,y:2.15+.34*Math.cos(t*.6),z:-9.77-.91*pan,pitch:.087,yaw:.29+.023*Math.cos(t*.61),shot:-10}
 d.draw(s,camera,elapsed,false,true)
}
export const arsenal=[
 ['Pulse blaster','Rapid fire against infantry. Release the trigger to cool it.'],
 ['Arc sabre','Close within five metres. Swing to deflect incoming fire.'],
 ['Scatter laser','Five beams. Sweep a group of raiders at close range.'],
 ['Rail lance','Line up a precise, long-range shot against a captor.'],
 ['Rift launcher','Three rockets. Blast groups and walkers. One rocket reloads every 3.6 seconds.']
]
const glyphs=[
 'M4 10h9v-2h12v2h16v4H30v4H12l-3 7H4l2-9H2V9h2Zm14 9h6l1 5h-5Z',
 'M4 23 14 15l3 3-10 9Zm8-11 3-2 7 8-2 2Zm5-2L38 1h5l-3 4-20 10Z',
 'M1 9h27v8h-8l-2 6h-5l-1-6H2Zm28 0h13v3H29Zm0 5h13v3H29ZM6 6h14v2H6Z',
 'M1 11h26v5H15l-3 6H7l2-6H1Zm10-6h10v4H11Zm17 6h15v2H28Zm0 4h15v1H28Z',
 'M2 6h5v14H2Zm6 1h24v12H8Zm25 0h6l4 5-4 7h-6Zm-18 13h5v5h-6ZM25 20h3v4h-3Z'
]
export function gunIcon(i){return '<svg width="44" height="28" viewBox="0 0 44 28" aria-hidden="true"><path fill="currentColor" d="'+glyphs[i]+'"/></svg>'}
export function locker(p){
 return '<div class="gunRow">'+arsenal.map(([name],i)=>'<button aria-label="'+name+'" data-do="equip-'+i+'" class="'+(p.gun===i?'active':'')+'"><small>'+(i+1)+'</small>'+gunIcon(i)+'</button>').join('')+'</div>'+
 '<div class="gunDesc"><b>'+guns[p.gun]+'</b> '+arsenal[p.gun][1]+'</div>'
}
export function dispatch(s,p,touch){
 const first=s.world===0
 const lead=first?'Last night the Veyr cut off five worlds. Haven is our last open gate. Six engineers escaped with fragments of the gate key. Three arrive each wave. Get four to the shelter and we can bring the fleet home.':worlds[s.world][3]+' Six engineers are still outside. Bring four home to keep this gate open.'
 return '<div class="dispatch"><div class="transcript"><div class="over"><span class="waveIcon">▂▅▇▃▆</span> Captain Iona Vale &nbsp; / &nbsp; Distress call</div>'+
 '<h1>Hold '+worlds[s.world][0]+'</h1><p>'+lead+'</p>'+
 '<div class="steps"><div><b>01</b> Destroy the walker. '+(touch?'Hold Track and Fire.':'Hold F to track and click to fire.')+'</div>'+
 '<div><b>02</b> Stop at gold markers or '+(touch?'tap Escort within 10 m.':'press E within 10 m.')+'</div>'+
 '<div><b>03</b> Protect the shelter through both waves.</div></div>'+
 '<div class="over">Starting weapon &nbsp; / &nbsp; '+(touch?'Swap in battle':'1–5 in battle')+'</div>'+locker(p)+
 '<div class="launchRow"><button data-do="defend" class="primary">'+icon('play')+'Defend now</button><button data-do="prepare">Plan defences · 90s</button></div>'+
 '<div class="underRow"><button data-do="mission-guide">Mission guide</button><button data-do="explore">Explore first</button><button data-do="quit">Main menu</button></div></div>'+
 '<div class="sectorStamp">HELiX COMMAND &nbsp; / &nbsp; '+worlds[s.world][1].toUpperCase()+'<br><strong>02 WAVES &nbsp; · &nbsp; 04 RESCUES</strong></div></div>'
}
export function objective(s,p,touch){
 const c=s.colony,sky=p.duty>1,plan=c.phase==='prepare',town=c.phase==='peace'
 const alive=c.people.filter(a=>a.state==='waiting').sort((a,b)=>Math.hypot(a.x-p.x,a.z-p.z)-Math.hypot(b.x-p.x,b.z-p.z))
 const danger=(c.rounds||[]).some(r=>r.kind==='siege'&&Math.hypot(r.to.x-p.x,r.to.z-p.z)<5.5)
 const walkers=s.bots.filter(b=>b.role==='walker'&&b.hp>0)
 const track=touch?'Hold Track + Fire':'Hold F + click to fire'
 if(p.aidTime>0&&alive.length)return ['Stay close to '+alive[0].name,'Escorting  ·  '+Math.min(99,Math.floor(p.aidTime/.45*100))+'%']
 if(c.sweepAt>s.time&&alive.length){
  const order=sky||p.under?'Command → Squad → Evacuate':(touch?'Tap ':'Press E to ')+(c.mode==='protect'?'escort ':'detain ')+alive[0].name+'  ·  '+Math.round(Math.hypot(p.x-alive[0].x,p.z-alive[0].z))+' m'
  return ['Carrier lock  ·  '+Math.ceil(c.sweepAt-s.time)+'s',order]
 }
 if(p.under)return ['Reach the far lift',touch?'Tap Surface at camp':'Press E to surface at camp']
 if(town)return [c.jammed?'Return to Command':c.found?'Disable the uplink':'Explore the west lift',c.jammed?'Call the defence or go to the hangar':'Optional sabotage  ·  '+(touch?'Tap Command':'N opens Command')]
 if(sky&&plan)return ['Prepare  ·  '+Math.ceil(c.timer)+'s','Command → Squad → Rescue to help on foot']
 if(plan)return ['Prepare defences  ·  '+Math.ceil(c.timer)+'s',alive.length?(touch?(c.mode==='occupy'?'Tap Detain':'Tap Escort'):'Press E')+' at gold markers':'Use Command to place weapons']
 if(sky)return [p.duty===3?'Intercept orbital transports':'Stop the landing craft',track+'  ·  '+c.stopped+' stopped']
 if(danger)return ['Move out of the red circle!',touch?'Move with the left stick':'Sprint with Shift + WASD']
 if(c.people.some(a=>a.state==='taken'))return ['Stop the captor',track+' to free a prisoner']
 if(walkers.length)return ['Destroy the walker'+(walkers.length>1?'s':''),p.gun===4&&p.shells===0?(touch?'Tap Swap for your blaster':'Press 1 for your blaster'):track+'  ·  '+(touch?'Swap weapons':'1–5 weapons')]
 if(alive.length)return [(c.mode==='occupy'?'Detain ':'Escort ')+alive[0].name+'  ·  '+Math.round(Math.hypot(alive[0].x-p.x,alive[0].z-p.z))+' m',(c.mode==='protect'?'Stop at gold or '+(touch?'tap Escort':'press E')+' within 10 m':'Follow gold markers  ·  '+(touch?'Tap Detain':'Press E nearby'))]
 if(!s.bots.some(a=>a.evil&&a.hp>0)){
  if(c.sky.bots.length)return ['Landing craft inbound','Command → Squad → Air support']
  if(c.orbit.bots.length)return ['Transports inbound','Command → Squad → Orbit to intercept']
  if(c.wave===1&&count(s)===3)return ['First convoy safe','Three more engineers arrive in wave 2']
 }
 const strike=!(p.supportAt>s.time)&&(s.bots.some(b=>b.evil&&b.hp>0))
 return ['Hold the shelter',strike?(touch?'Face enemies and tap Strike':'Face enemies and press V')+' for orbital fire':track+'  ·  Watch the red contacts']
}
