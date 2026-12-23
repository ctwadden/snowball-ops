import {guns,mods,owned,capacity,equipped,loadTime,configure,zoom} from './armory.mjs'
import {orders} from './unit.mjs'
export function packPanel(p,panel,commit,cancel){
 const draft={...p,builds:p.builds.slice(),ammo:p.ammo.slice()}
 function render(){
  const actions={saveKit:()=>commit({gun:draft.gun,builds:draft.builds}),cancelKit:cancel}
  function choice(id,title,info,current,enabled,fn){
   actions[id]=fn
   return '<button id="'+id+'" aria-pressed="'+current+'" '+(enabled?'':'disabled')+'>'+title+'<span>'+info+'</span></button>'
  }
  const weapons=guns.map((o,k)=>choice('gun'+k,o.name,o.kind+(draft.bag&1<<k?'':' · Find'),draft.gun===k,draft.bag&1<<k,()=>{draft.gun=k;render()})).join('')
  const parts=mods.map(([kind,labels,hint],s)=>'<div class="slot"><b>'+kind+'</b>'+labels.map((title,n)=>choice('part'+s+n,title,owned(draft,s,n)?hint[n]:'Find in supply',equipped(draft,s)===n,owned(draft,s,n),()=>{configure(draft,s*4+n);render()})).join('')+'</div>').join('')
  const info=guns[draft.gun]
  panel('Loadout','<div class="loadout"><div class="weapons">'+weapons+'</div><section><div class="readout"><b>'+info.name+'</b> &nbsp; '+info.dmg+' DMG · '+capacity(draft)+' RDS · '+loadTime(draft).toFixed(1)+'s LOAD · '+zoom(draft)+'×</div>'+(draft.gun===6?'<p>Fixed launcher. Aim at vehicles for extra damage. Blasts hit enemies within 8 m.</p>':parts)+'</section><div class="commit"><button id="cancelKit">Back</button><button class="hot" id="saveKit">Equip '+info.name+'</button></div></div>',actions)
 }
 render()
}
export function orderPanel(g,p,panel,choose,cancel,map){
 const team=g.players.filter(a=>a.unit&&a.team===p.team),ready=team.some(a=>a.ready)
 const flag=g.marks.find(o=>o.team===p.team)
 const point=flag?'your map marker':'your current position'
 const notes=['Move with you and return fire','Flank enemies near '+point,'Hold '+point,'Prioritize wounded teammates']
 const actions={cancelOrders:cancel,markOrders:map}
 const rows=orders.map((s,i)=>{
  actions['job'+i]=()=>choose(i)
  return '<button id="job'+i+'" '+(i===3&&!team.some(a=>!a.role&&(!a.dead||a.ready))?'disabled':'')+'>'+s+'<span>'+notes[i]+'</span></button>'
 }).join('')
 const stats=team.map(a=>'<b>'+a.name+' · '+(a.ready?'Ready':a.dead?'Lost':Math.ceil(a.hp)+' HP')+'</b>').join('')
 panel(ready?'Call reinforcements':'Squad orders','<div class="roster">'+stats+'</div><p>'+(ready?'Choose an order to call in your three paratroopers. One unit per team.':team.some(a=>!a.dead)?'New map markers redirect Attack and Cover.':'Your unit has fallen.')+'</p><div class="jobs">'+(ready||team.some(a=>!a.dead)?rows:'')+'</div><div class="commit"><button id="markOrders">Mark on map</button><button id="cancelOrders">Back</button></div>',actions)
}
