import {routes,cooldown,audible,friendly} from './alpine.mjs'
const letter=i=>'ABCDEF'[i]

export function echoes(g,p,ctx,full,label){
 const big=!!g.w,edge=big?95:59
 ctx.save()
 routes(g).forEach((q,i)=>{
  const s=g.alpine.slides.find(o=>o.id===i+1)
  if(!s&&!full)return
  const color=!s?'#ffc060':g.time-s.start<8?'#ff5842':'#84ddff'
  ctx.beginPath();ctx.ellipse(q.x,q.z,q.w,q.d,0,0,Math.PI*2)
  ctx.fillStyle=color+(s?'75':'27');ctx.fill();ctx.lineWidth=big?2:1;ctx.strokeStyle=color;ctx.stroke()
  if(full)label({x:q.x,z:q.z-q.d*.58},letter(i),color,big?21:10)
 })
 for(const w of g.alpine.wires)if(friendly(g,p,w.i)){
  ctx.beginPath();ctx.moveTo(w.x+w.l*w.ux,w.z+w.l*w.uz);ctx.lineTo(w.x+w.r*w.ux,w.z+w.r*w.uz)
  ctx.lineWidth=big?3:1.6;ctx.strokeStyle='#6fffd9';ctx.stroke()
  if(full)label(w,'⌁','#6fffd9',15)
 }
 function marker(o,alarm){
  const dx=o.x-p.x,dz=o.z-p.z,dist=Math.hypot(dx,dz),clip=!full&&dist>edge
  const k=clip?edge/dist:1,loc={x:p.x+dx*k,z:p.z+dz*k}
  const age=g.time-(alarm?o.start:o.at),period=alarm?12:o.loud?6:4
  const color=alarm?'#ffdf58':'#ff5649'
  ctx.save()
  ctx.globalAlpha=Math.min(1,Math.max(0,(period-age)*1.35))
  const r=(big?1.65:1)*(5+6*((age*1.65)%1))
  ctx.lineWidth=big?1.8:.85;ctx.strokeStyle=color
  ctx.beginPath();ctx.arc(loc.x,loc.z,r,0,2*Math.PI);ctx.stroke()
  if(clip){
   ctx.save();ctx.translate(loc.x,loc.z);ctx.rotate(Math.atan2(dz,dx))
   ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(r+4,0);ctx.lineTo(r-2,-3);ctx.lineTo(r-2,3);ctx.closePath();ctx.fill();ctx.restore()
  }
  label(loc,alarm?'!':'●',color,big?16:10)
  ctx.restore()
 }
 for(const o of g.alpine.shots)if(audible(g,p,o))marker(o,false)
 for(const o of g.alpine.flares)if(friendly(g,p,o.i))marker(o,true)
 ctx.restore()
}
export function alarm(g,p){
 const o=g.alpine.flares.filter(o=>friendly(g,p,o.i)).at(-1)
 if(!o)return ''
 const n=Math.round((Math.atan2(o.x-p.x,p.z-o.z)-p.yaw)*4/Math.PI)
 return 'Wire tripped '+['↑','↗','→','↘','↓','↙','←','↖'][((n%8)+8)%8]+' '+Math.round(Math.hypot(o.x-p.x,o.z-p.z))+' m · '+Math.ceil(o.end-g.time)+'s'
}
export function launcher(onFire){
 const panel=document.getElementById('slidePanel')
 let selected=0,previous='',lastGame
 return function update(g,p,open){
  if(!open){selected=0;previous='';panel.hidden=true;return}
  if(g!==lastGame){lastGame=g;selected=0;previous=''}
  const list=routes(g),wait=cooldown(g,p),busy=list.map((q,i)=>g.alpine.slides.some(s=>s.id===i+1))
  const blocked=p.dead||p.drop||p.down||p.climb||p.freeze||g.time<0
  if(busy[selected-1]||blocked||wait)selected=0
  const stamp=[selected,wait,!!blocked,...busy].join()
  if(stamp===previous)return
  previous=stamp;panel.hidden=false
  panel.innerHTML='<strong>Avalanche</strong><small>'+(wait?'Ready in '+wait+'s':blocked?'Unavailable':'Choose a pass')+'</small><div>'+
   list.map((q,i)=>'<button data-id="'+(i+1)+'" aria-label="'+letter(i)+' · '+q.name+'" '+(busy[i]||wait||blocked?'disabled':'')+' aria-pressed="'+(selected===i+1)+'">'+letter(i)+'</button>').join('')+
   '</div><span>'+(selected?list[selected-1].name:'4s warning')+'</span><button data-id="0" '+(!selected?'disabled':'')+'>Fire rocket</button>'
  panel.onclick=e=>{
   const id=Number(e.target.closest('button')?.dataset.id)
   if(!Number.isInteger(id))return
   if(id===0&&selected){const launch=selected;selected=0;onFire(launch);return}
   selected=id;update(g,p,true)
  }
 }
}
