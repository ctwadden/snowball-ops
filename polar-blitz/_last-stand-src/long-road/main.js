import './retry.js'
import {createWorld,clamp,lerp,wrap} from './world.mjs'
import {createSim,opFor,OPS,GUNS,TOOLS,UPGRADES,LEVELS,KINDS,campaign,settle} from './sim.mjs'
import {createView,SKY} from './view.js'
import {createHud,$} from './hud.js'
import {createAudio} from './audio.js'
import {createMatch,roleIn} from './match.js'
const {hypot,abs,min,max,sin,cos,PI,floor}=Math
const store={get(k,d){try{return JSON.parse(localStorage.getItem('longroad.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('longroad.'+k,JSON.stringify(v))}catch{}}}
const params=new URLSearchParams(location.search)
const touch=params.has('touch')||matchMedia('(pointer:coarse)').matches
const prefs={quality:touch?0:2,sens:1,cam:true,toggleAim:false,invert:false,...store.get('prefs',{})}
let save={...campaign(),...store.get('campaign',{})},world,view,hud,audio=createAudio(),g,mode='load',drop=0,op,free=null,way=null,cine=null,cineNext=0,lastTime=0,acc=0,pick=null
const keys=new Set(),inp={move:[0,0],fire:false,tap:false,aim:false,run:false,jump:false,use:false,hold:false,down:false,sway:[0,0]}
let zoom=1,scopeZoom=6,orbit={yaw:0,pitch:-.16},thermal=false,chase=null,range=0,lead=0,rangeT=0,lag=0,deadAt=null,match=null,invite=(location.hash.match(/^#join=([a-f0-9]{32})$/)||[])[1]||null
document.body.classList.toggle('touch',touch)

// ------------------------------------------------------------------ screens
const show=id=>{for(const s of document.querySelectorAll('.screen'))s.hidden=s.id!==id;$('hud').hidden=!!id&&id!=='none'&&mode!=='pause'&&mode!=='map';document.body.dataset.mode=mode}
const btn=(t,sub='',cls='')=>`<button class="${cls}"><span>${t}</span>${sub?`<small>${sub}</small>`:''}</button>`
function home(){
 mode='home';free=null;leaveRoom();document.exitPointerLock?.();attract()
 const going=save.op>0&&!save.end
 $('home-nav').innerHTML=btn(going?'Continue campaign':'Start campaign',going?`Operation ${save.op+1} · Fortress at ${save.fort}%`:'Five convoys. Starve the fortress.','hot')+btn('Play with friends','2 to 4 players, two sides')+btn('Free ambush','Any weather, any column')+btn('Field manual')+(going?btn('Restart campaign','','flat'):'')
 const b=[...$('home-nav').children];b[0].onclick=()=>{audio.start();if(save.end)save={...campaign(),level:save.level};brief()};b[1].onclick=()=>{audio.start();friends()};b[2].onclick=()=>{audio.start();freeMenu()};b[3].onclick=()=>manual();if(b[4])b[4].onclick=()=>{if(b[4].dataset.sure){save={...campaign(),level:save.level};store.set('campaign',save);home()}else{b[4].dataset.sure=1;b[4].firstChild.textContent='Tap again to erase progress'}}
 levels($('home-level'));show('home')
}
function levels(el){el.innerHTML=Object.entries(LEVELS).map(([k,l])=>`<button data-l="${k}" class="${save.level===k?'on':''}">${l.name}</button>`).join('');for(const b of el.children)b.onclick=()=>{save.level=b.dataset.l;store.set('campaign',save);levels(el)}}
function manual(back=home){
 mode=mode==='pause'?'pause':'home';$('manual-body').innerHTML=`
 <section><h3>The job</h3><p>A supply convoy drives from the tunnel to the fortress. Every truck that arrives makes the fortress stronger. Pick your ground, set the trap, then bring them in.</p></section>
 <section><h3>Four places to hit them</h3>${world.zones.map(z=>`<p><b>${z.name}.</b> ${z.tip}</p>`).join('')}</section>
 <section><h3>Your kit</h3><p><b>AT mines (4)</b> go on the road. <b>C4 (5)</b> sticks to trucks, trees and bridges, and <b>X</b> sets it off. <b>Claymores (6)</b> guard your flanks.</p><p><b>Lynx sniper (2).</b> Hold right mouse to scope, wheel to zoom, Shift to hold your breath. The green circle shows where to hold for range, the green line shows how far to lead.</p><p><b>Drone (Q).</b> Whatever it looks at is marked for everyone. Click to drop a bomb.</p><p><b>Squad (F)</b> sets up where you aim and holds fire until you spring the ambush. <b>V</b> calls them back.</p><p><b>Ammo.</b> Walk over fallen soldiers to take theirs. Your snowmobile holds three full refills.</p></section>
 <section><h3>With friends</h3><p>Two sides take turns. One runs the convoy, the other ambushes it, then you swap. The side that gets more trucks to the fortress wins.</p><p><b>On the convoy:</b> <b>E</b> mans a gun, drives or rides along. <b>F</b> changes seat, or catches you up if you are left behind. <b>X</b> orders the column to keep rolling or to stop and fight. C4 clears a fallen tree.</p></section>
 <section><h3>Keys</h3><div class="keys">${[['WASD','Move'],['Shift','Run, hold breath'],['C / Z','Crouch, prone'],['Space','Jump'],['E','Use, ride, climb, steal'],['R','Reload'],['G','Grenade'],['X','Detonate, weapons free'],['F / V','Place squad, call back'],['Q','Drone'],['T','Thermal'],['M','Map'],['N','Call the convoy now'],['Esc','Pause']].map(([a,b])=>`<kbd>${a}</kbd><span>${b}</span>`).join('')}</div></section>`
 $('manual-back').onclick=back;show('manual')
}
function freeMenu(){
 free??={sky:'day',size:5,armour:false,heli:false}
 const draw=()=>{
  $('free-body').innerHTML=`<label>Conditions</label><div class="seg" id="f-sky">${[['day','Clear'],['dusk','Dusk'],['sunset','Sunset'],['storm','Blizzard'],['night','Night']].map(([k,n])=>`<button data-k="${k}" class="${free.sky===k?'on':''}">${n}</button>`).join('')}</div><label>Column size</label><div class="seg" id="f-size">${[3,5,8,12].map(k=>`<button data-k="${k}" class="${free.size===k?'on':''}">${k}</button>`).join('')}</div><label>Extras</label><div class="seg" id="f-x"><button class="${free.armour?'on':''}">Armour</button><button class="${free.heli?'on':''}">Gunship</button></div><label>Difficulty</label><div class="seg" id="f-l"></div>`
  for(const b of $('f-sky').children)b.onclick=()=>{free.sky=b.dataset.k;draw()};for(const b of $('f-size').children)b.onclick=()=>{free.size=+b.dataset.k;draw()};$('f-x').children[0].onclick=()=>{free.armour=!free.armour;draw()};$('f-x').children[1].onclick=()=>{free.heli=!free.heli;draw()};levels($('f-l'))
 }
 draw();$('free-go').onclick=()=>{
  const pool=['truck','truck','tanker','truck','troop','truck','truck',free.armour?'apc':'troop','truck','tanker','truck'],convoy=[free.armour?'apc':'scout'];for(let i=0;i<free.size-1;i++)convoy.push(pool[i]);if(free.size===3)convoy.splice(1,2,'truck','truck')
  free.op={name:'Free Ambush',sky:free.sky,brief:'Your rules. All upgrades unlocked.',convoy,wait:150,qrf:70,heli:free.heli,free:true};brief()
 };$('free-back').onclick=home;show('free')
}
const maxed=Object.fromEntries(UPGRADES.map(u=>[u.id,1]))
function brief(){
 mode='brief';op=free?.op||opFor(save.op);const gear=free?maxed:save.gear,icons={scout:'Scout car',truck:'Supply truck',tanker:'Fuel tanker',troop:'Troop carrier',apc:'Armoured carrier'}
 $('brief-eyebrow').textContent=free?'Free ambush':`Operation ${save.op+1}`;$('brief-name').textContent=op.name;$('brief-text').textContent=op.brief
 const counts={};op.convoy.forEach(t=>counts[t]=(counts[t]||0)+1)
 $('brief-column').innerHTML=Object.entries(counts).map(([k,n])=>`<div class="${k}"><b>${n}</b>${icons[k]}${n>1?'s':''}</div>`).join('')+(op.heli?'<div class="apc"><b>1</b>Gunship on call</div>':'')
 $('brief-fort').hidden=!!free;$('fort-bar').style.width=save.fort+'%';$('fort-n').textContent=save.fort+'%'
 const shop=()=>{
  $('shop-head').innerHTML=free?'<b>Armoury</b><span>Everything unlocked</span>':`<b>Armoury</b><span><i>${save.salvage}</i> salvage</span>`
  $('shop').innerHTML=UPGRADES.map(u=>{const n=gear[u.id]||0,full=n>=u.max;return `<button data-u="${u.id}" class="${n?'own':''}" ${free||full||save.salvage<u.cost?'disabled':''}><b>${u.name}${u.max>1&&!free?` ${n}/${u.max}`:''}</b><small>${u.text}</small><em>${free||full?'✓':u.cost}</em></button>`}).join('')
  for(const b of $('shop').children)b.onclick=()=>{const u=UPGRADES.find(x=>x.id===b.dataset.u);if(save.salvage<u.cost)return;save.salvage-=u.cost;save.gear[u.id]=(save.gear[u.id]||0)+1;store.set('campaign',save);audio.on('bank');shop()}
 };shop()
 const map=$('brief-map'),paint=()=>{const S=map.width;hud.map(map.getContext('2d'),S,{drop,names:true});const d=world.drops[drop],z=world.zones.find(z=>z.id===d.zone);$('drop-tip').innerHTML=`<b>${d.name}</b> ${z.name}. ${z.tip}`;$('drop-list').innerHTML=world.drops.map((d,i)=>`<button class="${i===drop?'on':''}">${i+1}</button>`).join('');[...$('drop-list').children].forEach((b,i)=>b.onclick=()=>{drop=i;paint()})}
 map.onclick=e=>{const r=map.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2700-1350,z=(e.clientY-r.top)/r.height*2700-1350;let b=0,bd=1e9;world.drops.forEach((d,i)=>{const q=hypot(d.x-x,d.z-z);if(q<bd){bd=q;b=i}});if(bd<190){drop=b;paint()}}
 paint();$('brief-go').onclick=()=>{audio.start();deploy()};$('brief-back').onclick=home;show('brief')
}
function begin(sim,sky,kept){if(!kept)world.reset();view.reset();hud.clear();g=sim;view.setSky(sky);acc=0;cine=null;way=null;deadAt=null;thermal=false;chase=null;keys.clear()}
function deploy(){inp.aim=inp.fire=false;
 const gear=free?{...maxed,mine:2,c4:2}:save.gear
 world.reset();begin(createSim(world,{op,level:save.level,gear,drop:world.drops[drop]}),op.sky)
 mode='play';show('none');lock();hud.big(op.name,world.drops[drop].name+' · '+world.drops[drop].zone.replace('mile','Dead Mile').replace('pine','Blackpine').replace('bridge',"Widow's Bridge").replace('throat','The Throat'),4)
 hud.log('You have '+op.wait+' seconds before they leave the tunnel. Set your trap.');if(!free&&save.op===0)g.teach=1
}
function attract(){
 const a=createSim(world,{op:{...OPS[4],sky:['day','sunset','dusk','night'][floor(Math.random()*4)],qrf:0,heli:false},level:'easy',drop:world.drops[5]});begin(a,a.op.sky);a.demo=true;a.player.safe=1e9;a.player.hp=0;a.player.lives=0;a.player.dead=1e9;a.mates.length=0;a.rides.length=0;a.act.launch();a.ev.length=0
 const s0=520;a.vehicles.forEach((v,i)=>{v.s=s0-i*25;v.speed=11});tour.t=0;tour.k=-1
}
// ------------------------------------------------------------------ playing with friends
const note=t=>{const el=$('note');if(el.textContent!==t)el.textContent=t;el.hidden=!t}
function leaveRoom(){if(match){match.close();match=null}note('');if(invite){invite=null;history.replaceState(null,'',location.pathname+location.search)}}
function friends(msg=''){
 mode='room';const join=!!invite;$('fr-title').textContent=join?'Join the match':'Play with friends';$('fr-text').textContent=msg||(join?'Your friend is waiting. Pick a name and jump in.':'Two sides take turns. One runs the supply convoy, the other ambushes it. Then you swap. The side that gets more trucks to the fortress wins.')
 $('fr-text').classList.toggle('bad',!!msg);$('fr-name').value=prefs.name||'';$('fr-go').textContent=join?'Join':'Open a room';$('fr-back').onclick=()=>{audio.start();home()}
 const go=()=>{audio.start();prefs.name=$('fr-name').value.trim().slice(0,14);store.set('prefs',prefs);enter()};$('fr-go').onclick=go;$('fr-name').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')go()};show('friends')
}
function enter(){
 const key=invite;if(!beat)try{beat=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),16)'],{type:'text/javascript'})));beat.onmessage=tick}catch{}
 $('fr-go').textContent=key?'Connecting…':'Opening…'
 match=createMatch({invite:key,me:{name:prefs.name,drop},world,status:note,start:startRound,changed:()=>queueMicrotask(roomScreen),failed:m=>{note('');const was=invite;match=null;if(mode!=='home'&&mode!=='room')attract();document.exitPointerLock?.();audio.hush();invite=was;friends(m)}})
 if(params.has('debug'))match.debug=true
}
function startRound(sim,spec){
 inp.aim=inp.fire=false;begin(sim,spec.op.sky,true);overT=0;orbit={yaw:0,pitch:-.16,t:-9};mode='play';show('none');lock()
 const esc=g.player.team<0;hud.big(esc?'Run the convoy':'Ambush the convoy',esc?'Get the supply trucks to the fortress':'Stop the supply trucks',5)
}
// Two or three short pointers for whichever side you are on.
function advice(){
 const p=g.player,key=(k,t)=>`<kbd>${k}</kbd>${t}`;if(g.over)return ''
 if(!touch&&!locked()&&!params.has('debug'))return '<b>Click to take control.</b>'
 if(p.hp<=0)return ''
 if(p.team<0){
  const near=min(1e9,...g.vehicles.filter(v=>g.alive(v)&&v.state!=='drop').map(v=>hypot(v.x-p.x,v.z-p.z)))
  if(!g.launched)return p.ride?`<b>Hold tight.</b> ${key('F','changes seat.')} Press ${key('N','when you are ready to roll.')}`:`<b>Get in a vehicle.</b> Walk up and press ${key('E','to man a gun, drive or ride along.')}`
  if(!p.ride&&near>90)return `<b>The convoy is leaving you.</b> Press ${key('F','to catch up.')}`
  if(g.contact&&g.calm<8&&!(g.push>g.time)&&g.vehicles.some(v=>v.state==='halt'))return `<b>They are stopped.</b> Clear the ambush, or press ${key('X','to order everyone to keep rolling.')}`
  if(g.blocks.some(b=>b.kind==='tree'&&!b.pass)&&p.kit.c4>0&&g.vehicles.some(v=>v.state==='halt'))return `<b>The road is blocked.</b> Press ${key('5','and put C4 by the tree, then')}${key('X','to blow it clear.')}`
  return ''
 }
 if(!g.launched)return `<b>Set the trap.</b> ${key('4','for mines on the road,')} ${key('5','for charges on trees,')} ${key('F','to place your squad. Press')} ${key('N','when ready.')}`
 if(!g.contact)return g.time%40<9?`<b>They can drive, shoot and disarm mines.</b> Spread your traps out and stay hidden.`:''
 return ''
}
const SKIES=[['day','Clear'],['dusk','Dusk'],['sunset','Sunset'],['storm','Blizzard'],['night','Night']]
function roomScreen(){
 if(!match||match.dead)return
 const M=match.M,me=match.me
 if(M.phase==='round'&&match.sim){if(mode==='room')mode='play';return}
 if(mode!=='room'){mode='room';document.exitPointerLock?.();audio.hush();attract();if(M.phase==='end'){const w=match.winner();audio.on('over',{good:!w||w===me?.team})}else if(M.phase==='between')audio.on('bank')}
 if(!me||!match.url&&match.host)return
 const esc=x=>String(x).replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`),who=t=>match.names(t).map(esc).join(' & ')||'Computer',lobby=M.phase==='lobby',late=M.phase==='round',n=min(M.round,M.rounds-1),role=roleIn(me.team,n),w=match.winner()
 $('rm-eye').textContent=late?'Match in progress':lobby?'Lobby':M.phase==='end'?'Final result':`Round ${M.round} of ${M.rounds} finished`
 $('rm-title').textContent=late?'You are in the next round':lobby?'Pick your sides':M.phase==='end'?(!w?'Dead heat':w===me.team?'Your side wins':'Their side wins'):role<0?'Next: run the convoy':'Next: set the ambush'
 const row=t=>{const k=t>0?'a':'b',list=M.seats.map((q,i)=>({...q,i})).filter(q=>q.on&&q.team===t);return `<button data-t="${t}" class="${me.team===t?'on':''} ${M.phase==='end'&&w===t?'won':''}" ${lobby&&me.team!==t?'':'disabled'}><small>${lobby?t>0?'Ambush first':'Convoy first':roleIn(t,n)<0&&M.phase!=='end'?'Convoy next':M.phase!=='end'?'Ambush next':w===t?'Winner':'&nbsp;'}</small>${list.map(q=>`<b>${esc(q.name)}${q.i===match.seat?' <i>you</i>':''}</b>`).join('')||'<b class="cpu">Computer</b>'}${lobby?'':`<em>${M.score[k]}<span>truck${M.score[k]===1?'':'s'} through</span></em>`}</button>`}
 $('rm-sides').innerHTML=row(1)+row(-1);for(const b of $('rm-sides').children)b.onclick=()=>match.set({team:+b.dataset.t})
 $('rm-log').innerHTML=M.log.map((l,i)=>`<p><b>Round ${i+1}</b> ${who(l.t==='a'?1:-1)} got ${l.got} of ${l.of} trucks through (${l.far}% of the way on average)</p>`).join('')+(M.log.length?`<table><tr><th>Round ${M.log.length}</th><th>Kills</th><th>Deaths</th></tr>${M.log.at(-1).list.map(q=>`<tr><td>${esc(q.name)}</td><td>${q.kills}</td><td>${q.deaths}</td></tr>`).join('')}</table>`:'')+(M.phase==='end'&&M.score.a===M.score.b&&w?'<p>Level on trucks, so the side whose trucks got further wins.</p>':'')
 $('rm-invite').hidden=!match.host||M.seats.filter(q=>q?.on).length>=4;$('rm-url').value=match.url
 $('rm-copy').onclick=async()=>{const b=$('rm-copy');if(touch&&navigator.share)try{await navigator.share({title:'Whiteout: Long Road',url:match.url});return}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(match.url)}catch{$('rm-url').select();document.execCommand?.('copy')}b.textContent='Copied';setTimeout(()=>b.textContent='Copy link',1600)}
 $('rm-rules').innerHTML=match.host&&lobby?`<label>Conditions</label><div class="seg">${SKIES.map(([k,t])=>`<button data-sky="${k}" class="${M.sky===k?'on':''}">${t}</button>`).join('')}</div><label>Length</label><div class="seg">${[[2,'Each side once'],[4,'Each side twice']].map(([k,t])=>`<button data-n="${k}" class="${M.rounds===k?'on':''}">${t}</button>`).join('')}</div>`:''
 for(const b of $('rm-rules').querySelectorAll('button'))b.onclick=()=>match.rule(b.dataset.sky?{sky:b.dataset.sky}:{rounds:+b.dataset.n})
 $('rm-go').hidden=!match.host||late;$('rm-go').textContent=lobby?'Start the match':M.phase==='end'?'Play again':'Start round '+(M.round+1);$('rm-go').onclick=()=>{audio.start();if(M.phase==='end')match.lobby();else match.next()}
 $('rm-wait').textContent=match.host?lobby?'Empty sides and spare places are played by the computer.':'':late?'The host will bring you in when this round ends.':'Waiting for the host to start.'
 $('rm-leave').onclick=()=>home()
 const m=$('rm-map'),paint=()=>{hud.map(m.getContext('2d'),m.width,{drop,names:true});const d=world.drops[drop],z=world.zones.find(z=>z.id===d.zone);$('rm-tip').innerHTML=`<b>Your ambush drop: ${d.name}.</b> ${z.tip}`;$('rm-drops').innerHTML=world.drops.map((d,i)=>`<button class="${i===drop?'on':''}">${i+1}</button>`).join('');[...$('rm-drops').children].forEach((b,i)=>b.onclick=()=>pick(i))},pick=i=>{drop=i;match.set({drop:i});paint()}
 m.onclick=e=>{const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2700-1350,z=(e.clientY-r.top)/r.height*2700-1350;let b=0,bd=1e9;world.drops.forEach((d,i)=>{const q=hypot(d.x-x,d.z-z);if(q<bd){bd=q;b=i}});if(bd<190)pick(b)}
 paint();show('room')
}
// Keep a hidden tab's match alive without drawing it.
function background(dt){
 acc=min(.2,acc+dt);inp.move=[0,0];inp.fire=inp.tap=inp.aim=inp.use=inp.jump=false
 while(acc>=1/60){match.before();g.step(inp,1/60);match.after(inp);acc-=1/60}
 handleEvents();if(g.over&&match.host&&(overT+=dt)>4){overT=0;match.finish(g.over)}
}
function report(){
 mode='report';document.exitPointerLock?.();const o=g.over,s=g.stat,before=save.fort,good=s.destroyed+s.stolen>s.delivered
 if(!free){save=settle(save,o);store.set('campaign',save)}
 $('rep-eye').textContent=op.name;$('rep-title').textContent=!s.delivered?'Nothing got through':good?'Convoy broken':o.why==='lost'?'Squad pulled out':'They got through'
 $('rep-stats').innerHTML=[['Trucks destroyed',s.destroyed],['Trucks stolen',s.stolen],['Trucks that got through',s.delivered],['Enemies down',s.kills],['Headshots',s.heads],['Longest shot',s.long?Math.round(s.long)+' m':'0 m'],['Accuracy',s.shots?Math.round(100*min(1,s.hits/s.shots))+'%':'0%'],['Squad standing',s.mates+' / '+s.squad]].map(([a,b])=>`<div><b>${b}</b><span>${a}</span></div>`).join('')
 $('rep-medals').innerHTML=o.medals.length?o.medals.map(([a,b])=>`<div><b>${a}</b><span>${b}</span></div>`).join(''):'<p>No medals this time. Try stopping the whole column without being seen.</p>'
 $('rep-fort').hidden=!!free;$('rep-bar').style.width=before+'%';setTimeout(()=>$('rep-bar').style.width=save.fort+'%',500);$('rep-fn').textContent=free?'':`${before}% → ${save.fort}%`;$('rep-salvage').textContent=free?'':`+${o.salvage} salvage`
 const end=!free&&save.end;if(end){$('rep-title').textContent=end==='won'?'The fortress has fallen':'The fortress holds';$('rep-eye').textContent=end==='won'?'Campaign won':'Campaign lost'}
 $('rep-go').firstChild.textContent=free?'Run it again':end?'New campaign':'Next operation';$('rep-go').onclick=()=>{if(free){brief();return}if(end)save={...campaign(),level:save.level};store.set('campaign',save);drop=0;brief()};$('rep-home').onclick=home
 audio.hush();audio.on('over',{good});show('report')
}
function pause(e){
 if(mode!=='play'||params.has('debug')&&e==='auto')return;mode='pause';document.exitPointerLock?.();audio.hush()
 const draw=()=>{$('pause-body').innerHTML=`<div class="seg">${btn('Sound '+(audio.muted?'off':'on'))}${btn('Bullet camera '+(prefs.cam?'on':'off'))}</div><div class="seg">${btn('Aim: '+(prefs.toggleAim?'toggle':'hold'))}${btn('Invert look '+(prefs.invert?'on':'off'))}</div><label>Look speed <output>${prefs.sens.toFixed(1)}</output></label><input type="range" min="0.3" max="2.5" step="0.1" value="${prefs.sens}"><label>Graphics (reloads the game)</label><div class="seg">${['Low','Medium','High'].map((n,i)=>btn(n,'',prefs.quality===i?'on':'')).join('')}</div>`
  const b=$('pause-body').querySelectorAll('button'),set=()=>{store.set('prefs',prefs);draw()};b[0].onclick=()=>{audio.mute();draw()};b[1].onclick=()=>{prefs.cam=!prefs.cam;set()};b[2].onclick=()=>{prefs.toggleAim=!prefs.toggleAim;set()};b[3].onclick=()=>{prefs.invert=!prefs.invert;set()};for(const i of [0,1,2])b[4+i].onclick=()=>{prefs.quality=i;store.set('prefs',prefs);location.reload()}
  const r=$('pause-body').querySelector('input');r.oninput=()=>{prefs.sens=+r.value;store.set('prefs',prefs);$('pause-body').querySelector('output').textContent=prefs.sens.toFixed(1)}}
 draw();$('pause-go').onclick=resume;$('pause-man').onclick=()=>manual(()=>show('pause'));$('pause-quit').firstChild.textContent=match?'Leave match':'Quit to menu';$('pause-eye').textContent=match?'The match keeps going':'Paused';$('pause-quit').onclick=()=>{audio.hush();home()};show('pause')
}
function resume(){mode='play';show('none');lock();lastTime=performance.now()}
function mapScreen(){
 if(mode==='map'){resume();return}if(mode!=='play')return;mode='map';document.exitPointerLock?.()
 const m=$('big-map'),c=m.getContext('2d'),paint=()=>hud.map(c,m.width,{names:true,g,way});paint();m.onclick=e=>{const r=m.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*2700-1350,z=(e.clientY-r.top)/r.height*2700-1350;way=way&&hypot(way.x-x,way.z-z)<60?null:{x,z};paint()};$('map-close').onclick=resume;$('map-note').textContent=match?'The match keeps going while you look. Click anywhere to drop a marker.':'The game waits while you look. Click anywhere to drop a marker.';show('map')
}

// ------------------------------------------------------------------ input
const lock=()=>{if(!touch)try{$('world').requestPointerLock?.()?.catch?.(()=>{})}catch{}}
const locked=()=>document.pointerLockElement===$('world')
function look(dx,dy,k=1){
 if(mode!=='play'||cine)return
 const s=.0021*prefs.sens*k/(zoom>1.2?zoom*.82:1),y=dy*(prefs.invert?-1:1);const d=g.drone,p=g.player
 if(d.on){d.yaw=wrap(d.yaw+dx*s*1.1);d.pitch=clamp(d.pitch-y*s*1.1,-1.55,.5)}
 else if(p.ride&&p.seat!=='gun'){orbit.yaw+=dx*s;orbit.pitch=clamp(orbit.pitch-y*s,-.9,.35);orbit.t=g.time}
 else{p.yaw=wrap(p.yaw+dx*s);p.pitch=clamp(p.pitch-y*s,-1.5,1.5)}
}
const act={
 KeyR:()=>g.act.reload(),KeyC:()=>g.drone.on||g.act.stance(1),KeyZ:()=>g.act.stance(2),KeyG:()=>g.act.frag(),KeyQ:()=>g.act.drone(),KeyX:()=>g.act.spring(),KeyF:()=>g.player.team>0?g.act.squad():g.player.ride?g.act.shift():g.act.rejoin(),KeyV:()=>g.player.team>0?g.act.follow():g.act.rejoin(),KeyM:mapScreen,Tab:mapScreen,Escape:pause,KeyP:pause,
 Digit1:()=>g.act.gun(0),Digit2:()=>g.act.gun(1),Digit3:()=>g.act.gun(2),Digit4:()=>g.act.tool('mine'),Digit5:()=>g.act.tool('c4'),Digit6:()=>g.act.tool('claymore'),
 KeyE:()=>{g.act.use();if(g.player.ride){orbit={yaw:0,pitch:-.16,t:-9};chase=null}},
 KeyT:()=>{if(g.drone.on||match||free||save.gear.thermal)thermal=!thermal;else hud.log('The thermal scope is in the armoury. Your drone has one built in.')},
 KeyN:()=>{if(!g.launched)g.act.launch();else if(match)return;else if(g.canFinish)g.act.finish('done');else hud.log('Supply trucks are still moving.')},
}
addEventListener('keydown',e=>{
 if(e.code==='Tab'||e.code==='Space'&&mode==='play')e.preventDefault()
 if(mode==='map'&&['KeyM','Tab','Escape'].includes(e.code)){resume();return}
 if(mode==='pause'&&e.code==='Escape'){resume();return}
 if(mode!=='play'||e.repeat||e.metaKey||e.ctrlKey&&e.code!=='ControlLeft')return
 keys.add(e.code);if(!g.over)act[e.code]?.()
})
addEventListener('keyup',e=>keys.delete(e.code));addEventListener('blur',()=>{keys.clear();inp.fire=inp.aim=false})
addEventListener('mousemove',e=>{if(locked())look(e.movementX,e.movementY);else if(mode==='play'&&e.buttons&&!touch)look(e.movementX,e.movementY,1.6)})
$('world').addEventListener('mousedown',e=>{if(touch||mode!=='play')return;if(!locked()){lock()}audio.start();if(e.button===0){inp.fire=true;inp.tap=true}if(e.button===2)inp.aim=prefs.toggleAim?!inp.aim:true})
addEventListener('mouseup',e=>{if(touch)return;if(e.button===0)inp.fire=false;if(e.button===2&&!prefs.toggleAim)inp.aim=false})
addEventListener('contextmenu',e=>e.preventDefault())
let wasLocked=false;document.addEventListener('pointerlockchange',()=>{if(!locked()&&wasLocked&&mode==='play')pause('auto');wasLocked=locked()})
addEventListener('wheel',e=>{if(mode!=='play')return;const p=g.player;if(p.gun===1&&p.aim>.5)scopeZoom=clamp(scopeZoom*(e.deltaY<0?1.22:.82),4,16);else if(!p.ride&&!g.drone.on&&abs(e.deltaY)>3&&performance.now()-lag>220){lag=performance.now();g.act.gun((p.gun+(e.deltaY>0?1:p.hammer?2:1))%(p.hammer?3:2))}},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause('auto')})
// A match must go on while this tab is in the background, and browsers only slow page timers, not workers.
let beat=null,beatT=0;const tick=()=>{const t=performance.now();if(document.hidden&&match?.sim){background(Math.min(.12,(t-beatT)/1000));lastTime=t}beatT=t}
$('slots').addEventListener('click',e=>{const k=e.target.closest('button')?.dataset.slot;if(k)act[{G:'KeyG',Q:'KeyQ'}[k]||'Digit'+k]?.()})
$('spring').onclick=()=>g?.act.spring();$('prompt').onpointerdown=()=>{inp.useT=true;act.KeyE()};addEventListener('pointerup',()=>inp.useT=false)
$('mute').onclick=()=>{audio.start();audio.mute();$('mute').textContent=audio.muted?'Sound off':'Sound on'};$('mute').textContent=audio.muted?'Sound off':'Sound on'
// Touch: left half moves, right half looks, buttons sit over both.
if(touch){
 let stick=null,eye=null;const pad=$('pad'),nub=pad.firstElementChild
 const surf=$('world');surf.addEventListener('pointerdown',e=>{if(mode!=='play')return;audio.start();if(e.clientX<innerWidth*.42&&!stick){stick={id:e.pointerId,x:e.clientX,y:e.clientY};pad.style.left=e.clientX+'px';pad.style.top=e.clientY+'px';pad.classList.add('on')}else if(!eye)eye={id:e.pointerId,x:e.clientX,y:e.clientY}})
 addEventListener('pointermove',e=>{if(stick?.id===e.pointerId){const dx=clamp((e.clientX-stick.x)/48,-1,1),dy=clamp((e.clientY-stick.y)/48,-1,1);inp.pad=[dx,-dy];inp.padRun=dy<-.96;nub.style.transform=`translate(${dx*34}px,${dy*34}px)`}else if(eye?.id===e.pointerId){look(e.clientX-eye.x,e.clientY-eye.y,2.5);eye.x=e.clientX;eye.y=e.clientY}})
 const end=e=>{if(stick?.id===e.pointerId){stick=null;inp.pad=null;inp.padRun=false;nub.style.transform='';pad.classList.remove('on')}if(eye?.id===e.pointerId)eye=null;if(inp.fireId===e.pointerId){inp.fire=false;inp.fireId=null}if(inp.jumpId===e.pointerId)inp.padJump=false;if(inp.downId===e.pointerId)inp.padDown=false}
 addEventListener('pointerup',end);addEventListener('pointercancel',end)
 const tap=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();if(mode==='play')fn(e)})
 tap('t-fire',e=>{inp.fire=inp.tap=true;inp.fireId=e.pointerId;eye={id:e.pointerId,x:e.clientX,y:e.clientY}});tap('t-aim',()=>{inp.aim=!inp.aim});tap('t-jump',e=>{inp.padJump=true;inp.jumpId=e.pointerId});tap('t-low',e=>{if(g.drone.on){inp.padDown=true;inp.downId=e.pointerId}else{const s=g.player.stance;g.act.stance(s===2?2:s+1)}})
 tap('t-load',()=>act.KeyR());tap('t-zoom',()=>{if(g.drone.on)act.KeyT();else scopeZoom=scopeZoom>10?4:scopeZoom*1.6});tap('t-squad',()=>act.KeyF());tap('t-map',mapScreen);tap('t-pause',pause);tap('t-go',()=>act.KeyN())
}
function read(){
 const k=c=>keys.has(c)?1:0
 inp.move=inp.pad||[k('KeyD')-k('KeyA')+k('ArrowRight')-k('ArrowLeft'),k('KeyW')-k('KeyS')+k('ArrowUp')-k('ArrowDown')]
 inp.run=!!(k('ShiftLeft')||k('ShiftRight')||inp.padRun);inp.hold=inp.run||touch&&g.player.aim>.8;inp.jump=!!(k('Space')||inp.padJump);inp.down=!!(k('KeyC')||k('ControlLeft')||inp.padDown);inp.use=!!(k('KeyE')||inp.useT)
 if(g.drone.on&&inp.fire&&!inp.tap)inp.fire=false
}

// ------------------------------------------------------------------ bullet camera
function predict(s){
 // Run the shot forward against moving targets to see whether it is worth watching.
 let {x,y,z,vx,vy,vz}=s
 for(let t=0;t<1.7;t+=1/60){
  vy-=9.81/60;const l=hypot(vx,vy,vz)/60,dx=vx/60/l,dy=vy/60/l,dz=vz/60/l,c=world.cast(x,y,z,dx,dy,dz,l)
  for(const f of g.foes){
   if(f.hp<=0||f.state==='gone'||f.state==='ride'&&f.v.K.heavy)continue;const v=f.state==='ride'?f.v:null;let hx=f.x,hy=f.y+(v?g.seat(v,f.seat)[1]*0+.62:(f.low?1.15:1.78)-.13),hz=f.z
   if(v){hx+=sin(v.yaw)*v.speed*t;hz-=cos(v.yaw)*v.speed*t}
   const px=hx-x,py=hy-y,pz=hz-z,a=clamp(px*dx+py*dy+pz*dz,0,l),m=hypot(px-dx*a,py-dy*a,pz-dz*a);if(m<.22&&(!c.kind||a<c.t))return {f,t,head:true}
  }
  for(const v of g.vehicles)if(v.K.fuel&&g.alive(v)&&hypot(v.x-x,v.z-z)<4&&abs(v.y+2-y)<1.1&&v.hp<160)return {v,t}
  if(c.kind)return null;x+=vx/60;y+=vy/60;z+=vz/60
 }
}
function bulletCam(s){
 if(match||!prefs.cam||s.gun!=='lynx'||g.time<cineNext||g.player.hurt>g.time-2)return
 const hit=predict(s);if(!hit||hit.t*660<105)return
 cine={s,t:hit.t,hold:0,side:Math.random()<.5?-1:1,who:hit.f||hit.v};cineNext=g.time+9
}

// ------------------------------------------------------------------ camera
function camera(dt){
 const p=g.player,d=g.drone
 if(cine){
  const s=cine.s,live=g.shots.includes(s),v=hypot(s.vx,s.vy,s.vz);if(!live)cine.hold+=dt;else{const k=clamp(s.t/cine.t);cine.k=k;const back=lerp(1.5,2.6,k),a=Math.atan2(s.vx,-s.vz),c=cine.side*.34
   cine.cam={mode:'cine',x:s.x-s.vx/v*back+cos(a)*c,y:max(world.height(s.x,s.z)+.4,s.y-s.vy/v*back+.24),z:s.z-s.vz/v*back+sin(a)*c,yaw:a-c*.12,pitch:Math.asin(s.vy/v)-.06,zoom:1.15,bullet:s,cine:true}}
  if(cine.cam){cine.cam.bullet=live?s:null;if(cine.hold>.85||inp.tap&&cine.hold>.1){cine=null}else return cine.cam}else cine=null
 }
 if(d.on)return {mode:'drone',x:d.x,y:d.y,z:d.z,yaw:d.yaw,pitch:d.pitch,zoom:inp.aim?3:1.05,thermal:thermal,roll:-clamp((d.vx*cos(d.yaw)+d.vz*sin(d.yaw))*.004,-.1,.1)}
 if(p.hp<=0&&!g.demo){deadAt??={x:p.x,y:p.y,z:p.z,t:0};deadAt.t+=dt;const a=deadAt.t*.25,x=deadAt.x+sin(a)*6,z=deadAt.z+cos(a)*6;return {mode:'dead',x,z,y:max(world.height(x,z)+1.4,deadAt.y+3.4),yaw:Math.atan2(deadAt.x-x,-(deadAt.z-z)),pitch:-.42,zoom:1}}
 deadAt=null
 if(p.ride&&p.seat==='gun'){chase=null;return {mode:'gun',x:p.x,y:p.y+p.eye,z:p.z,yaw:p.yaw,pitch:p.pitch,zoom:inp.aim?1.8:1}}
 if(p.ride){
  const r=p.ride,truck=r.type!=='sled';if(g.time-(orbit.t??-9)>1.6)orbit.yaw*=Math.exp(-dt*2.4)
  const yaw=r.yaw+orbit.yaw,len=(truck?11:5.2)+abs(r.speed)*.07,pitch=orbit.pitch,tx=r.x-sin(yaw)*len*cos(pitch),tz=r.z+cos(yaw)*len*cos(pitch),hy=r.y+(truck?3.2:1.5)
  let ty=max(world.height(tx,tz)+.8,hy-sin(pitch)*len);chase??={x:tx,y:ty,z:tz};const k=1-Math.exp(-dt*11);chase.x+=(tx-chase.x)*k;chase.z+=(tz-chase.z)*k;chase.y+=(ty-chase.y)*(1-Math.exp(-dt*7));chase.y=max(chase.y,world.height(chase.x,chase.z)+.6)
  const ax=r.x-chase.x,az=r.z-chase.z,l=hypot(ax,az);return {mode:'ride',...chase,yaw:Math.atan2(ax,-az),pitch:Math.atan2(hy+.3-chase.y,l),roll:-(r.steer||0)*.04*min(1,abs(r.speed)/15),zoom:1-.1*clamp(r.speed/30)}
 }
 chase=null
 const scoped=p.gun===1&&p.aim>.92,z=scoped?scopeZoom:lerp(1,p.tool?1:GUNS[p.gun].zoom*(p.gun===1?.45:1),p.aim)
 // Scope sway settles when prone or holding breath.
 const amp=p.gun===1&&p.aim>.5?[.0048,.0027,.0011][p.stance]*(p.holdB?.1:1)*(1+hypot(p.vx,p.vz)*.5)*(g.time-p.hurt<1.5?2.2:1):0,t=g.time
 inp.sway=[(sin(t*1.13)+.5*sin(t*2.7+1))*amp,(cos(t*.93)+.45*sin(t*2.2))*amp*.8]
 const bob=p.air?0:sin(p.walk*2)*.022*min(1,hypot(p.vx,p.vz)/5)*(1-p.aim)
 return {mode:'foot',x:p.x,y:p.y+p.eye+bob,z:p.z,yaw:p.yaw,pitch:p.pitch,zoom:z,scope:scoped,sway:inp.sway,thermal:scoped&&thermal&&(match||free||save.gear.thermal),assist:match?true:LEVELS[save.level].hold}
}
const tour={t:0}
function demoCam(dt){
 tour.t+=dt;const vs=g.vehicles.filter(v=>v.state==='drive'),v=vs[min(2,vs.length-1)];if(!v||v.s>world.length-500){attract();return demoCam(0)}
 const k=floor(tour.t/11)%3,q=(tour.t%11)/11;let x,y,z,tx=v.x,ty=v.y+1.6,tz=v.z
 if(k===0){const a=v.yaw+PI-.75+q*.5;x=v.x+sin(a)*17;z=v.z-cos(a)*17;y=v.y+4.5+q*2}
 else if(k===1){if(tour.k!==floor(tour.t/11)){const s=world.along(min(world.length-10,v.s+66),-9);tour.fix={x:s.x,z:s.z,y:max(s.y+1,world.height(s.x,s.z)+1.2)}}({x,y,z}=tour.fix)}
 else{const a=v.yaw+1.1+q*.4;x=v.x+sin(a)*52;z=v.z-cos(a)*52;y=max(v.y+21,world.height(x,z)+9)}
 tour.k=floor(tour.t/11);y=max(y,world.height(x,z)+1);const a=Math.atan2(tx-x,-(tz-z));return {mode:'demo',x,y,z,yaw:a-.19,pitch:Math.atan2(ty-y,hypot(tx-x,tz-z))+.02,zoom:1,cine:true}
}
function measure(o,dt){
 rangeT-=dt;if(!o.scope||rangeT>0)return;rangeT=.12
 const p=g.player,[dx,dy,dz]=g.act.aimDir(p.yaw+inp.sway[0],p.pitch+inp.sway[1]),c=world.cast(p.x,o.y,p.z,dx,dy,dz,1400);range=c.kind?c.t:0;lead=0
 let best=.05;for(const t of p.team>0?[...g.vehicles,...g.foes,g.heli,...g.players.filter(q=>q.team<0)]:[...g.mates,...g.rides,...g.players.filter(q=>q.team>0)]){if(!t||t.state==='gone'||t.state==='ride'||t.hp<=0)continue;const x=t.x-p.x,y=t.y+1.4-o.y,z=t.z-p.z,l=hypot(x,y,z),a=Math.acos(clamp((x*dx+y*dy+z*dz)/l,-1,1));if(a<best&&(l<range+25||!range)){best=a;range=l;const s=t.speed||0;lead=s>1?s*l/660*(sin(t.yaw)*cos(p.yaw)-cos(t.yaw)*sin(p.yaw))*(1):0}}
}
// Touch screens have buttons instead of keys.
function tapped(t){
 if(!touch||!t)return t
 const names={4:'Mine',5:'C4',6:'Claymore',2:'Lynx',Q:'Drone',Z:'Low',E:'the on-screen prompt',Shift:'the stick pushed right up',N:match?'Ready':'Convoy',X:'the order button',F:g.player.team>0?'Squad':g.player.ride?'Seat':'Rejoin'}
 return t.replace(/<kbd>(\w+)<\/kbd>/g,(m,k)=>`<b class="tap">${names[k]||k}</b> `).replace('Hold right mouse','Tap <b class="tap">Aim</b>').replace('and click on','and tap Fire over')
}
// A short guided checklist on the first operation.
function tutor(){
 if(match)return advice()
 if(!g.teach||g.over)return ''
 const p=g.player,road=world.toRoad(p.x,p.z).d,has=k=>g.traps.some(t=>t.kind===k),list=[
  [()=>g.flew,`<b>Scout first.</b> Press <kbd>Q</kbd> to launch the drone, look around, then <kbd>Q</kbd> again to land it.`],
  [()=>road<45||has('mine'),`<b>Get to the road.</b> Press <kbd>E</kbd> at the snowmobile to ride down, or run with <kbd>Shift</kbd>.`],
  [()=>has('mine'),`<b>Lay mines.</b> Press <kbd>4</kbd> and click on the wheel tracks. Spread them out so trucks cannot swerve past.`],
  [()=>g.mates.some(m=>m.order==='hold'),`<b>Place your squad.</b> Aim at cover overlooking the road and press <kbd>F</kbd>. They hold fire until you spring it.`],
  [()=>g.launched,`<b>Find your own spot.</b> Get up high, press <kbd>2</kbd> for the sniper rifle and <kbd>Z</kbd> to go prone. Press <kbd>N</kbd> when you are ready for them.`],
  [()=>g.contact,`<b>Wait for it.</b> Let the lead car reach your mines. Hold right mouse to scope, <kbd>Shift</kbd> to steady. Drivers are the best target.`]]
 if(g.drone.on)g.flew=true
 const i=list.findIndex(([ok])=>!ok());if(i<0){g.teach=0;return ''}return `<i>${i+1}/${list.length}</i>${list[i][1]}`
}
function handleEvents(){
 for(const raw of g.ev){
  const e=g.hear(raw,g.player);if(!e)continue
  view.on(e);if(!g.demo){hud.on(e,g.player.team);audio.on(e.k,e)}
  if(e.k==='shot'&&e.mine&&e.s)bulletCam(e.s)
  if(e.k==='died'){inp.aim=inp.fire=false;thermal=false}
  if(e.k==='drone'&&!e.on)thermal=false
  if(e.k==='mount'&&e.r){orbit={yaw:0,pitch:-.16,t:-9};chase=null}
 }
 g.ev.length=0
}
let overT=0
function frame(t){
 requestAnimationFrame(frame);if(mode==='load'||document.hidden&&match?.sim)return
 if(mode==='play')view.pace(t-lastTime)
 step(min(match?.sim?.12:.05,(t-lastTime)/1000||.016));lastTime=t
}
function step(dt){
 const online=match?.sim&&match.sim===g,run=online||mode==='play'||mode==='home'||mode==='report'||mode==='room'
 if(run){
  if(mode==='play')read();else{inp.move=[0,0];inp.fire=inp.tap=inp.aim=false}
  const p=g.player,scale=cine?(cine.hold?.3:cine.k>.72?.07:.2):1
  acc+=dt*scale;let n=0
  while(acc>=1/60&&n++<(online?8:4)){if(online)match.before();g.step(cine?{...inp,fire:false,tap:false,move:[0,0]}:inp,1/60);if(online)match.after(inp);inp.tap=false;acc-=1/60;if(p.kick){p.pitch=clamp(p.pitch+p.kick,-1.5,1.5);p.yaw+=p.kick*(Math.random()-.5)*.6;p.kick=0}}
  if(cine){ // Keep the round moving smoothly between fixed steps while time is slowed.
   const s=cine.s;if(g.shots.includes(s)){s.sx??=0}}
  handleEvents()
  if(online){if(g.over&&match.host&&(overT+=dt)>4){overT=0;match.finish(g.over)}else if(!g.over)overT=0;note(match.silent>2500?'Waiting for the host…':'')}
  else if(g.over&&mode==='play'){overT+=dt;if(overT>2.6){overT=0;report()}}else overT=0
 }
 const o=g.demo?demoCam(run?dt:0):camera(run?dt:0);zoom=o.zoom
 if(cine&&g.shots.includes(cine.s)){const s=cine.s,f=acc;o.x+=s.vx*f;o.y+=s.vy*f;o.z+=s.vz*f;o.bullet={...s,x:s.x+s.vx*f,y:s.y+s.vy*f,z:s.z+s.vz*f}}
 measure(o,dt);o.range=range;o.lead=lead;o.tip=mode==='play'?tapped(tutor()):''
 view.draw(g,o,run?dt*(cine?.3:1):0);audio.frame(g,{x:o.x,z:o.z,yaw:o.yaw,menu:g.demo||mode!=='play'})
 if(!g.demo&&!$('hud').hidden)hud.frame(g,o,dt,way)
 document.body.classList.toggle('flying',g.drone.on)
 if(touch&&!g.demo){const p=g.player,t=p.team>0?'Squad':p.ride?'Seat':'Rejoin',b=$('t-squad'),c=$('t-go'),n=match?'Ready':'Convoy';if(b.textContent!==t)b.textContent=t;if(c.textContent!==n)c.textContent=n;c.hidden=!!match&&g.launched}
}

// ------------------------------------------------------------------ boot
async function boot(){
 const bar=n=>$('load-bar').style.width=n+'%',rest=()=>new Promise(r=>setTimeout(r,30))
 const t0=performance.now();bar(12);await rest();world=createWorld();bar(45);await rest();view=createView($('world'),world,prefs.quality);bar(72);await rest();hud=createHud(world,view);bar(85);await view.ready;bar(95)
 attract();view.draw(g,{...demoCam(0),load:true},.016);bar(100);if(invite)friends();else home();lastTime=performance.now();requestAnimationFrame(frame)
 if(params.has('debug'))window.road={boot:performance.now()-t0,ff(sec,o={}){for(let i=0;i<sec*60;i++){g.step({...inp,...o},1/60);if(i%4===0||g.ev.length)for(const r of g.ev){const e=g.hear(r,g.player);if(e){view.on(e);hud.on(e,g.player.team)}}g.ev.length=0}},show(){mode='play';show('none')},get g(){return g},world,view,inp,keys,step,save,get match(){return match},note,deploy,brief,get mode(){return mode},set mode(m){mode=m},act,go(n,d=0,sky){free=null;save={...campaign(),op:n,level:'easy'};op=opFor(n);if(sky)op.sky=sky;drop=d;deploy()},get cine(){return cine}}
}
boot().catch(e=>{console.error(e);$('load-note').textContent='This device could not start the 3D view. Try a newer browser.'})
