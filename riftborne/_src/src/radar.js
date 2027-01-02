// Heading-up top-down plot. Forward is -Z, so a contact behind the player
// is plotted below the centre. Height is a separate cue, independent of bank.
export function relative(p,yaw,target){
 const dx=target.x-p.x,dz=target.z-p.z,dy=target.y-p.y
 const x=dx*Math.cos(yaw)-dz*Math.sin(yaw),y=dx*Math.sin(yaw)+dz*Math.cos(yaw)
 const bearing=Math.atan2(x,-y)
 return {x,y,dy,bearing,distance:Math.hypot(dx,dy,dz),clock:(Math.round(bearing*6/Math.PI)+12)%12||12}
}
export function scan(s,p){
 if(!['air','orbit','ground','seated'].includes(s.phase)||p.dead)return null
 const parked=s.phase==='seated',pilot=parked?{x:0,y:2.25,z:3.1}:p
 const yaw=parked?p.pan||0:p.yaw,range=s.phase==='air'?360:s.phase==='orbit'?180:70
 const incoming=new Set()
 for(const bolt of s.bolts){
  if(bolt.evil===p.evil||bolt.target!==p.id)continue
  const closing=(p.x-bolt.x)*bolt.vx+(p.y-bolt.y)*bolt.vy+(p.z-bolt.z)*bolt.vz
  if(closing>0)incoming.add(bolt.owner)
 }
 let seeker=null
 for(const m of s.ordnance||[]){
  if(m.evil===p.evil||m.heavy||m.target!==p.id)continue
  const position=relative(pilot,yaw,m)
  if(!seeker||position.distance<seeker.distance)seeker=position
 }
 const contacts=[]
 let warning=null,count=0
 for(const unit of [...s.pilots,...s.bots]){
  if(unit.id===p.id||unit.hp<=0||unit.dead)continue
  const h=relative(pilot,yaw,unit),offset=Math.hypot(h.x,h.y)
  const enemy=unit.evil!==p.evil,attack=enemy&&(incoming.has(unit.id)||unit.firingAt===p.id&&s.time-unit.shot<1.4)
  const length=Math.max(.185,Math.min(1,offset/range))
  const contact={
   id:unit.id,enemy,attack,gunner:unit.id===p.gunnerId,leader:!!unit.leader,far:offset>range,
   x:offset?h.x/offset*length:0,y:offset?h.y/offset*length:-.185,
   height:Math.abs(h.dy)>(range===70?2.7:6)?Math.sign(h.dy):0,
   distance:h.distance,clock:h.clock,bearing:h.bearing
  }
  if(enemy)count++
  if(attack&&(!warning||h.distance<warning.distance))warning=contact
  contacts.push(contact)
 }
 if(s.colony&&s.phase==='ground'){
  for(const a of [...s.colony.people,{x:0,y:1.4,z:-10.6,state:'base'}]){
   if(a.state==='lost'||a.state==='safe')continue
   const {x,y}=relative(pilot,yaw,a)
   const f=1/Math.max(42,Math.hypot(x,y))
   contacts.push({person:a.state,x:x*f,y:y*f})
  }
  for(const c of contacts)if(!c.person){const f=Math.min(70/42,1/Math.hypot(c.x,c.y));c.x*=f;c.y*=f}
 }
 const hit=p.attacker&&s.time-p.hurt<1.25
 if(hit){
  const current=contacts.find(o=>o.id===p.attacker.id)
  if(current)current.attack=true
  warning=current||relative(pilot,yaw,p.attacker)
 }
 contacts.sort((a,b)=>Number(a.enemy)-Number(b.enemy)||Number(a.attack)-Number(b.attack))
 if(seeker)warning=seeker
 return {contacts,range:s.colony&&s.phase==='ground'?42:range,warning,seeker,hit:!!hit,count,heading:(360-Math.round(yaw*180/Math.PI)%360)%360}
}
const ticks='<path d="'+Array.from({length:36},(_,i)=>{
 const a=i*Math.PI/18,s=Math.sin(a),c=Math.cos(a),r=i%3===0?50:53
 return 'M'+(55*s).toFixed(1)+' '+(55*c).toFixed(1)+'L'+(r*s).toFixed(1)+' '+(r*c).toFixed(1)
}).join('')+'"/>'
const plate='<circle r="56" fill="#041520" fill-opacity=".85" stroke="#83cbdc"/>'+
 '<path fill="#6ae4ff" fill-opacity=".14" d="M0 0L-29 -45A54 54 0 0 1 29 -45Z"/>'+
 '<g fill="none" stroke="#84d6e9" stroke-opacity=".45" stroke-width=".7"><circle r="23"/><circle r="46"/><path d="M-54 0H54M0 -54V54"/>'+ticks+'</g>'+
 '<path d="M0 -7L5 5L0 3L-5 5Z" fill="#fff" stroke="#c6f6ff" stroke-width=".8"/>'
export function picture(plot){
 let marks=plate
 for(const c of plot.contacts){
  if(c.person){
   const base=c.person==='base'
   marks+='<g transform="translate('+Math.round(c.x*46)+' '+Math.round(c.y*46)+')" stroke="#031221" fill="'+(base?'#76ffc9':c.person==='taken'?'#ff8033':'#ffda66')+'">'+(base?'<path d="M-5 0L0 -5L5 0V5H-5Z"/>':'<circle cy="-3" r="2.6"/><path d="M-3 4V0H3V4Z"/>')+'</g>'
   continue
  }
  const col=c.enemy?(c.attack?'#ff3d37':'#ff7060'):'#60edff'
  marks+='<g transform="translate('+Math.round(c.x*46)+' '+Math.round(c.y*46)+')" fill="'+col+'" stroke="#020e18" stroke-width=".85">'
  if(c.attack)marks+='<circle r="7.2" stroke="#ff6b49" stroke-width="1.8" fill="none"/>'
  if(c.gunner)marks+='<path fill="none" stroke="#ffd087" stroke-width="1.7" d="M-10 -4v-5h5 M10 -4v-5h-5 M-10 4v5h5 M10 4v5h-5"/>'
  if(c.leader)marks+='<path d="M-6 1L0 -6L6 1L3 5L0 3L-3 5Z"/>'
  else if(c.enemy)marks+='<path d="M0 -4.8L4.7 0L0 4.8L-4.7 0Z"/>'
  else marks+='<circle r="3.6"/>'
  if(c.height)marks+='<path transform="scale(1 '+c.height+')" d="M-3 -6L0 -9L3 -6" fill="none" stroke="'+col+'" stroke-width="1.65"/>'
  if(c.far)marks+='<path transform="rotate('+Math.round(c.bearing*180/Math.PI)+')" d="M-3 -5L0 -9L3 -5Z"/>'
  marks+='</g>'
 }
 return '<svg role="img" aria-label="Radar, '+plot.count+' hostile contacts" viewBox="-57 -57 114 114" xmlns="http://www.w3.org/2000/svg">'+marks+'</svg>'
}
