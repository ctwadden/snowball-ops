import * as T from 'three'
import {routes,front,melt,friendly} from './alpine.mjs'

// The snow sheet samples the same slope as the player, including both ends
// of each run. Pool geometry for repeated launches on low-memory devices.
function sheet(scene,q,floor){
 const geo=new T.PlaneGeometry(2,2,44,32),pos=geo.attributes.position
 const height=[],profile=[],shades=[]
 for(let j=0;j<pos.count;j++){
  const u=pos.getX(j),v=-pos.getY(j),x=q.x+q.dir*q.w*u,z=q.z+v*q.d
  height.push(floor(x,z))
  const r=1-u*u-v*v,lip=.5+.23*Math.sin(31*u+v*7)*Math.cos(v*15)+.14*Math.cos(21*v+17*u)
  const k=.6+.23*lip+.05*Math.sin(77*v+u*59)
  shades.push(k*.85,k*.95,k*1.08)
  profile.push([u,r,lip])
  pos.setXYZ(j,x,height[j],z)
 }
 if(q.dir===-1){const index=geo.index.array;for(let i=0;i<index.length;i+=3)[index[i],index[i+1]]=[index[i+1],index[i]]}
 geo.setAttribute('color',new T.Float32BufferAttribute(shades,3))
 const mesh=new T.Mesh(geo,new T.MeshLambertMaterial({color:0xebf7ff,vertexColors:true,side:T.DoubleSide}))
 mesh.frustumCulled=false;scene.add(mesh)
 return {mesh,update(t){
  const f=front(t),amount=melt(t)
  mesh.visible=true
  if(mesh.last===t)return
  mesh.last=t
  for(let j=0;j<pos.count;j++){
   const [u,r,lip]=profile[j],gap=f-u,edge=Math.min(1,r*8,gap*12)
   const wall=Math.max(0,1-Math.abs(gap-.04)*3.8)
   const h=edge<=0?-.9:edge*amount*(.28+lip*.78+wall*wall*(4+lip*4))
   pos.setY(j,height[j]+h-.14*(1-amount))
  }
  pos.needsUpdate=true;geo.computeVertexNormals()
 }}
}
// Feathered turbulence in camera-facing particles keeps the breaking edge
// soft even from inside a slide. Reuse the atlas and instances all match.
function powderBank(scene){
 const size=128,data=new Uint8Array(size*size*4)
 const hash=(x,y)=>{const n=Math.sin(x*11.67+y*43.51)*41357;return n-Math.floor(n)}
 const smooth=t=>t*t*(3-2*t)
 function noise(x,y){
  const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j)
  return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size-.5,v=y/size-.5,r=Math.hypot(u,v)*2
  const n=.53*noise(u*7,v*7)+.27*noise(u*16,v*16)+.14*noise(u*32,v*32)+.06*noise(x,y)
  const alpha=smooth(Math.max(0,Math.min(1,(1-r)*1.64+(n-.58)*.92)))*Math.min(1,Math.max(0,(1-r)*5))
  const c=Math.min(255,192+61*n+42*v)
  data.set([c-11,Math.min(255,c+4),Math.min(255,c+17),Math.floor(176*alpha)],4*(y*size+x))
 }
 const map=new T.DataTexture(data,size,size);map.magFilter=T.LinearFilter;map.minFilter=T.LinearFilter;map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 const m=new T.InstancedMesh(new T.PlaneGeometry(),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}),720)
 m.frustumCulled=false;scene.add(m)
 return m
}
export function snowView(scene,floor,cam){
 const powder=powderBank(scene)
 const smoke=powderBank(scene)
 smoke.material.color.set(0xffad69)
 smoke.material.opacity=.66
 const sheets=new Map(),dot=new T.Object3D(),color=new T.Color()
 const balls=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),new T.MeshLambertMaterial(),720)
 const light=new T.InstancedMesh(new T.SphereGeometry(1,8,6),new T.MeshBasicMaterial(),360)
 for(const m of [balls,light]){m.frustumCulled=false;scene.add(m)}
 const canvas=document.createElement('canvas');canvas.width=canvas.height=64
 const ctx=canvas.getContext('2d'),glow=ctx.createRadialGradient(32,32,0,32,32,32)
 glow.addColorStop(0,'#fff');glow.addColorStop(.18,'#ffcf65');glow.addColorStop(.45,'#ff501189');glow.addColorStop(1,'#ee2f0200')
 ctx.fillStyle=glow;ctx.fillRect(0,0,64,64)
 const lamp=new T.SpriteMaterial({map:new T.CanvasTexture(canvas),transparent:true,depthWrite:false,fog:false})
 const lamps=[]
 let lit=0
 function spark(x,y,z,size){
  if(!lamps[lit]){lamps[lit]=new T.Sprite(lamp);scene.add(lamps[lit])}
  const m=lamps[lit++];m.visible=true;m.position.set(x,y,z);m.scale.setScalar(size)
 }
 function put(m,x,y,z,w,h,d,c,angle=0){
  if(m.count>=m.instanceMatrix.count)return
  dot.position.set(x,y,z);dot.scale.set(w,h,d);dot.rotation.y=angle;dot.updateMatrix()
  m.setMatrixAt(m.count,dot.matrix);m.setColorAt(m.count++,color.set(c))
 }
 return (g,a)=>{
  light.count=balls.count=powder.count=smoke.count=lit=0
  for(const o of lamps)o.visible=false
  for(const {mesh} of sheets.values())mesh.visible=false
  for(const w of g.alpine.wires){
   const own=friendly(g,a,w.i),near=Math.hypot(w.x-a.x,w.z-a.z)
   if(near>(own?75:a.ir?36:12))continue
   const c=own?0x68ffe8:a.ir?0xff5d19:0x677376,m=(w.l+w.r)/2
   for(const d of [w.l,w.r]){
    put(balls,w.x+w.ux*d,w.y+.19,w.z+w.uz*d,.086,.29,.086,0x304352)
    put(light,w.x+w.ux*d,w.y+.4,w.z+w.uz*d,.052,.051,.052,c)
   }
   put(light,w.x+w.ux*m,w.y+.32,w.z+w.uz*m,(w.r-w.l)/2,.023,.023,g.time<w.arm?0xffc444:c,-Math.atan2(w.uz,w.ux))
  }
  for(const o of g.alpine.flares){
   const t=g.time-o.start,y=o.y+Math.min(35,t*38)-.58*t
   spark(o.x,y,o.z,8+.7*Math.sin(t*18))
   for(let i=0;i<32;i++){
    const f=i/32,d=y-(y-o.y)*f,r=.95+2.55*f
    const x=o.x+f*(.41*Math.cos(10*f+t)+.12*t)
    dot.position.set(x,d,o.z+.3*Math.cos(i*.6+t));dot.quaternion.copy(cam.quaternion)
    dot.rotateZ(i*2.4+.36*t);dot.scale.set(r,r*1.45,1);dot.updateMatrix()
    if(smoke.count<smoke.instanceMatrix.count)smoke.setMatrixAt(smoke.count++,dot.matrix)
    if(i<10)put(light,x,d,o.z,.06,.65,.06,i<4?0xffdd6b:0xff7331)
   }
  }
  for(const s of g.alpine.slides){
   const q=routes(g)[s.id-1],t=g.time-s.start,f=front(t)
   if(t<4){
    const k=Math.min(1,t/2.8),end=q.x-q.dir*q.w
    for(let i=0;i<16;i++){
     const p=Math.max(0,k-i*.007),x=s.x+(end-s.x)*p,z=s.z+(q.z-s.z)*p
     const y=s.y*(1-p)+(floor(end,q.z)+2)*p+Math.sin(p*Math.PI)*68
     if(!i)spark(x,y,z,6)
     put(light,x,y,z,.26,.3,.26,i<5?0xffb842:0xffefd4)
    }
    continue
   }
   if(!sheets.has(s.id))sheets.set(s.id,sheet(scene,q,floor))
   sheets.get(s.id).update(t>8&&t<25?8:t)
   if(t>8.7)continue
   for(let j=0;j<212;j++){
    const phase=(t*1.73+j*.618)%1,v=Math.sin(j*45.43)*.97
    const u=f-.48*phase-.082*Math.cos(j*3.6)
    if(u*u+v*v>1.06)continue
    const x=q.x+q.w*u*q.dir,z=q.z+q.d*v,y=floor(x,z)
    const r=(1-phase*.76)*(1.25+(j%5)*.63)
    const high=(j%10)*Math.sin(Math.PI*phase)
    if(powder.count<powder.instanceMatrix.count){
     dot.position.set(x,y+1.8+high,z);dot.quaternion.copy(cam.quaternion)
     dot.rotateZ(.66*Math.sin(j+phase*1.4));dot.scale.set(4*r,3.2*r,1);dot.updateMatrix()
     powder.setMatrixAt(powder.count++,dot.matrix)
    }
    put(light,x,y+high+2,z,.052,.067,.049,0xf4fdff)
   }
  }
  for(const m of [smoke,powder]){
   m.visible=m.count>0
   if(m.visible)m.instanceMatrix.needsUpdate=true
  }
  for(const m of [balls,light]){
   m.visible=m.count>0
   if(m.visible)m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true
  }
 }
}
