import {T} from './gear.js'
import {terrain,rng,sites,dist} from './world.mjs'
// Compact the snow with several offset tread patterns and loose, drifting edges.
export function tracks(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=512
 const c=canvas.getContext('2d'),rand=rng(916)
 c.fillStyle='#ebf4ff';c.fillRect(0,0,512,512)
 for(let i=0;i<15500;i++){
  const x=512*rand(),y=512*rand()
  c.fillStyle=rand()>.45?'#718da629':'#ffffff6b'
  c.fillRect(x,y,.4+rand()*3,1+rand()*18)
 }
 for(const lane of [85,201,316,430]){
  for(let i=0;i<46;i++){
   const y=i*11.25,x=lane+Math.sin(y*.012)*3
   for(const s of [-1,1]){
    c.fillStyle='#53687f59';c.beginPath();c.moveTo(x,y)
    c.lineTo(x+17*s,y+4);c.lineTo(x+17*s,y+10);c.lineTo(x,y+6);c.fill()
   }
   c.fillStyle='#ffffffaa';c.fillRect(x-19,y,2,12)
  }
 }
 const t=new T.CanvasTexture(canvas)
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8
 return t
}
export function outpost(scene,w,add){
 const dark=0x243948,metal=0x63788b,snow=0xe5f3ff,paint=0xed6a21
 const bulbs=[],wires=[],rand=rng(821)
 for(const {x,y,z,top} of w.homes){
  const left=x-5.01
  for(let n=0;n<3;n++)add(metal,left+n*.47,top+.22,z-4.49,.39,.4,.64)
  for(const d of [-1,1]){
   const door=z+d*5.48
   for(const sign of [-1,1]){
    const lamp=x+2.08*sign
    bulbs.push(lamp,y+2.08,door)
    add(dark,lamp,y+2.36,door,.42,.09,.48)
    add(snow,lamp,y+2.43,door,.46,.08,.53)
    for(let j=0;j<6;j++){
     const h=.12+rand()*.45
     add(0xc7efff,x+sign*(j*.41+.72),top-h*.5,door+d*.2,.045,h,.05)
    }
   }
   for(let i=-3;i<=3;i++)add(metal,x+i*.32,y+.06,door+d*.25,.196,.04,1.1)
   add(dark,x,y+2.54,door+d*.31,2.27,.16,.45)
   add(0xffc063,x,y+2.45,door+d*.31,1.6,.07,.21)
  }
 }
 for(const site of sites){
  const {x,z,h}=site
  if(site.i===7)continue
  for(const side of [-1,1]){
   const a=x+side*7,b=z+26
   add(dark,a,h+3.55,b,.16,7.1,.16)
   add(paint,a,h+1.08,b,.24,2.16,.24)
   add(dark,a-side*1.13,h+7,b,2.42,.13,.13)
   add(metal,a-side*2.1,h+6.94,b,.89,.21,.59)
   add(snow,a-side*2.1,h+7.1,b,.96,.15,.66)
   add(0xffce83,a-side*2.1,h+6.8,b,.72,.12,.51)
   bulbs.push(a-side*2.1,h+6.76,b)
   for(let j=0;j<12;j++){
    const point=i=>[a-side*14*i/12,h+6.87-1.1*Math.sin(i*Math.PI/12),b+.33*side]
    wires.push(...point(j),...point(j+1))
   }
  }
  // Wind barriers along the arrival road.
  for(let i=0;i<3;i++)for(const s of [-1,1]){
   const a=x+s*(12+i*3.8)
   add(metal,a,h+.72,z+49,.14,1.44,.17)
   add(paint,a,h+1.36,z+49,.18,.22,.21)
   if(i<2)for(const dy of [.38,.96])add(dark,a+s*1.9,h+dy,z+49,3.83,.15,.14)
  }
 }
 const geom=a=>{const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(a,3));return geo}
 scene.add(new T.LineSegments(geom(wires),new T.LineBasicMaterial({color:0x202c39,transparent:true,opacity:.85})))
 const c=document.createElement('canvas');c.width=c.height=64
 const ctx=c.getContext('2d'),grad=ctx.createRadialGradient(32,32,0,32,32,32)
 grad.addColorStop(0,'#fffcec');grad.addColorStop(.14,'#ffcf81cf');grad.addColorStop(.5,'#ffb75250');grad.addColorStop(1,'#ff892500')
 ctx.fillStyle=grad;ctx.fillRect(0,0,64,64)
 const lamps=geom(bulbs)
 w.homes.forEach((h,i)=>(h.details??=[]).push([lamps.attributes.position,i*4,4]))
 scene.add(new T.Points(lamps,new T.PointsMaterial({size:1.7,map:new T.CanvasTexture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending})))
}
export function wake(scene){
 const max=256,mesh=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x374e63,transparent:true,opacity:.37,depthWrite:false}),max)
 const helper=new T.Object3D(),last=new Map()
 mesh.frustumCulled=false;mesh.count=0;scene.add(mesh)
 const powder=new T.BufferGeometry(),xyz=new Float32Array(3*260)
 powder.setAttribute('position',new T.BufferAttribute(xyz,3))
 const sprite=document.createElement('canvas')
 sprite.width=sprite.height=64
 const ctx=sprite.getContext('2d'),gradient=ctx.createRadialGradient(32,32,0,32,32,32)
 gradient.addColorStop(0,'#ffffff');gradient.addColorStop(.42,'#f8ffffa1');gradient.addColorStop(1,'#efffff00')
 ctx.fillStyle=gradient;ctx.fillRect(0,0,64,64)
 const spray=new T.Points(powder,new T.PointsMaterial({size:.34,map:new T.CanvasTexture(sprite),transparent:true,opacity:.56,depthWrite:false,color:0xf4fdff}))
 spray.frustumCulled=false;scene.add(spray)
 let cursor=0
 return (g,p)=>{
  let j=0
  g.rides.forEach((v,i)=>{
   if(v.driver<0||v.type==='heli'||dist(v,p)>105||Math.hypot(v.vx,v.vz)<2||v.y>terrain(v.x,v.z)+.32){last.delete(i);return}
   const prev=last.get(i),d=prev?dist(prev,v):0
   const u=Math.sin(v.yaw),t=Math.cos(v.yaw),tank=v.type==='tank'
   if(!prev||d>.84){
    if(d>.01&&d<7)for(const s of [-1,1]){
     const off=(tank?1.6:.66)*s,x=(v.x+prev.x)*.5+t*off,z=(v.z+prev.z)*.5+u*off
     helper.position.set(x,terrain(x,z)+.15,z)
     helper.rotation.set(Math.atan((v.y-prev.y)/d),-Math.atan2(v.x-prev.x,prev.z-v.z),0,'YXZ')
     helper.scale.set(tank?.85:.18,1,Math.hypot(d,v.y-prev.y)+.08)
     helper.updateMatrix();mesh.setMatrixAt(cursor++%max,helper.matrix);mesh.count=Math.min(cursor,max)
     mesh.instanceMatrix.needsUpdate=true
    }
    last.set(i,{x:v.x,y:v.y,z:v.z})
   }
   for(let k=0;k<84&&j<xyz.length;k++){
    const f=(k*.317+g.time*1.8)%1,w=Math.cos(k*34)*(.44+f*1.18),b=1+f*4.2
    xyz[j++]=v.x-u*b+t*w;xyz[j++]=v.y+.16+(.68+.61*Math.sin(k*64))*Math.sin(f*3);xyz[j++]=v.z+t*b+u*w
   }
  })
  powder.setDrawRange(0,j/3);powder.attributes.position.needsUpdate=true
 }
}
