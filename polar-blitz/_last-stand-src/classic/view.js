import {operators} from '../operators.js'
import {gunMotion} from '../motion-view.js'
import {snowView} from '../snow-view.js'
import {treating} from './squad.mjs'
import {visuals} from './signal-view.js'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import {alpineSurfaces,equipment} from './surfaces.js'
import {forest,ridgeline} from './range.js'
import {followCamera} from './perspective.mjs'
import * as T from 'three'
import {ally,zone,rival} from './teams.mjs'
import {depots} from './depot.js'
import {markings,tracks} from './yard.js'
import {mergeGeometries,mergeVertices} from 'three/examples/jsm/utils/BufferGeometryUtils.js'
let mats=new Map(),geo=new Map()
function group(parent,x=0,y=0,z=0){
 let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g
}
function mesh(p,k,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 if(!geo.has(k))geo.set(k,k==='edge'?new RoundedBoxGeometry(1,1,1,1,.095):k==='box'?new T.BoxGeometry():k==='orb'?new T.SphereGeometry(1,16,12):k==='puff'?new T.IcosahedronGeometry(1,0):k==='ring'?new T.TorusGeometry(.54,.105,9,32):k==='cyl'?new T.CylinderGeometry(1,1,1,16):new T.ConeGeometry(1,1,k==='peak'?5:12))
 if(!mats.has(c))mats.set(c,c===light?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c}))
 let a=new T.Mesh(geo.get(k),mats.get(c));p.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);a.rotation.set(rx,ry,rz);return a
}
const edge=(p,...a)=>mesh(p,'edge',...a),box=(p,...a)=>mesh(p,'box',...a),orb=(p,...a)=>mesh(p,'orb',...a),cyl=(p,...a)=>mesh(p,'cyl',...a),cone=(p,...a)=>mesh(p,'cone',...a),ring=(p,...a)=>mesh(p,'ring',...a)
function batch(p){
 let parts=[],inv=p.matrixWorld.clone()
 p.updateWorldMatrix(true,true);inv.copy(p.matrixWorld).invert()
 p.traverse(a=>{
 if(!a.isMesh)return
 let b=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone()
 b.applyMatrix4(inv.clone().multiply(a.matrixWorld));b.deleteAttribute('uv')
 let arr=new Float32Array(b.attributes.position.count*3),c=a.material.color.clone();if(a.material.isMeshBasicMaterial)c.multiplyScalar(2.9)
 for(let i=0;i<arr.length;i+=3)c.toArray(arr,i)
 b.setAttribute('color',new T.BufferAttribute(arr,3));parts.push(b)
 })
 p.clear()
 let m=new T.Mesh(mergeGeometries(parts),new T.MeshLambertMaterial({vertexColors:true}));m.castShadow=m.receiveShadow=true;p.add(m)
 return m
}
import {combatEffects,thermalTrail} from './effects.js'
import {shoulder,sheltered,eye,equipped,arsenal,radius,concealed,whiteout} from './ops.mjs'
import {ray,extent,floor,terrain,dist,clamp} from './fields.mjs'
const light=0xffbe5c,snow=0xe1edfa,steel=0x566575,rubber=0x131a20,ink=0x24303d,black=0x0e151e,glass=0x22465a,accent=0xef6522,white=0xc1cdda,brass=0xb68852,pi=Math.PI
function bar(g,c,a,b,w,d=w){
 const p=new T.Vector3(...a),v=new T.Vector3(...b).sub(p)
 const m=box(g,c,...p.addScaledVector(v,.5).toArray(),w,v.length(),d)
 m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());return m
}
function lodgeView(scene,h,map){
 const shell=group(scene,h.x,0,h.z)
 const stripe=[0xb74f24,0x176d89,0x93714b][map],panel=[0x81929b,0x586e84,0x7d7168][map]
 for(const p of h.parts){
  const x=p.x-h.x,z=p.z-h.z,w=2*p.w,d=2*p.d
  const color=({tread:steel,roof:snow,deck:0x454e55,divider:ink,sill:panel,post:ink,lintel:stripe})[p.k]||panel
  box(shell,color,x,(p.h+p.base)/2,z,w,p.h-p.base,d)
  if(p.k==='tread'){
   box(shell,ink,x,p.h+.008,z,w,.016,.294)
   box(shell,light,x,p.h+.022,z+Math.sign(x)*.112,w-.22,.031,.038)
  }
  if(p.k==='sill')box(shell,ink,x,p.h-.04,z,w,.095,d+.14)
 }
 box(shell,steel,0,.012,0,11.4,.024,11.4)
 for(let l=0;l<h.levels;l++){
  const b=l*4
  for(const s of [-1,1]){
   const wall=group(shell,0,b,s*5.8);wall.rotation.y=s===1?0:pi
   box(wall,ink,0,3.82,.26,12.28,.31,.36)
   box(wall,snow,0,3.99,.27,12.37,.082,.4)
   for(const t of [-1,1]){
    box(wall,ink,t*5.67,1.83,.16,.67,3.66,.49)
    box(wall,white,t*5.67,2.06,.41,.16,1.68,.024)
    for(let k=0;k<3;k++)box(wall,ink,t*4,.23+k*.25,.21,3.2,.031,.031)
   }
   if(!l){
    for(let side of [-1,1]){
     box(wall,light,0,3.23,side*.34,3.78,.105,.12)
     for(let t of [-1,1])box(wall,stripe,2.14*t,1.5,side*.31,.2,3,.17)
    }
   }
   const side=group(shell,s*5.8,b,0);side.rotation.y=s*pi/2
   box(side,stripe,0,3.12,.22,11.5,.98,.05)
   for(let t=-5;t<=5;t++)box(side,steel,t,1.98,.27,.073,3.96,.1)
   for(const t of [-1,1]){
    box(shell,ink,0,b+3.68,t*3.75,3.5,.15,.44)
    box(shell,light,0,b+3.58,t*3.75,3.2,.045,.3)
    box(shell,ink,0,b+.036,t*4.44,3.98,.03,1.27)
    for(let k=-2;k<=2;k++)box(shell,steel,k*.71,b+.053,t*4.44,.065,.014,1.26)
   }
   // Illuminated level bars mark both landings and the exterior.
   for(let k=0;k<=l;k++)for(const z of [-.25,.25])box(wall,light,(k-l/2)*.3,3.15,z,.15,.47,.045)
   for(let k=0;k<=l;k++)box(side,light,(k-l/2)*.34,2,-.24,.16,1.16,.055)
  }
  if(l<h.levels-1){
   const s=l?-1:1
   for(let n=0;n<3;n++)for(const t of [-1,1]){
    bar(shell,light,[s*4.05+t*.55,b+.07,s*(4.7-.44*n)],[s*4.05,b+.07,s*(4.41-.44*n)],.09)
   }
   box(shell,stripe,s*2.6,b+4.89,0,.25,.21,6.04)
   bar(shell,brass,[s*5.41,b+1,s*3],[s*5.41,b+5,-s*3],.096)
   for(let t of [-1,1])box(shell,light,s*2.6,b+2.5,t*3.01,.13,4.8,.031)
  }
 }
 batch(shell)
 return shell
}
function environment(g,scene){
 for(const h of g.halls)h.shell=lodgeView(scene,h,g.map)
 let seed=91,rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const env=group(scene),stone=group(scene),paint=markings(scene,g.map)
 const tex=new T.TextureLoader(),grain=tex.load('snow.webp');grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.colorSpace=T.SRGBColorSpace;grain.anisotropy=4
 const surfaces=alpineSurfaces(tex,grain),weather=surfaces.coat
 const treeLine=forest(scene,tex,g.map,()=>{renderer.shadowMap.needsUpdate=true})
 ridgeline(scene,g.map,weather)
 const sky=tex.load('range.webp');sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.set(2,1);sky.colorSpace=T.SRGBColorSpace
 let backdrop=new T.Mesh(new T.SphereGeometry(505,96,64),new T.MeshBasicMaterial({side:T.BackSide,map:sky,color:[0xfff9f8,0x8197c0,0xd4e6f8][g.map],fog:false}))

 const uv=backdrop.geometry.attributes.uv
 for(let i=0;i<uv.count;i++){
  let v=uv.getY(i)-.5
  uv.setY(i,.45+.55*Math.tanh(v*5.6))
 }
 backdrop.rotation.y=.86
 backdrop.visible=!!sky.image;scene.add(backdrop);backdrop.userData.surfaces=surfaces
 const canvas=document.createElement('canvas');canvas.width=1024;canvas.height=2048
 let ctx=canvas.getContext('2d')
 ctx.fillStyle='#fff';ctx.fillRect(0,0,1024,2048);ctx.translate(512,1024);ctx.scale(4,2048/448)
 for(let x=-88;x<88;x+=2)for(let z=-160;z<160;z+=2){let h=terrain(x,z,g.map);if(h<-.8){ctx.fillStyle="#98bfd3";ctx.fillRect(x,z,2.03,2.03)}}
 tracks(ctx)
 for(let o of g.walls){
  if(o.hall!=null||o.base||o.hut!=null)continue
  for(let j=0;j<7;j++){let f=j*.35;ctx.fillStyle='rgba(22,47,76,.115)';ctx.fillRect(o.x-o.w-f,o.z-o.d-f,2*(o.w+f),2*(o.d+f))}
 }
 for(let c of g.caves){
  let grad=ctx.createLinearGradient(c.x-6,c.z,c.x+6,c.z)
  grad.addColorStop(0,'#235c82');grad.addColorStop(.5,'#6bb4c9');grad.addColorStop(1,'#22618a')
  ctx.fillStyle=grad;ctx.fillRect(c.x-10,c.z-c.d,20,c.d*2)
  for(let k=-1;k<=1;k+=2){
   ctx.fillStyle='#94dbea';ctx.fillRect(c.x-4,c.z+k*(c.d+1),8,.46)
  }
 }
 let land=new T.PlaneGeometry(256,448,128,224),verts=land.attributes.position
 for(let i=0;i<verts.count;i++)verts.setZ(i,terrain(verts.getX(i),-verts.getY(i),g.map))
 land.computeVertexNormals()
 const ground=new T.Mesh(land,new T.MeshLambertMaterial({map:new T.CanvasTexture(canvas),color:0xe0edf7}))
 ground.receiveShadow=true;ground.rotation.x=-pi/2;scene.add(ground)
 ground.material.map.colorSpace=T.SRGBColorSpace;ground.material.map.anisotropy=4
 weather(ground.material,'ground')
 for(const j of [1,-1]){
  const r=group(env,48*j,0,47*j);if(j<0)r.rotation.y=pi
  box(r,steel,0,2.49,-5,10,5,10)
  box(r,steel,0,2.32,9,10,.36,Math.hypot(18,5),Math.atan(5/18))
  for(let t=0;t<18;t++){
   box(r,ink,0,5.02-t*5/18,t,9.9,.058,.14,.27)
   for(let s of [-1,1])box(r,t%3?white:accent,s*4.3,5.05-t*5/18,t,.38,.03,.87,.27)
  }
 }
 for(let i=0;i<4;i++){
  let q=group(env);q.rotation.y=i*pi/2
  let half=i%2?200:g.span,edge=i%2?g.span:200
  for(let j=-half;j<half;j+=8){
   let y=i%2?terrain(edge,-j,g.map):0
   box(q,steel,j,y+1,edge+.5,.23,3.3,.23)
   box(q,accent,j,y+2.3,edge+.5,.29,.4,.29)
   for(let k of [.5,1.7])bar(q,steel,[j,y+k,edge+.5],[j+8,k+(i%2?terrain(edge,-j-8,g.map):0),edge+.5],.09)
   for(let k=0;k<(g.map===2?5:3);k++){
    const u=j+rnd()*8,v=edge+2+rnd()*9,c=Math.cos(q.rotation.y),s=Math.sin(q.rotation.y)
    const x=c*u+s*v,z=c*v-s*u
    treeLine.pine(x,terrain(x,z,g.map),z,6+rnd()*(g.map===2?15:11),true)
   }
  }
 }
 if(g.hold){
  for(let i=0;i<64;i++){
   let p=group(env);p.rotation.y=2*pi*i/64
   box(p,light,0,.082,zone.r,1.07,.14,.29)
   if(i%8===0){
    cyl(p,ink,0,.76,zone.r,.105,1.54,.105)
    cyl(p,light,0,1.32,zone.r,.133,.67,.133)
   }
  }
 }
 function ladderMark(parent,x,z,angle){
  const plate=group(parent,x,2.24,z);plate.rotation.y=angle
  box(plate,ink,0,0,0,1.13,1.39,.074)
  for(const s of [-1,1]){
   box(plate,light,s*.536,0,.052,.055,1.39,.04)
   for(const y of [-.2,.25])bar(plate,0x71ffe7,[s*.353,y-.14,.064],[0,y+.15,.064],.135,.065)
  }
 }
 for(let r of g.roofs){
  if(r.building){
   if(r.hatch){
    const ladder=group(g.halls[r.hall].shell,r.hatch.x-r.x,r.h-4.06,r.hatch.z-r.z)
    for(const s of [-1,1]){
     box(ladder,accent,s*.59,2,0,.086,4,.10)
     box(ladder,light,s*.71,4.02,0,.08,.04,1.46)
     box(ladder,brass,0,4.02,s*.70,1.45,.04,.08)
    }
    for(let k=0;k<10;k++)box(ladder,white,0,.25+k*.365,0,1.22,.066,.10)
    box(ladder,ink,0,3.75,0,1.5,.06,1.5)
    box(ladder,ink,0,4,0,1.42,.04,1.41);batch(ladder)
   }
   continue
  }
  let p=group(env,r.x,0,r.z);if(r.j<0)p.rotation.y=pi
  if(r.crane){
   for(const s of [-1,1]){
    for(const j of [-1,1]){
     box(p,accent,.64*j,7.46,s*3.83,.15,14.92,.16)
     for(const y of [1.1,5.4,9.6,13.77])box(p,ink,.64*j,y,s*2.83,.13,.14,2)
     box(p,light,.63*j,2.4,s*3.94,.12,1,.09)
    }
    ladderMark(p,0,s*3.98,s<0?pi:0)
    for(let y=.25;y<14.45;y+=.4)box(p,white,0,y,s*3.85,1.24,.09,.15)
    box(p,accent,0,13.82,3.68*s,7.36,.24,.1)
    box(p,accent,3.68*s,13.82,0,.1,.24,7.36)
    for(let u=-3;u<=3;u+=1.5){
     box(p,light,u,13.82,3.75*s,.7,.13,.08)
     box(p,light,3.75*s,13.82,u,.08,.13,.7)
    }
   }
   continue
  }
  if(r.tower){
   for(const s of [-1,1]){
    for(const t of [-1,1]){
     box(p,accent,7.48*s,7.64,.6*t,.16,15.28,.14)
     box(p,steel,6*s,7,4*t,.84,14,.84)
     for(let y=1;y<14;y+=4)box(p,accent,6*s,y,4*t,.9,.39,.9)
    }
    ladderMark(p,7.68*s,0,s*pi/2)
    for(let y=.23;y<14.9;y+=.39)box(p,white,s*7.52,y,0,.17,.087,1.24)
    for(const h of [6.4,13.7]){
     box(p,ink,0,h,4*s,12.75,.43,.74)
     box(p,steel,6*s,h,0,.66,.46,8.4)
     for(const j of [-1,1]){
      bar(p,steel,[-6*j,h-6,4*s],[6*j,h,4*s],.22)
      bar(p,steel,[6*s,h-6,-4*j],[6*s,h,4*j],.22)
     }
    }
    box(p,accent,0,14.1,5.31*s,14.6,.29,.1)
    for(let u=-5;u<=5;u+=2)box(p,light,u,14.1,5.38*s,.85,.13,.12)
   }
   cyl(p,ink,3.7,18,2,.075,5.8,.075)
   orb(p,light,3.7,20.95,2,.18,.21,.18)
   box(p,accent,2.83,20.3,2,1.76,.85,.08)
   box(p,white,2.83,20.3,2,.3,.85,.1)
   continue
  }
  for(let s of [-1,1]){
   box(p,accent,-7.49,2.68,s*.63,.14,5.34,.14)
   for(let j of [1,3.6])box(p,ink,-7.23,j,s*.63,.51,.15,.15)
   box(p,steel,s*6.9,2.17,5.31,.25,4.4,.24)
   box(p,light,s*5.45,4.12,5.38,1.95,.18,.18)
   box(p,accent,s*4,5.16,-5.12,5.45,.18,.05)
  }
  ladderMark(p,-7.66,0,-pi/2)
  for(let j=.24;j<4.75;j+=.39)box(p,white,-7.52,j,0,.15,.082,1.28)
  for(let d of [[1,5],[6.65,1]]){
   let f=group(p,d[0],0,d[1]);if(d[0]>3)f.rotation.y=pi/2
   for(let j of [-1,1]){
    box(f,ink,2.11*j,1.55,0,.25,3.1,.84)
    for(let k=0;k<6;k++)box(f,accent,2.11*j,.26+k*.47,0,.26,.2,.85,0,0,-.34)
   }
   box(f,ink,0,3.21,0,4.62,.41,1)
   for(let j of [-1,1])box(f,light,0,3.24,.51*j,2.9,.107,.07)
  }
 }
 for(let o of g.solid){
  if(o.hall!=null||o.hut!=null||['door','cliff','spire','vault'].includes(o.k))continue
  let {k,x,z,w,d,h,base}=o
  if(k==='pine'){treeLine.pine(x,terrain(x,z,g.map),z,8.5+rnd()*3);continue}
  let a=group(env,x,base,z);h-=base
  if(w<d){a.rotation.y=pi/2;[w,d]=[d,w]}
  let building=['lab','lodge','radar','shed'].includes(k),color=building?[0x96a5b1,0x455970,0x654439][g.map]:k==='freight'?[0xa74b33,0x2a5970,0x516065,0x866241][Math.floor(rnd()*4)]:k==='crane'?0xe07820:k==='case'?0x4d544c:0x83909b
  if(k==='rock'){
   // Preserve the rectangular cover footprint, breaking up its shoulders and crown.
   const crag=new RoundedBoxGeometry(2,2,2,3,.57),p=crag.attributes.position
   for(let i=0;i<p.count;i++){
    const u=p.getX(i),v=p.getY(i),r=p.getZ(i)
    let k=.99+.047*Math.sin(6*u+5*r+z)*Math.cos(6*v+x)-.08*v
    p.setXYZ(i,u*k,Math.min(1,v+.087*Math.sin(4*u+3*v+z)*Math.cos(4*r+x)),r*k)
   }
   crag.deleteAttribute('uv');crag.deleteAttribute('normal')
   let b=mesh(stone,'puff',steel,x,base+h*.32,z,o.w,h*.68,o.d)
   b.geometry=mergeVertices(crag);b.geometry.computeVertexNormals()
   for(let j=0;j<3;j++)mesh(stone,'orb',steel,x+Math.cos(2.1*j+x)*o.w*.79,base+h*.1,z+Math.sin(2.1*j+x)*o.d*.79,o.w*.32,h*(.22+.06*j),o.d*.29)
   continue
  }
  if(k==='freight')paint.cargo(x,z,w,d,h,a.rotation.y)
  box(a,color,0,h/2,0,w*2,h,d*2)
  box(a,snow,0,h+.035,0,w*2+.07,.09,d*2+.07)
  if(k==='rail'||k==='barrier'||k==='roof'){
   box(a,k==='barrier'?accent:ink,0,h-.19,0,w*2+.05,.15,d*2+.06)
   if(k==='rail')continue
  }

  if(k==='crane'){
   box(a,color,0,h-1,-9,2,1.2,26)
   box(a,ink,0,h-.8,-18,1,1.6,2)
   box(a,rubber,0,h-3.5,-18,.07,5,.07)
   box(a,accent,0,h-6,-18,1,.6,1)
   box(a,steel,0,h+1,0,3,2,4)
   bar(a,steel,[0,h+2,0],[0,h,-20],.11)
  }
  if(k==='lab'||k==='shed'){
   let mast=group(a,-w*.54,h,-d*.47)
   for(let j of [-1,1]){
    bar(mast,steel,[j*.97,0,0],[j*.32,8,0],.106)
    for(let q=0;q<4;q++)bar(mast,steel,[j*(.97-.163*q),2*q,0],[-j*(.81-.163*q),2*q+2,0],.064)
   }
   box(mast,rubber,0,7.15,0,1.73,.12,.12)
   box(mast,light,0,8.24,0,.19,.19,.19)
   bar(mast,steel,[0,0,0],[0,10,0],.07)
   paint.beacon(...mast.localToWorld(new T.Vector3(0,8.24,0)).toArray())
  }
  if(k==='radar'){
   cyl(a,ink,0,h+.66,0,3.75,1.32,3.75)
   mesh(a,'puff',snow,0,h+3,0,5.7,5.7,5.7).geometry=radome
   for(let j=0;j<10;j++)box(a,j%2?light:steel,Math.cos(j*pi/5)*3.78,h+.85,Math.sin(j*pi/5)*3.78,.25,.25,.25)
  }
  if(building){
   box(a,ink,0,h-.25,0,w*2+.36,.4,d*2+.36)
   if(k==='lodge'){
    for(let s of [-1,1])for(let j=0;j<12;j++)box(a,color,s*(w-.04),h+j*.18,0,.13,.19,2*d*(1-j/12))
    for(let s of [-1,1])box(a,snow,0,h+1.05,s*d*.52,2*w+1,.33,d*1.25,s*Math.atan(2.3/d))
    box(a,rubber,w*.5,h+.9,1,.9,3.6,.86)
   }else{
    box(a,steel,w*.42,h+.71,0,3,1.4,2.7)
    box(a,snow,w*.42,h+1.44,0,3.15,.13,2.88)
    for(let i=0;i<6;i++)box(a,ink,w*.42,h+.3+i*.15,1.37,2.61,.077,.04)
    box(a,steel,-w+.8,h+3,0,.14,6,.14)
    for(let j=0;j<4;j++)box(a,j===3?light:steel,-w+.8,h+4.4+j*.5,0,j===3?.28:1.5,.16,.16)
   }
  }
  for(let j of [-1,1]){
   let f=group(a,0,0,d*j);if(j===-1)f.rotation.y=pi
   if(building){
    for(let t=-w+.2;t<w;t+=.57)box(f,color,t,h/2,.024,.058,h,.064)
    box(f,ink,0,.4,.06,w*2,.8,.14)
    box(f,k==='lodge'?0x322e2b:accent,0,h-1,.056,w*2,.48,.14)
    for(let t=-w+.7;t<w-1.6;t+=2.35){
     box(f,ink,t+1,h-2.1,.105,2.21,1.33,.14)
     for(let b of [-1,1])box(f,rnd()<.19?light:glass,t+1+.51*b,h-2.1,.186,.925,1.09,.04)
     box(f,snow,t+1,h-2.78,.19,2.26,.1,.25)
    }
    box(f,steel,0,1.5,.2,2,3,.23);box(f,rubber,0,1.41,.32,1.69,2.79,.12)
    box(f,light,0,2.97,.39,1.48,.117,.19)
    paint.beacon(...f.localToWorld(new T.Vector3(0,2.97,.5)).toArray())
    box(f,brass,.5,1.2,.38,.29,.07,.15)
   }
   if(k==='freight'||k==='case'){
    for(let t=-w+.25;t<w;t+=.4)box(f,new T.Color(color).multiplyScalar(.72).getHex(),t,h/2,.035,.19,h-.24,.087)
    for(let t of [-1,1]){
     box(f,ink,t*(w-.12),h*.5,.066,.18,h,.16)
     box(f,k==='case'?brass:white,t*(w-.32),h-.4,.108,.24,.39,.04)
     box(a,ink,w*j,h*.5,t*d*.53,.08,h,.11)
    }
    for(let t=0;t<=h;t+=2.7)box(f,ink,0,t,.05,w*2,.14,.14)
    if(k==='freight'){
     for(let t of [-1,1]){
      box(f,steel,t*(w-.28),h*.5,.14,.07,h-.06,.08)
      for(let y of [.43,1.98])box(f,ink,t*(w-.27),y,.18,.24,.14,.12)
      box(f,brass,t*(w-.27),.9,.2,.1,.28,.08)
     }
     continue
    }
    box(f,white,-w*.55,h-.7,.11,1,.62,.05)
    for(let t=0;t<4;t++)box(f,ink,-w*.55,h-.52-.1*t,.14,.8-(t%2)*.25,.045,.03)
   }
   if(k==='lintel'&&w>9&&Math.abs(z)===163){
    for(let y of [.13,h-.17]){
     box(f,ink,0,y,.12,2*w,.28,.33)
     box(f,steel,0,y,.31,2*w,.066,.09)
    }
    for(let s of [-1,1]){
     for(let b=0;b<4;b++){
      let u=4.25+b*1.9
      box(f,ink,s*u,h*.5,.12,.2,h,.27)
      bar(f,steel,[s*u,b%2?.26:h-.26,.14],[s*(u+1.9),b%2?h-.26:.26,.14],.21,.21)
     }
     box(f,ink,s*11.7,h*.5,.16,.57,h,.3)
     for(let n=0;n<5;n++)box(f,n%2?black:accent,s*11.7,.54+n*.43,.325,.57,.28,.04,0,0,-s*.33)
     box(f,rubber,s*4.33,h-.69,.29,.77,.54,.36)
     box(f,light,s*4.33,h-.71,.49,.57,.28,.05)
     for(let n=0;n<4;n++)box(f,black,s*4.33-.24+n*.16,h-.71,.53,.028,.34,.03)
     box(f,accent,s*4.34,.84,.268,.18,.8,.09)
    }
    box(f,ink,0,h*.5,.105,8.24,1.47,.24)
    paint.gate(x,base+h*.5,z+j*(d+.25),j)
    for(let s of [-1,1])paint.beacon(x+4.33*s,base+h-.71,z+j*(d+.57))
    continue
   }
   if(k==='wall'||k==='lintel'){
    for(let t=-w+.25;t<w;t+=2.1)box(f,steel,t,h*.5,.03,.16,h,.07)
    box(f,accent,0,h-.52,.05,2*w,.25,.08)
   }
  }
 }
 for(let o of g.pads)if(o.type==='tank'){
  let p=group(env,o.x,.015,o.z)
  box(p,steel,0,0,0,5.8,.05,7.5)
  for(let j of [-1,1])for(let n=-3;n<=3;n++)box(p,light,j*2.53,.04,n,.56,.05,.48,0,-j*.3)
 }
 for(let o of g.pads)if(o.type==='heli'){
  let p=group(env,o.x,.01,o.z)
  cyl(p,steel,0,0,0,5.2,.04,5.2)
  for(let j of [-1,1])box(p,white,j,.032,0,.48,.02,3.7)
  box(p,white,0,.032,0,2,.02,.43)
  for(let i=0;i<32;i++){let t=i*pi/16;box(p,i%4?white:accent,4.6*Math.sin(t),.032,4.6*Math.cos(t),.89,.03,.26,0,t)}
 }
 mountains(scene,env,g,weather)
 weather(batch(env).material);treeLine.finish();paint.finish()
 if(stone.children.length)weather(batch(stone).material,'ridge')
 // Stencilled identifiers let players call out landmarks.
 for(let j of [-1,1]){
  let c=document.createElement('canvas');c.width=512;c.height=160
  let pen=c.getContext('2d')
  pen.fillStyle='#18242f';pen.fillRect(0,0,512,160)
  pen.fillStyle='#e8edef';pen.font='bold 92px Arial';pen.fillText(['KST','DRF','GHP'][g.map]+'    '+(j>0?'01':'02'),25,103)
  pen.fillStyle='#e17834';for(let n=0;n<10;n++)pen.fillRect(24+47*n,124,33,11)
  let decal=new T.Mesh(new T.PlaneGeometry(3.34,1.04),new T.MeshLambertMaterial({map:new T.CanvasTexture(c)}))
  scene.add(decal);decal.rotation.y=j===1?0:pi;decal.position.set(3*j,1.59,56.64*j)
 }

 return backdrop
}
const radome=new T.IcosahedronGeometry(1,3)

function tank(p){
 const root=group(p),h=group(root),olive=0x53665f,frost=0xb4c2c2
 // Laminated glacis and individual shoes on the two tracks.
 edge(h,ink,0,.8,0,3.52,1.14,5.45)
 edge(h,olive,0,1.26,0,3.85,.56,5.64)
 edge(h,frost,0,1.36,-2.77,3.68,.26,.94,-.42)
 edge(h,steel,0,.97,-2.91,2.46,.35,.25)
 for(let s of [-1,1]){
  edge(h,rubber,1.59*s,.57,0,.94,1.03,5.43)
  for(let j=-3;j<=3;j++){
   cyl(h,steel,2.056*s,.57,j*.737,.378,.086,.378,0,0,pi/2)
   cyl(h,ink,2.111*s,.57,j*.737,.184,.06,.184,0,0,pi/2)
  }
  for(let n=0;n<17;n++)edge(h,black,1.64*s,.082,(n-8)*.33,.99,.14,.26)
  for(let j=-2;j<=2;j++){
   edge(h,j===0?frost:olive,2.07*s,1.22,j*1.05,.19,.74,1)
   edge(h,ink,2.17*s,1.3,j*1.05,.045,.073,.82)
  }
  edge(h,light,1.52*s,1.36,-3.03,.33,.17,.1)
  edge(h,accent,1.44*s,1.26,2.85,.39,.135,.081)
 }
 for(let n=0;n<10;n++)edge(h,rubber,0,1.56,1.24+n*.14,2.1,.05,.07)
 batch(h)
 const turret=group(root,0,1.52,0)
 root.turret=turret
 cyl(turret,ink,0,.12,0,1.49,.28,1.55)
 edge(turret,olive,0,.59,.19,2.67,.87,2.82)
 edge(turret,frost,0,1.02,.19,2.64,.11,2.79)
 for(let s of [-1,1]){
  edge(turret,steel,s*1.32,.57,0,.34,.79,2.6,0,s*.11,s*.23)
  edge(turret,frost,s*.77,.68,-1.25,1.16,.65,.43,-.28,-s*.22)
  edge(turret,accent,s*1.51,.58,.52,.088,.48,.33)
  cyl(turret,black,s*.67,1.21,1.15,.023,1.97,.023)
 }
 cyl(turret,ink,.46,1.13,.49,.56,.16,.56)
 edge(turret,glass,-.51,1.23,-.49,.77,.32,.43)
 batch(turret)
 const gun=group(turret,0,.61,-1.26)
 root.gun=gun
 cyl(gun,ink,0,0,-1.72,.165,3.94,.165,pi/2)
 for(let n of [.2,.81,2.86,3.56])cyl(gun,n===2.86?accent:steel,0,0,-n,.217,.24,.217,pi/2)
 cyl(gun,black,0,0,-3.7,.119,.024,.119,pi/2)
 batch(gun)
 return root
}
function cabin(p){
 const root=group(p),dash=group(root),mint=0x85f3cc
 // Hull around a recessed, armoured vision port.
 box(dash,black,0,.56,-.82,3.4,.43,.24)
 box(dash,ink,0,.39,-.738,2.75,.087,.12)
 box(dash,rubber,0,-.5,-.82,3.6,.47,.22)
 box(dash,steel,0,-.293,-.73,2.5,.07,.17)
 box(dash,ink,0,-.351,-.673,1.96,.105,.18,-.26)
 for(const s of [-1,1]){
  box(dash,ink,.97*s,0,-.79,.44,1.1,.19,0,.22*s,-.15*s)
  bar(dash,steel,[s*.69,.38,-.75],[s*.815,-.31,-.75],.061,.075)
  for(let j=-4;j<=4;j++)cyl(dash,steel,j*.16,.374,-.661,.015,.034,.015,pi/2)
  box(dash,black,s*.414,-.337,-.577,.335,.184,.036,-.21)
  box(dash,glass,s*.414,-.329,-.549,.286,.14,.024,-.21)
  for(let j=0;j<10;j++)box(dash,j>7?light:mint,s*(.3+j*.026),-.3,-.534,.018,.037,.01)
  for(let j=0;j<3;j++){
   box(dash,steel,s*.394,-.338-j*.013,-.521,.19-.031*j,.006,.008)
   box(dash,accent,s*(.196+j*.027),-.329,-.54,.018,.034,.013)
  }
  for(let j=0;j<7;j++)box(dash,black,s*(.56+j*.019),-.317,-.542,.012,.079,.054,-.23)
  for(let j=0;j<3;j++)cyl(dash,j===2?accent:steel,s*(.072+j*.052),-.305,-.56,.018,.061,.018,pi/2)
  for(let j=0;j<8;j++)box(dash,j%3?ink:light,s*(.29+j*.035),.339,-.69,.024,.012,.01)
 }
 box(dash,black,0,.347,-.655,.36,.095,.077)
 for(let j=-5;j<=5;j++)box(dash,j===0?light:mint,.022*j,.331,-.611,.006,j%2?.013:.024,.005)
 batch(dash)
 const barrel=group(root,0,-.33,0);root.barrel=barrel
 cyl(barrel,steel,0,0,-1.83,.104,1.7,.104,pi/2)
 for(let z of [-1.15,-1.71,-2.12,-2.54])cyl(barrel,z===-2.12?accent:ink,0,0,z,.118,.087,.118,pi/2)
 batch(barrel)
 return root
}
function wildlife(scene){
 const root=group(scene),body=group(root),head=group(root,0,1.49,-1.17),legs=[]
 const fur=0xf4f2dc
 orb(body,fur,0,1.07,0,.64,.74,1.4)
 orb(body,fur,0,1.39,-.78,.6,.61,.82)
 orb(body,snow,0,1.12,1.28,.21,.23,.18)
 orb(head,fur,0,0,-.22,.47,.47,.56)
 orb(head,0xe2decc,0,-.09,-.66,.31,.25,.34)
 orb(head,black,0,-.04,-.94,.17,.11,.1)
 for(const s of [-1,1]){
  orb(head,fur,s*.35,.35,-.14,.14,.15,.1)
  orb(head,ink,s*.35,.35,-.2,.071,.08,.048)
  orb(head,black,s*.24,.09,-.68,.06,.054,.052)
  for(const j of [-1,1]){
   let leg=group(root,.39*s,.94,.85*j)
   orb(leg,fur,0,-.31,0,.26,.62,.32)
   orb(leg,snow,0,-.8,-.085,.25,.15,.37)
   batch(leg);legs.push({leg,phase:s*j})
  }
 }
 batch(body);batch(head)
 return b=>{
  root.visible=!!b
  if(!b)return
  const bob=Math.sin(b.walk)
  root.position.set(b.x,b.y+.04*Math.abs(bob),b.z);root.rotation.y=-b.yaw
  head.rotation.x=b.swipe?.43*Math.sin(b.swipe*5):.08*bob
  body.rotation.x=b.swipe?.16:0
  for(const {leg,phase} of legs)leg.rotation.x=bob*.55*phase
 }
}
function paratrooper(scene,ally,role=-1){
 const m=scene.userData.operator(ally,role)
 scene.add(m)
 const chute=group(m,0,4.65,0),c=ally?0x48f3dc:0xff6836
 for(let j=-3;j<=3;j++){
  const u=j*.46,h=1.47-.33*u*u
  orb(chute,j===0||Math.abs(j)===3?c:0x617786,u,h,0,.44,.49,1.72,0,0,-u*.52)
  for(const s of [-1,1])bar(chute,white,[u,h-.07,1.27*s],[Math.sign(u)*.23,-3.29,.16*s],.021)
 }
 batch(chute);m.chute=chute
 const flag=mesh(m,'puff',c,0,2.35,0,.15,.18,.15)
 flag.material=new T.MeshBasicMaterial({color:c});m.flag=flag
 return m
}
function squadView(scene){
 const squad=Array.from({length:6},(_,j)=>paratrooper(scene,j<3,j%3))
 return (g,i)=>{
  for(const m of squad)m.visible=false
  for(const q of g.squad){
   const m=squad[(ally(q.i,i)?0:3)+q.slot]
   m.visible=true;m.position.set(q.x,q.y,q.z);m.rotation.y=-q.yaw
   m.chute.visible=q.air;m.chute.rotation.z=.088*Math.sin(g.time*2.3+q.slot)
   const range=dist(q,g.players[i])
   m.flag.visible=ally(q.i,i)&&!q.air&&range>2.6
   m.flag.material.color.setHex(q.slot?0x48f3dc:0x6bff79)
   m.flag.scale.setScalar(Math.min(1,range/9)*(q.healing?.18+.035*Math.sin(g.time*9):.15))
   const patient=treating(g,q);if(q.healing&&patient)m.rotation.y=-Math.atan2(patient.x-q.x,q.z-patient.z)
   m.pose(q,range<55,g.time,{classic:true,drop:q.air,yaw:-m.rotation.y})
  }
 }
}

function transport(p,type){
 if(type==='tank')return tank(p)
 let root=group(p),g=group(root),heli=type==='heli'
 if(heli){
  orb(g,ink,0,1.62,-.34,1.39,1.31,2.48)
  orb(g,glass,0,1.87,-1.06,1.34,1.08,1.87)
  edge(g,ink,0,1.38,.24,2.72,1.63,2.37)
  edge(g,steel,0,1.27,-1.96,2,.31,1.53,.08)
  bar(g,ink,[0,1.57,-2.93],[0,2.87,-1.86],.13)
  bar(g,ink,[0,1.66,1],[0,2.46,6.65],.47,.52)
  bar(g,ink,[0,2.17,6.06],[0,3.94,6.92],.23,.57)
  edge(g,accent,0,3.76,6.84,.25,.24,.59)
  edge(g,steel,0,2.54,5.76,3,.12,.48)
  for(let j of [-1,1]){
   edge(g,steel,1.38*j,1.42,.18,.078,1.52,1.72)
   edge(g,black,1.419*j,1.916,.14,.054,.794,1.62)
   for(let a of [-1,1])edge(g,glass,1.45*j,1.92,.14+a*.39,.052,.676,.718)
   edge(g,rubber,j*1.438,1.48,.734,.044,.067,.27)
   for(let b=0;b<8;b++)box(g,steel,j*1.177,2.71,.33+.105*b,.05,.442,.046,.27)
   edge(g,light,j*1.46,1.03,-.51,.04,.1,.21)
   edge(g,accent,j*1.437,1.07,.22,.04,.069,1.14)
   bar(g,steel,[1.57*j,.39,-.89],[1.57*j,.39,.98],.078)
   bar(g,ink,[1.42*j,1.34,-1.24],[j,2.84,-.83],.15)
   edge(g,accent,1.38*j,1.24,.14,.035,.23,2.52)
   cyl(g,rubber,j*.75,2.7,.93,.42,2.5,.42,pi/2)
   cyl(g,steel,j*.75,2.7,2.04,.43,.13,.43,pi/2)
   for(let z of [-1.13,1.13])bar(g,steel,[1.5*j,.21,z],[.85*j,.94,z],.13)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.13,2.2],.16)
   bar(g,ink,[j*1.55,.13,-2],[j*1.55,.43,-2.56],.16)
   edge(g,light,j*.7,1.1,-2.46,.4,.15,.13)
  }
  cyl(g,steel,0,3.16,0,.18,1.1,.18)
 }else{
  edge(g,black,0,.31,.58,.71,.54,1.65)
  for(let i=0;i<13;i++)edge(g,ink,0,.29,i*.126-.1,.78,.57,.06)
  edge(g,rubber,0,.73,.64,.75,.32,1.4)
  edge(g,ink,0,.63,-.51,1.26,.52,1.48,.18)
  edge(g,accent,0,.87,-.57,1.17,.33,1.23,.28)
  edge(g,glass,0,1.19,-.52,.96,.59,.08,.61)
  edge(g,ink,0,1.23,-.04,1.14,.09,.1)
  edge(g,rubber,0,1.03,-.04,.14,.46,.17)
  for(let j of [-1,1]){
   edge(g,ink,j*.74,.09,-.77,.23,.12,1.59)
   edge(g,ink,j*.74,.19,-1.76,.23,.12,.52,.45)
   edge(g,light,j*.31,.72,-1.26,.38,.21,.06,.2)
   bar(g,steel,[j*.74,.15,-.7],[j*.35,.63,-.5],.16)
   bar(g,accent,[j*.74,.15,-1.2],[j*.52,.76,-.61],.07)
   edge(g,steel,j*.53,.48,.56,.32,.09,1.34)
  }
  edge(g,ink,0,.61,1.38,.79,.24,.12)
  edge(g,0xe03512,0,.69,1.446,.54,.087,.042)
  edge(g,0x30383b,0,.938,.312,.611,.22,.945,.1)
  edge(g,rubber,0,1.071,-.445,.82,.14,.336,.28)
  edge(g,steel,0,1.294,-.445,.85,.044,.09,.54)
  for(let s of [-1,1]){
   bar(g,ink,[.48*s,.92,-.684],[.44*s,1.41,-.327],.06)
   edge(g,black,s*.56,1.212,-.02,.304,.108,.123)
   edge(g,accent,s*.625,.723,-.458,.094,.42,.87,.29,0,-s*.25)
   for(let b=0;b<4;b++)box(g,rubber,s*.671,.73,-.8+.12*b,.052,.24,.065,.54)
   for(let a=0;a<3;a++){
    cyl(g,steel,.39*s,.28,.16+a*.49,.202,.055,.202,0,0,pi/2)
    cyl(g,ink,.425*s,.28,.16+a*.49,.122,.05,.122,0,0,pi/2)
   }
   bar(g,steel,[s*.36,.49,1.41],[s*.31,.99,1.114],.063)
   edge(g,ink,s*.33,.949,.955,.067,.084,.392,.15)
  }
  edge(g,rubber,0,.976,1.115,.706,.063,.09)
 }
 batch(g)
 if(heli){
  root.rotor=group(root,0,3.72,0)
  root.tail=group(root,.24,3,6.68)
  for(let i=0;i<2;i++){
   edge(root.rotor,black,0,0,0,12,.07,.25,0,i*pi/2)
   edge(root.tail,steel,0,0,0,.07,2,.13,i*pi/2)
  }
 }
 return root
}
export function soldier(p,frost=true,role=-1){
 let root=group(p),g=group(root)
 const cloth=frost?0x879aa5:0x776b63,trim=frost?0x97dce9:0xff8c4b
 orb(g,cloth,0,1.14,0,.352,.404,.269)
 edge(g,ink,0,1.12,-.053,.55,.56,.421)
 for(let s of [-1,1]){
  orb(g,cloth,s*.313,1.34,-.023,.139,.153,.18)
  edge(g,trim,s*.33,1.326,-.157,.164,.055,.088)
  for(let n=0;n<4;n++)box(g,steel,.154*s,1.18+.04*n,-.267,.21,.017,.026)
  for(let n=0;n<3;n++)box(g,0x83919a,.13*s,1.19+.051*n,.405,.21,.023,.023)
 }
 edge(g,ink,0,1.13,.27,.55,.62,.25)
 edge(g,white,0,1.36,0,.61,.23,.45)
 // Harness, radio, layered winter pack and helmet band.
 edge(g,0x4a555a,0,1.026,.41,.48,.262,.11)
 edge(g,rubber,0,1.119,.463,.47,.034,.02)
 for(let n=0;n<3;n++)box(g,ink,0,.95+.048*n,.47,.434,.022,.027)
 cyl(g,0x53616a,0,1.404,.297,.092,.59,.092,0,0,pi/2)
 edge(g,ink,-.253,1.24,.222,.15,.313,.182)
 bar(g,black,[-.261,1.36,.25],[-.316,1.91,.305],.017)
 cyl(g,rubber,0,1.718,0,.26,.041,.287)
 for(let s of [-1,1]){
  box(g,black,.168*s,1.402,.29,.053,.206,.19)
  box(g,steel,.168*s,1.418,.388,.044,.074,.015)
  edge(g,rubber,.218*s,1.62,.021,.098,.198,.168)
  edge(g,cloth,.235*s,1.626,.022,.092,.14,.13)
  bar(g,ink,[.19*s,1.47,.08],[.21*s,1.01,-.208],.078)
  edge(g,0x384448,.32*s,1.365,-.041,.221,.22,.311)
 }
 for(let i=-1;i<=1;i++)edge(g,ink,i*.158,1,-.22,.14,.26,.14)
 orb(g,rubber,0,1.6,-.03,.213,.265,.24)
 orb(g,cloth,0,1.74,0,.26,.19,.285)
 for(let s of [-1,1]){
  edge(g,ink,s*.247,1.747,0,.032,.076,.291)
  for(let j=0;j<3;j++)box(g,cloth,s*.267,1.75,.082-j*.078,.015,.035,.042)
  edge(g,ink,s*.097,1.64,-.232,.223,.158,.117,0,-s*.29)
  edge(g,frost?0x2996ae:0xe47619,s*.098,1.643,-.25,.192,.122,.107,0,-s*.29)
  edge(g,frost?0xafecfa:0xffcd6d,s*.098,1.674,-.305,.159,.018,.01,0,-s*.29)
  bar(g,steel,[s*.184,1.59,-.123],[s*.08,1.493,-.257],.048)
  for(let j=0;j<3;j++)box(g,steel,s*.059,1.493+j*.026,-.265,.074,.012,.018)
  orb(g,ink,.112,1.36,-.625+s*.161,.088,.085,.101)
 }
 edge(g,0x303e47,0,1.516,-.21,.202,.116,.098)
 edge(g,trim,0,1.83,.238,.16,.034,.034)
 for(let j=-1;j<=1;j++)box(g,steel,j*.151,1.075,-.291,.111,.046,.024)
 edge(g,ink,0,1.86,-.23,.24,.13,.15)
 for(let j of [-1,1]){
  bar(g,steel,[.31*j,1.38,0],[.37*j,1.1,-.29],.22)
  bar(g,white,[.37*j,1.1,-.29],[.12,1.37,-.6+j*.18],.17)
  edge(g,rubber,.31*j,.81,0,.18,.18,.32)
  let leg=group(root,j*.16,.84,0);root[j]=leg
  edge(leg,steel,0,-.237,0,.266,.402,.295,-.054)
  edge(leg,0x485661,0,-.535,0,.224,.332,.247,.046)
  edge(leg,ink,0,-.6,0,.237,.059,.26)
  edge(leg,0x344049,.119*j,-.294,.019,.097,.235,.236)
  box(leg,rubber,.128*j,-.242,.024,.108,.048,.242)
  edge(leg,rubber,0,-.669,0,.252,.146,.277)
  box(leg,0x303d49,0,-.825,-.069,.282,.047,.41)
  edge(leg,ink,0,-.43,-.126,.25,.23,.14)
  edge(leg,rubber,0,-.753,-.066,.28,.2,.41)
  batch(leg)
 }
 edge(g,black,.12,1.39,-.54,.135,.17,.92)
 edge(g,ink,.12,1.345,-1,.08,.08,.48)
 edge(g,steel,.12,1.27,-.586,.086,.24,.149,-.18)
 cyl(g,ink,.12,1.51,-.48,.066,.23,.066,pi/2)
 cyl(g,trim,.12,1.51,-.6,.048,.012,.048,pi/2)
 for(let j=0;j<6;j++)box(g,steel,.12,1.446,-.737-.04*j,.148,.046,.022)
 cyl(g,rubber,.12,1.345,-1.21,.052,.14,.052,pi/2)
 if(role===2)edge(g,steel,0,1.07,.433,.51,.26,.15)
 batch(g);root.chest=g;g.children[0].position.y=-.84;g.position.y=.84
 return root
}
// Keep the support hand and magazine separate from the batched receiver.
function mitten(parent,s){
 const g=group(parent)
 bar(g,0x8899a5,[s*.39,-.385,.63],[s*.049,-.065,.07],.165,.185)
 bar(g,0x455362,[s*.26,-.26,.386],[s*.195,-.212,.31],.182,.198)
 bar(g,ink,[s*.118,-.128,.208],[s*.037,-.047,.051],.173,.18)
 bar(g,steel,[s*.112,-.12,.196],[s*.087,-.099,.156],.18,.188)
 bar(g,accent,[s*.064,-.078,.115],[s*.059,-.074,.104],.178,.182)
 orb(g,0x303b43,0,0,0,.091,.083,.121)
 edge(g,black,.074*s,.013,.004,.03,.082,.134,-.06,.1*s,-.24*s)
 for(let j=0;j<4;j++){
  orb(g,rubber,.008*s,.045,.057-j*.038,.074,.052,.023)
  orb(g,0x485560,.057*s,.072,.057-j*.038,.025,.023,.018)
 }
 orb(g,0x212933,-s*.047,.049,.069,.045,.04,.081,-.46,.32*s)
 batch(g)
 return g
}
function dress(g,k){
 batch(g)
 const mag=g.mag=group(g)
 if(k===5||k===3){
  const r=k===5?.088:.029
  cyl(mag,k===5?steel:0x993722,0,0,0,r,.24,r,pi/2)
  cyl(mag,brass,0,0,.104,r*1.06,.035,r*1.06,pi/2)
 }else{
  edge(mag,rubber,0,0,0,.092,.265,.144)
  for(let j=-1;j<=1;j++)edge(mag,ink,0,0,j*.038,.097,.21,.021)
  edge(mag,steel,0,-.122,0,.102,.022,.154)
  edge(mag,brass,0,.126,0,.075,.036,.13)
 }
 batch(mag)
 g.palm=mitten(g,-1);mitten(g,1).position.set(.059,-.133,-.116)
 const frost=g.frost=group(g,0,k===5?.087:.078,0)
 for(let j=0;j<28;j++){
  const z=j/28*(k===1?.95:k===2?.52:.77)
  if(z>.145&&z<.37)continue
  mesh(frost,'puff',snow,.023*Math.sin(j*13),.002,-z,.027,.007+.012*(j%5)/5,.031)
 }
 batch(frost);g.powder=0
 if(k!==5){
  const scope=k===1
  const lens=new T.Mesh(scope?new T.CircleGeometry(.072,48):new T.PlaneGeometry(.107,.081),new T.ShaderMaterial({
   transparent:true,depthWrite:false,
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;void main(){
    float sky=smoothstep(.34,.67,v.y+.12*v.x);
    float reflection=pow(max(0.,1.-abs(v.y-.9+.38*v.x)*5.),2.);
    float edge=smoothstep(.29,.58,length(v-.5));
    vec3 tint=mix(vec3(.065,.18,.24),vec3(.29,.63,.79),sky);
    gl_FragColor=vec4(tint+reflection*vec3(.44,.31,.15),.19+.23*sky+.33*edge+.19*reflection);
   }`
  }))
  lens.position.set(0,scope?.181:.177,scope?.089:-.242);g.add(lens)
 }
 return g
}
function handle(m,k,a,dt,inside){
 const p=a.reload?clamp(1-a.reload/arsenal[k].load,0,1):0
 const reach=smooth(p/.24)*(1-smooth((p-.76)/.24))
 const pull=Math.pow(Math.max(0,Math.sin(pi*(p-.24)/.52)),2)
 const loose=k===5||k===3
 m.mag.visible=!loose||reach>.04
 m.mag.position.set(-.12*pull,loose?-.148-.32*pull:-.135-.36*pull,k===5?-.89-.25*pull:-.312+.1*pull)
 m.mag.rotation.set(loose?-.16*pull:-.19-.23*pull,0,-.3*pull)
 m.palm.position.set(-.094-.12*pull,(k===5?-.169:-.105)-reach*.086-.36*pull,-.52+reach*(k===5?-.37:.208)+.1*pull)
 m.palm.rotation.set(.4*pull,.1*reach,-.28*reach)
 m.powder=clamp(m.powder+dt*(a.shot?-1.95:a.reload?-.44:inside?-.12:.067),0,1)
 m.frost.scale.y=m.powder;m.frost.visible=m.powder>.04
}
function harness(p){
 const g=group(p)
 for(const s of [-1,1]){
  bar(g,ink,[s*.28,-.46,-.45],[s*.31,.19,-.51],.042,.024)
  for(let j=-1;j<2;j++)bar(g,white,[s*.31,.19,-.51],[s*(.56+j*.18),.94,-.66],.006)
  box(g,accent,s*.31,.18,-.51,.056,.053,.042)
  box(g,steel,s*.29,-.14,-.45,.061,.035,.042)
  const hand=mitten(g,s);hand.position.set(s*.334,-.034,-.474);hand.rotation.x=1.1;hand.scale.setScalar(.72)
 }
 return g
}
function instruments(hands,r,scene){
 const frame=group(hands),panel=group(hands)
 const target=new T.WebGLRenderTarget(288,96),rear=new T.PerspectiveCamera(36,3,.1,460)
 const mirror=new T.Mesh(new T.PlaneGeometry(.26,.087),new T.MeshBasicMaterial({map:target.texture}))
 mirror.geometry.scale(-1,1,1);mirror.material.side=T.DoubleSide
 frame.add(mirror);box(frame,black,0,0,-.009,.276,.101,.014)
 box(frame,steel,0,.055,-.022,.055,.022,.04)
 box(frame,0x42e6d9,.105,-.047,.001,.025,.003,.002)
 panel.scale.set(1.52,.59,1)
 box(panel,black,0,0,-.008,.176,.071,.013)
 const bars=[0,1].map(i=>{
  for(let j=0;j<=12;j++)box(panel,steel,-.072+j*.012,.027-i*.028,0,.0015,.005,.001)
  return box(panel,i?0x69f4c8:light,0,.012-i*.028,.001,.14,.012,.003)
 })
 let timer=0
 return {draw(v,enabled,dt,aspect){
  frame.visible=panel.visible=!!enabled
  if(!enabled){timer=0;return}
  frame.position.set(Math.min(.44,aspect*.45-.16),.259,-.74)
  panel.position.set(frame.position.x,.184,-.74)
  bars.forEach((m,i)=>{m.scale.x=.144*clamp(i?v.hp/v.max:Math.abs(v.speed)/(v.type==='tank'?13:v.type==='heli'?26:32),0,1);m.position.x=-.072+m.scale.x/2})
  timer-=dt
  if(timer>0||!r.setRenderTarget)return
  timer=.1
  rear.position.set(v.x,v.y+(v.type==='tank'?2.24:1.55),v.z)
  rear.rotation.set(v.type==='heli'?-.36:-.09,pi-v.yaw,0,'YXZ')
  r.setRenderTarget(target);r.clear();r.render(scene,rear);r.setRenderTarget(null)
 },dispose(){target.dispose()}}
}
function weapon(p,k){
 let g=group(p),long=k===1,smg=k===2,shot=k===3,c=long?0x847868:smg?steel:shot?0x7d4831:0x46515b
 if(k===5){
  cyl(g,0x486371,0,-.045,-.31,.124,.98,.124,pi/2)
  for(let i=0;i<10;i++)cyl(g,i===3||i===8?accent:ink,0,-.045,.13-i*.096,.131,i===0||i===9?.108:.022,.131,pi/2)
  for(let s of [-1,1]){
   edge(g,black,.133*s,-.052,-.43,.019,.084,.41)
   edge(g,steel,.101*s,.11,-.31,.032,.149,.114)
   edge(g,light,.101*s,.12,-.25,.01,.055,.012)
  }
  edge(g,rubber,0,.193,-.31,.234,.027,.114)
  edge(g,ink,0,.071,-.31,.212,.04,.17)
  edge(g,light,0,.12,-.31,.012,.012,.012)
  return dress(g,k)
 }
 let len=long?1.02:smg?.57:k===8?1.17:k===9?.96:.84
 if(k===8||k===9)c=k===8?0x537e7c:0x81704b
 if(k===7){
  edge(g,ink,0,-.09,-.36,.31,.182,.69)
  edge(g,steel,0,-.03,-.76,.216,.186,.52)
  cyl(g,black,0,.008,-1.098,.068,.94,.068,pi/2)
  for(let n=0;n<9;n++)cyl(g,n===7?accent:steel,0,.008,-.94-n*.079,.083,.036,.083,pi/2)
  for(let j of [-1,1]){
   edge(g,steel,j*.116,-.007,-.31,.095,.134,.465)
   edge(g,accent,j*.118,.054,-.31,.081,.024,.33)
   bar(g,ink,[j*.112,-.128,-.51],[j*.37,-.315,-.455],.078)
   edge(g,black,j*.119,.104,-.46,.091,.207,.021,0,j*.3)
   edge(g,brass,j*.121,.173,-.449,.066,.02,.012)
  }
  edge(g,0x5c644c,-.241,-.105,-.415,.19,.192,.376)
  for(let j=0;j<6;j++)cyl(g,brass,-.15-.03*j,.02,-.428,.014,.146,.014,pi/2)
 }
 if(k===9){
  edge(g,ink,-.115,-.064,-.36,.19,.192,.24)
  for(let i=0;i<5;i++)cyl(g,brass,-.083-i*.026,.024,-.389,.012,.136,.012,pi/2)
 }
 if(k===8)for(let i=0;i<7;i++)edge(g,0x92c9c2,0,.025,-.53-.057*i,.124,.042,.025)
 // Receiver, hand guard, barrel, muzzle and rails.
 edge(g,black,0,-.04,-.25,.128,.14,.6)
 edge(g,c,0,.016,-.23,.132,.089,.53)
 edge(g,c,0,0,-.5-(len-.5)/2,.104,.119,len-.5)

 cyl(g,steel,0,.007,-len,.031,.34,.031,pi/2)
 cyl(g,black,0,.007,-len-.19,.049,.182,.049,pi/2)
 if(shot)cyl(g,ink,0,-.052,-len,.032,.28,.032,pi/2)
 for(let i=0;i<Math.floor(len*31);i++){
  edge(g,i%5===0?steel:rubber,0,.068,-i*.031,.078,.022,.019)
  if(i>14)edge(g,black,0,.018,-i*.031,.11,.029,.016)
 }
 for(let j of [-1,1]){
  edge(g,steel,j*.068,-.023,-.187,.018,.013,.28)
  edge(g,rubber,j*.068,.021,-.27,.008,.046,.14)
  for(let i=0;i<4;i++)cyl(g,black,j*.071,-.044,-i*.129,.009,.004,.009,0,0,pi/2)
  edge(g,accent,.068*j,.024,-.076,.009,.017,.062)
 }
 edge(g,black,0,.108,-.248,.127,.06,.182)
 // Captive rail screws, side plates and ocular adjustment drum.
 for(let j of [-1,1]){
  edge(g,ink,j*.068,.022,-.109,.024,.061,.163)
  for(let i=0;i<5;i++)box(g,0x8293a2,j*.081,.032,-.075-i*.014,.004,.023,.006,-.26)
  for(let z of [-.048,-.154,-.211,-.318]){
   cyl(g,0x899496,.082*j,.006,z,.009,.009,.009,0,0,pi/2)
   cyl(g,black,.088*j,.006,z,.005,.004,.005,0,0,pi/2)
  }
 }
 cyl(g,steel,-.072,.108,-.23,.033,.024,.033,0,0,pi/2)
 cyl(g,black,-.089,.108,-.23,.029,.018,.029,0,0,pi/2)
 cyl(g,steel,-.1,.108,-.23,.02,.006,.02,0,0,pi/2)
 for(let i=0;i<16;i++)box(g,ink,-.086,.108+.032*Math.cos(i*pi/8),-.23+.032*Math.sin(i*pi/8),.024,.006,.006,i*pi/8)
 box(g,rubber,-.104,.108,-.23,.005,.034,.005,.63)
 if(long){
  cyl(g,rubber,0,.181,-.258,.072,.536,.072,pi/2)
  for(let t of [0,-.48])cyl(g,ink,0,.181,t,.096,.137,.096,pi/2)
  cyl(g,black,0,.181,.071,.084,.01,.084,pi/2)
  cyl(g,0x14334a,0,.181,.078,.071,.006,.071,pi/2)
  cyl(g,0x254e68,0,.181,.082,.059,.004,.059,pi/2)
  cyl(g,0x152938,0,.181,.085,.055,.004,.055,pi/2)
  for(let i=0;i<24;i++)box(g,steel,.097*Math.sin(i*pi/12),.181+.097*Math.cos(i*pi/12),.039,.009,.006,.047,0,0,-i*pi/12)
  cyl(g,rubber,0,.26,-.233,.054,.096,.054)
  for(let i=0;i<6;i++)cyl(g,steel,0,.181,-i*.015,.098,.004,.098,pi/2)
  cyl(g,brass,0,.181,-.4,.079,.016,.079,pi/2)
 }else{
  for(let j of [-1,1])edge(g,rubber,j*.06,.17,-.238,.018,.114,.069,0,0,j*.12)
  edge(g,black,0,.225,-.238,.129,.018,.069)
  edge(g,0xd62515,0,.174,-.228,.006,.006,.005)
  edge(g,steel,0,.109,-.155,.121,.058,.014)
  edge(g,rubber,0,.109,-.147,.11,.051,.009)
  for(let j of [-1,1]){
   edge(g,ink,j*.023,.111,-.141,.038,.03,.007)
   box(g,white,j*.023,.111,-.136,.018,.003,.002)
   if(j>0)box(g,white,j*.023,.111,-.136,.003,.018,.002)
   for(let v of [.096,.124,.212]){
    let u=v>.2?.055:.048
    cyl(g,steel,j*u,v,v>.2?-.202:-.141,.004,.006,.004,pi/2)
    box(g,black,j*u,v,v>.2?-.198:-.137,.005,.001,.001,0,0,.5)
   }
   edge(g,0x404951,j*.059,.177,-.209,.016,.086,.021,0,0,j*.12)
   bar(g,ink,[j*.044,.221,-.238],[j*.056,.205,-.238],.012,.068)
  }
  edge(g,ink,0,.222,-.204,.094,.014,.012)
  for(let n=0;n<4;n++)box(g,n===3?ink:0x4fe8c3,-.012+n*.008,.131,-.14,.006,.003,.002)
  edge(g,ink,0,.09,-len+.019,.061,.072,.042)
 }
 return dress(g,k)
}
function dash(p,heli){
 let g=group(p)
 for(let s of [-1,1]){
  if(heli)bar(g,ink,[s*.54,-.45,-.78],[s*.75,.57,-.82],.078)
  else bar(g,rubber,[0,-.37,-.74],[s*.5,-.31,-.66],.053)
  box(g,heli?ink:accent,.32*s,-.48,-.8,.48,.15,.28,0,0,s*.14)
 }
 box(g,ink,0,-.462,-.781,.384,.284,.22,-.42)
 box(g,glass,0,-.438,-.67,.294,.182,.033,-.42)
 for(let i=0;i<11;i++)box(g,i<8?0x75eccc:light,-.12+i*.024,-.391,-.668,.017,.014,.015)
 batch(g);return g
}
let renderer
export function view(canvas,g){
 let touch=navigator.maxTouchPoints>0
 if(!renderer)renderer=new T.WebGLRenderer({canvas,antialias:!touch,alpha:false,powerPreference:'high-performance'})
 const r=renderer,scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.046,540),hands=new T.Scene(),lens=new T.PerspectiveCamera(64,1,.02,5)
 r.autoClear=false;r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true
 const skyColor=[0xc6d6e4,0x849cb8,0xcfdce6][g.map]
 scene.background=new T.Color(skyColor);scene.fog=new T.FogExp2(skyColor,[.0061,.0071,.007][g.map])
 let sun=new T.DirectionalLight([0xffe2b7,0xffc395,0xffe8d3][g.map],[3.02,2.36,2.03][g.map]);sun.position.set(-169,[155,108,190][g.map],-118)
 sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-224,right:224,bottom:-224,top:224,near:1,far:540});sun.shadow.camera.updateProjectionMatrix();sun.shadow.bias=-.00018;sun.shadow.normalBias=.068;sun.shadow.radius=2.25;sun.shadow.mapSize.set(2048,2048)
 scene.add(sun,new T.HemisphereLight([0xb4d8ff,0x80b2ff,0xd0e3ff][g.map],0x95a7bc,1.42))
 let hl=new T.DirectionalLight(0xffe6c9,2.7);hl.position.set(-3,5,-3)
 const rim=new T.DirectionalLight(0x8ccaff,1.87);rim.position.set(3,1,-3)
 hands.add(hl,rim,new T.HemisphereLight(0xcbe2ff,0x94a8bc,1.15))
 scene.userData.operator=operators()
 const moveGun=gunMotion()
 let backdrop=environment(g,scene),actors=g.players.map((o,j)=>paratrooper(scene,j%2===0)),bear=wildlife(scene),cars=g.vehicles.map(v=>transport(scene,v.type)),models=[0,1,2,3,5,7,8,9].map(k=>Object.assign(weapon(hands,k),{slot:k})),cockpit=[dash(hands,false),dash(hands,true),cabin(hands)],squad=squadView(scene)

 const follow=followCamera(),glassware=instruments(hands,r,scene),straps=harness(hands),boots=scene.userData.operator(true)
 scene.add(boots)
 let sway=0
  const wrap={value:0},bare={value:0}
 const markers=g.players.map(()=>{
  const flag=mesh(scene,'puff',0x70f7de,0,0,0,.19,.23,.19)
  flag.material=new T.MeshBasicMaterial({color:0x70f7de});return flag
 })
 for(let model of [...actors,...cars,...models,...cockpit]){
  model.traverse(o=>{
   if(!o.isMesh)return
   o.castShadow=false
   if(o.material.vertexColors&&!o.material.userData.operator)equipment(o.material,backdrop.userData.surfaces.metal,model.slot===1?wrap:bare)
  })
 }
 const depotStep=depots(scene,g,{box,bar,cyl,edge,group,batch,light,coat:backdrop.userData.surfaces.coat})
 let updateObjects=fieldObjects(g,scene,actors,cars)
 const shade=new T.MeshBasicMaterial({color:0x101e31,transparent:true,opacity:.68,depthWrite:false})
 shade.defines={USE_UV:''}
 shade.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`diffuseColor.a*=1.-smoothstep(.14,.5,length(vUv-.5));
 #include <opaque_fragment>`)}
 let shadows=[...actors,...cars].map((m,i)=>{let a=new T.Mesh(new T.CircleGeometry(1,20),shade);scene.add(a);a.rotation.x=-pi/2;a.scale.set(i?(m.turret?2.25:m.tail?1.86:.96):.69,i?(m.turret?3.21:m.tail?2.88:1.57):.61,1);a.scale.multiplyScalar(1.32);return a})
 let kits=g.med.map(o=>{
  let m=group(scene,o.x,.29+o.y,o.z)
  box(m,0x255857,0,0,0,1.1,.58,.71)
  for(let s of [-1,1]){box(m,white,0,0,s*.37,.39,.12,.04);box(m,white,0,0,s*.37,.12,.39,.04)}
  box(m,0x57fdda,0,.34,0,1.12,.08,.73);batch(m);return m
 })
 const hotTrap=new T.MeshBasicMaterial({color:0xff510e,fog:false}),hotCap=new T.MeshBasicMaterial({color:0xffed66,fog:false})
 const ordnance=Array.from({length:g.players.length*4},()=>{
  const m=group(scene),pack=group(m),frag=group(m)
  box(pack,ink,0,0,0,.43,.22,.26)
  for(const x of [-.13,.13])box(pack,brass,x,0,0,.048,.241,.28)
  box(pack,steel,0,.122,0,.19,.048,.13)
  orb(frag,0x425241,0,0,0,.132,.152,.132)
  cyl(frag,accent,0,.055,0,.132,.042,.132)
  box(frag,steel,.035,.14,0,.16,.063,.074)
  ring(frag,brass,-.065,.165,0,.072,.072,.072)
  batch(pack);batch(frag)
  const led=orb(m,light,0,.16,0,.05,.048,.05)
  return {m,pack,frag,led}
 })
 let traps=Array.from({length:g.players.length*4},()=>{let p=group(scene);cyl(p,ink,0,.083,0,.33,.166,.33);cyl(p,light,0,.161,0,.09,.03,.09);return p})
 const flake=new T.BufferGeometry(),coords=Float32Array.from({length:2700},()=>Math.random()*56-28)
 flake.setAttribute('position',new T.BufferAttribute(coords,3))
 let flakes=new T.Points(flake,new T.PointsMaterial({size:.059,transparent:true,opacity:.76,depthWrite:false}));scene.add(flakes)
 let flash=mesh(hands,'puff',light,0,0,0,.1,.13,.16)
 const support=supportFX(scene),combat=combatEffects(scene,cam),trail=thermalTrail(scene)
 const signalDraw=visuals(scene),snowfield=snowView(scene,(x,z)=>floor(x,z,g.map),cam)
 const blade=group(hands)
 // Chisel tip, central spine, bevel and a dark gloved grip.
 const verts=[-.035,0,0, .035,0,0, 0,0,.012, -.034,.21,0, .024,.21,0, 0,.21,.012, -.019,.325,0]
 const steelBlade=new T.BufferGeometry()
 steelBlade.setAttribute('position',new T.Float32BufferAttribute(verts,3))
 steelBlade.setIndex([0,2,3,2,5,3,2,1,4,2,4,5,3,5,6,5,4,6]);steelBlade.computeVertexNormals()
 const bevel=new T.Mesh(steelBlade,new T.MeshPhongMaterial({color:0xb8cfda,side:T.DoubleSide,shininess:66,specular:0xe4f7ff}))
 edge(blade,ink,0,-.108,0,.064,.209,.049)
 edge(blade,brass,0,-.008,0,.125,.026,.048)
 edge(blade,0x293a45,.031,-.141,.068,.128,.186,.13,-.1,.18)
 for(let j=0;j<4;j++)edge(blade,0x425161,-.016,-.049-j*.039,.032,.087,.04,.084,0,-.08,-.15)
 edge(blade,0x819aaa,.066,-.263,.14,.175,.167,.21,-.82,0,.17)
 batch(blade);blade.add(bevel)
 let bolt=0
 let fx=[],frame=0,scale=Math.min(devicePixelRatio,touch?1.15:1.55),last=0
 function resize(){
  r.setPixelRatio(Math.min(scale,Math.sqrt(2150000/(innerWidth*innerHeight))));r.setSize(innerWidth,innerHeight,false)
  cam.aspect=lens.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix();cam.updateProjectionMatrix()
 }
 resize();addEventListener('resize',resize)
 function event(e,i){
  combat.event(e,i)
  if(e.k==='collapse'){
   const h=(e.house?g.halls:g.huts)[e.hut]
   for(const s of [-1,1])combat.event({...e,k:'blast',x:h.x+s*h.w*.57,z:h.z+s*h.d*.4},i)
  }
  if(e.k==='blink'){
   for(let j=0;j<=14;j++){
    const q=j/14
    support.spray(e.x+(e.X-e.x)*q,e.y+(e.Y-e.y)*q+.72,e.z+(e.Z-e.z)*q,j===0||j===14?36:5,3.2,4)
   }
  }
  if(e.head&&(e.k==='trooper'||e.i!==i)){
   support.spray(e.x,e.y,e.z,21,3.1,5,e.from)
  }else if(['ice','hit','slain','burst','blast'].includes(e.k)){
   let fire=e.k==='blast'||e.k==='burst',large=fire||e.k==='slain'
   if(e.k!=='hit'||e.i!==i) support.spray(e.x,e.y,e.z,large?30:9,fire?11:large?6:3,fire?1:e.k==='hit'?2:0)
  }
  if(e.k==='trooper'&&!e.head)support.spray(e.x,e.y,e.z,12,3,2)
  if(e.k==='fire'||e.k==='squadFire'){
   let a=new T.Vector3(e.x,e.y,e.z),b=new T.Vector3(e.X,e.Y,e.Z)
   if(e.i===i&&e.k==='fire'){let v=new T.Vector3(.19,-.19,-.95).applyQuaternion(cam.quaternion);a.add(v)}
   if(e.gun===1){
    const length=a.distanceTo(b),life=clamp(length/790,.065,.51)
    if(e.i===i)bolt=.86
    const m=bar(scene,light,a.toArray(),b.toArray(),.025)
    fx.push({m,t:life,a,b,life,length})
   }else{
    let m=bar(scene,light,a.toArray(),b.toArray(),.016);fx.push({m,t:.061,first:true})
   }
  }
 }
 function draw(g,i,input,dt){
  const a=g.players[i],b=rival(g,a),k=equipped(a),zoom=!a.knife&&(input.zoom??a.aim)&&!a.climb&&!a.reload&&!a.dead&&g.time>=0,rec=a.shot*8
  const infrared=a.ir||a.thermal&&zoom&&k===1
  const far=a.superScope&&a.longZoom&&k===1
  bolt=Math.max(0,bolt-dt)
  const cycle=k===1&&!a.knife?Math.sin(pi*clamp((.61-bolt)/.44,0,1)):0
  scene.fog.density=infrared?.0015:zoom&&k===1?far?.00185:.0027:[.005,.006,.006][g.map]
  if(++frame%100===0){let now=performance.now();if(last&&now-last>2650&&scale>.8){scale=Math.max(.79,scale-.2);resize()}last=now}
  cam.fov+=((zoom?far?4.95:arsenal[k].zoom*(a.build?.[k]&1?.73:1):a.tank?64:70)-cam.fov)*Math.min(1,dt*20);cam.updateProjectionMatrix()
  const elapsed=o=>o.dead?2.8-o.dead+(g.ending||0):0
  const fall=elapsed(a),drop=smooth((fall-.09)/.78),kick=a.dead?0:Math.sin(pi*a.hit/.28)
  cam.position.set(a.x,a.y+((a.dead?1.55:eye(a)-a.y)+.017*Math.sin(a.walk))*(1-drop)+.38*drop,a.z)
  cam.rotation.set((a.dead?a.pitch:input.pitch)*(1-drop)+rec*(a.tank?.048:k===1?far?.014:.031:.015)+cycle*.006+kick*.032+drop*.14,-(a.dead?a.yaw:input.yaw),-.76*drop+.023*kick,'YXZ')
  const altitude=Math.max(0,-g.time*10),descending=altitude>0,origin=shoulder(a)
  cam.position.x=origin.x;cam.position.z=origin.z;cam.position.y+=altitude
  cam.rotation.z-=.18*(a.lean||0)
  if(descending){cam.rotation.x-=.51*smooth(altitude/7);cam.rotation.z=.045*Math.sin(g.time*3)}
  const anchor=cam.position.clone(),back=a.air?15:a.tank?11.9:a.ride>=0?7.7:5.9
  const third=!!input.third&&!zoom&&!a.dead&&follow(cam,input.yaw,cam.rotation.x,back,back*.275,back*.265,(x,y,z)=>{
   if(Math.abs(x)>g.span||Math.abs(z)>extent||y<floor(x,z,g.map)+.19)return false
   const dx=x-anchor.x,dy=y-anchor.y,dz=z-anchor.z,len=Math.hypot(dx,dy,dz)
   return ray(g,anchor.x,anchor.y,anchor.z,dx/len,dy/len,dz/len,len,.21)>=len
  },dt,Math.max(8,Math.min(55,dist(a,b))))
  straps.visible=descending&&!third;straps.rotation.z=.042*Math.sin(g.time*3)
  boots.visible=!third&&!a.dead&&a.ride<0&&!a.prone&&!a.climb&&cam.rotation.x<-.5
  if(boots.visible)boots.pose(a,true,g.time,{classic:true,legsOnly:true,altitude,drop:descending,yaw:input.yaw})
  const viewer=infrared&&!a.ir?{...a,ir:1}:a
  trail.draw(g,viewer,b);wrap.value=a.blend||0;combat.draw(dt,g);squad(g,i)
  backdrop.visible=!!backdrop.material.map.image;backdrop.position.copy(cam.position)
  support.draw(g,dt);signalDraw(g,a,support);snowfield(g,a)
  depotStep(g,i,third,dt,r,support.spray)
  for(const v of g.vehicles)if(v.type==='heli'&&v.jam>0&&v.jam>g.time){
   const t=3-(v.jam-g.time)
   for(let j of [-1,1])for(let k=0;k<5;k++){
    let u=t-k*.09
    if(u<0||u>2.56)continue
    const yaw=v.fxYaw+j*(.51+k*.39),reach=(1-Math.exp(-u*1.45))*(12+k*1.75)
    const x=v.fxX+Math.sin(yaw)*reach,z=v.fxZ-Math.cos(yaw)*reach,y=v.fxY+(.71+k)*u-5.44*u*u
    if(y>0){support.spray(x,y,z,5,1.34,1);support.spray(x,y,z,2,1.26,3);support.flare(x,y,z,1-u*.31)}
   }
  }
  bear(g.bear)
  for(const b of g.players){
  const enemy=actors[b.i],flag=markers[b.i]
  flag.visible=b.i!==i&&!b.dead&&!b.off&&ally(i,b.i);flag.position.set(b.x,altitude+eye(b)+(b.ride>=0?2:.86),b.z)
  enemy.flag.visible=false;enemy.chute.visible=descending;enemy.chute.rotation.z=.08*Math.sin(g.time*3+b.i)
  if((b.i===i&&!third)||b.off){enemy.visible=false;continue}
  const age=elapsed(b)
  enemy.visible=!b.tank&&!b.air&&(!b.dead||!b.fellFromAir&&age<2.29)
  const kind=equipped(b)
  enemy.pose(b,b.i===i||dist(b,a)<(zoom?210:68),g.time,{
   classic:true,age,drop:descending,altitude:altitude+(b.ride>=0?.39:0),
   yaw:b.i===i?input.yaw:b.yaw,kind,duration:arsenal[kind].load*(b.build?.[kind]&8?.65:1)
  })
  enemy.scale.setScalar(1-smooth((age-1.77)/.52))
  if(age>.71&&enemy.landed!==b.life&&!b.fellFromAir){
   enemy.landed=b.life;support.spray(b.x,b.y+.24,b.z,20,3.4,0)
  }
  }
  cars.forEach((m,n)=>{
   let v=g.vehicles[n];m.visible=!v.respawn&&(third||v.driver!==i)
   m.position.set(v.x,v.y,v.z);m.rotation.y=-v.yaw
   if(m.turret){m.turret.rotation.y=v.driver>=0?v.yaw-g.players[v.driver].yaw:0;m.gun.rotation.x=v.driver>=0?clamp(g.players[v.driver].pitch,-.38,.78):0}
   if(m.rotor){m.rotor.rotation.y+=dt*(v.driver<0&&!v.patrol?.16:21);m.tail.rotation.x+=dt*27}
  })
  shadows.forEach((m,n)=>{
   const isPerson=n<actors.length,o=isPerson?actors[n]:cars[n-actors.length]
   m.visible=o.visible&&(!isPerson||(!descending&&!g.players[n].leap&&!g.players[n].climb&&g.players[n].ride<0))
   if(m.visible){
    m.position.set(o.position.x,(isPerson?g.players[n].y:floor(o.position.x,o.position.z,g.map))+.044,o.position.z)
    m.rotation.z=o.rotation.y
    if(isPerson)m.scale.set(.53,g.players[n].prone?1.11:.74,1)
   }
  })
  updateObjects(g,viewer,b,dt)
  for(const p of g.players)if(!ally(p.i,i)&&concealed(viewer,p))shadows[p.i].visible=false
  for(let j=0;j<kits.length;j++)kits[j].visible=!g.med[j].cool
  ordnance.forEach(({m,pack,frag,led},j)=>{
   const p=g.bombs[j];m.visible=!!p
   if(!p)return
   pack.visible=p.sticky;frag.visible=!p.sticky
   m.position.set(p.x,p.y,p.z)
   const v=g.vehicles[p.mount]
   m.rotation.set(v?pi/2:p.rest?0:g.time*9,v?-v.yaw+Math.atan2(p.u,p.w):0,0,'YXZ')
   led.scale.setScalar(.049+.019*Math.cos(g.time*19))
   led.material=a.ir?hotCap:mats.get(light)
  })
  traps.forEach((m,j)=>{
   let t=g.traps[j];m.visible=!!t
   if(t){
    let o=g.doors[t.door];m.position.set(t.x,t.y,t.z)
    m.scale.set(o&&o.w<1?1.4:1,1,o&&o.d<1?1.4:1)
    m.children[0].material=a.ir?hotTrap:mats.get(ink)
    m.children[1].material=a.ir?hotCap:mats.get(t.i===i?light:accent)
   }
  })
  flakes.position.copy(cam.position)
  for(let j=0;j<coords.length;j+=3){coords[j]+=dt*.89;coords[j+1]-=dt*2.2;if(coords[j]>28)coords[j]=-28;if(coords[j+1]<-28)coords[j+1]=28}
  flake.attributes.position.needsUpdate=true
  fx=fx.filter(o=>{
   if(o.a){
    const t=clamp(1-o.t/o.life+.05,0,1),u=Math.max(0,t-.13)
    o.m.position.lerpVectors(o.a,o.b,(t+u)*.5)
    o.m.scale.y=o.length*(t-u)
   }
   if(o.first){o.first=false;return true}if((o.t-=dt)>0)return true;scene.remove(o.m);return false})
  cockpit[0].visible=a.ride>=0&&!a.air&&!a.tank&&!zoom;cockpit[1].visible=a.air&&!zoom
  cockpit[2].visible=a.tank;cockpit[2].barrel.visible=!zoom
  cockpit[2].barrel.position.z=rec*.23;cockpit[2].position.y=rec*.016+Math.sin(g.time*18)*(g.vehicles[a.ride]?.speed||0)*.00023
  if(third||descending)for(const m of cockpit)m.visible=false
  sway+=(Math.min(1,Math.hypot(input.s||0,input.m||0))*(input.run?1.75:1)-sway)*Math.min(1,dt*10)
  blade.visible=a.knife&&!third&&!descending&&!a.dead&&!a.climb
  if(blade.visible){
   const lunge=Math.sin(pi*a.swing/.39)
   blade.position.set(.24-.29*lunge,-.154+.051*lunge+.01*Math.sin(a.walk),-.56-.32*lunge)
   blade.rotation.set(-.36-lunge*.88,.21,-.24+.83*lunge)
  }
  moveGun.advance(a,input,dt,zoom)
  models.forEach(m=>{
   let j=m.slot
   m.visible=!a.knife&&!third&&!descending&&j===k&&!a.dead&&!a.climb&&!(zoom&&j===1)
   if(!m.visible)return
   let reload=Math.sin(pi*a.reload/arsenal[k].load)
   m.position.set(zoom?0:.273+.012*Math.sin(a.walk/2),zoom?(j===5?-.12:-.174):(j===1||j===5?-.344:-.301)+.009*Math.sin(a.walk)-.25*reload,(zoom?-.33:j===1?-.52:-.411)+.049*rec)
   m.rotation.set((zoom?0:.056)+rec*.088-reload*.26,zoom?0:.141+.24*reload,(zoom?0:.028)-reload*.93)
   handle(m,k,a,dt,sheltered(g,a))
   moveGun.apply(m)
   if(j===1){m.rotation.z-=cycle*.18;m.position.z+=cycle*.072}
   if(k===7){
    m.position.set(0,zoom?-.174:-.311-.34*clamp((a.cd-.35)/.48,0,1)-reload*.17,zoom?-.38:-.49+rec*.093)
    m.rotation.set(rec*.094,0,0)
    return
   }
   if(!zoom){
    m.position.y+=.005*Math.sin(g.time*2.55)+.014*sway*Math.sin(a.walk*2)+.31*reload-.21*smooth((-input.pitch-.58)/.64)
    m.position.x+=.027*sway*Math.cos(a.walk)-.18*reload
    m.rotation.z+=.032*sway*Math.cos(a.walk)+.16*(a.lean||0)
   }
  })
  flash.visible=!a.knife&&!third&&!descending&&rec>.59&&!zoom&&!a.tank&&!a.air&&!a.dead
  if(flash.visible){flash.scale.setScalar(k===7?.32:.124);flash.position.set(k===7?0:.113,k===7?-.267:-.236,k===7?-2.15:-1.47);flash.rotation.z=Math.random()*pi}
  if(whiteout(g,a))return
  glassware.draw(g.vehicles[a.ride],a.ride>=0&&!zoom&&!third,dt,cam.aspect)
  r.clear();r.render(scene,cam);r.clearDepth();r.render(hands,lens)
 }
 return {event,draw,dispose(){
  scene.userData.operator.dispose();removeEventListener('resize',resize);sun.shadow.dispose();glassware.dispose();combat.dispose();trail.dispose();hotTrap.dispose();hotCap.dispose()
  for(let s of [scene,hands])s.traverse(m=>{if(m.geometry&&![...geo.values()].includes(m.geometry))m.geometry.dispose();if(m.material){m.material.map?.dispose();m.material.dispose()}})
  backdrop.userData.surfaces.dispose();mats.clear();r.renderLists.dispose()
 }}
}

function beast(scene){
 let m=group(scene),torso=group(m)
 orb(torso,snow,0,1.96,0,.98,1.12,.72)
 orb(torso,0x9bbed5,0,1.92,-.24,.76,.86,.57)
 orb(torso,snow,0,2.84,-.23,.74,.74,.66)
 orb(torso,0x284761,0,2.88,-.71,.53,.42,.28)
 orb(torso,ink,0,2.66,-.85,.37,.23,.16)
 for(let s of [-1,1]){
  orb(torso,light,s*.227,2.97,-.957,.116,.054,.049,0,0,s*.28)
  cone(torso,white,s*.68,3.41,-.1,.18,.78,.18,0,0,-s*.54)
  cone(torso,snow,s*.198,2.69,-1,.076,.21,.071,pi)
  orb(torso,snow,s*.222,3.12,-.91,.292,.078,.106,0,0,s*.22)
  let arm=group(m,s*.85,2.41,-.07),leg=group(m,s*.45,1.13,0)
  orb(arm,snow,.18*s,-.33,0,.47,.72,.47,0,0,s*.34)
  orb(arm,snow,.29*s,-.98,-.21,.45,.59,.47,.3)
  orb(arm,0x426179,.28*s,-1.4,-.36,.32,.32,.37)
  for(let j=0;j<4;j++)mesh(arm,'peak',snow,s*.56,-.41-j*.24,-.1,.19,.52,.26,0,0,pi+s*.36)
  orb(leg,white,0,-.38,0,.36,.7,.38)
  orb(leg,0x496279,0,-.92,-.14,.4,.24,.53)
  batch(leg);batch(arm);m['arm'+s]=arm;m['leg'+s]=leg
 }
 batch(torso);return m
}
function fieldObjects(g,scene,actors,cars){
 let panels=g.doors.map(o=>{
  let m=group(scene,o.x,o.base,o.z);if(o.d>o.w)m.rotation.y=pi/2
  box(m,0x294358,0,1.5,0,4,3,.46)
  for(let j of [-1,1]){
   for(let i=0;i<10;i++)box(m,steel,0,.14+.29*i,j*.24,3.92,.21,.06)
   box(m,accent,0,1.53,j*.28,3.97,.46,.09)
   for(let i=-1;i<=1;i++)box(m,white,i*.54,1.54,j*.34,.21,.45,.05,0,0,-.36)
   box(m,ink,1.36*j,1.52,j*.34,.44,.76,.09)
   box(m,light,1.36*j,1.68,j*.41,.29,.21,.07)
  }
  batch(m).castShadow=false;return m
 })
 const den=g.caves[1]
 for(const s of [-1,1]){
  let crest=group(scene,den.x,4.98,den.z+s*(den.d+.3))
  box(crest,ink,0,0,0,2.44,1.71,.26)
  for(let j of [-1,1]){
   box(crest,light,j*.27,.28,0,.14,.8,.34,0,0,-j*.76)
   cone(crest,snow,j*.9,.47,0,.19,1.42,.21,0,0,-j*.32)
  }
  box(crest,light,0,-.35,0,.14,.77,.34);batch(crest)
 }
 let yeti=beast(scene),charm=group(scene)
 cyl(charm,0xffbf37,0,0,0,.29,.28,.29,0,0,pi/2)
 box(charm,0xffc54c,0,.11,-.41,.26,.18,.53);box(charm,ink,0,.21,-.32,.16,.02,.16)
 ring(charm,light,0,0,.34,.27,.27,.27,0,pi/2)
 let halo=ring(charm,light,0,0,0,1.24,1.24,.38,pi/2)
 let heat=new T.MeshBasicMaterial({color:0xff5717,fog:false}),cloak=new T.MeshBasicMaterial({color:0xc5f0fd,transparent:true,opacity:.115,depthWrite:false})
 const wrap=new T.MeshBasicMaterial({transparent:true,opacity:.31,depthWrite:false})
 wrap.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 panel;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npanel=position;')
  s.fragmentShader='varying vec3 panel;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   vec2 p=floor((panel.xy+panel.z*vec2(.57,.72))*23.)*.72;
   float m=sin(p.x+sin(p.y*1.7))+cos(p.y+cos(p.x*2.));
   diffuseColor.rgb=m<-.93?vec3(.16,.24,.32):m<.36?vec3(.47,.61,.71):vec3(.85,.93,.99);`)
 }
 let rope=cyl(scene,accent,0,0,0,.044,5.35,.044)
 function shade(m,mat){
  if(m.special===mat)return
  m.special=mat
  m.traverse(o=>{if(o.isMesh){o.normalMat??=o.material;o.material=mat||o.normalMat}})
 }
 return (g,a,b,dt)=>{
  const w=g.whistle
  charm.visible=w.owner===-1
  if(charm.visible){
   charm.position.set(w.x,w.y+1.22+.13*Math.sin(g.time*3),w.z)
   charm.rotation.y=g.time*1.8;halo.rotation.x=pi/2+.3*Math.sin(g.time*3)
  }
  panels.forEach((o,i)=>{o.position.y+=(g.doors[i].base+(g.doors[i].open?3.05:0)-o.position.y)*Math.min(1,dt*18);o.visible=!g.doors[i].broken&&o.position.y<g.doors[i].base+2.94})
  yeti.visible=!!g.yeti
  if(g.yeti){
   let y=g.yeti
   const fallen=y.fall?1.15-y.fall:0,tip=smooth(fallen/.74)
   yeti.position.set(y.x,y.y+.057*Math.sin(y.walk*2)+.65*tip,y.z)
   yeti.rotation.set(tip*1.48+y.hit*.63,-y.yaw,.13*tip,'YXZ')
   yeti.scale.setScalar(1-smooth((fallen-.78)/.37))
   for(let s of [-1,1]){
    yeti['leg'+s].rotation.x=s*.62*Math.sin(y.walk)
    yeti['arm'+s].rotation.x=y.swing?1.3+1.23*Math.sin(pi*(1-y.swing/.67)):y.cd>.96?1.6*(y.cd-.96)/.29:-s*.62*Math.sin(y.walk)+.32
   }
  }
  let k=a.climb?.rope?a.climb:b.climb?.rope?b.climb:null
  rope.visible=!!k;if(k){rope.scale.y=g.roofs[k.n].h+.8;rope.position.set(k.x+.41,rope.scale.y/2,k.z)}
  let hidden=concealed(a,b)
  for(const p of g.players){
   const hidden=!ally(p.i,a.i)&&concealed(a,p)
   shade(actors[p.i],a.ir&&!ally(p.i,a.i)?heat:hidden?(p.blend>=1?wrap:cloak):null)
  }
  shade(yeti,a.ir||g.yeti?.hit>.135?heat:null)
  cars.forEach((v,i)=>shade(v,a.ir&&(g.vehicles[i].driver>=0||g.vehicles[i].patrol)?heat:null))
  return hidden
 }
}

// Continuous cross sections join the two cave mouths, shelter and exterior ridge.
// Everything here is static. The mountain faces and valley rim share one draw call.
function mountains(scene,env,g,weather){
 const positions=[],colours=[]
 let seed=137+g.map*11
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const rock=[0x53647a,0x536376,0x65778e,0x415167,0x8796aa],ice=[0x307f9a,0x2097b4,0x487b96,0x6398b0,0x305370],cap=[0xdcf0ff,0xf5fcff,0xc9deef,0xa5c8df],deep=[0x1e3b54,0x244960,0x235571,0x102e4b],pick=pal=>pal[Math.floor(random()*pal.length)]
 function tri(a,b,c,pal){
  const col=new T.Color(pal===ice?0x247599:pal===deep?0x164167:0x88929a)
  for(let pt of [a,b,c]){positions.push(...pt);colours.push(col.r,col.g,col.b)}
 }
 function quad(a,b,c,d,pal){
  if(random()>.5){tri(a,b,c,pal);tri(a,c,d,pal)}
  else{tri(a,b,d,pal);tri(d,b,c,pal)}
 }
 for(let c of g.caves){
  let {x,z,d,w,j}=c
  function section(t){
   let f=Math.abs(t)/d,h=10+14*(1-f)
   let cut=Math.abs(t)<5,outer=w-.35+random()*.77
   const at=(u,v)=>[x+u*j,v,z+t]
   let left=5.58+random()*.25,right=(cut?9.26:5.58)+random()*.25
   return [
    at(-left,-1),at(-left,2.3+random()*.8),at(-left+.8+random()*.7,4.72+random()*.4),at(-2,5.55+random()*.4),
    at(1,5.8+random()*.27),at(right-1.5,4.64+random()*.73),at(right,2.65+random()*.53),at(right,-1),
    at(outer,-3),at(outer,4.5+random()*2.2),at(outer-1.4,h*.68+random()*2),at(outer*.56,h*.86+random()*2.3),
    at(-1.5+3*random(),h+random()*2),at(-outer*.57,h*.81+random()*2),at(-outer+1.7,h*.67+random()*2),at(-outer,4.5+random()*2.2),at(-outer,-3)
   ]
  }
  let zs=[-d,-d+1.6,-d+4,-10,-7,-5.1,-4.9,-2,1,3,4.9,5.1,8,11,d-3,d-1.3,d]
  let previous
  for(let t of zs){
   let row=section(t)
   if(previous)for(let k=0;k<16;k++){
    let pal=k<7?(k===0||k===6?ice:deep):k>=10&&k<=13?cap:rock
    quad(previous[k],previous[k+1],row[k+1],row[k],pal)
   }
   if(Math.abs(t)===d){
    const side=Math.sign(t)
    for(let [a,b,p,q,pal] of [[0,1,15,16,rock],[1,2,14,15,ice],[2,3,13,14,ice],[3,4,12,13,ice],[4,5,11,12,ice],[5,6,10,11,ice],[6,7,8,9,rock]])quad(row[a],row[b],row[p],row[q],pal)
    tri(row[6],row[9],row[10],ice)
    // Icicles, snow lip and glowing approach beacons.
    for(let u=-4;u<=4;u+=.57){
     let len=.34+random()*1.04
     mesh(env,'peak',0x8eeaff,x+u,5.76-.044*u*u-len*.48,z+t,.17,len,.15,pi)
    }
    for(let s of [-1,1]){
     box(env,ink,x+s*5.01,1.14,z+t+side*.54,.22,2.4,.22)
     box(env,accent,x+s*5.01,.92,z+t+side*.54,.246,.26,.25)
     box(env,0x46efff,x+s*5.01,2.11,z+t+side*.54,.3,.86,.31)
     for(let k=0;k<4;k++)mesh(env,'puff',snow,x+s*(6.5+k*1.89),.18,z+t+side*.34,1.8,.41+random()*.6,1.2)
     for(let k=0;k<3;k++)mesh(env,'puff',snow,x+s*(1+k*2.55),row[12+s*k][1]-.47,z+t,2.3,.7,1.5)
    }
   }
   previous=row
  }
  for(let sign of [-1,1]){
   // Stone fins make each side alcove usable as cover.
   let u=x+sign*4.25,v=z+sign*d*.48
   box(env,0x32506a,u,1.13,v,2.87,2.28,3.72)
   for(let k=0;k<6;k++)mesh(env,'puff',pick(ice),u+random()*.64-.32,1.13+random()*.53,v+random()-.5,1.62,1.55,1.96,random()*.25,random()*.33)
   mesh(env,'puff',0x92cbdf,u,2.54,v,1.42,.4,1.72,0,.09)
   for(let v of [-d+5.8,-3.1,2.1,d-4.1]){
    let edge=(Math.abs(v)<5&&sign===j?9:5.33)
    for(let k=0;k<4;k++){
     let ht=.54+random()*1.96
     mesh(env,'peak',k%2?0x56deef:0x4785bf,x+sign*(edge-.28),ht*.38,z+v+k*.35,.29,ht,.29,0,.3,sign*.23)
    }
   }
   for(let k=0;k<7;k++)box(env,0x60eafa,x+sign*2.1,.018,z+(k-3)*d*.28,.13,.025,.77)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 const joined=mergeVertices(geo);joined.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true})
 weather(mat,'ridge')
 const mountain=new T.Mesh(joined,mat)
 mountain.castShadow=mountain.receiveShadow=true;scene.add(mountain)
}

function smooth(t){t=clamp(t,0,1);return t*t*(3-2*t)}
function supportFX(scene){
 // Reuse a single particle buffer for snow, armour sparks and rocket trails.
 const count=220,pos=new Float32Array(count*3),rgb=new Float32Array(count*3)
 pos.fill(-999)
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(pos,3))
 geo.setAttribute('color',new T.BufferAttribute(rgb,3))
 const particles=new T.Points(geo,new T.PointsMaterial({vertexColors:true,size:.16,transparent:true,opacity:.93,depthWrite:false}))
 particles.frustumCulled=false;scene.add(particles)
 let cursor=0
 const data=Array.from({length:count},()=>({t:0}))
 function spray(x,y,z,n,speed,kind,from=0){
  for(let j=0;j<n;j++){
   const k=cursor++%count,q=data[k],angle=Math.random()*pi*2,r=speed*(.27+.73*Math.random())
   pos.set([x,y,z],3*k);q.x=Math.sin(angle)*r;q.z=Math.cos(angle)*r;q.y=(Math.random()-.1)*speed
   q.t=kind===3?.42:kind===2?.18:.32+Math.random()*.41;q.g=kind===3?-1:12
   if(kind===5){
    q.x=q.x*.45-Math.sin(from)*r;q.z=q.z*.45+Math.cos(from)*r
    q.y=1.2+Math.random()*2.3;q.t=.21+Math.random()*.23;q.g=17
   }
   rgb.set(kind===5?[j%3?.56:.24,.002,.009]:kind===4?[.05,.8,1]:kind===3?[.7,.79,.9]:kind===0?[.74,1,1]:j%3?[1,.43,.04]:[1,1,.68],3*k)
  }
 }
 const heads=new T.BufferGeometry(),stars=new Float32Array(20*3),power=new Float32Array(20)
 heads.setAttribute('position',new T.BufferAttribute(stars,3));heads.setAttribute('power',new T.BufferAttribute(power,1))
 const sparks=new T.Points(heads,new T.ShaderMaterial({
  blending:T.AdditiveBlending,transparent:true,depthWrite:false,
  vertexShader:`attribute float power;varying float strength;
  void main(){
   vec4 pt=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*pt;gl_PointSize=clamp(600./max(1.,-pt.z),6.,92.);
   strength=power;
  }`,
  fragmentShader:`varying float strength;
   void main(){
    vec2 v=gl_PointCoord-.5;float d=length(v);
    float glow=pow(max(0.,1.-2.*d),3.);
    float tail=pow(max(0.,1.-abs(v.x*v.y)*84.),5.)*glow;
    gl_FragColor=vec4(vec3(1.,.35,.055)*glow+vec3(1.,.86,.55)*tail,strength);
   }`
 }))
 sparks.frustumCulled=false;sparks.visible=false;scene.add(sparks)
 let activeStars=0
 function flare(x,y,z,p){
  stars.set([x,y,z],activeStars*3);power[activeStars++]=p
  heads.attributes.position.needsUpdate=heads.attributes.power.needsUpdate=true
  heads.setDrawRange(0,activeStars);sparks.visible=true
 }
 const missiles=Array.from({length:6},()=>orb(scene,light,0,0,0,.31,.31,.31))
 const rain=Array.from({length:6},()=>{
  let m=group(scene)
  cyl(m,ink,0,0,0,.2,1.96,.2)
  cone(m,accent,0,-1.24,0,.21,.58,.21,Math.PI)
  cyl(m,light,0,.76,0,.215,.18,.215)
  cone(m,light,0,2.6,0,.17,3.2,.17)
  for(let i=0;i<2;i++)box(m,steel,0,.78,0,.85,.46,.065,0,i*Math.PI/2)
  batch(m)
  return m
 })
 const drops=Array.from({length:12},()=>{
  const o=new T.Mesh(new T.RingGeometry(.92,1,40),new T.MeshBasicMaterial({color:0xff7222,transparent:true,depthWrite:false,side:T.DoubleSide}))
  scene.add(o);o.rotation.x=-Math.PI/2;return o
 })
 const storms=[0,1].map(()=>{
  let root=group(scene)
  const band=new T.Mesh(new T.CylinderGeometry(radius,radius,43,60,1,true),new T.MeshBasicMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,color:0x75deff}))
  root.add(band);band.position.y=18
  const rim=ring(root,light,0,.56,0,1,1,1,pi/2)
  rim.geometry=new T.TorusGeometry(radius,.11,5,72)
  const ice=new T.BufferGeometry(),points=new Float32Array(5400)
  for(let j=0;j<points.length;j+=3){
   const theta=Math.random()*pi*2,r=Math.sqrt(Math.random())*radius
   points[j]=r*Math.sin(theta);points[j+1]=Math.random()*44-4;points[j+2]=r*Math.cos(theta)
  }
  ice.setAttribute('position',new T.BufferAttribute(points,3))
  const squall=new T.Points(ice,new T.PointsMaterial({color:0xbefaff,size:.31,transparent:true,depthWrite:false}))
  root.add(squall);return {root,squall,band,rim,points}
 })
 return {spray,flare,draw(g,dt){
  activeStars=0;sparks.visible=false
  let n=0,h=0
  for(const s of g.barrages)for(const p of s.shots){
   const t=p.at-g.time
   if(t<=0)continue
   const mark=drops[h++]
   mark.visible=true;mark.position.set(p.x,p.y+.09,p.z)
   mark.scale.setScalar(Math.max(.8,Math.min(3,t*2.4)))
   mark.material.opacity=.56+.27*Math.sin(t*9)
   if(t>1.12)continue
   const m=rain[n++],dir=s.i?-1:1
   m.visible=true;m.position.set(p.x+t*12*dir,p.y+1.3+t*58,p.z+t*8)
   m.rotation.set(.137,0,-dir*.204)
   spray(m.position.x,m.position.y+2,m.position.z,3,1.3,3)
  }
  for(;n<rain.length;n++)rain[n].visible=false
  for(;h<drops.length;h++)drops[h].visible=false
  missiles.forEach((missile,j)=>{const r=g.rockets[j];missile.visible=!!r
  if(r){missile.position.set(r.x,r.y,r.z);spray(r.x,r.y,r.z,4,1.25,3)}})
  storms.forEach(({root,squall,band,rim,points},j)=>{
   const s=g.storms[j];root.visible=!!s
   if(!s)return
   root.position.set(s.x,s.y,s.z)
   let power=s.timer>0?.18:.95,fade=smooth((s.timer+4)/.54)
   rim.position.y=.53+.3*Math.sin(g.time*7)
   band.material.opacity=(power*.58+.035*Math.sin(g.time*9))*fade
   squall.rotation.y+=dt*(.62+power*2.5);squall.material.opacity=power*fade
   for(let i=1;i<points.length;i+=3){points[i]-=dt*(8+power*37);if(points[i]< -4)points[i]+=44}
   squall.geometry.attributes.position.needsUpdate=true
  })
  data.forEach((q,k)=>{
   if(q.t<=0)return
   q.t-=dt;q.y-=dt*q.g
   pos[k*3]+=q.x*dt;pos[k*3+1]+=q.y*dt;pos[k*3+2]+=q.z*dt
   if(q.t<=0)pos[k*3+1]=-999
  })
  geo.attributes.position.needsUpdate=geo.attributes.color.needsUpdate=true
 }}
}
