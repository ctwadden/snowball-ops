import * as T from 'three'
import {course} from './flight.js'
export function buildGates(world,scene){
 const gates=course(world),root=new T.Group()
 const arc=new T.TorusGeometry(38,.92,5,88,Math.PI*1.94)
 const trim=new T.TorusGeometry(40,.32,4,40,Math.PI*.36)
 const light=new T.MeshBasicMaterial({color:0xffb54c,toneMapped:false}),next=new T.MeshBasicMaterial({color:0x74ecfc,transparent:true,opacity:.68,toneMapped:false})
 const housing=new T.MeshStandardMaterial({color:0x294051,roughness:.4,metalness:.5})
 const fin=new T.BoxGeometry(4.25,8,4),strip=new T.BoxGeometry(4.38,1.85,4.16)
 const gates3d=[0,1].map(n=>{
  let group=new T.Group(),signal=n?next:light
  group.add(new T.Mesh(arc,signal))
  for(let k=0;k<4;k++){
   let rim=new T.Mesh(trim,signal);rim.rotation.z=k*Math.PI/2+.22;group.add(rim)
   const joint=new T.Group(),part=new T.Mesh(fin,housing),lamp=new T.Mesh(strip,signal)
   part.position.x=lamp.position.x=39;joint.add(part,lamp);joint.rotation.z=k*Math.PI/2;group.add(joint)
  }
  root.add(group);return group
 })
 scene.add(root)
 return s=>{
  const active=s.routes[world].next
  root.visible=s.phase==='air'||s.phase==='lift'||s.phase==='descent'
  for(let k=0;k<2;k++){
   let g=gates[(active+k)%gates.length],o=gates3d[k]
   o.position.set(g.x,g.y,g.z)
   o.rotation.set(0,g.angle,s.time*(k?-.13:.27),'YXZ')
  }
  light.color.setRGB(1,.39+.15*Math.cos(s.time*4),.06)
 }
}
