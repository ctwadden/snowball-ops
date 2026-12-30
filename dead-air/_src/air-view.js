import {T,box,group,cyl,batch} from './gear.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import models from './models.json'
import {terrain,dist} from './world.mjs'
const colors=[0x263747,0xe5f2ff,0xde5025,0x8393a0,0xffb04f,0x37ffe2]
const vec=([x,y,z])=>new T.Vector3(x,z,-y)
function model(parts,s){
 const root=group(s)
 for(let [op,k,...args] of parts){
  let geo,mat=k>=4?new T.MeshBasicMaterial({color:colors[k]}):new T.MeshLambertMaterial({color:colors[k]})
  let pos=new T.Vector3(),axis
  if(op==='cube'){
   let [x,y,z,w,d,h,b]=args
   geo=b?new RoundedBoxGeometry(w,h,d,1,b):new T.BoxGeometry(w,h,d)
   pos=vec([x,y,z])
  }else if(op==='pipe'){
   let [a,b,r,n=10]=args
   axis=vec(b).sub(vec(a));pos=vec(b).add(vec(a)).multiplyScalar(.5)
   geo=new T.CylinderGeometry(r,r,axis.length(),n)
  }else{
   geo=new T.BufferGeometry()
   const [points,faces]=args
   geo.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(v=>vec(v).toArray()),3))
   geo.setIndex(faces.flatMap(([a,b,c,d])=>[a,b,c,a,c,d]))
   geo.computeVertexNormals()
  }
  let mesh=new T.Mesh(geo,mat)
  mesh.position.copy(pos)
  if(axis)mesh.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),axis.normalize())
  root.add(mesh)
 }
 const mesh=batch(root);mesh.material.side=T.DoubleSide
 return root
}
function halo(s,color,size){
 const c=document.createElement('canvas');c.width=c.height=96
 const a=c.getContext('2d'),fade=a.createRadialGradient(48,48,0,48,48,48)
 for(const [i,v] of [[0,1],[.06,.85],[.2,.23],[.55,.06],[1,0]])fade.addColorStop(i,'rgba(255,255,255,'+v+')')
 a.fillStyle=fade;a.fillRect(0,0,96,96)
 const m=new T.Sprite(new T.SpriteMaterial({color,map:new T.CanvasTexture(c),transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 m.scale.setScalar(size);s.add(m);return m
}
export function sector(s,g,sky){
 const station=model(models.Relay,s),tape=model(models.Recorder,s),lamp=halo(s,0x62ffdb,2.4)
 station.position.set(259,25,-18)
 const log=group(s,253,25,28)
 box(log,0x162939,0,.68,0,.61,1.34,.54)
 box(log,0xe86621,0,1.35,0,.68,.28,.63)
 box(log,0xffcc51,0,1.53,0,.3,.12,.3)
 batch(log)
 halo(log,0xff8c30,3).position.y=1.75
 const cabin=g.w.homes.find(h=>h.x===259&&h.z===-18)
 const flash=[]
 for(let f of [-1,1]){
  flash.push(halo(station,0xff5021,6));flash.at(-1).position.set(4.9*f,13.3,-2)
  halo(station,0xffae54,4).position.set(0,2.78,f*5.68)
 }
 // Equipment racks along the side wall, illuminated keys and cable runs.
 for(const x of [-5.45,5.45])for(let j=0;j<3;j++){
  const z=(j-1)*1.1
  box(station,0x152433,x,1.22,z,.48,2.44,1)
  for(let i=0;i<10;i++){
   box(station,0x3a5262,x*.953,.31+i*.2,z,.065,.15,.92)
   for(let l=0;l<3;l++)box(station,l===0?0x5eead4:0xe7a642,x*.945,.31+i*.2,z+.24-l*.12,.025,.038,.061)
  }
 }
 const rack=group(station)
 for(const child of [...station.children])if(child.isMesh&&child.geometry.type==='BoxGeometry')rack.add(child)
 batch(rack)
 const room=new T.PointLight(0xff994d,29,8,2);room.position.set(259,28.5,-18);s.add(room)
 const arc=new T.PointLight(0x2affd3,5,4);s.add(arc)
 const pads=g.mission.exits.map(e=>{
  const m=group(s,e.x,e.y,e.z)
  for(let x of [-4,4])for(let z of [-4,4]){
   cyl(m,0x152b37,x,1,z,.095,3,.095)
   cyl(m,0x48ffcc,x,2.6,z,.12,.55,.12)
  }
  batch(m)
  for(let x of [-4,4])for(let z of [-4,4])halo(m,0x3bffbf,4).position.set(x,2.8,z)
  const ring=new T.Mesh(new T.RingGeometry(5.7,6,64),new T.MeshBasicMaterial({color:0x70ffdd,transparent:true,opacity:.65,side:T.DoubleSide}))
  ring.rotation.x=-Math.PI/2;ring.position.y=.18;m.add(ring)
  return m
 })
 const timer={value:0}
 sky.material.onBeforeCompile=shader=>{
  shader.uniforms.airTime=timer
  shader.vertexShader='varying vec3 rayDir;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nrayDir=position;')
  shader.fragmentShader='uniform float airTime; varying vec3 rayDir;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 d=normalize(rayDir);
   float h=max(0.,d.y);
   float edge=pow(max(0.,dot(d,normalize(vec3(.79,.09,-.39)))),12.);
   float wave=.26+.07*sin(d.x*6.+d.z*3.+airTime*.08)+.035*sin(10.*d.z+airTime*.16);
   float curtain=exp(-abs(h-wave)*10.)*smoothstep(.0,.17,h)*(.53+.29*sin(d.x*42.-d.z*17.+airTime*.28)+.18*cos(d.z*80.));
   outgoingLight=outgoingLight*mix(vec3(.57,.68,.88),vec3(.04,.075,.19),smoothstep(.0,.47,h))+vec3(.034,.34,.26)*curtain+vec3(.68,.26,.10)*edge*exp(-h*4.);
   #include <opaque_fragment>`)
 }
 const print=new T.InstancedMesh(new T.CircleGeometry(1,10).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x254763,transparent:true,opacity:.53,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),75)
 s.add(print);print.frustumCulled=false
 const dummy=new T.Object3D()
 let stamp=''
 return (g,p,level)=>{
  const m=g.mission,t=g.time;timer.value=t
  log.visible=!m.bonus;station.visible=!!cabin.hp;room.visible=station.visible&&dist(cabin,p)<55&&level>0
  flash.forEach(o=>o.material.opacity=.35+.65*Math.pow(Math.max(0,Math.cos(4*t)),6))
  tape.visible=lamp.visible=m.carrier<0
  tape.position.copy(m.tape);lamp.position.copy(m.tape);lamp.position.y+=1.36
  arc.position.copy(lamp.position);arc.visible=tape.visible&&level>0&&dist(m.tape,p)<40
  for(const pad of pads)pad.visible=dist(p,pad.position)<165
  const id=m.tread.at(-1)?.t+':'+m.tread.length
  if(id!==stamp){
   stamp=id;print.count=0
   for(const a of m.tread){
    dummy.position.set(a.x,a.y+.079,a.z);dummy.rotation.set(0,-a.yaw,0);dummy.scale.set(.11,1,.235)
    dummy.updateMatrix();print.setMatrixAt(print.count++,dummy.matrix)
   }
   print.instanceMatrix.needsUpdate=true
  }
 }
}
