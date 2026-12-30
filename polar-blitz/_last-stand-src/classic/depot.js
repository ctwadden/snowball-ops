import * as T from 'three'

// Individual bays are batched independently so destroying one never rebuilds the valley.
export function depots(scene,g,tools){
 const {box,bar,cyl,edge,group,batch,coat,light}=tools
 const teal=0x138881,mint=0x83ffe3,amber=0xffa837,ice=0xe0edf6,steel=0x455365,dark=0x172635
 const sites=g.huts.map(h=>{
  const {x,z,w,d}=h,root=group(scene,x,0,z),shell=group(root),damage=group(root),ruin=group(root)
  const color=[0x98aeb9,0x638193,0x76503d][g.map]
  for(const p of h.parts){
   const c=p.k==='partition'?steel:p.k==='roof'?dark:color
   box(shell,c,p.x-x,(p.base+p.h)/2,p.z-z,2*p.w,p.h-p.base,2*p.d)
  }
  box(shell,ice,0,4.61,0,w*2+.53,.15,d*2+.54)
  box(shell,0x384b5a,0,.018,0,2*w-.6,.04,2*d-.6)
  for(let i=-Math.floor(w)+1;i<w-.6;i++)box(shell,0x293746,i,.042,0,.035,.012,2*d-.86)
  for(const s of [-1,1]){
   const face=group(shell,0,0,s*(d-.22));if(s<0)face.rotation.y=Math.PI
   box(face,teal,0,3.53,0,w*2+.02,.91,.48)
   box(face,dark,0,4.07,0,2*w+.16,.19,.64)
   box(face,dark,0,3.59,.28,2.06,.91,.11)
   for(let t of [-1,1]){
    // Painted W and inset guide strips are visible from either direction.
    bar(face,ice,[t*.63,3.88,.36],[t*.34,3.29,.36],.129,.04)
    bar(face,ice,[t*.34,3.29,.36],[0,3.78,.36],.129,.04)
    box(face,dark,t*2.14,1.51,0,.28,3.02,.66)
    box(face,mint,t*2.145,1.66,0,.08,1.9,.68)
    box(face,dark,t*(w-.25),2,0,.48,4,.65)
    box(face,dark,t*(w+2)/2,1,0,w-2,.13,.69)
    box(face,ice,t*(w+2)/2,1.085,.22,w-2.31,.052,.24)
    box(face,steel,t*(w+2)/2,2.5,0,w-2,.17,.62)
    for(let n=0;n<4;n++)box(face,steel,t*(w+2)/2,2.68+n*.09,.24,w-2.85,.038,.045)
    box(face,light,t*(w-.79),3.55,.26,.52,.18,.1)
    box(face,teal,t*(w+2)/2,.35,0,w-2,.48,.48)
   }
   box(face,light,0,3.056,0,3.48,.075,.61)
   box(shell,teal,(w-.22)*s,3.53,0,.49,.91,2*d)
   box(shell,dark,(w-.22)*s,1,0,.63,.14,4.48)
   box(shell,teal,(w-.22)*s,.35,0,.48,.48,2*d)
   box(shell,dark,(w-.22)*s,2.48,0,.63,.14,4.48)
   for(let t of [-1,1]){
    box(shell,dark,(w-.22)*s,1.75,2.08*t,.56,1.52,.18)
    box(shell,steel,s*(w-.54),2.03,t*(d-.58),.44,4,.44)
   }
   box(shell,dark,0,3.99,s*2.5,2*w-.4,.29,.22)
   for(let t of [-1,1]){
    box(shell,steel,t*2.33,3.82,s*2.5,2.7,.16,.48)
    box(shell,light,t*2.33,3.73,s*2.5,2.4,.04,.32)
   }
   box(shell,amber,s*1.64,.05,0,.096,.016,2*d-.62)
   const side=-h.j*2.25
   box(shell,dark,side,2.07,s*1.72-1.3*h.j,.99,1.07,.105)
   box(shell,0x26d790,side,2.07,s*1.78-1.3*h.j,.89,.97,.09)
   box(shell,ice,side,2.07,s*1.84-1.3*h.j,.66,.21,.048)
   box(shell,ice,side,2.07,s*1.84-1.3*h.j,.21,.66,.048)
   // Buckled fascia and blackened seams appear before the final collapse.
   for(let k=0;k<7;k++){
    const u=(k-3)*w*.28
    bar(damage,0x261d16,[u,4.5,d*s],[u+.51,2.61+.41*Math.sin(k),s*(d+.27)],.09,.09)
    box(damage,0x2e2824,u,4.69,s*(d-.54),1.36,.15,1.45,.07,k*.2,.17)
   }
  }
  for(let n=0;n<12;n++)box(shell,0x212f3a,-2.25*h.j,.21+n*.19,-1.3*h.j,.398,.067,3.32)
  box(shell,mint,-2.25*h.j,2.37,-1.3*h.j,.403,.16,3.31)
  box(shell,mint,-2.25*h.j,2.37,-1.3*h.j,.405,.47,.16)
  for(let n=0;n<52;n++){
   const a=n*2.39996,rx=(w-.57)*Math.cos(a),rz=(d-.56)*Math.sin(a)
   const u=n%2?Math.sign(rx)*(w-.35):rx,v=n%2?rz:Math.sign(rz)*(d-.35)
   box(ruin,[steel,dark,0x777775,color][n%4],u,.018,v,.5+(n%6)*.18,.08+(n%4)*.044,.46,a*.053,a,.075)
  }
  for(let n=0;n<7;n++)box(ruin,0x413d3b,Math.cos(n*4)*w*.52,.012,Math.sin(n*3)*d*.68,w*.8,.035,1.33,0,n)
  coat(batch(shell).material);batch(damage).castShadow=false;batch(ruin).castShadow=false
  return {shell,damage,ruin,was:!!h.hp,fall:0}
 })
 // Cracks and roof seams are separate batches so the damage grows in stages.
 const damaged=[...g.huts,...g.halls].map(h=>{
  const height=h.levels?h.levels*4:4.65
  const split=[0,1,2].map(stage=>{
   const m=group(scene,h.x,0,h.z)
   for(const side of [-1,1]){
    for(const face of [0,1]){
     const wall=group(m);wall.rotation.y=face?side*Math.PI/2:side===1?0:Math.PI
     const span=face?h.d:h.w,depth=(face?h.w:h.d)+(h.levels?.14:.155)
     const y=height-.12-(h.levels&&stage?4*(stage%h.levels):0)
     let x=(stage===1?-1:1)*(stage===2?.67:.38)*span
     for(let j=0;j<6;j++){
      const u=x+(j%2?.28:-.43),v=y-j*.23
      bar(wall,0x201c1d,[x,v,depth],[u,v-.23,depth],.066,.055)
      if(j===2)bar(wall,0x271d1c,[x,v,depth],[x+.48,v-.28,depth],.042,.048)
      x=u
     }
     for(let j=0;j<4;j++)bar(wall,0x303335,[x+j*.18,height+.057,depth-.1-j*.92],[x+(j+1)*.18,height+.057,depth-1.02-j*.92],.09,.066)
    }
   }
   batch(m).castShadow=false
   return m
  })
  if(!h.levels)return {h,split}
  const rubble=group(scene,h.x,0,h.z)
  for(let j=0;j<50;j++)box(rubble,j%2?steel:dark,5.4*Math.sin(j*3.9),.07,5.35*Math.cos(j*1.32),.73+j%5*.2,.21,.81,.08,j,.13)
  batch(rubble).castShadow=false
  return {h,split,rubble,was:true,fall:0}
 })
 const pickups=g.loot.map(p=>{
  const gun=p.k===7,color=p.k===10?0x66baff:gun?amber:0x30dcd3
  const crate=group(scene,p.x,p.y,p.z),body=group(crate),item=group(crate,0,.86,0)
  edge(body,dark,0,.26,0,1.93,.45,.82)
  box(body,color,0,.39,0,1.94,.11,.83)
  box(body,steel,0,.51,0,1.95,.08,.87)
  for(let j of [-1,1]){
   box(body,dark,j*.71,.29,0,.137,.53,.91)
   box(body,light,j*.71,.33,.46,.077,.082,.048)
   box(body,color,0,.56,j*.33,1.14,.03,.05)
  }
  if(p.k===10){
   for(let j=-2;j<=2;j++)cyl(item,j===-2?color:steel,.17*j,.08,0,Math.abs(j)===2?.18:.113,.19,Math.abs(j)===2?.18:.113,0,0,Math.PI/2)
   for(const t of [-1,1])cyl(item,color,t*.445,.08,0,.143,.032,.143,0,0,Math.PI/2)
   cyl(item,amber,0,.21,0,.08,.12,.08)
  }else{
  edge(item,gun?0x4c555c:dark,-.14,0,0,.79,.197,.19)
  box(item,color,-.17,.042,0,.72,.064,.205)
  cyl(item,steel,.59,.021,0,gun?.08:.037,.89,gun?.08: .037,0,0,Math.PI/2)
  cyl(item,dark,1.024,.02,0,gun?.108:.05,.19,gun?.108:.05,0,0,Math.PI/2)
  if(gun){
   for(let s of [-1,1])bar(item,steel,[0,-.1,.08*s],[-.95,-.21,.09*s],.076)
   box(item,amber,-.38,-.127,0,.3,.21,.27)
  }else{
   box(item,steel,-.72,0,0,.46,.132,.115,0,0,.14)
   box(item,dark,-.05,-.16,0,.123,.22,.124)
   cyl(item,steel,-.23,.15,0,.065,.49,.065,0,0,Math.PI/2)
  }
  }
  batch(body).castShadow=false;batch(item).castShadow=false
  return {crate,item}
 })
 const mounts=g.players.map(()=>{
  const base=group(scene),gun=group(base,0,1.38,-.54)
  for(let j=0;j<3;j++){
   let a=2*Math.PI*j/3
   bar(base,steel,[0,1.32,-.54],[.69*Math.sin(a),.04,-.54-.69*Math.cos(a)],.095)
  }
  base.remove(gun);batch(base).castShadow=false;base.add(gun)
  edge(gun,steel,0,0,0,.32,.38,.97)
  edge(gun,amber,.216,0,.06,.21,.27,.49)
  cyl(gun,dark,0,.07,-1,.105,1.54,.105,Math.PI/2)
  for(let k=0;k<6;k++)cyl(gun,k===5?amber:steel,0,.07,-.61-k*.194,.119,.076,.119,Math.PI/2)
  batch(gun).castShadow=false
  return {base,gun}
 })
 return (g,i,third,dt,renderer,spray)=>{
  for(const m of damaged){
   const {h}=m,up=h.hp>0
   m.split.forEach((q,j)=>q.visible=up&&h.hp/h.maxHP<[1,.72,.42][j])
   if(!m.rubble)continue
   if(m.was!==up){m.was=up;m.fall=up?0:.85;renderer.shadowMap.needsUpdate=true}
   m.fall=Math.max(0,m.fall-dt)
   h.shell.visible=up||m.fall>0;m.rubble.visible=!up
   h.shell.scale.y=up?1:Math.max(.001,1-(1-m.fall/.85)**2)
   h.shell.rotation.z=up?0:.05*Math.sin(m.fall*6)
   if(m.fall>0){renderer.shadowMap.needsUpdate=true;spray(h.x,1,h.z,7,10,0)}
  }
  sites.forEach((m,n)=>{
   const h=g.huts[n],up=h.hp>0
   if(up!==m.was){
    m.fall=up?0:.66;m.was=up;renderer.shadowMap.needsUpdate=true
    m.shell.children[0].castShadow=up
   }
   m.fall=Math.max(0,m.fall-dt)
   m.shell.visible=up||m.fall>0;m.damage.visible=up&&h.hp<=100;m.ruin.visible=!up
   if(up)m.shell.rotation.z=0
   m.shell.scale.y=up?1:Math.max(.002,1-Math.pow(1-m.fall/.66,2))
   if(m.fall>0){
    m.shell.rotation.z=.055*Math.sin(m.fall*6)
    for(let j=-1;j<=1;j+=2)spray(h.x+j*h.w,1,h.z+Math.sin(m.fall*14)*h.d,5,7,0)
   }
  })
  pickups.forEach(({crate,item},n)=>{
   crate.visible=g.loot[n].at<=g.time&&(g.loot[n].k!==10||!!g.halls[g.loot[n].hall].hp)
   item.position.y=.91+.055*Math.sin(2.32*g.time+n);item.rotation.y=.25*Math.cos(g.time+n)
  })
  mounts.forEach(({base,gun},n)=>{
   const a=g.players[n];base.visible=!!a.mounted&&(third||n!==i)&&!a.dead
   if(base.visible){base.position.set(a.x,a.y,a.z);base.rotation.y=-a.yaw;gun.rotation.x=a.pitch;gun.position.z=-.54+a.shot*.64}
  })
 }
}
