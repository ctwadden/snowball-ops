import {worlds} from './campaign.js'
import {cards,tiers,foes,multiplier,LAST} from './siege.js'
import {icon} from './icons.js'
import {picture} from './art.js'
const btn=(a,name,ic='',cls='')=>'<button class="button '+cls+'" data-do="'+a+'">'+(ic?icon(ic):'')+name+'</button>'
const close=a=>'<button class="round" data-do="'+a+'" aria-label="Close" title="Close">'+icon('close')+'</button>'
const num=n=>Math.round(n).toLocaleString('en-US')
const clock=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
export const ranks=['Recruit','Veteran','Ace','Riftbreaker']
const best=(settings,world)=>settings.siege?.best?.[world]||null
export function siegePage(world,settings,touch){
 const top=best(settings,world),log=settings.siege
 const control=touch?[['Tap to dodge','Dash'],['When the meter fills','Overdrive'],['Change weapon','Swap'],['Jump','Up']]:[['Dash','Shift or E'],['Overdrive','V'],['Weapons','1 to 5'],['Jump','Space']]
 return '<div class="sheet siegeSheet"><div class="siegeArt" style="'+picture('siege')+'"></div><section class="panel siegePanel"><header><div><div class="over">Endless survival</div><h1>Rift Siege</h1></div>'+close('back')+'</header>'+
  '<p>Hold the landing deck against wave after wave of Veyr. Pick one upgrade after each wave. A Harbinger lands every fifth wave.</p>'+
  '<div class="arenas" role="group" aria-label="World">'+worlds.map((w,i)=>'<button data-do="arena-'+i+'" class="arena'+(i===world?' chosen':'')+'" aria-pressed="'+(i===world)+'" style="'+picture('world-'+i)+'"><b>'+w[0]+'</b><small>'+(best(settings,i)?'Best wave '+best(settings,i).wave:'Not played')+'</small></button>').join('')+'</div>'+
  '<div class="siegeRow"><div class="siegeBest">'+(top?'<small>Your best on '+worlds[world][0]+'</small><b>'+num(top.score)+'</b><small>Wave '+top.wave+(log?.runs>1?'  ·  '+log.runs+' runs':'')+'</small>':'<small>First run on '+worlds[world][0]+'</small><b>Beat wave '+LAST+'</b><small>to earn Riftbreaker</small>')+'</div>'+
  '<div class="siegeKeys">'+control.map(([a,b])=>'<span><kbd>'+b+'</kbd>'+a+'</span>').join('')+'</div></div>'+
  '<div class="actions">'+btn('siegestart','Start siege','play','primary')+btn('multi','Play with friends','team')+'</div></section></div>'
}
const owned=p=>Object.entries(p.mods||{}).map(([id,n])=>'<span title="'+cards[id].text+'">'+icon(cards[id].icon)+cards[id].name+(n>1?' ×'+n:'')+'</span>').join('')
export function draftPage(s,p,squad,touch){
 return '<div class="sheet draftSheet"><section class="draft"><div class="over">Wave '+s.siege.wave+' cleared</div><h1>Choose an upgrade</h1><div class="cards">'+
  (p.offer||[]).map((id,i)=>{const c=cards[id],have=p.mods[id]||0;return '<button class="card tier'+c.tier+'" data-do="card-'+i+'" style="--i:'+i+'"><em>'+tiers[c.tier]+'</em><span class="glyph">'+icon(c.icon)+'</span><b>'+c.name+'</b><p>'+c.text+'</p><small>'+(c.max>1?'Level '+(have+1)+' of '+c.max:'One only')+'</small>'+(touch?'':'<kbd>'+(i+1)+'</kbd>')+'</button>'}).join('')+'</div>'+
  '<div class="owned">'+owned(p)+'</div><p class="draftNote">'+(squad?'The next wave starts when everyone has picked, or after 25 seconds.':'Time is paused while you choose.')+'</p></section></div>'
}
export function recordRun(settings,s){
 const o=s.siege.over,log=settings.siege=settings.siege&&typeof settings.siege==='object'?settings.siege:{runs:0,kills:0,best:{}}
 log.best=log.best||{};const old=log.best[s.world]
 o.record=!old||o.score>old.score;o.previous=old?.score||0
 log.runs=(log.runs||0)+1;log.kills=(log.kills||0)+o.kills
 log.best[s.world]={score:Math.max(o.score,old?.score||0),wave:Math.max(o.wave,old?.wave||0)}
}
export function fallenPage(s,p,settings,net){
 const o=s.siege.over,guest=net.side==='guest',mine=best(settings,s.world)
 const rank=o.wave>LAST?3:o.wave>=8?2:o.wave>=5?1:0
 const next=rank===3?'':'Reach wave '+[5,8,LAST+1][rank]+' for '+ranks[rank+1]+'.'
 const row=(k,v)=>'<div class="row"><span>'+k+'</span><b>'+v+'</b></div>'
 return '<div class="sheet siegeSheet fallen"><div class="siegeArt" style="'+picture('harbinger')+'"></div><section class="panel siegePanel"><header><div><div class="over">'+worlds[s.world][0]+'  /  '+ranks[rank]+'</div><h1>Overrun on wave '+o.wave+'</h1></div></header>'+
  '<div class="finalScore"><small>'+(mine&&o.score>=mine.score?'New best score':'Score')+'</small><b>'+num(o.score)+'</b>'+(mine&&o.score<mine.score?'<small>Best '+num(mine.score)+'</small>':'')+'</div>'+
  row('Veyr destroyed',o.kills)+row('Longest streak',o.best)+row('Time survived',clock(o.seconds))+(s.pilots.length>1?row('Your kills',p.kills):'')+
  '<div class="owned">'+owned(p)+'</div>'+(next?'<p>'+next+'</p>':'')+
  '<div class="actions">'+(guest?'<p>Waiting for the host</p>':btn('siegeagain','Go again','play','primary'))+btn('quit',net.side==='solo'?'Main menu':'Leave room','back')+'</div></section></div>'
}
