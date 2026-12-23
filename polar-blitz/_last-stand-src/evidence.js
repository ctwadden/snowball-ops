import {T,group,box,cyl,batch} from './gear.js'
import {dist} from './world.mjs'

export function evidence(scene){
 const previous=[],marks=[],dummy=new T.Object3D(),empty=new T.Matrix4().makeScale(0,0,0)
 const spots=new T.InstancedMesh(new T.CircleGeometry(1,9).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:0x781326,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),600)
 spots.frustumCulled=false;scene.add(spots)
 const traps=[]
 function damage(h){
  if(h.decoration)h.decoration.visible=false
  const m=h.decoration=group(scene,h.x,h.y,h.z)
  if(h.hp){
   const height=h.top-h.y
   for(let side of [-1,1])for(let n=0;n<3-h.hp;n++){
    for(let j=0;j<7;j++){
     const a=(j%2?1:-1)*.34,b=height*(j+.5)/7
     box(m,0x1b2023,6.25*side,b,n*4-2,.06,height*.16,.098,a)
     box(m,0x1b2023,n*8-4,b,side*5.25,.102,height*.16,.06,0,0,a)
    }
   }
  }else{
   for(const {mesh,i} of h.parts||[]){mesh.setMatrixAt(i,empty);mesh.instanceMatrix.needsUpdate=true}
   for(const [attr,start,count] of h.details||[]){
    for(let j=0;j<count;j++)attr.setY(start+j,h.y-60)
    attr.needsUpdate=true
   }
   for(let j=0;j<42;j++)box(m,[0x4f5963,0xb9cfde,0x814e39][j%3],Math.sin(j*6.82)*5.3,.02,Math.cos(j*4.17)*4.6,.7+(j%6)*.31,.23,.87,.2,j,.19)
  }
  batch(m)
 }
 return (g,p)=>{
  for(const h of g.w.homes)if((h.renderHP??3)!==h.hp){damage(h);h.renderHP=h.hp}
  for(const a of g.players){
   if(a.dead||a.drop||a.ride>=0||a.hp>=90||Math.abs(a.vy)>.5){previous[a.i]=null;continue}
   if(previous[a.i]&&dist(previous[a.i],a)<1.45)continue
   const q={x:a.x,y:a.y+.048,z:a.z,t:g.time}
   previous[a.i]=q;marks.push(q)
  }
  while(marks.length&&(marks[0].t<g.time-12||marks.length>300))marks.shift()
  let count=0
  for(const o of marks){
   if(dist(o,p)>110)continue
   for(let j=0;j<2;j++){
    const r=Math.min(1,(o.t+12-g.time)/4)*(j?.054:.143)
    dummy.position.set(o.x+j*.18,o.y,o.z+j*.16);dummy.scale.set(r,1,r*.72)
    dummy.rotation.y=o.t*5;dummy.updateMatrix();spots.setMatrixAt(count++,dummy.matrix)
   }
  }
  spots.count=count;spots.instanceMatrix.needsUpdate=true
  traps.forEach(m=>m.visible=false)
  g.traps.forEach((o,i)=>{
   const friendly=g.players[o.i].team===p.team
   if(dist(p,o)>(friendly?75:9))return
   if(!traps[i]){
    const m=traps[i]=group(scene)
    cyl(m,0x232e3c,0,.07,0,.35,.14,.35)
    cyl(m,0xb8ced3,0,.146,0,.31,.038,.31)
    batch(m)
    m.light=new T.Mesh(new T.SphereGeometry(.079,8,6),new T.MeshBasicMaterial())
    m.light.position.y=.17;m.add(m.light)
   }
   const m=traps[i];m.visible=true;m.position.set(o.x,o.y,o.z)
   m.light.material.color.set(g.time<o.at?0xffac36:friendly?0x36ffcb:0xff4026)
  })
 }
}
