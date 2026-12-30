import {alarm} from '../avalanche-ui.js'
import * as T from 'three'
import {ally} from './teams.mjs'
import {dist} from './fields.mjs'
import {hallAt} from './lodges.mjs'
import {exitVector as exit} from './jump.mjs'
const j=id=>document.getElementById(id)
const hurt=p=>p!=null&&p.hp>0&&!p.dead&&!p.off
// Local, short-lived marks from shared movement. Never bridge a blink,
// vehicle ride, respawn or a different storey.
function trailKeeper(){
 const marks=[],last=new Map()
 return function record(g){
  while(marks.length&&g.time-marks[0].time>=9)marks.shift()
  for(const b of [...g.players,...g.squad]){
   const id=b.slot==null?'p'+b.i:'s'+b.i+'-'+b.slot
   const mark=last.get(id)
   if(!hurt(b)||b.air||b.leap||b.climb||b.ride>=0||b.hp>=(b.slot==null?125:110)||g.time-(b.lastHit??b.last??-100)>12){
    last.delete(id);continue
   }
   const d=mark?dist(mark,b):Infinity
   if(d<1.32)continue
   last.set(id,{x:b.x,y:b.y,z:b.z,time:g.time,life:b.life})
   if(d>4||Math.abs(mark.y-b.y)>1||mark.life!==b.life||g.time-mark.time>2)continue
   const side=Math.sin(27*b.x+9*b.z)
   marks.push({x:b.x+.12*side,z:b.z,y:b.y+.046,time:g.time,side,roof:b.roof,inside:!!hallAt(g,b)})
   if(marks.length>210)marks.shift()
  }
  return marks
 }
}
function visuals(scene){
 const record=trailKeeper()
 const dot=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xffffff}),768)
 dot.frustumCulled=false;scene.add(dot)
 const obj=new T.Object3D,color=new T.Color
 let count=0
 function put(x,y,z,w,h,d,c){
  if(count>=768)return
  obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.updateMatrix()
  dot.setMatrixAt(count,obj.matrix);dot.setColorAt(count++,color.set(c))
 }
 return (g,a,fx)=>{
  count=0
  for(const m of record(g)){
   if(dist(a,m)>48)continue
   const w=.155*Math.min(1,(9-g.time+m.time)/3)
   const y=m.y+(m.inside?.025:0)
   put(m.x,y,m.z,w,.026,w*1.2,0x8e1520)
   put(m.x+.17*m.side,y,m.z+.16,w*.43,.017,w*.52,0x711320)
   put(m.x-.17,y,m.z-.13,w*.32,.015,w*.35,0xb62624)
  }
  for(const p of g.signals){
   const t=g.time-p.start,fade=Math.min(1,p.end-g.time)
   const z=p.z,x=p.x,up=Math.min(p.high-p.y,Math.max(0,26*t))
   const h=p.y+up*(1-.025*t)
   for(let j=0;j<10;j++){
    const u=j/10
    put(x+.13*Math.sin(t*3+j),p.y+(h-p.y)*u,z,.085*fade,.24*fade,.085*fade,0xff7033)
   }
   put(x,h,z,.39*fade,.49*fade,.39*fade,0xffed88)
   if(dist(p,a)<130){fx.spray(x,h,z,2,1.1,1);fx.spray(x,p.y+.25,z,1,1.7,1);fx.flare(x,h,z,fade)}
  }
  dot.count=count;dot.visible=!!count
  if(count)dot.instanceMatrix.needsUpdate=dot.instanceColor.needsUpdate=true
 }
}
function chart(g,i,x,text){
 for(const p of g.signals)if(ally(p.i,i)){
  x.beginPath();x.arc(p.x,p.z,5+2*Math.sin(g.time*4),0,Math.PI*2)
  x.strokeStyle='#ffce4e';x.lineWidth=.92;x.stroke();text(p,'!','#ffdb65')
 }
}
function hud(g,a,c,blind){
 const onFoot=!a.dead&&!a.climb&&a.ride<0&&!a.mounted&&g.time>=0
 const jump=j('jump'),signal=j('signal'),marker=j('summitMarker')
 const out=onFoot&&exit(g,a,c)
 jump.hidden=!onFoot||!!a.leap||(!c.touch&&!out)
 jump.disabled=!!a.freeze
 jump.textContent=(c.touch?'':'Space · ')+(out?a.roof>=0?'Jump down':'Vault out':'Jump')
 signal.hidden=blind||!onFoot
 const cd=Math.ceil((g.alpine.wireAt[a.i]||0)-g.time)
 signal.disabled=cd>0||!!a.freeze
 signal.textContent=(c.touch?'':'8  ')+'Flare wire'+(cd>0?' '+cd+'s':'')
 const wire=alarm(g,a)
 if(wire&&!blind&&!a.dead){marker.hidden=false;marker.textContent=wire;return}
 const p=g.signals.filter(o=>ally(o.i,a.i)).at(-1)
 marker.hidden=blind||!p||!!a.dead
 if(p&&!marker.hidden){
  const angle=Math.atan2(p.x-a.x,a.z-p.z)-a.yaw
  const direction=['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8]
  marker.textContent='Team flare  '+direction+'  '+Math.round(dist(a,p))+' m  ·  '+Math.ceil(p.end-g.time)+'s'
 }
}

export {visuals,hud,chart}
