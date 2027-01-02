import {foes,multiplier,dashes} from './siege.js'
const el=id=>document.getElementById(id),seen={}
const put=(id,v)=>{if(seen[id]!==v){seen[id]=v;el(id).innerHTML=v}}
const num=n=>Math.round(n).toLocaleString('en-US')
const names={trooper:'',skitter:''}
let last=0,bannerUntil=0,pops=[],free=[],boostLabel='',clock=0
function pop(text,x,y,z,cls,life){
 const root=el('numbers');let node=free.pop()
 if(!node){if(root.childElementCount>36)return;node=document.createElement('span');root.append(node)}
 node.className=cls;node.textContent=text;node.hidden=false
 pops.push({node,x,y,z,life,age:0,side:(Math.random()-.5)*3.2})
}
function banner(text,sub,cls,time){const n=el('banner');n.className='';void n.offsetWidth;n.innerHTML='<b>'+text+'</b>'+(sub?'<small>'+sub+'</small>':'');n.className='show '+cls;bannerUntil=time+2.4}
export function siegeHud(s,p,display,touch,settings){
 const g=s.siege,on=!!g
 if(el('siegeTop').hidden===on){el('siegeTop').hidden=el('siegeCore').hidden=!on}
 const label=on?'Dash':'Boost';if(boostLabel!==label){boostLabel=label;const b=document.querySelector('#touch .boost');if(b)b.textContent=label}
 if(!on){if(pops.length){for(const q of pops)q.node.remove();pops=[];free.forEach(n=>n.remove());free=[]}last=0;if(bannerUntil){bannerUntil=0;el('banner').className=''}return}
 const t=s.time,dt=Math.min(.1,Math.max(0,t-clock));clock=t
 if(last>(s.uid||0)||!g.wave&&g.phase==='break'&&t<.5)last=0
 for(const e of s.events){
  if(e.id<=last)continue
  last=e.id;if(t-e.at>.5)continue
  if(e.kind==='dmg'&&e.source===p.id)pop(e.n,e.x,e.y+.25,e.z,e.crit?'crit':'',e.crit?.8:.55)
  else if(e.kind==='kill'&&e.value&&e.source===p.id)pop('+'+num(e.value),e.x,e.y+1,e.z,'gain',1.05)
  else if(e.kind==='block'&&!e.broken)pop('BLOCKED',e.x,e.y+.3,e.z,'block',.5)
  else if(e.kind==='evade'&&e.source===p.id)pop('EVADED',p.x-Math.sin(p.yaw)*3,p.y-.3,p.z-Math.cos(p.yaw)*3,'evade',.8)
  else if(e.kind==='wave'){const intro=Object.values(foes).find(f=>f.from===e.n&&e.n>1);banner(e.boss?'Harbinger':'Wave '+e.n,e.boss?'Shoot the batteries, then the open core':intro?'New enemy: '+intro.name:'',e.boss?'boss':'',t)}
  else if(e.kind==='clear')banner('Wave '+e.n+' cleared','+'+num(250*e.n),'clear',t)
  else if(e.kind==='streak')banner(e.n+' streak','Score ×'+multiplier(g),'streak',t)
  else if(e.kind==='overdrive'&&e.source===p.id)banner('Overdrive','','over',t)
  else if(e.kind==='revive'&&e.source===p.id)banner('Second wind',p.revives?p.revives+' left':'Last life','clear',t)
 }
 if(bannerUntil&&t>bannerUntil){bannerUntil=0;el('banner').className=''}
 pops=pops.filter(q=>{
  q.age+=dt;if(q.age>=q.life){q.node.hidden=true;free.push(q.node);return false}
  const k=q.age/q.life,a=display.project(q.x,q.y+k*.5,q.z);q.node.hidden=a.off
  if(!a.off){q.node.style.left=a.x+q.side*k+'%';q.node.style.top=a.y-k*5+'%';q.node.style.opacity=Math.min(1,(1-k)*2.4)}
  return true
 })
 const boss=s.bots.find(b=>b.type==='harbinger'),heat=Math.max(0,1-(t-g.comboAt)/4.5),mult=multiplier(g)
 put('siegeTop','<div class="score">'+num(g.score)+'</div><div class="combo'+(g.combo>1?'':' idle')+'"><b>×'+mult+'</b><span>'+g.combo+' streak</span><i style="transform:scaleX('+(Math.round(heat*50)/50)+')"></i></div>'+
  (boss?'<div class="bossBar"><b>Harbinger</b><div><i style="transform:scaleX('+(Math.ceil(boss.hp/boss.max*200)/200)+')"></i></div><small>'+(boss.stun>0||boss.charge>.35?'Core open':boss.broken.L&&boss.broken.R?'Wait for the core to open':'Shoot the shoulder batteries')+'</small></div>':''))
 const on2=p.overUntil>t,f=on2?(p.overUntil-t)/8:p.over/100,pips=dashes(p)
 put('siegeCore','<div class="dash" aria-label="Dash">'+Array.from({length:pips},(_,i)=>'<i style="--f:'+(Math.round(Math.min(1,Math.max(0,p.dash-i))*20)/20)+'"></i>').join('')+'</div><div class="overMeter'+(on2?' on':p.over>=100?' ready':'')+'"><i style="transform:scaleX('+(Math.round(f*100)/100)+')"></i><small>'+(on2?'OVERDRIVE':p.over>=100?(touch?'OVERDRIVE READY':'V  ·  OVERDRIVE READY'):'OVERDRIVE')+'</small></div>'+(p.revives?'<small class="lives">Second wind'+(p.revives>1?' ×'+p.revives:'')+'</small>':''))
 el('hitmark').classList.toggle('critical',t-p.crit<.16)
 // Health pips only where they help: shields, heavy units and whoever was just hit.
 let marks=''
 for(const b of s.bots){
  if(b.type==='harbinger'||b.hp<=0)continue
  const heavy=b.type==='brute'||b.type==='lancer',recent=t-b.hurt<1.6
  if(!heavy&&!recent)continue
  const top={skitter:.9,trooper:1.15,lancer:1,bomber:1.05,brute:2.1}[b.type],a=display.project(b.x,b.y+top,b.z)
  if(a.off)continue
  marks+='<div class="foe'+(b.charge>.15?' charging':'')+'" style="left:'+a.x.toFixed(2)+'%;top:'+a.y.toFixed(2)+'%">'+(b.shield>0?'<i class="sh" style="width:'+Math.round(b.shield/b.shieldMax*100)+'%"></i>':'')+'<i style="width:'+Math.ceil(b.hp/b.max*100)+'%"></i></div>'
 }
 for(const q of s.pilots)if(q.id!==p.id){const a=display.project(q.x,q.y+.6,q.z);if(!a.off)marks+='<div class="flag" style="left:'+a.x.toFixed(2)+'%;top:'+a.y.toFixed(2)+'%;--color:#99f4ff"><b>P'+(q.id+1)+(q.dead?'  DOWN':'')+'</b></div>'}
 return put('markers',marks)
}
