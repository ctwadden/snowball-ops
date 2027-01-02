// Veyr siege caste. Metres; +Y up, forward -Z. No external assets or frame-time geometry work.
// Public factories: skitter(), trooper(0..2), brute(), lancer(), bomber(), harbinger().
// animate(absoluteSeconds, move=0, fire=0, {hurt=0,stun=0,health=1,charge=0}={}).
// The caller owns the root transform. Harbinger stance locks when advanced along local -Z
// at userData.gaitSpeed * move * (1-stun) m/s; broken.L/R removes shoulder batteries.
// Call userData.dispose() when retiring an instance; cached rigid geometry stays shared.
import * as T from 'three'
import {Parts, link, replica} from './models.js'

const plum=0x2b2536, gun=0x3d4250, crimson=0x7d1f33, bone=0xb9a9a0
const black=0x14131e, red=0xff2b45, hot=0xff7a3c
import {enrich} from './materials.js'
// Readability first: a crimson rim and a small ambient floor keep dark armour visible at night.
function outline(m){
 m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  float veyrRim=pow(1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.),2.6);
  totalEmissiveRadiance+=diffuseColor.rgb*.46+vec3(1.,.3,.36)*veyrRim*.38;`)}
 m.customProgramCacheKey=()=>'veyr-outline'
}
const TAU=Math.PI*2, EMPTY=Object.freeze({}), down=new T.Vector3(0,-1,0)
const clamp=x=>Math.max(0,Math.min(1,x)), mix=(a,b,x)=>a+(b-a)*x
function part(parent,name,x,y,z,build){const g=link(parent,name,x,y,z),p=new Parts();build(p);p.bake(g);return g}
function rotated(p,x,y,z,rx,ry,rz,fn){p.at(x,y,z,rx,ry,rz,fn)}
// A blade-like armour panel: recessed structural layer, raised plate, narrow bevel.
function panel(p,x,y,z,w,h,d,c=plum){
 p.box(black,x,y,z,w,h,d,.24)
 p.box(c,x,y+.018,z-.025,w*.94,h*.91,d*.96,.32)
 p.box(gun,x,y+h*.33,z-d*.493,w*.68,h*.055,.024,.2)
}
function vents(p,x,y,z,n=4,scale=1){
 for(let i=0;i<n;i++){
  p.box(black,x,y+i*.052*scale,z,.21*scale,.031*scale,.028*scale)
  p.light(red,x,y+i*.052*scale,z-.017*scale,.139*scale,.012*scale,.012*scale)
 }
}
function crest(p,scale=1){
 const s=scale
 p.fus(plum,[[-.25*s,0,.095*s,.13*s],[-.10*s,.075*s,.19*s,.21*s],[.15*s,.12*s,.16*s,.24*s],[.36*s,.25*s,.018*s,.13*s]])
 p.fus(crimson,[[-.18*s,.18*s,.028*s,.04*s],[.13*s,.32*s,.045*s,.07*s],[.39*s,.38*s,.006*s,.012*s]])
 p.box(black,0,.035*s,-.257*s,.081*s,.235*s,.024*s,.2)
 p.light(red,0,.053*s,-.272*s,.025*s,.203*s,.012*s)
 p.box(bone,0,-.085*s,-.267*s,.022*s,.039*s,.017*s)
 for(const side of [-1,1])p.tube(gun,[side*.145*s,-.01*s,-.11*s],[side*.08*s,-.15*s,-.24*s],.033*s,.018*s,5)
}
function sparks(parent,x,y,z,s=1){
 return part(parent,'damageSparks',x,y,z,p=>{
  for(let i=0;i<7;i++){
   const a=i*2.399,r=(.05+i*.025)*s
   p.tube(i%2?red:hot,[Math.cos(a)*r,Math.sin(a)*r,0],[Math.cos(a)*r*1.7,Math.sin(a)*r*1.7+.06*s,-.03*s],.009*s,.002*s,3,true)
  }
 })
}
// Instantiate shared geometry, but never share mutable materials or animation bindings.
function instance(key,build){
 const root=replica('veyr-'+key,build),materials=new Map(),shells=[],lamps=[]
 root.traverse(o=>{
  if(!o.isMesh)return
  const source=o.material
  if(!materials.has(source)){
   const m=source.clone();materials.set(source,m)
   if(m.isMeshStandardMaterial){m.metalness=.3;m.roughness=.44;outline(m);enrich(m,{surface:'hull',space:'object',scale:.6,strength:.7,bump:.6,wear:.25,wet:.1});shells.push(m)}else lamps.push(m)
  }
  o.material=materials.get(source)
 })
 const damage=root.getObjectByName('damagePlate'),spark=root.getObjectByName('damageSparks')
 root.userData.shared=true
 root.userData.broken={L:false,R:false}
 root.userData.dispose=()=>materials.forEach(m=>m.dispose())
 // Return scalar values, not freshly allocated state objects.
 root.userData.status=(t,hurt,stun,health)=>{
  hurt=clamp(hurt);stun=clamp(stun)
  for(let i=0;i<shells.length;i++){
   shells[i].emissive.setRGB(.52*hurt,.105*hurt,.095*hurt)
   shells[i].color.setRGB(1+.65*hurt,1+.18*hurt,1+.12*hurt)
  }
  const flicker=1-stun*(.48+.48*(Math.sin(t*39)>0?1:0))
  for(let i=0;i<lamps.length;i++)lamps[i].color.setScalar(flicker*2.6)
  if(damage)damage.visible=health>=.4
  if(spark){spark.visible=health<.4 && Math.sin(t*47)+Math.sin(t*71)>.1;spark.rotation.z=t*2.3;spark.scale.setScalar(.7+.3*Math.sin(t*31))}
 }
 return root
}
// All IK scratch storage belongs to the instance. Foot soles remain horizontal.
let smokeMap
function stackExhaust(body){
 if(!smokeMap){
  const pixels=new Uint8Array(16*16*4)
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
   const i=(y*16+x)*4,r=Math.hypot((x-7.5)/8,(y-7.5)/8)
   pixels[i]=pixels[i+1]=pixels[i+2]=255;pixels[i+3]=Math.round(Math.max(0,1-r*r)**2*145)
  }
  smokeMap=new T.DataTexture(pixels,16,16);smokeMap.magFilter=T.LinearFilter;smokeMap.needsUpdate=true
 }
 const positions=new Float32Array(32*3),geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage))
 const material=new T.PointsMaterial({map:smokeMap,color:0x666675,size:.86,opacity:.15,transparent:true,depthWrite:false})
 const smoke=new T.Points(geo,material);smoke.frustumCulled=false;smoke.name='stackExhaust';body.add(smoke)
 return {positions,geo,material}
}
function bindLeg(root,name,a,b,bendX=1,bendZ=0){
 const hip=root.getObjectByName(name),shin=root.getObjectByName(name+'Shin'),foot=root.getObjectByName(name+'Foot')
 return {hip,shin,foot,a,b,bendX,bendZ,d:new T.Vector3(),bend:new T.Vector3(),k:new T.Vector3(),q:new T.Quaternion(),q2:new T.Quaternion()}
}
function solve(l,x,y,z,hx,hy,hz){
 const d=l.d.set(x-hx,y-hy,z-hz),r=Math.max(.001,Math.min(d.length(),l.a+l.b-.001))
 d.normalize()
 const along=(l.a*l.a-l.b*l.b+r*r)/(2*r),off=Math.sqrt(Math.max(0,l.a*l.a-along*along))
 const bend=l.bend.set(l.bendX,0,l.bendZ);bend.addScaledVector(d,-bend.dot(d)).normalize()
 const k=l.k.copy(d).multiplyScalar(along).addScaledVector(bend,off)
 l.hip.position.set(hx,hy,hz)
 l.q.setFromUnitVectors(down,k.normalize());l.hip.quaternion.copy(l.q)
 d.set(x-hx,y-hy,z-hz).addScaledVector(k,-l.a).normalize()
 l.q2.setFromUnitVectors(down,d)
 l.shin.quaternion.copy(l.q).invert().multiply(l.q2)
 if(l.foot)l.foot.quaternion.copy(l.q2).invert()
}
function leg(parent,name,x,y,z,a,b,s,width=.12,style=0){
 const hip=part(parent,name,x,y,z,p=>{
  p.tube(gun,[0,0,0],[0,-a,0],width*.66,width*.52,8)
  p.disc(black,0,0,0,width*1.24,width*1.5)
  panel(p,0,-a*.46,-width*.23,width*1.82,a*.67,width*1.7,style?crimson:plum)
  p.box(bone,0,-a*.26,-width*1.13,width*.65,a*.07,.018)
  p.disc(gun,0,-a,0,width*1.1,width*1.85)
 })
 const shin=part(hip,name+'Shin',0,-a,0,p=>{
  // A raised rear hock and sloping pastern give the caste its digitigrade profile.
  p.tube(black,[0,0,0],[0,-b*.72,width*1.06],width*.57,width*.48,8)
  p.tube(gun,[0,-b*.72,width*1.06],[0,-b+.10+width*.20,0],width*.43,width*.30,6)
  p.box(crimson,0,-b*.68,width*1.16,width*.75,b*.12,width*.71,.3)
  p.tube(gun,[s*width*.46,-b*.10,0],[s*width*.46,-b*.88,0],width*.19,width*.19,6)
  panel(p,0,-b*.45,-width*.17,width*1.37,b*.7,width*1.46)
  p.box(crimson,0,-b*.31,-width*.97,width*.89,b*.11,.023)
 })
 part(shin,name+'Foot',0,-b,0,p=>{
  p.box(black,0,.045,-width*.95,width*1.86,.09,width*3.1,.26)
  p.box(gun,0,.10,-width*.95,width*1.65,.10,width*2.9,.36)
  for(const q of [-1,1])p.box(bone,q*width*.51,.07,-width*2.38,width*.38,.085,width*.39,.2)
 })
}

export function skitter(){
 const root=instance('skitter',()=>{
  const g=new T.Group(),body=part(g,'body',0,.715,0,p=>{
   p.fus(black,[[-.74,-.03,.08,.08],[-.31,.0,.34,.19],[.30,.04,.32,.20],[.63,-.04,.11,.12]])
   p.fus(plum,[[-.72,.04,.055,.055],[-.21,.13,.29,.12],[.43,.11,.25,.13],[.64,-.01,.09,.09]])
   p.fus(crimson,[[-.58,.14,.026,.018],[.04,.26,.058,.025],[.47,.23,.033,.022]])
   p.light(red,0,.026,-.66,.043,.12,.03)
   for(const s of [-1,1]){
    p.tube(gun,[s*.21,-.04,-.30],[s*.40,-.08,.32],.071,.065,6)
    vents(p,s*.245,.04,.5,3,.65)
    p.plate(plum,[[s*.18,.15,.1],[s*.4,.18,.19],[s*.34,.10,.64],[s*.19,.07,.48]],.06)
   }
  })
  part(body,'damagePlate',.21,.16,-.10,p=>p.box(crimson,0,0,0,.15,.085,.36,.34))
  sparks(body,.2,.1,-.15,.6)
  for(let i=0;i<4;i++){
   const s=i%2?1:-1,front=i<2,z=front?-.32:.38
   const hip=part(g,'blade'+i,s*.29,.625,z,p=>{
    p.tube(black,[0,0,0],[s*.26,-.11,front?-.06:.2],.075,.06,8)
    p.tube(crimson,[s*.05,.01,0],[s*.29,-.12,front?-.06:.2],.085,.045,6)
    p.disc(gun,s*.29,-.12,front?-.06:.2,.087,.15)
   })
   part(hip,'claw'+i,s*.29,-.12,front?-.06:.2,p=>{
    const dz=front?-.46:.27
    p.plate(plum,[[0,.02,0],[s*.11,-.09,dz*.10],[s*.10,-.35,dz*.8],[s*.015,-.45,dz],[s*-.028,-.22,dz*.51]],.055)
    p.tube(bone,[s*.04,-.13,dz*.19],[s*.025,-.44,dz*.96],.018,.003,5)
    p.tube(gun,[0,-.02,.01],[0,-.29,dz*.55],.031,.022,6)
   })
  }
  return g
 })
 const body=root.getObjectByName('body'),hips=[],claws=[]
 for(let i=0;i<4;i++){hips.push(root.getObjectByName('blade'+i));claws.push(root.getObjectByName('claw'+i))}
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move)*(1-stun),c=clamp(charge),beat=t*13
  body.position.set(0,.715+.035*m*Math.cos(beat*2)-.13*stun-.12*c,-.23*c)
  body.rotation.set(-.11*m-.23*c+.15*fire,.05*m*Math.sin(beat),.035*m*Math.cos(beat))
  for(let i=0;i<4;i++){
   const ph=beat+(i<2?0:2.1)+(i%2)*.8,s=i%2?1:-1
   hips[i].position.y=.625+.055*m*Math.cos(ph)-.10*c-.12*stun
   hips[i].rotation.set(m*.62*Math.sin(ph)-c*.32,0,s*(.11*c+.1*m*Math.cos(ph)))
   claws[i].rotation.x=m*.48*Math.max(0,Math.cos(ph))+.2*c
  }
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}

export function trooper(variant=0){
 variant=((variant|0)%3+3)%3
 const root=instance('trooper-'+variant,()=>{
  const g=new T.Group(),b=part(g,'body',0,1.04,0,p=>{
   p.box(black,0,.18,0,.32,.47,.27,.35)
   for(let i=0;i<4;i++)p.box(gun,0,.10+i*.065,-.04,.34+i*.018,.042,.28,.26)
   p.fus(plum,[[-.26,.39,.21,.12],[-.14,.41,.30,.20],[.16,.42,.27,.17],[.24,.37,.15,.12]])
   for(const s of [-1,1])rotated(p,s*.14,.46,-.21,0,s*.21,s*-.16,()=>{
    panel(p,0,0,0,.255,.28,.11,variant===1?gun:plum)
    p.box(crimson,0,.055,-.063,.21,.045,.016)
   })
   p.light(red,0,.42,-.278,.026,.16,.022)
   p.box(gun,0,.39,.22,.27,.37,.16,.3)
   vents(p,0,.32,.309,4,.8)
   p.box(plum,0,0,0,.43,.17,.32,.3)
   for(const s of [-1,1])rotated(p,s*.24,-.08,-.11,0,0,s*.16,()=>panel(p,0,0,0,.17,.29,.11,crimson))
  })
  part(b,'head',0,.570,-.018,p=>crest(p,.87))
  part(b,'damagePlate',.19,.48,-.273,p=>p.box(variant===2?bone:crimson,0,0,0,.10,.21,.035,.2))
  sparks(b,.19,.42,-.29,.6)
  const left=part(b,'leftArm',-.35,.49,0,p=>{
   p.tube(black,[0,0,0],[-.07,-.46,-.03],.067,.045)
   panel(p,-.035,-.17,0,.17,.28,.17)
   p.box(gun,-.06,-.39,-.04,.13,.23,.16,.3)
   p.box(black,-.06,-.54,-.04,.12,.11,.14,.3)
   // Deliberately asymmetric mantle: overlapping swept shield scales.
   for(let i=0;i<3;i++)rotated(p,-.06-i*.035,.025-i*.08,.045+i*.045,0,0,-.20,()=>{
    panel(p,0,0,0,.33-i*.035,.16,.30,variant===2?gun:crimson)
   })
   if(variant===1)p.tube(bone,[-.15,.12,.08],[-.21,.32,.23],.036,.002,5)
  })
  part(b,'cannon',.34,.45,-.015,p=>{
   p.tube(black,[0,0,0],[.06,-.24,-.22],.08,.07)
   p.box(plum,.025,-.04,0,.23,.23,.26,.35)
   p.disc(gun,.06,-.22,-.32,.12,.46)
   p.box(variant===1?crimson:plum,.06,-.18,-.30,.24,.20,.36,.28)
   for(let i=0;i<3;i++)p.disc(crimson,.06,-.22,-.42-i*.05,.128,.022)
   p.disc(black,.06,-.22,-.58,.10,.05)
   p.disc(red,.06,-.22,-.61,.053,.012,true)
   p.light(red,.06,-.078,-.26,.035,.018,.23)
  })
  for(const s of [-1,1])leg(g,'leg'+s,s*.145,1.0,.04,.43,.48,s,.095,variant===1?1:0)
  return g
 })
 const body=root.getObjectByName('body'),head=root.getObjectByName('head'),arm=root.getObjectByName('leftArm'),cannon=root.getObjectByName('cannon')
 const legs=[bindLeg(root,'leg-1',.43,.48,0,-1),bindLeg(root,'leg1',.43,.48,0,-1)]
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move)*(1-stun),beat=t*8.0,c=clamp(charge),bob=.022*m*Math.cos(beat*2)-.15*stun
  body.position.y=1.04+bob;body.rotation.set(-.09*m+.16*stun+.055*fire,-.045*m*Math.sin(beat),.035*m*Math.sin(beat))
  head.rotation.y=.10*Math.sin(t*.7);head.rotation.x=.22*stun-.06*c
  arm.rotation.x=.42*m*Math.sin(beat)+.24*stun
  cannon.rotation.x=-.15*c-.14*fire+.2*stun;cannon.position.z=-.015+.10*fire
  for(let i=0;i<2;i++){
   const ph=beat+i*Math.PI,s=i?1:-1,lift=Math.max(0,Math.cos(ph))*m
   solve(legs[i],s*.165,.19*lift,.04+.24*m*Math.sin(ph),s*.145,.885+bob,.04)
  }
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}

export function brute(){
 const root=instance('brute',()=>{
  const g=new T.Group(),b=part(g,'body',0,1.35,0,p=>{
   p.box(black,0,.20,.04,.62,.62,.47,.35)
   for(let i=0;i<4;i++)p.box(gun,0,.06+i*.10,-.13,.65,.06,.42,.24)
   p.fus(plum,[[-.46,.77,.36,.27],[-.15,.79,.63,.39],[.44,.72,.59,.35],[.60,.61,.38,.18]])
   for(const s of [-1,1]){
    rotated(p,s*.47,.89,0,.12,s*.19,s*-.22,()=>{
     panel(p,0,0,0,.58,.48,.75,crimson)
     panel(p,0,.16,.03,.50,.15,.66)
     p.box(bone,0,.17,-.31,.30,.04,.065)
    })
    p.tube(gun,[s*.31,.47,.33],[s*.47,.96,.40],.09,.07,8)
    vents(p,s*.34,.43,.57,5,1.1)
   }
   p.box(gun,0,.75,-.41,.66,.48,.18,.35)
   p.box(plum,0,.73,-.52,.51,.35,.12,.4)
   p.light(red,0,.82,-.59,.05,.18,.02)
   p.box(plum,0,-.03,0,.70,.22,.45,.3)
  })
  part(b,'head',0,1.113,-.29,p=>crest(p,1.0))
  part(b,'damagePlate',.27,.75,-.57,p=>p.box(crimson,0,0,0,.20,.29,.06,.3))
  sparks(b,.27,.72,-.59,1)
  part(b,'shield',-.75,.62,-.38,p=>{
   p.tube(gun,[.09,.05,.22],[0,-.38,0],.13,.12)
   p.fus(black,[[-.26,-.38,.45,.80],[-.06,-.36,.47,.89],[.13,-.36,.39,.75]])
   p.fus(plum,[[-.30,-.37,.40,.76],[-.24,-.37,.44,.82]])
   p.box(crimson,0,-.34,-.319,.16,1.52,.055,.2)
   for(const s of [-1,1]){
    p.tube(gun,[s*.39,.32,-.32],[s*.39,-1.01,-.32],.035,.035,5)
    p.tube(bone,[s*.37,.39,-.33],[s*.40,.10,-.33],.021,.021,5)
    p.light(red,s*.32,-.48,-.339,.023,.78,.022)
   }
   p.box(gun,0,-.82,-.33,.56,.13,.08,.25)
   p.disc(black,0,.09,-.34,.13,.04)
   p.disc(red,0,.09,-.37,.068,.025,true,8)
  })
  const arm=part(b,'rightArm',.77,.60,-.03,p=>{
   p.tube(black,[0,.14,0],[.10,-.29,-.09],.14,.13)
   panel(p,.07,-.06,.02,.28,.45,.30)
   p.disc(plum,.10,-.29,-.25,.25,.57)
   p.box(crimson,.10,-.10,-.24,.34,.17,.46,.28)
   p.tube(gun,[-.02,.03,-.03],[-.02,-.01,-.61],.033,.033,6)
  })
  part(arm,'rotor',.10,-.29,-.46,p=>{
   for(let j=0;j<6;j++){
    const a=j*TAU/6,x=.148*Math.cos(a),y=.148*Math.sin(a)
    p.disc(gun,x,y,-.24,.057,.66, false,8)
    p.disc(black,x,y,-.59,.044,.052,false,8)
    p.disc(red,x,y,-.621,.021,.008,true,6)
   }
   p.disc(plum,0,0,-.42,.234,.10)
   p.disc(gun,0,0,-.55,.23,.06)
   p.disc(black,0,0,-.59,.074,.08)
  })
  for(const s of [-1,1])leg(g,'leg'+s,s*.31,1.26,.1,.54,.61,s,.165,1)
  return g
 })
 const body=root.getObjectByName('body'),head=root.getObjectByName('head'),shield=root.getObjectByName('shield'),arm=root.getObjectByName('rightArm'),rotor=root.getObjectByName('rotor')
 const legs=[bindLeg(root,'leg-1',.54,.61,0,-1),bindLeg(root,'leg1',.54,.61,0,-1)]
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move)*(1-stun),c=clamp(charge),beat=t*5.2,bob=.035*m*Math.cos(beat*2)-.20*stun
  body.position.y=1.35+bob;body.rotation.set(.09+.12*stun-.07*m+.07*fire,0,.025*m*Math.sin(beat))
  head.rotation.x=.20*stun-.12*c
  shield.rotation.set(-.18*c+.1*stun,-.11*c,.05*Math.sin(beat)*m)
  arm.rotation.x=-.15*c-.11*fire+.3*stun;arm.position.z=-.03+.15*fire
  rotor.rotation.z=t*(1.2+32*c);rotor.position.z=-.46+.045*fire
  for(let i=0;i<2;i++){
   const ph=beat+i*Math.PI,s=i?1:-1
   solve(legs[i],s*.36,.14*m*Math.max(0,Math.cos(ph)),.1+.27*m*Math.sin(ph),s*.31,1.12+bob,.1)
  }
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}

export function lancer(){
 const root=instance('lancer',()=>{
  const g=new T.Group(),b=part(g,'body',0,2.6,0,p=>{
   p.fus(black,[[-.72,0,.10,.08],[-.25,.03,.30,.22],[.37,.02,.29,.19],[.56,0,.14,.10]])
   p.fus(plum,[[-.52,.10,.17,.08],[-.09,.18,.28,.14],[.36,.16,.19,.15],[.61,.23,.02,.035]])
   p.light(red,0,.035,-.616,.035,.17,.025)
   for(const s of [-1,1]){
    p.plate(plum,[[s*.20,.05,-.42],[s*.75,-.03,-.09],[s*.72,-.09,.34],[s*.27,.10,.26]],.08)
    p.plate(crimson,[[s*.35,.06,-.30],[s*.73,-.02,-.07],[s*.69,-.04,.01],[s*.35,.05,-.15]],.016)
    p.tube(gun,[s*.52,-.07,-.10],[s*.52,-.07,.31],.13,.13,8)
    p.tube(red,[s*.52,-.12,-.03],[s*.52,-.16,-.03],.089,.075,10,true)
    p.box(bone,s*.72,-.018,.12,.024,.035,.14,.2)
   }
   vents(p,0,.04,.57,3,.8)
  })
  part(b,'barrel',0,-.13,-.25,p=>{
   p.box(black,0,0,-.82,.16,.16,1.9,.2)
   for(const s of [-1,1]){
    p.box(gun,s*.094,.03,-.91,.065,.16,1.70,.2)
    p.box(plum,s*.11,.065,-.47,.085,.20,.65,.3)
   }
   p.box(crimson,0,0,-1.73,.26,.24,.14,.23)
   p.box(black,0,0,-1.81,.15,.11,.031,.15)
   p.box(bone,0,.127,-1.73,.17,.019,.12,.1)
  })
  for(let i=0;i<5;i++)part(b,'rail'+i,0,-.035,-.65-i*.25,p=>{
   p.light(i===4?hot:red,0,0,0,.060,.028,.14)
   p.light(red,-.13,-.065,0,.012,.045,.10);p.light(red,.13,-.065,0,.012,.045,.10)
  })
  part(b,'damagePlate',.19,.22,.10,p=>p.box(crimson,0,0,0,.16,.07,.28,.30))
  sparks(b,.18,.12,.08,.6)
  return g
 })
 const body=root.getObjectByName('body'),barrel=root.getObjectByName('barrel'),rails=[]
 for(let i=0;i<5;i++)rails.push(root.getObjectByName('rail'+i))
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move),c=clamp(charge)
  body.position.set(0,2.6+.10*Math.sin(t*1.9)-.65*stun,0)
  body.rotation.set(-.08*m+.13*stun+.045*fire,.05*Math.sin(t*.8),.10*Math.sin(t*1.4)*(.3+m)+.08*stun*Math.sin(t*18))
  barrel.position.z=-.25+.17*fire
  for(let i=0;i<5;i++){rails[i].visible=c>(i+.3)/5;rails[i].position.z=-.65-i*.25+.17*fire}
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}

export function bomber(){
 const root=instance('bomber',()=>{
  const g=new T.Group(),b=part(g,'body',0,.80,0,p=>{
   p.tube(black,[0,-.19,0],[0,.16,0],.57,.50,12)
   for(let i=0;i<8;i++){
    const a=TAU*i/8
    rotated(p,0,0,0,0,a,0,()=>{
     p.fus(plum,[[-.63,-.02,.10,.17],[-.48,.16,.22,.30],[-.28,.28,.16,.22]])
     p.box(crimson,0,.27,-.46,.14,.11,.19,.26)
     p.box(gun,0,.08,-.59,.19,.05,.09,.2)
    })
   }
   p.light(red,0,.02,-.65,.04,.16,.02)
   for(const s of [-1,1])p.tube(gun,[s*.25,.07,-.51],[s*.16,.31,-.32],.028,.028,5)
  })
  part(b,'core',0,.17,0,p=>{
   p.tube(hot,[0,-.12,0],[0,.18,0],.28,.24,12,true)
   p.tube(red,[0,.18,0],[0,.25,0],.24,.14,12,true)
  })
  part(b,'damagePlate',.43,.18,.18,p=>p.box(crimson,0,0,0,.21,.18,.28,.30))
  sparks(b,.44,.12,.17,.8)
  for(let i=0;i<4;i++){
   const s=i%2?1:-1,z=i<2?-.29:.3
   part(g,'crawler'+i,s*.45,.565,z,p=>{
    p.tube(gun,[0,0,0],[s*.24,-.17,.08],.068,.055,6)
    p.tube(plum,[s*.24,-.17,.08],[s*.17,-.51,-.03],.09,.035,6)
    p.box(black,s*.18,-.51,-.06,.16,.11,.29,.2)
    p.box(bone,s*.18,-.485,-.19,.09,.035,.07)
   })
  }
  return g
 })
 const body=root.getObjectByName('body'),core=root.getObjectByName('core'),legs=[]
 for(let i=0;i<4;i++)legs.push(root.getObjectByName('crawler'+i))
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move)*(1-stun),c=clamp(charge),beat=t*10
  body.position.y=.80+.025*m*Math.cos(beat*2)-.15*stun
  body.rotation.set(.06*m*Math.sin(beat),0,.045*m*Math.cos(beat))
  core.scale.setScalar(1+.30*c+(.025+.045*c)*Math.sin(t*(4+12*c)))
  for(let i=0;i<4;i++){
   const ph=beat+(i===0||i===3?0:Math.PI)
   legs[i].rotation.x=.42*m*Math.sin(ph);legs[i].position.y=.565+.06*m*Math.max(0,Math.cos(ph))-.13*stun
  }
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}

export function harbinger(){
 const root=instance('harbinger',()=>{
  const g=new T.Group(),b=part(g,'body',0,5.3,0,p=>{
   p.fus(black,[[-2.0,.25,1.04,.91],[-1.25,.75,1.63,1.26],[1.3,.64,1.52,1.13],[2.0,.36,1.0,.70]])
   p.fus(plum,[[-1.97,1.01,.84,.44],[-1.04,1.50,1.40,.70],[1.25,1.4,1.32,.60],[1.96,.61,.90,.25]])
   // Overlapping dorsal scutes frame a narrow crested, forward swept head.
   for(let j=0;j<4;j++){
    p.box(j%2?gun:plum,0,1.98-j*.065,.15+j*.46,1.6,.20,.62,.3)
    p.box(crimson,0,2.09-j*.065,.15+j*.46,.16,.04,.52,.2)
   }
   rotated(p,0,2.65,-1.31,-.12,0,0,()=>crest(p,2.5))
   p.tube(gun,[0,1.35,-.92],[0,2.57,-1.40],.43,.31,10)
   for(const s of [-1,1]){
    p.fus(plum,[[-2.16,.44,.29,.81,.3,s*1.21],[-1.83,.56,.38,1.02,.3,s*1.28],[-1.39,.55,.38,.98,.3,s*1.32]])
    p.tube(bone,[s*1.36,1.34,-2.06],[s*1.44,.72,-2.07],.039,.039,5)
    p.box(gun,s*1.51,.53,.0,.28,1.44,2.20,.3)
    // Twin heat-exchanger stacks, with deep mouths and luminous slats.
    for(let j=0;j<2;j++){
     const x=s*(.78+j*.51),z=1.40
     p.tube(gun,[x,1.10,z],[x,2.50-j*.18,z],.21,.24,8)
     p.tube(black,[x,2.47-j*.18,z],[x,2.59-j*.18,z],.19,.20,8)
     for(let k=0;k<3;k++)p.box(crimson,x,2.04-j*.18+k*.14,z,.51,.05,.51,.22)
     p.light(hot,x,2.57-j*.18,z,.22,.025,.22)
    }
    for(let j=0;j<5;j++){
     p.box(black,s*1.62,.36+j*.16,.56,.04,.075,.91)
     p.light(red,s*1.647,.36+j*.16,.56,.018,.035,.70)
    }
   }
   p.disc(gun,0,.30,-1.98,.87,.18,false,16)
   p.disc(black,0,.30,-2.09,.76,.08,false,16)
   for(let j=0;j<8;j++){
    const a=j*TAU/8
    p.disc(red,.80*Math.cos(a),.3+.80*Math.sin(a),-2.13,.047,.031,true,6)
   }
  })
  part(b,'core',0,.30,-2.16,p=>{
   p.disc(red,0,0,0,.65,.08,true,20)
   p.disc(hot,0,0,-.061,.49,.09,true,16)
   p.disc(0xffd1a0,0,0,-.12,.20,.03,true,12)
  })
  for(const s of [-1,1]){
   part(b,s<0?'damagePlate':'petalR',s*.70,.30,-2.23,p=>{
    p.fus(plum,[[-.18,0,.35,.79,.35,-s*.26],[.02,0,.40,.86,.35,-s*.28],[.20,0,.31,.78,.3,-s*.25]])
    p.box(crimson,-s*.32,0,-.195,.16,1.22,.07,.2)
    p.box(gun,-s*.58,0,-.20,.12,.95,.06,.2)
   })
   part(b,s<0?'batteryL':'batteryR',s*1.96,1.18,.15,p=>{
    p.box(black,0,0,0,1.18,.95,1.92,.25)
    p.box(plum,0,.20,.10,1.32,.85,1.81,.31)
    p.box(crimson,0,.64,.16,1.06,.12,1.56,.24)
    p.box(bone,0,.71,-.30,.43,.022,.36,.2)
    for(let j=0;j<6;j++){
     const x=(j%2?1:-1)*.28,y=Math.floor(j/2)*.26-.29
     p.disc(gun,x,y,-1.0,.138,.27,false,8)
     p.disc(black,x,y,-1.15,.105,.06,false,8)
     p.disc(red,x,y,-1.19,.050,.018,true,8)
    }
   })
  }
  sparks(b,.92,.28,-2.24,2.5)
  for(let i=0;i<4;i++){
   const s=i%2?1:-1,z=i<2?-1.16:1.25
   leg(g,'siegeLeg'+i,s*1.25,5.24,z,2.85,3.05,s,.39,1)
  }
  return g
 })
 const body=root.getObjectByName('body'),core=root.getObjectByName('core'),left=root.getObjectByName('damagePlate'),right=root.getObjectByName('petalR')
 const batteryL=root.getObjectByName('batteryL'),batteryR=root.getObjectByName('batteryR'),legs=[]
 const exhaust=stackExhaust(body),dispose=root.userData.dispose
 root.userData.dispose=()=>{dispose();exhaust.geo.dispose();exhaust.material.dispose()}
 for(let i=0;i<4;i++)legs.push(bindLeg(root,'siegeLeg'+i,2.85,3.05,i%2?1:-1,i<2?-.28:.28))
 // Advancing the root along -Z at this speed * move locks the stance feet in world space.
 root.userData.gaitSpeed=1.10
 root.userData.animate=(t,move=0,fire=0,{hurt=0,stun=0,health=1,charge=0}=EMPTY)=>{
  const m=clamp(move)*(1-stun),c=clamp(charge),period=3.2,stance=.72,stride=1.10*period*stance
  const bob=.055*m*Math.cos(t*TAU/period*2)-.45*stun
  body.position.y=5.3+bob;body.rotation.set(.035*fire+.08*stun,0,.012*m*Math.sin(t*TAU/period))
  core.scale.setScalar(1+.05*Math.sin(t*7)+.10*c)
  left.rotation.y=-1.22*c;right.rotation.y=1.22*c
  left.position.x=-.70-.20*c;right.position.x=.70+.20*c
  batteryL.visible=!root.userData.broken.L;batteryR.visible=!root.userData.broken.R
  batteryL.rotation.x=-.15*c-.12*fire;batteryR.rotation.x=-.15*c-.12*fire
  for(let i=0;i<32;i++){
   const side=i%2?1:-1,j=i>>1,age=((t*.21+j*.091)%1+1)%1,k=i*3
   exhaust.positions[k]=side*(.78+(j%2)*.51)+age*.76+.16*Math.sin(i*4.1+age*5)
   exhaust.positions[k+1]=2.58-(j%2)*.18+age*2.8
   exhaust.positions[k+2]=1.4+age*.68+.12*Math.cos(i*2.7+age*4)
  }
  exhaust.geo.attributes.position.needsUpdate=true
  for(let i=0;i<4;i++){
   const s=i%2?1:-1,front=i<2,offset=(i===0||i===3)?0:.5
   let phase=(t/period+offset)%1;if(phase<0)phase+=1
   let z,lift=0
   if(phase<stance)z=mix(-stride*.5,stride*.5,phase/stance)
   else{const q=(phase-stance)/(1-stance);z=mix(stride*.5,-stride*.5,q*q*(3-2*q));lift=.65*Math.sin(Math.PI*q)}
   solve(legs[i],s*2.42,lift*m,(front?-1.85:1.90)+z*m,s*1.25,5.24+bob,front?-1.16:1.25)
  }
  root.userData.status(t,hurt,stun,health)
 }
 root.userData.animate(0);return root
}
