import {firePath,stroke,lengthOf,orders} from './routes.mjs'
import {ally} from './teams.mjs'
import {field,names,terrain,dist,clamp} from './fields.mjs'
import {mapPoint,footprint,pattern} from './artillery.mjs'

import {rival} from './teams.mjs'
const cached=[],colours=[['#133148','#345971','#6089a3','#abd7e6'],['#172240','#334073','#736b9c','#cfcdf4'],['#162e31','#325356','#60847a','#c1ded3']]
const $=id=>document.getElementById(id)
function atlas(i,span=88){
 const key=i+":"+span
 if(cached[key])return cached[key]
 const g=field(i,span>88),sheet=document.createElement('canvas')
 sheet.width=704;sheet.height=1600
 const ctx=sheet.getContext('2d'),palette=colours[i]
 ctx.setTransform(352/span,0,0,4,352,800)
 ctx.fillStyle=palette[0];ctx.fillRect(-span,-200,(span*2),400)
 // Banded relief with lines along the mountain contours.
 for(let x=-span;x<span;x++)for(let z=-160;z<160;z++){
  if(Math.abs(z)<96)continue
  const h=terrain(x,z,i)
  if(h<.2&&h>-.7)continue
  ctx.fillStyle=h<0?'#0c2235':palette[h>12?2:1]
  ctx.globalAlpha=h<0?.8:Math.min(1,.28+h/25+(h%3<.55?.26:0))
  ctx.fillRect(x,z,1,1)
 }
 ctx.globalAlpha=1
 for(let o of [...g.walls,...g.ceilings]){
  if(o.k==='vault')continue
  ctx.fillStyle=o.k==='pine'?'#59a193':o.k==='freight'?'#cd875b':o.k==='cliff'?palette[1]:o.k==='rock'?palette[2]:palette[3]
  if(o.k==='pine'){ctx.beginPath();ctx.arc(o.x,o.z,1.6,0,Math.PI*2);ctx.fill()}
  else ctx.fillRect(o.x-o.w,o.z-o.d,o.w*2,o.d*2)
 }
 ctx.strokeStyle='#e4f5ff36';ctx.lineWidth=.36
 for(let j=-span;j<span;j+=22)ctx.strokeRect(j,-200,.02,400)
 for(let j=-200;j<200;j+=25)ctx.strokeRect(-span,j,(span*2),.02)
 for(let c of g.caves){
  ctx.fillStyle='#07121ccc';ctx.fillRect(c.x-c.w,c.z-c.d,c.w*2,c.d*2)
  ctx.fillStyle='#9be4f5';ctx.font='bold 7px Arial';ctx.textAlign='center'
  ctx.fillText('CAVE',c.x,c.z+2)
 }
 for(const p of g.roofs)if(p.tower||p.crane){ctx.fillStyle='#112b3a';ctx.font='bold 8px Arial';ctx.textAlign='center';ctx.fillText(p.crane?'C':'✛',p.x,p.z+2.7)}
 cached[key]=sheet;return sheet
}
export function previewMaps(frontier=false){
 for(let i=0;i<3;i++){
  const cv=$('sector'+i),ctx=cv.getContext('2d')
  ctx.setTransform(0,1,-1,0,400,0)
  ctx.drawImage(atlas(i,frontier?112:88),0,0,176,400)
 }
}
export function targeting(){
 let fix,point,lastTime=0,match,localIndex,mode,line=[],job='Cover'
 const jobs=Array.from($('jobs').children)
 jobs.forEach((b,j)=>b.onclick=()=>{job=orders[j];paint()})
 const cv=$('targetMap'),ctx=cv.getContext('2d')
 function paint(){
  const route=mode==='burn'?firePath({...point,line},match.span):null
  ctx.setTransform(1,0,0,1,0,0);ctx.drawImage(atlas(match.map,match.span),0,0)
  ctx.setTransform(352/match.span,0,0,4,352,800)
  for(const h of match.huts){
   ctx.fillStyle=h.hp?h.hp<=100?'#bc6036':'#247f84':'#203a49'
   ctx.fillRect(h.x-h.w-.3,h.z-h.d-.3,h.w*2+.6,h.d*2+.6)
   ctx.fillStyle='#dcffef';ctx.font='bold 7px Arial';ctx.textAlign='center'
   ctx.fillText(h.hp?'W':'×',h.x,h.z+2.5)
  }
  function circle(p,r,fill,stroke,width=1.2){
   ctx.beginPath();ctx.arc(p.x,p.z,r,0,Math.PI*2);ctx.fillStyle=fill;ctx.fill()
   ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke()
  }
  if(mode==='burn'){
   stroke(ctx,route,'#ff7010d9')
   circle(route[0],2,'#fff4de','#f93');circle(route.at(-1),2,'#ff8c11','#fff')
  }else if(mode==='directive'){
   const team=match.squad.filter(q=>ally(q.i,localIndex))
   const follow=job==='Medic'||job==='Protect'
   for(const b of jobs){
    b.setAttribute('aria-pressed',String(b.textContent===job))
    b.disabled=b.textContent==='Medic'&&!team.some(q=>q.slot===0)
   }
   $('targetHelp').textContent=({Cover:'Tap a position to hold. Your squad watches the approaches.',Attack:'Tap an assault point. The rifle team advances and flanks contacts.',Protect:'Regroup around you and follow as you move.',Medic:'Call the medic to you. Take cover for 1.5s to begin treatment.'})[job]
   $('launchData').textContent=team.map(q=>['Medic','Rifle','Flank'][q.slot]+' '+Math.ceil(q.hp)).join('  ·  ')
   $('sendStrike').textContent=follow?'Call '+(job==='Medic'?'medic':'escort'):'Order '+job.toLowerCase()
   $('sendStrike').disabled=!team.length||jobs.find(b=>b.textContent===job)?.disabled
   if(follow)point={x:match.players[localIndex].x,z:match.players[localIndex].z}
   circle(point,7,'#57fbcc40','#5affea')
   for(const q of team)circle(q,2,q.slot===0?'#7eff80':'#23d2c4','#fff',.5)
  }else if(mode==='patrol'){circle(point,55,'#6fe4ff38','#79ddff',1.2)
  }else if(mode==='drop'){
   circle(point,11,'#00fdeb48','#78fff4',1.1)
   for(let [dx,dz] of [[0,-5],[5,4],[-5,4]])circle({x:point.x+dx,z:point.z+dz},1.4,'#afffff','#123337',.4)
  }else{
  circle(point,footprint,'#ff9d262e','#ffb958',1)
  for(let [dx,dz] of pattern)circle({x:point.x+dx,z:point.z+dz},.95,'#ffb243','#ffd698',.3)
  }
  for(const h of match.halls){ctx.fillStyle='#132736';ctx.font='bold 9px Arial';ctx.textAlign='center';ctx.fillText(h.hp?h.levels:'×',h.x,h.z+3)}
  let a=match.players[localIndex]
  circle(a,4,'#45f5fe','#052c37')
  circle(fix,5,'#ff4439','#fff')
  circle(fix,8,'transparent','#ff4938',1.2)
  ctx.strokeStyle='#ffbc55';ctx.lineWidth=1.55
  if(!route)for(let i=0;i<4;i++){
   ctx.save();ctx.translate(point.x,point.z);ctx.rotate(i*Math.PI/2)
   ctx.beginPath();ctx.moveTo(0,10);ctx.lineTo(0,21);ctx.stroke();ctx.restore()
  }
  const building=[...match.huts,...match.halls].find(h=>Math.abs(point.x-h.x)<=h.w&&Math.abs(point.z-h.z)<=h.d)
  $('targetReadout').textContent=building&&mode==='salvo'?(building.levels?'Watch house':'Armory')+' · '+Math.ceil(100*building.hp/building.maxHP)+'% intact':route?Math.round(lengthOf(route))+' / 60 m  ·  Drag to redraw':mode==='directive'?job+'  ·  '+Math.round(dist(point,a))+' m away':dist(point,fix)<1?'On enemy marker':Math.round(dist(point,fix))+' m from marker'
 }
 function choose(e){
  const box=cv.getBoundingClientRect()
  point=mapPoint((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height,match.span)
  if(mode==='burn'){
   if(!line.length)line.push(point)
   else if(line.length<42&&lengthOf(line)<60&&dist(point,line.at(-1))>=2)line.push(point)
  }
  paint()
 }
 cv.onpointerdown=e=>{cv.setPointerCapture?.(e.pointerId);line=[];choose(e)}
 cv.onpointermove=e=>{if(cv.hasPointerCapture?.(e.pointerId))choose(e)}
 cv.onpointerup=e=>{if(cv.hasPointerCapture?.(e.pointerId)){choose(e);cv.releasePointerCapture(e.pointerId)}}
 $('recenter').onclick=()=>{line=[];point={...fix};paint()}
 return {
  get point(){return {x:point.x,z:point.z,...(mode==='burn'?{line:firePath({...point,line},match.span)}:mode==='directive'?{job}:{})}},
  open(g,i,command){
   mode=command;line=[];job='Cover'
   $('jobs').hidden=mode!=='directive';$('recenter').hidden=mode==='directive';$('sendStrike').disabled=false
      const drop=mode==='drop',fire=mode==='burn'
   const title=mode==='patrol'?'Air support':mode==='directive'?'Squad orders':drop?'Squad drop':fire?'Napalm':'Artillery'
   $('mission').textContent=title
   $('targeting').setAttribute('aria-label',title+' targeting')
   cv.setAttribute('aria-label','Select '+title.toLowerCase()+' location')
   $('launchData').textContent=mode==='patrol'?'30s on station · 90s cooldown':drop?'Medic, rifleman & flanker · 80s':fire?'Draw up to 60 m · Burns for 9s':'6 missiles / 3.2 s to impact'
   $('targetHelp').textContent=mode==='patrol'?'Choose an area to patrol. Your helicopter will engage exposed enemies inside the blue circle.':drop?'Tap a drop zone. Your squad lands on clear ground nearby and engages the enemy. You’re in blue.':fire?'Draw a path with your finger or mouse. Tap for a straight line. Ignition in 2.4s.':'Tap the map to aim. The red marker shows your last enemy sighting. You’re in blue.'
   $('sendStrike').textContent=mode==='patrol'?'Dispatch pilot':drop?'Deploy squad':fire?'Call napalm':'Fire 6 missiles'
   let b=rival(g,g.players[i])
   if(match!==g||g.time-fix.at>=15||fix.i!==b.i||fix.life!==b.life){
    fix={i:b.i,x:b.x,z:b.z,at:g.time,life:b.life}
   }
   match=g;localIndex=i;point={...fix};lastTime=-1
   if(drop||mode==='directive'){
    const a=g.players[i]
    point={x:clamp(a.x+Math.sin(a.yaw)*13,5-match.span,match.span-5),z:clamp(a.z-Math.cos(a.yaw)*13,-195,195)}
   }
   $('targetName').textContent=names[g.map]
   $('targeting').hidden=false;paint()
  },
  nudge(x,z){line=line.map(p=>({x:clamp(p.x+x,5-match.span,match.span-5),z:clamp(p.z+z,-195,195)}));point={x:clamp(point.x+x,-match.span,match.span),z:clamp(point.z+z,-200,200)};paint()},
  tick(time){
   if(time-lastTime<.2)return
   lastTime=time
   $('fixAge').textContent='Enemy position · '+Math.floor(time-fix.at)+'s ago'
   paint()
  }
 }
}
