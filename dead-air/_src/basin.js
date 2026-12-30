import {T,box,batch,group} from './gear.js'
import {sites,dist} from './world.mjs'
import {wing} from './winter.js'
const ink=0x202f3b,steel=0x526777,red=0xbc412b,gold=0xff9227,white=0xe1edf3
export function district(scene,w,add){
 const art=document.createElement('canvas')
 art.width=1024;art.height=1024
 const paint=art.getContext('2d')
 const pos=[],uv=[],tris=[]
 for(const o of sites){
  const {x,z,h,i}=o
  paint.fillStyle='#112839';paint.fillRect(0,100*i,1024,100)
  paint.fillStyle='#ed842d';paint.fillRect(0,100*i,192,100)
  paint.fillStyle='#151e25';paint.font='900 77px Arial';paint.fillText(('0'+(i+1)).slice(-2),45,100*i+77)
  paint.fillStyle='#f0f6f4';paint.font='bold 66px Arial';paint.fillText(o.name.toUpperCase(),220,100*i+74)
  for(const home of w.homes.filter(a=>dist(o,a)<55)){
   home.signAt=pos.length/3;const y=home.y+2.86
   for(const side of [-1,1]){
    const z0=home.z+side*5.34
    const n=pos.length/3
    for(const [a,b] of [[-1,0],[1,0],[1,1],[-1,1]]){
     pos.push(home.x+side*a*2.74,y+b*.535,z0)
     uv.push(a<0?.002:.998,1-(i*100+(b?2:98))/1024)
    }
    tris.push(n,n+1,n+2,n,n+2,n+3)
   }
   add(steel,home.x-5.4,home.y+.44,home.z,.72,.88,3)
   add(ink,home.x-5.4,home.y+.94,home.z,.77,.11,3.1)
   add(ink,home.x+4.6,home.top+.98,home.z+2,.72,1.96,.83)
   add(white,home.x+4.6,home.top+2,home.z+2,1,.14,1.05)
   for(const f of [-1,1])for(const m of [-1,1]){
    add(steel,home.x+f*4.55,home.top+.32,home.z+m*5.15,3.45,.64,.32)
    add(white,home.x+f*4.55,home.top+.67,home.z+m*5.15,3.51,.07,.38)
   }
  }
  if(i===3){
   for(const side of [-1,1]){
    const tx=x-49+side*2.55
    add(ink,tx,h+12.46,z-3,.07,.075,84)
    for(let n=0;n<3;n++){
     const cz=z-34+n*28+side*3
     add(ink,tx,h+11.4,cz,.095,2.2,.1)
     add(red,tx,h+8.25,cz,2.2,.85,2.82)
     add(0x193447,tx,h+9.3,cz,2.13,1.26,2.71)
     add(white,tx,h+10.07,cz,2.34,.29,2.95)
     for(const a of [-1,1])for(const b of [-1,1])add(ink,tx+1.04*a,h+9.3,cz+1.31*b,.1,1.33,.1)
    }
   }
  }
  for(const v of w.rides)if(v.type==='heli'&&dist(v,o)<26){
   add(steel,v.x,h+.035,v.z,10,.07,10)
   for(let a of [-1,1]){
    add(white,v.x+1.15*a,h+.087,v.z,.55,.04,4.7)
    for(let b of [-1,1])add(gold,v.x+a*4.65,h+.14,v.z+b*4.65,.44,.21,.44)
    add(gold,v.x+a*4.65,h+.087,v.z,.15,.04,8.7)
    add(gold,v.x,h+.087,v.z+a*4.65,8.7,.04,.15)
   }
   add(white,v.x,h+.086,v.z,2.3,.04,.58)
  }
 }
 const atlas=new T.CanvasTexture(art);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=4
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(tris)
 for(const h of w.homes)if(h.signAt!=null)(h.details??=[]).push([geo.attributes.position,h.signAt,8])
 scene.add(new T.Mesh(geo,new T.MeshBasicMaterial({map:atlas,side:T.DoubleSide})))
 for(const d of w.decks){
  const offset=d.w+.12
  for(const a of [-1,1])add(gold,d.x+offset,d.base+(d.h-d.base)/2,d.z+a*.55,.13,d.h-d.base,.13)
  for(let y=d.base+.31;y<d.h;y+=.6)add(white,d.x+offset,y,d.z,.13,.08,1.1)
  if(d.k==='crane'){
   const z=d.z
   for(let a of [-1,1]){
    add(white,d.x-6,d.h+4.06,z+a*.97,29,.16,.17)
    for(let j=0;j<15;j++)add(red,d.x-19+j*1.87,d.h+3.36,z+a*.97,.17,2.34,.16,j%2?.94:-.94)
   }
   add(ink,d.x+6,d.h+3,z,4,2.42,3.65)
   add(white,d.x+6,d.h+4.24,z,4.17,.2,3.8)
   add(0x497583,d.x+6,d.h+3.23,z+1.86,3.52,1.18,.12)
   add(gold,d.x-19,d.h-10.15,z,.89,1.15,.92)
  }
 }
}
function plume(){
 const c=document.createElement('canvas');c.width=c.height=96
 const x=c.getContext('2d'),gr=x.createRadialGradient(48,48,0,48,48,48)
 if(gr){gr.addColorStop(0,'#fff');gr.addColorStop(.38,'rgba(255,255,255,.62)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,96,96)}
 return new T.CanvasTexture(c)
}
export function signals(scene){
 const root=group(scene),crate=group(root),chute=wing(root,true)
 box(crate,ink,0,.69,0,2.5,1.38,1.92)
 for(let i of [-1,1]){
  box(crate,gold,i*.82,.74,0,.35,1.5,2.01)
  box(crate,white,0,1,i*.967,.87,.14,.05)
  box(crate,white,0,.93,i*.967,.14,.67,.05)
  box(crate,steel,0,.19,i*.968,2.63,.22,.14)
 }
 batch(crate)
 const tex=plume()
 const sprite=(parent,color,blending=T.NormalBlending)=>{
  const m=new T.Sprite(new T.SpriteMaterial({color,map:tex,transparent:true,depthWrite:false,blending}));parent.add(m);return m
 }
 const smoke=Array.from({length:15},(_,i)=>sprite(root,i%3?0xf89525:0xf66d22))
 const flare=sprite(root,0xffb24e,T.AdditiveBlending)
 const flash=Array.from({length:6},()=>sprite(scene,0xffac52,T.AdditiveBlending))
 const embers=Array.from({length:16},(_,i)=>sprite(scene,i<9?0xff7313:0x393847,i<9?T.AdditiveBlending:T.NormalBlending))
 let hit,clock=0
 return {blast(e){hit=e;clock=1.76},
  draw(g,p,dt){
   root.visible=!!g.cache
   const t=g.time
   if(root.visible){
    const {x,y,z,at}=g.cache
    root.position.set(x,y,z);const dy=Math.max(0,(at-t)*7)
    crate.position.y=dy;chute.position.y=dy+.38;chute.visible=dy>0
    chute.rotation.z=Math.sin(t*1.8)*.09
    flare.position.set(0,dy+1.45,0);flare.scale.setScalar(3.4+Math.sin(t*9))
    smoke.forEach((m,i)=>{
     const k=(i/15+t*.16)%1
     m.position.set(k*7+Math.sin(t*2+i)*k*1.5,k*24+1,Math.cos(t+i*5)*k*3)
     m.scale.setScalar(2.6+k*9);m.material.opacity=(1-k)*.84
    })
   }
   let j=0
   for(const a of g.players)if(a!==p&&!a.dead&&a.shot>.05&&j<flash.length&&dist(a,p)<210){
    const m=flash[j++];m.visible=true;m.scale.setScalar(1.6)
    m.position.set(a.x+Math.sin(a.yaw),a.y+(a.low?.95:1.47),a.z-Math.cos(a.yaw))
   }
   while(j<flash.length)flash[j++].visible=false
   clock-=dt
   embers.forEach((m,i)=>{
    m.visible=clock>0;if(!m.visible)return
    const u=1-clock/1.76,d=(i%5+2)*Math.sqrt(u)
    m.position.set(hit.x+Math.sin(2.4*i)*d,hit.y+u*(i%4+3)*1.55,hit.z+Math.cos(2.4*i)*d)
    m.scale.setScalar(3+u*10);m.material.opacity=i<9?Math.max(0,1-u*1.7):Math.sin(u*Math.PI)*.55
   })
  }
 }
}
