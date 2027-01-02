// Riftborne | shared hard-surface parts. Units are metres, forward is -Z.
// Two draw calls per articulated part, regardless of the number of panels.
import {enrich} from './materials.js'
import * as T from 'three'

const ice=0x8bfbff,blue=0x12caff,white=0xf5ffff,red=0xff2246,yellow=0xffb749
const bone=0xe5e5da, ceramic=0xabbac3, orange=0xfc5b16, coal=0x161d28, rubber=0x090e19, steel=0x526377, silver=0x8496a1
const shell=enrich(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.39,metalness:.29,emissive:0x080a11}),{surface:'hull',space:'object',scale:.8,strength:.42,bump:.32,wear:.14,wet:.06})
const lamp=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false,fog:false})
// Self-lit parts carry HDR values once the cinematic pipeline is on.
export const ignite=k=>{lamp.color.setScalar(k);exhaust.color.setScalar(.6+.4*k)}
const exhaust=new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,fog:false,side:T.DoubleSide,forceSinglePass:true})
const v=x=>new T.Vector3(...x)
const cache=new Map(), colors=new Map()
function replica(name,build){
  if(!cache.has(name))cache.set(name,build())
  const root=cache.get(name).clone()
  root.name=name
  return root
}
function link(root,name,x=0,y=0,z=0){
  const g=new T.Group()
  g.name=name;g.position.set(x,y,z);root.add(g)
  return g
}
class Parts {
  constructor(){
    this.data=[{p:[],c:[]},{p:[],c:[]}]
    this.pose=new T.Matrix4()
  }
  at(x,y,z,rx,ry,rz,fn,sx=1,sy=1,sz=1) {
    const old=this.pose
    this.pose=old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)))
    fn();this.pose=old
  }
  pair(fn){fn(1);this.at(0,0,0,0,0,0,()=>fn(-1),-1)}
  face(c,vs,light=false){
    const data=this.data[+light]
    if(!colors.has(c))colors.set(c,new T.Color(c).toArray())
    const rgb=colors.get(c)
    const pts=vs.map(pt=>v(pt).applyMatrix4(this.pose).toArray())
    for(let i=2;i<pts.length;i++){
      data.p.push(...pts[0],...pts[i-1],...pts[i])
      data.c.push(...rgb,...rgb,...rgb)
    }
  }
  loft(c,rings,light=false){
    this.face(c,rings[0],light)
    for(let i=1;i<rings.length;i++){
      const u=rings[i-1],w=rings[i]
      for(let j=0;j<u.length;j++){
        const k=(j+1)%u.length
        this.face(c,[u[j],w[j],w[k],u[k]],light)
      }
    }
    this.face(c,rings.at(-1).slice().reverse(),light)
  }
  // Hull stations [Z, centre Y, half-width, half-height, edge cut, centre X].
  fus(c,stations,light=false){
    this.loft(c,stations.map(([z,y,w,h,e=.35,x=0])=>{
      const a=1-e,b=1-e*.9
      return [[-a,-1],[a,-1],[1,-b],[1,b],[a,1],[-a,1],[-1,b],[-1,-b]].map(([i,j])=>[x+i*w,y+j*h,z])
    }),light)
  }
  box(c,x,y,z,w,h,d,e=0,light=false){
    if(e>0)this.fus(c,[z-d/2,z+d/2].map(t=>[t,y,w/2,h/2,e,x]),light)
    else this.loft(c,[z-d/2,z+d/2].map(t=>[[x-w/2,y-h/2,t],[x+w/2,y-h/2,t],[x+w/2,y+h/2,t],[x-w/2,y+h/2,t]]),light)
  }
  light(c,x,y,z,w,h,d){this.box(c,x,y,z,w,h,d,0,true)}
  tube(c,a,b,r,s=r,n=8,light=false){
    const dir=v(b).sub(v(a)).normalize()
    const vt=new T.Vector3(...(Math.abs(dir.y)>.9?[1,0,0]:[0,1,0])).cross(dir).normalize()
    const vv=dir.clone().cross(vt)
    this.loft(c,[a,b].map((p,k)=>Array.from({length:n},(_,i)=>{
      const t=(i+.5)*Math.PI*2/n,rad=k?s:r
      return v(p).addScaledVector(vt,rad*Math.cos(t)).addScaledVector(vv,rad*Math.sin(t)).toArray()
    })),light)
  }
  disc(c,x,y,z,r,d,lit=false,n=12){this.tube(c,[x,y,z-d/2],[x,y,z+d/2],r,r,n,lit)}
  // Swept planform, XYZ coordinates describe the top face
  plate(c,points,depth){this.loft(c,[points,points.map(([x,y,z])=>[x,y-depth,z])])}
  bake(parent){
    this.data.forEach(({p,c},i)=>{
      if(!p.length)return
      const geo=new T.BufferGeometry()
      geo.setAttribute('position',new T.Float32BufferAttribute(p,3))
      geo.setAttribute('color',new T.Float32BufferAttribute(c,3))
      if(!i)geo.computeVertexNormals()
      geo.computeBoundingSphere()
      const mesh=new T.Mesh(geo,i?lamp:shell)
      mesh.receiveShadow=mesh.castShadow=!i
      parent.add(mesh)
    })
  }
}
const both=(p,fn)=>p.pair(fn)
// Paint is modelled directly on the panel at each LOD, avoiding a decal atlas.
function serial(p,x,z,num,d,level,c){
  const masks=[0x3f,6,0x5b,0x4f,0x66,0x6d,0x7d,7,0x7f,0x6f]
  for(let i=0;i<2;i++){
    const mask=masks[i?num%10:Math.floor(num/10)]
    const seg=(bit,xx,zz,w,h)=>{
      if(!(mask & (1<<bit)))return
      const pt=(a,b)=>{
        const u=x+d*(xx+a+i*.79-.395)
        return [u,level(u),z+d*(zz+b)]
      }
      p.face(c,[pt(-w,-h),pt(w,-h),pt(w,h),pt(-w,h)])
    }
    seg(0,0,-.48,.257,.069);seg(1,.244,-.235,.069,.241)
    seg(2,.244,.235,.069,.241);seg(3,0,.48,.257,.069)
    seg(4,-.244,.235,.069,.241);seg(5,-.244,-.235,.069,.241)
    seg(6,0,0,.257,.069)
  }
}
function airframe(type,hostile){
  const root=new T.Group()
  const p=new Parts(),plume=new Parts(),doors=new Parts(),undercarriage=new Parts()
  const paint=hostile?0x35344a:[bone,0x8996ae,0xd6cbb3][type],trim=hostile?0x932040:[orange,0x137eaa,0xed9f27][type], glow=hostile?red:ice
  const heavy=type===2, scout=type===1, podX=heavy?1.81:scout?1.17:1.51
  // Keel, forward pressure vessel, armour spine and engine bay.
  p.fus(coal,[[-5,1.05,.14,.07],[-2.1,1.27,.66,.45],[.4,1.41,1.06,.64],[3.55,1.46,.89,.63],[4.21,1.44,.51,.31]])
  p.fus(paint,[[-4.89,1.12,.139,.08],[-2.35,1.37,.57,.44],[-.64,1.35,.82,.45],[.5,1.42,.84,.41]])
  p.fus(trim,[[-4.68,1.234,.071,.013],[-2.38,1.816,.157,.015],[-2.1,1.83,.157,.013]])
  p.fus(steel,[[.09,1.63,.83,.42],[1.16,1.77,.92,.67],[3.74,1.64,.68,.41]])
  p.fus(paint,[[.51,2,.53,.19],[1.25,2.18,.64,.37],[3.49,1.98,.43,.23]])
  p.fus(trim,[[1.27,2.56,.12,.01],[3.46,2.224,.075,.012]])
  p.disc(coal,0,1.4,4,.48,.61)
  p.disc(steel,0,1.4,4.32,.438,.065)
  p.disc(rubber,0,1.4,4.36,.38,.04)
  p.disc(glow,0,1.4,4.39,.28,.012,true)
  p.disc(coal,0,1.4,4.41,.226,.021)
  p.disc(steel,0,1.4,4.435,.174,.043)
  p.disc(glow,0,1.4,4.469,.123,.027,true)
  p.box(steel,0,1.924,3.823,1.042,.181,.205,.23)
  p.box(rubber,0,1.932,3.939,.929,.142,.044,.41)
  for(let j=-3;j<4;j++)p.light(j===0?glow:orange,j*.109,1.925,3.981,.071,.051,.023)
  // Hinge at aft rim lifts the pressure canopy. Intentional blue-black glass.
  p.fus(rubber,[[-2.29,1.76,.48,.08],[-1.4,1.78,.72,.11],[.61,1.8,.71,.16]])
  p.box(steel,0,1.83,-.32,.62,.18,.7,.3)
  p.box(coal,0,2,.012,.51,.52,.25,.4)
  p.light(blue,0,1.93,-1.59,.55,.041,.131)
  doors.fus(hostile?0x4c1136:0x16354d,[[-2.81,.025,.47,.052],[-1.62,.31,.622,.359],[-.68,.36,.634,.405],[0,.195,.58,.25]])
  both(doors,()=>{
    doors.tube(steel,[.47,.045,-2.81],[.43,.665,-1.62],.031)
    doors.tube(steel,[.43,.665,-1.62],[.45,.766,-.68],.038)
    doors.tube(trim,[.45,.766,-.68],[.58,.3,0],.046)
    doors.tube(coal,[.611,.17,-1.62],[.455,.68,-1.58],.035)
    doors.tube(paint,[.48,.008,-2.77],[.68,.004,-1.66],.073)
    doors.tube(paint,[.68,.004,-1.66],[.67,.016,0],.073)
    doors.tube(glow,[.47,.56,-1.83],[.46,.7,-1.21],.014,.014,5,true)
  })
  both(p,s=>{
    // Variable-sweep wings with inset plates and tip navigation lamps.
    const wx=hostile?5.18:scout?4.68:heavy?5.45:5
    const leading=hostile?-3.2:scout?1.74:heavy?-.74:.51
    const trailing=hostile?-.76:scout?3.3:heavy?2.56:2.69
    const y=x=>1.59+(x-1)*(hostile?.163:scout?.116:.018)
    const patch=(c,xz,h,d)=>p.plate(c,xz.map(([x,z])=>[x,y(x)+h,z]),d)
    patch(coal,[[.7,-2.47],[wx,leading],[wx,trailing],[1,3.69]],0,.225)
    patch(paint,[[.85,-2.34],[wx-.16,leading+.05],[wx-.16,trailing-.13],[1.26,3.39]],.094,.12)
    patch(trim,[[wx-1.06,leading-.41],[wx-.64,leading-.201],[wx-.64,trailing+.012],[wx-1.06,trailing+.12]],.108,.016)
    patch(steel,[[wx-2.3,trailing-.64],[wx-1.16,trailing-.42],[wx-1.16,trailing+.097],[wx-2.3,trailing+.31]],.111,.021)
    if(!hostile){
      // Slotted flaps, inspection panels, transponder codes and painted dashes.
      const panel=[[wx-1.946,leading+.072],[wx-1.14,leading+.36],[wx-1.14,trailing-.551],[wx-1.946,trailing-.667]]
      patch(steel,panel,.104,.009)
      patch(paint,panel.map(([x,z],i)=>[x+([1,2].includes(i)?-.021:.021),z+(i<2?.024:-.024)]),.109,.009)
      for(let j=0;j<4;j++){
        const x=wx-2.15+j*.184
        patch(coal,[[x,trailing-.53+j*.04],[x+.064,trailing-.515+j*.04],[x+.011,trailing+.028],[x-.056,trailing+.033]],.124,.009)
      }
      if(s===1)serial(p,wx-1.55,(leading+trailing)/2-.08,[7,14,26][type],.449,x=>y(x)+.122,coal)
      else{
        const z=(leading+trailing)/2-.082
        for(let j=0;j<3;j++){
          const a=wx-1.79+j*.212
          patch(coal,[[a,z-.31+j*.066],[a+.118,z-.28+j*.068],[a-.027,z+.323-j*.066],[a-.132,z+.323-j*.066]],.12,.007)
        }
      }
      patch(coal,[[wx-.494,leading+.171],[wx-.234,leading+.256],[wx-.234,trailing-.196],[wx-.494,trailing-.178]],.109,.007)
      patch(ceramic,[[wx-.47,leading+.196],[wx-.25,leading+.277],[wx-.25,trailing-.217],[wx-.47,trailing-.201]],.121,.009)
      for(let i=0;i<4;i++)p.box(silver,wx-.864,y(wx-.864)+.121,leading+.175*i,.386,.017,.041)
    }
    p.tube(coal,[wx,y(wx)-.1,leading-.51],[wx,y(wx)-.1,trailing+.1],.083,.143)
    p.tube(glow,[wx,y(wx)-.1,leading-.52],[wx,y(wx)-.1,leading+.14],.091,.113,8,true)
    // Paired mass drivers outboard of the turbofans.
    const arm=heavy?3.24:2.68
    p.at(arm,y(arm)-.18,scout?.84:0,0,0,0,()=>{
      p.fus(steel,[[-1.86,0,.19,.18],[-.84,0,.315,.275],[1.77,.06,.27,.205],[2.7,.11,.115,.14]])
      p.disc(rubber,0,0,-2.35,.119,1.13)
      p.disc(trim,0,0,-2.63,.151,.115)
      p.disc(glow,0,0,-2.924,.08,.023,true)
      for(let j=0;j<3;j++)p.disc(silver,0,0,-2.25+j*.166,.145,.049)
      p.box(paint,0,.22,.435,.38,.166,1.82,.4)
      p.light(glow,0,.308,.037,.068,.019,.81)
    })
    // Engine nacelles, ringed nozzle and intake.
    p.at(podX,1.55,0,0,0,0,()=>{
      p.fus(coal,[[-1.57,-.111,.39,.412],[.51,.051,.651,.593],[2.9,.11,.651,.611],[4.17,.13,.48,.46]])
      p.fus(paint,[[-1.52,.167,.38,.181],[.45,.314,.615,.38],[2.5,.397,.665,.409],[3.41,.318,.62,.337]])
      p.fus(trim,[[-1.27,.41,.115,.024],[.43,.711,.156,.021],[2.47,.82,.175,.025]])
      p.box(steel,.614,.281,1.34,.08,.311,1.51,.21)
      p.box(rubber,.663,.268,1.34,.031,.187,1.316,.14)
      for(let j=0;j<7;j++){
        p.at(.691,.279,.811+j*.174,-.26,0,0,()=>p.box(silver,0,0,0,.073,.198,.071))
      }
      p.box(steel,0,.735,1.574,.998,.062,.071)
      p.box(coal,0,.757,1.581,.82,.018,.035)
      p.box(steel,0,-.102,-1.58,.78,.738,.052,.44)
      p.box(rubber,0,-.102,-1.61,.65,.58,.022,.49)
      for(let i=0;i<4;i++)p.box(i===1?glow:steel,0,-.29+i*.121,-1.634,.495,.036,.044,0,i===1)
      for(let i=0;i<6;i++)p.box(coal,.32,.76,.83+i*.147,.241,.044,.076)
      p.disc(steel,0,.08,3.87,.65,.531)
      p.disc(trim,0,.08,3.98,.684,.108)
      p.disc(coal,0,.08,4.29,.593,.52)
      p.disc(silver,0,.08,4.52,.606,.12)
      p.disc(rubber,0,.08,4.59,.527,.09)
      p.disc(glow,0,.08,4.651,.463,.05,true)
      p.disc(white,0,.08,4.686,.311,.045,true)
      p.disc(rubber,0,.08,4.699,.292,.034)
      p.disc(hostile?red:blue,0,.08,4.731,.241,.03,true)
      p.disc(white,0,.08,4.754,.163,.024,true)
      for(let n=0;n<12;n++)p.at(0,.08,4.297,0,0,n*Math.PI/6,()=>{
        p.box(steel,0,.603,0,.21,.065,.334)
        p.box(n%2?steel:coal,0,.482,.346,.166,.14,.108,.145)
        p.box(rubber,0,.397,.374,.048,.124,.042)
        p.box(silver,0,.508,.405,.076,.029,.014)
        p.light(glow,0,.481,.402,.041,.014,.013)
      })
    })
    // Inclined stabilisers.
    p.at(podX+.125,2.15,2.69,0,Math.PI/2,0,()=>{
      p.at(0,0,0,-(hostile?.73:scout?.54:.29),0,0,()=>{
        const finHeight=heavy?1.61:1.27
        p.loft(paint,[-.05,.05].map(z=>[[1.46,0,z],[-.26,finHeight,z],[-1.05,finHeight,z],[-1.42,0,z]]))
        for(const z of [-.056,.056]){
          p.face(trim,[[.28,finHeight*.68,z],[-.055,finHeight*.88,z],[-1.08,finHeight*.88,z],[-1.16,finHeight*.68,z]])
          p.face(coal,[[.458,finHeight*.58,z],[.388,finHeight*.62,z],[-1.16,finHeight*.62,z],[-1.19,finHeight*.58,z]])
        }
        p.tube(steel,[-1.06,finHeight,0],[-1.42,0,0],.044)
        p.tube(glow,[-.27,finHeight,0],[-1.05,finHeight,0],.031,.031,5,true)
        p.tube(coal,[1.46,0,0],[-.26,finHeight,0],.054)
      })
    })
    p.tube(steel,[.63,1.407,-2.59],[.71,1.404,-.417],.039,.08)
    p.tube(glow,[.695,1.436,-1.961],[.74,1.46,-.89],.034,.034,6,true)
    // Pressure seals on the nose and high-visibility rescue markings.
    p.tube(steel,[.154,1.131,-4.83],[.526,1.417,-2.481],.018,.033,6)
    p.tube(silver,[.149,1.079,-4.91],[.517,1.266,-2.486],.024,.038,6)
    p.tube(paint,[.45,1.5,-2.881],[.744,1.579,-1.268],.064,.124,7)
    p.tube(trim,[.631,1.548,-1.96],[.665,1.562,-1.768],.119,.128,7)
    p.tube(steel,[.515,1.67,-2.418],[.738,1.781,-1.168],.025,.038,7)
    for(let j=0;j<3;j++)p.box(steel,.271+j*.024,1.626+j*.038,-3.152+j*.156,.134,.014,.054)
    p.disc(coal,.46,1.47,-2.928,.102,.149)
    p.disc(glow,.46,1.47,-3.008,.068,.026,true)
    p.disc(glow,.526,1.262,-2.873,.056,.112,true)
    if(heavy)p.box(trim,3.63,1.509,.984,.44,.731,2.52,.412)
    if(hostile)p.tube(red,[.74,1.367,-3.44],[2.82,1.967,-1.62],.061,.097,6,true)
  })
  for(const [x,z] of [[-podX,1.87],[podX,1.87],[0,-2.08]]){
    undercarriage.tube(steel,[x,.046,z],[x*.91,-.74,z-.205],.119,.139)
    undercarriage.tube(silver,[x,-.041,z+.51],[x*.91,-.71,z-.051],.062)
    undercarriage.box(coal,x*.91,-.817,z-.145,.577,.166,.911,.37)
    undercarriage.box(trim,x*.91,-.667,z-.2,.346,.12,.398,.21)
  }
  for(const x of [-podX,podX]){
    const hue=hostile?red:blue
    plume.tube(hue,[x,1.63,0],[x,1.63,2.52],.531,.064,12,true)
    plume.tube(glow,[x,1.63,0],[x,1.63,2.23],.414,.041,12,true)
    plume.tube(white,[x,1.63,.01],[x,1.63,1.56],.34,.03,12,true)
    plume.tube(white,[x,1.63,.01],[x,1.63,.72],.33,.202,12,true)
  }
  for(const s of [-1,1]){
    p.box(steel,s*.813,1.54,3.63,.369,.706,.337,.41)
    p.box(paint,s*.8,1.53,3.86,.282,.531,.137,.32)
    p.box(rubber,s*.8,1.53,3.938,.212,.376,.057,.11)
    for(let j=0;j<3;j++)p.light(j===0?glow:yellow,s*.8,1.43+.101*j,3.986,.133,.044,.035)
  }
  // Twin launch rails, with a separate articulated rear mount.
  for(const side of [-1,1]){
    const x=side*2.83
    p.box(steel,x,1.07,.48,.49,.31,2.78,.08)
    for(let i=0;i<2;i++){
      const u=x+side*(i-.5)*.3
      p.disc(bone,u,.91,.13,.131,2.81)
      p.tube(trim,[u,.91,-1.28],[u,.91,-1.72],.132,.017,8)
      p.disc(coal,u,.91,1.54,.14,.23)
    }
  }
  const pip=new Parts()
  pip.box(steel,0,0,0,.89,.26,.8,.12)
  pip.box(ceramic,0,.31,0,.72,.51,.63,.13)
  pip.box(coal,0,.33,.3,.59,.23,.09,.041)
  pip.light(ice,0,.34,.353,.42,.057,.013)
  for(const side of [-1,1]){
    pip.disc(coal,side*.47,.18,.47,.112,1.52)
    pip.disc(trim,side*.47,.18,1.25,.128,.33)
    pip.disc(ice,side*.47,.18,1.42,.091,.025,true)
  }
  pip.bake(link(root,'pip',0,2.24,2.33))
  p.bake(root)
  undercarriage.bake(link(root,'struts',0,.9,0))
  doors.bake(link(root,'canopy',0,1.83,.528))
  const jets=link(root,'jets',0,0,4.715)
  plume.bake(jets)
  const flame=jets.children[0], attrs=flame.geometry.attributes, rgba=[]
  for(let i=0;i<attrs.position.count;i++){
    const c=attrs.color,z=attrs.position.getZ(i)
    rgba.push(c.getX(i),c.getY(i),c.getZ(i),z<.1?.307:0)
  }
  flame.geometry.setAttribute('color',new T.Float32BufferAttribute(rgba,4))
  flame.material=exhaust
  return root
}
export function fighter(type=0,enemy=false){
  const root=replica('ship-'+type+'-'+enemy,()=>airframe(type,enemy))
  const canopy=root.getObjectByName('canopy'),gear=root.getObjectByName('struts'),jets=root.getObjectByName('jets')
  const turret=root.getObjectByName('pip')
  root.userData.animate=(time,throttle=0,open=0,landing=1,gunner=false,dir=null)=>{
    turret.visible=gunner
    turret.rotation.set(dir?-Math.atan2(dir.y,Math.hypot(dir.x,dir.z)):0,dir?Math.atan2(dir.x,dir.z):.67*Math.sin(time*1.48),0,'YXZ')
    canopy.rotation.x=open*1.02
    gear.scale.y=.01+.99*landing
    gear.visible=landing>.01
    jets.visible=throttle>.005
    jets.scale.z=(.15+throttle)*(.96+.055*Math.sin(time*42))
  }
  root.userData.animate(0)
  return root
}

function instruments(type){
  const root=new T.Group(),p=new Parts()
  const trim=[orange,0x138fb6,0xebad39][type]
  const ink=0x102331,pale=0x5bacbe
  // Pilot-facing curved hoop, side rails and instrument coaming.
  both(p,s=>{
    const rib=[[.991,-.56,-.909],[.898,-.165,-.982],[.826,.16,-1.014],[.674,.403,-1.015],[.442,.624,-1.033],[.149,.719,-1.035]]
    for(let j=1;j<rib.length;j++){
      const a=rib[j-1],b=rib[j],r=.047-j*.004
      p.tube(coal,a,b,r,r-.004)
      const edge=(pt,dx,dy,dz)=>[pt[0]+dx,pt[1]+dy,pt[2]+dz]
      p.tube(steel,edge(a,.014,.012,r*.59),edge(b,.014,.012,r*.59),r*.51,r*.44)
      p.tube(rubber,edge(a,-r*.51,-.004,r*.72),edge(b,-r*.45,-.004,r*.72),r*.31,r*.28)
      if(j===3||j===4)p.tube(pale,edge(a,.006,.01,r*1.21),edge(b,.006,.01,r*1.21),.002,.002,5,true)
    }
    for(let j=0;j<2;j++){
      const x=.828-j*.153,y=.16+j*.243
      p.disc(steel,x,y,-.981,.036,.018,false,6)
      p.disc(rubber,x,y,-.971,.022,.014,false,6)
      p.disc(j?trim:ice,x,y,-.96,.009,.009,true,6)
    }
    p.tube(coal,[.707,-.38,-.949],[1.039,-.38,-.614],.095,.141)
    p.tube(steel,[.703,-.321,-.932],[1.045,-.318,-.653],.028)
    p.tube(trim,[.732,-.359,-.901],[.935,-.347,-.671],.011,.017)
    p.tube(ice,[.797,-.315,-.926],[.867,-.277,-.957],.006,.006,5,true)
    p.tube(rubber,[.732,-.342,-.992],[.876,-.094,-.991],.025,.019)
    p.tube(silver,[.739,-.342,-.966],[.879,-.094,-.965],.009,.007)
    p.at(.512,-.565,-.963,-.115,-.341,0,()=>{
      p.box(coal,0,-.04,-.044,.54,.429,.187,.27)
      p.box(steel,0,.079,.04,.498,.193,.071,.229)
      p.box(rubber,0,.025,.066,.427,.257,.054,.191)
      p.box(ink,0,.029,.097,.372,.213,.013,.166)
      p.box(coal,0,.166,.05,.454,.04,.121,.35)
      p.light(pale,0,.155,.114,.26,.003,.003)
      // Rangefinder and loadout gauges.
      if(s>0){
        for(let i=0;i<4;i++){
          const y=.081-i*.035
          p.light(i===0?yellow:ice,-.114,y,.107,.06-i*.006,.006,.002)
          for(let n=0;n<11;n++)p.light(n<(10-i*2)?(i===0?yellow:blue):0x235268,-.045+.018*n,y,.108,.012,.017,.003)
        }
        p.light(pale,0,.111,.107,.32,.003,.003)
      }else{
        p.disc(0x123f57,.044,.029,.111,.082,.003,true,24)
        p.disc(ink,.044,.029,.114,.078,.003,true,24)
        p.disc(pale,.044,.029,.117,.052,.003,true,24)
        p.disc(ink,.044,.029,.119,.049,.003,true,24)
        p.light(pale,.044,.029,.121,.179,.002,.004)
        p.light(pale,.044,.029,.121,.002,.175,.004)
        p.light(ice,.044,.029,.126,.017,.017,.003)
        const screen=link(root,'contacts',.044,.029,.13)
        screen.applyMatrix4(p.pose)
        for(let n=0;n<5;n++)p.light(n===1?yellow:pale,-.103,.09-n*.029,.11,.076-n*.008,.007,.003)
      }
      for(let n=0;n<6;n++){
        p.box(steel,-.126+n*.051,.196,.001,.038,.015,.034,.21)
        p.light(n===1||n===4?yellow:ice,-.126+n*.051,.195,.021,.021,.006,.003)
      }
      p.box(trim,.22,.116,.087,.034,.076,.033,.27)
    })
    // Latches and shock isolators flank the centre console.
    p.tube(coal,[.213,-.486,-.98],[.26,-.685,-.78],.046,.061)
    p.tube(steel,[.218,-.468,-.955],[.259,-.684,-.756],.031,.039)
    p.box(steel,.318,.653,-1,.179,.062,.087,.29)
    p.box(coal,.302,.644,-.948,.12,.041,.028,.21)
    for(let j=0;j<3;j++)p.light(j===0?yellow:ice,.284+j*.021,.641,-.932,.01,.009,.003)
    p.tube(coal,[0,.69,-1.019],[.501,.692,-1.039],.064)
    p.tube(steel,[0,.653,-.979],[.49,.654,-.979],.015)
  })
  p.box(coal,0,.687,-.954,.484,.183,.189,.32)
  p.box(rubber,0,.644,-.844,.313,.057,.047,.24)
  p.box(steel,0,.621,-.852,.146,.011,.043,.23)
  p.light(ice,0,.614,-.844,.063,.004,.016)
  p.box(coal,0,-.729,-1.118,2.42,.486,.158,.36)
  p.pose.makeTranslation(0,.046,0)
  p.box(coal,0,-.654,-1.04,.624,.414,.312,.219)
  p.box(steel,0,-.636,-.976,.545,.36,.234,.29)
  p.box(coal,0,-.628,-.978,.491,.341,.283,.231)
  p.box(rubber,0,-.603,-.922,.381,.249,.208,.33)
  p.box(ink,0,-.581,-.817,.332,.184,.014,.21)
  p.box(steel,0,-.457,-.921,.449,.038,.148,.37)
  p.light(ice,0,-.454,-.844,.151,.005,.003)
  for(const side of [-1,1]){
    p.box(rubber,side*.19,-.446,-.893,.034,.054,.073,.31)
    p.light(trim,side*.19,-.439,-.854,.023,.007,.005)
    for(let k=0;k<3;k++)p.box(steel,side*(.163-.026*k),-.433,-.97,.017,.012,.061,.25)
  }
  for(let i=-6;i<=6;i++)p.light(i===0?yellow:pale,i*.0195,-.515,-.807,i===0?.006:.002,i%3===0?.018:.01,.004)
  for(const s of [-1,1]){
    p.light(pale,s*.092,-.539,-.807,.079,.004,.004)
    p.light(ice,s*.092,-.539,-.805,.025,.005,.005)
    p.disc(silver,s*.201,-.535,-.828,.019,.024)
    p.disc(rubber,s*.201,-.535,-.81,.012,.018)
  }
  p.face(ice,[[-.029,-.552,-.805],[0,-.526,-.805],[.029,-.552,-.805],[0,-.546,-.805]],true)
  p.bake(root)
  for(let i=0;i<2;i++){
    const b=new Parts()
    b.light(i===0?ice:yellow,.058,0,0,.116,.009,.006)
    b.bake(link(root,i===0?'speed':'hull',i===0?.026:-.142,-.515,-.803))
  }
  root.traverse(obj=>{if(obj.isMesh)obj.castShadow=obj.receiveShadow=false})
  return root
}
const blip=new T.BoxGeometry(.011,.011,.003)
const lightDot=c=>new T.MeshBasicMaterial({color:c,toneMapped:false})
const dots=[lightDot(ice),lightDot(red),lightDot(yellow)]
export function cockpit(type=0){
  const root=replica('cockpit-'+type,()=>instruments(type))
  const speed=root.getObjectByName('speed'),hull=root.getObjectByName('hull')
  const scope=root.getObjectByName('contacts')
  root.userData.animate=(time,velocity=0,integrity=1,targets=[])=>{
    while(scope.children.length<targets.length)scope.add(new T.Mesh(blip,dots[0]))
    for(let i=0;i<scope.children.length;i++){
      const dot=scope.children[i],target=targets[i]
      dot.visible=!!target
      if(!target)continue
      // The left panel is mirrored by construction.
      dot.position.set(-target.x*.071,-target.y*.071,.001)
      dot.material=dots[target.attack&&Math.sin(time*16)>0?2:target.enemy?1:0]
      dot.scale.setScalar(target.leader?1.45:1)
    }
    speed.scale.x=.02+.98*Math.min(1,Math.max(0,velocity))
    hull.scale.x=Math.max(.005,integrity)
    hull.visible=integrity>.22||Math.sin(time*13)>-.2
  }
  return root
}

// Segmented pressure gloves with wrapped fingertips and layered wrist seals.
function arm(p,wrist,elbow,accent){
  const point=t=>v(wrist).lerp(v(elbow),t).toArray()
  p.tube(rubber,wrist,elbow,.053,.092,10)
  p.tube(coal,point(.27),point(.79),.073,.089,10)
  p.tube(steel,point(.20),point(.26),.069,.072,10)
  p.tube(ceramic,point(.31),point(.72),.076,.092,10)
  p.tube(accent,point(.39),point(.47),.081,.085,10)
  p.tube(coal,point(.49),point(.513),.085,.086,10)
  p.tube(silver,point(.3),point(.325),.079,.079,10)
  p.tube(rubber,point(.26),point(.289),.076,.079,10)
  for(let i=0;i<3;i++)p.tube(steel,point(.04+i*.045),point(.062+i*.045),.059,.059,10)
}
function grip(p,trigger=true){
  p.box(rubber,.019,-.099,.019,.082,.089,.092,.52)
  p.tube(coal,[.044,-.116,.049],[.003,-.071,.045],.035,.034)
  p.tube(coal,[.003,-.071,.045],[-.047,-.062,.013],.028,.026)
  p.tube(steel,[-.047,-.062,.012],[-.051,-.067,-.011],.022,.021)
  for(let i=0;i<4;i++){
    const y=-.061-.021*i, end=trigger&&i===0?-.062:-.027
    p.tube(coal,[.041,y,.003],[.031,y,end],.015,.014)
    p.tube(rubber,[.029,y,end],[-.009,y,end-.011],.013,.012)
    p.tube(coal,[-.009,y,end-.011],[-.034,y,end+.003],.012,.011)
    p.box(steel,.05,y,-.001,.012,.014,.027,.29)
  }
  p.box(steel,.046,-.098,.048,.041,.049,.014,.4)
  p.light(ice,.045,-.091,.055,.024,.004,.003)
}
function blade(root,p){
  const base=[.283,-.184,-.464],pitch=-.92,roll=.247
  const q=new T.Quaternion().setFromEuler(new T.Euler(pitch,0,roll,'ZXY'))
  const bpoint=(x,y,z)=>v([x,y,z]).applyQuaternion(q).add(v(base)).toArray()
  // Vertical grip tipped forward from the pilot's wrist.
  const pose=p.pose
  p.pose=new T.Matrix4().compose(v(base),q,new T.Vector3(1,1,1))
  for(const [a,b,r,c] of [[-.208,-.167,.04,steel],[-.167,.005,.031,rubber],[.005,.064,.038,ceramic],[.064,.094,.042,coal],[.094,.112,.047,orange],[.112,.144,.057,steel],[.145,.157,.048,ice]]){
    p.tube(c,[0,a,0],[0,b,0],r,r,14,c===ice)
  }
  for(let i=0;i<4;i++)p.tube(steel,[0,-.18+i*.011,0],[0,-.176+i*.011,0],.035,.035,10)
  p.light(blue,-.012,.036,.037,.014,.042,.01)
  p.tube(white,[0,.153,0],[0,1.146,0],.032,.023,12,true)
  p.tube(ice,[0,1.144,0],[0,1.164,0],.024,.001,12,true)
  grip(p,false)
  p.pose=pose
  arm(p,bpoint(.042,-.109,.043),[.443,-.433,-.103],orange)
  // Transparent concentric glow is geometry, so depth and orientation survive swings.
  const halo=new Parts()
  halo.pose=new T.Matrix4().compose(v(base),q,new T.Vector3(1,1,1))
  for(const rad of [.036,.042,.05,.061,.075,.087,.11]){
    halo.tube(blue,[0,.16,0],[0,1.17,0],rad,rad*.81,12,true)
  }
  const corona=link(root,'corona')
  halo.bake(corona)
  corona.children[0].material=new T.MeshBasicMaterial({vertexColors:true,blending:T.AdditiveBlending,transparent:true,depthWrite:false,toneMapped:false,opacity:.068,fog:false,side:T.DoubleSide,forceSinglePass:true})
}
function gun(root,p,id){
  const heavy=id===2, sniper=id===3,trim=heavy?0xf9a520:sniper?0x21a589:orange,lit=heavy?yellow:sniper?0x59fcd0:ice
  const main=heavy?steel:sniper?coal:bone
  const width=heavy?.073:.057
  const receiver=[.223,-.156,-.468],pitch=.083,yaw=.137,roll=-.051
  const q=new T.Quaternion().setFromEuler(new T.Euler(pitch,yaw,roll))
  const point=(x,y,z)=>v([x,y,z]).applyQuaternion(q).add(v(receiver)).toArray()
  arm(p,point(.038,-.12,.038),[.368,-.416,-.128],trim)
  p.at(...receiver,pitch,yaw,roll,()=>{
    p.box(coal,0,-.086,.003,.057,.175,.067,.36)
    p.box(steel,0,-.162,.005,.063,.021,.073,.21)
    p.box(rubber,0,-.038,-.063,.047,.057,.023,.28)
    p.box(steel,0,-.069,-.037,.014,.012,.076)
    grip(p)
    // Stacked lower receiver, upper shroud, optic rail and bolt carrier.
    p.fus(coal,[[-.322,.004,width*.68,.038],[-.242,.006,width,.057],[-.055,.008,width,.063],[.075,.001,width*.84,.049],[.093,-.011,width*.72,.035]])
    p.fus(main,[[-.283,.027,width*.914,.034],[-.226,.032,width*1.04,.043],[-.103,.034,width*1.04,.042],[-.061,.028,width,.04]])
    p.fus(trim,[[-.179,.032,width*1.06,.044],[-.154,.032,width*1.06,.044]])
    p.fus(main,[[-.048,.021,width,.045],[.04,.017,width*.984,.043],[.073,.01,width*.832,.042]])
    p.box(rubber,0,.071,-.116,.037,.018,.26,.32)
    for(let j=0;j<10;j++)p.box(steel,0,.082,-.233+j*.018,.043,.006,.011,.16)
    p.box(coal,0,.039,-.282,width*1.69,.065,.051,.41)
    p.box(trim,0,.041,-.29,width*1.81,.069,.013,.39)
    p.light(lit,0,.076,-.299,.013,.009,.008)
    both(p,()=>{
      p.box(steel,width,.016,-.178,.014,.052,.125,.34)
      p.box(coal,width+.008,.016,-.179,.004,.038,.104,.26)
      p.light(lit,width+.011,.019,-.189,.004,.009,.066)
      p.box(rubber,width-.003,-.009,-.015,.014,.038,.11,.26)
      p.box(silver,width+.006,-.006,-.018,.006,.023,.068,.31)
      for(let j=0;j<4;j++)p.box(coal,width+.012,.024,-.114+j*.011,.008,.029,.005)
      for(const z of [-.225,-.092,-.029,.018])p.tube(rubber,[width-.004,.033,z],[width+.008,.033,z],.005,.005,6)
      p.tube(steel,[.033,.051,-.047],[.033,.091,-.021],.009,.009,6)
      p.light(lit,.033,.088,-.016,.008,.009,.008)
    })
    // Backlit ammo cell under the rear sight.
    p.box(steel,0,.016,.077,.081,.069,.019,.38)
    p.box(rubber,0,.016,.09,.072,.056,.01,.31)
    p.box(0x102a39,0,.016,.096,.058,.044,.004,.24)
    for(let i=0;i<5;i++)p.light(i===4?trim:lit,-.02+i*.01,.017,.1,.005,.022,.002)
    p.light(lit,0,.002,.1,.043,.002,.002)
    p.box(coal,0,-.026,.097,.069,.018,.014,.32)
    p.box(trim,0,-.026,.105,.036,.011,.003)
    for(let i=0;i<2;i++){
      const x=i===0?-.047:.047
      p.disc(steel,x,.028,.06,.008,.016,false,6)
      p.disc(rubber,x,.028,.069,.004,.006,false,6)
    }
    p.box(rubber,0,.06,.009,.052,.009,.078,.23)
    p.box(trim,0,.065,.014,.019,.004,.056)
    p.light(lit,0,.068,.026,.012,.002,.017)
    p.box(rubber,-width-.006,.027,-.006,.01,.041,.08,.22)
    p.box(trim,-width-.012,.027,-.006,.005,.023,.06)
    for(let j=0;j<3;j++)p.box(coal,-width-.016,.027,-.026+j*.014,.005,.025,.007)
    p.tube(steel,[-width-.01,-.023,.041],[-width-.01,-.023,-.084],.007)
    p.tube(lit,[-width-.012,-.021,.026],[-width-.012,-.021,-.014],.008,.008,6,true)
    if(sniper){
      p.disc(coal,0,.105,-.126,.039,.356)
      p.disc(ceramic,0,.105,-.24,.053,.115)
      p.disc(trim,0,.105,-.256,.055,.022)
      p.disc(steel,0,.105,-.006,.048,.127)
      p.disc(rubber,0,.105,.059,.042,.015)
      p.disc(lit,0,.105,.069,.035,.006,true)
      p.disc(0x0d414a,0,.105,.073,.032,.005)
      p.disc(0x246a70,-.005,.107,.076,.024,.002)
      p.light(lit,0,.105,.078,.021,.001,.001)
      p.light(lit,0,.105,.078,.001,.021,.001)
      p.tube(steel,[0,.137,-.111],[0,.169,-.111],.03)
      p.box(coal,0,.014,-.445,.073,.092,.294,.29)
      p.disc(steel,0,.019,-.669,.023,.211)
      p.disc(coal,0,.019,-.783,.039,.129)
      p.disc(trim,0,.019,-.747,.04,.013)
      for(let i=0;i<6;i++)p.box(ceramic,0,.06,-.53+i*.031,.083,.009,.02,.24)
    }else if(heavy){
      for(const x of [-.041,.041]){
        p.disc(coal,x,.015,-.376,.042,.213)
        p.disc(silver,x,.015,-.45,.047,.097)
        p.disc(trim,x,.015,-.427,.049,.019)
        for(let i=0;i<3;i++)p.disc(steel,x,.015,-.31-i*.028,.045,.008)
        p.disc(lit,x,.015,-.496,.039,.019,true)
      }
      p.tube(coal,[-.096,-.051,-.118],[.079,-.051,-.118],.076,.076,14)
      p.tube(trim,[-.084,-.051,-.118],[-.071,-.051,-.118],.08,.08,14)
      p.tube(silver,[-.097,-.051,-.118],[-.108,-.051,-.118],.053,.048,14)
    }else{
      p.disc(rubber,0,.016,-.354,.041,.124)
      p.disc(steel,0,.016,-.378,.048,.058)
      p.disc(lit,0,.016,-.334,.044,.014,true)
      p.disc(coal,0,.016,-.418,.042,.035)
    }
    // Off-hand wraps around fore-end. Individual distal plates follow barrel.
    const z=sniper?-.38:heavy?-.322:-.238
    p.box(coal,0,-.058,z,.086,.034,.113,.29)
    p.tube(coal,[-.047,-.071,z],[-.061,-.027,z+.012],.038,.026)
    p.tube(coal,[-.061,-.027,z+.012],[-.057,.007,z-.04],.021,.017)
    p.tube(steel,[-.068,-.022,z+.009],[-.07,-.005,z-.03],.016,.013)
    for(let j=0;j<4;j++){
      const t=z-.036+j*.024
      p.tube(rubber,[-.047,-.079,t],[.036,-.083,t],.016,.013)
      p.tube(coal,[.036,-.083,t],[.046,-.055,t],.013,.011)
    }
  })
  const frontZ=sniper?-.38:heavy?-.322:-.238
  arm(p,point(-.055,-.09,frontZ+.027),[-.255,-.452,-.111],trim)
  p.tube(steel,point(-.083,-.116,frontZ+.067),point(-.102,-.152,frontZ+.122),.066,.073,8)
  const barrel=point(0,.016,sniper?-.855:heavy?-.51:-.44)
  link(root,'muzzle',...barrel)
}
export function weapon(id=0){
  return replica('weapon-'+id,()=>{
    const root=new T.Group(),p=new Parts()
    if(id===1)blade(root,p)
    else if(id===4)launcher(root,p)
    else gun(root,p,id)
    p.bake(root)
    root.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=false})
    return root
  })
}

function infantry(enemy){
  const root=new T.Group()
  const body=link(root,'body',0,1.01,0)
  const p=new Parts()
  const armour=enemy?0x4c4253:ceramic, accent=enemy?0xa52237:orange, eye=enemy?red:ice
  // Flexible waist couplings, breastplate and dorsal power cell.
  p.box(coal,0,.223,.005,.421,.49,.31,.43)
  p.tube(steel,[0,.445,0],[0,.828,0],.171,.127,10)
  for(let j=0;j<3;j++)p.box(j===0?steel:armour,0,.16+j*.091,-.036,.409+j*.027,.072,.303,.47)
  p.box(armour,0,.515,0,.615,.394,.424,.46)
  p.box(rubber,0,.566,-.183,.483,.212,.144,.32)
  p.box(accent,0,.594,-.249,.266,.111,.058,.45)
  p.light(eye,0,.606,-.284,.146,.031,.017)
  p.box(steel,0,.503,.233,.339,.41,.182,.39)
  p.box(rubber,0,.563,.31,.262,.262,.079,.37)
  for(let i=0;i<3;i++)p.light(eye,0,.508+i*.053,.352,.155,.017,.011)
  p.box(steel,0,.051,.003,.511,.135,.351,.36)
  p.box(coal,0,.041,-.178,.178,.114,.049,.22)
  p.box(accent,0,.05,-.208,.125,.052,.015,.21)
  both(p,()=>{
    p.at(.205,.57,-.208,0,.14,-.294,()=>{
      p.box(armour,0,0,0,.222,.241,.126,.36)
      p.box(accent,0,.064,-.055,.204,.052,.043,.29)
      p.light(eye,0,.022,-.073,.11,.013,.014)
    })
    p.box(coal,.233,.006,-.119,.132,.178,.158,.33)
    p.box(armour,.24,.027,-.18,.119,.117,.056,.31)
    p.tube(steel,[.264,.451,.111],[.221,.684,.212],.061,.069)
    p.tube(armour,[.156,.296,.211],[.201,.734,.187],.084,.067)
    p.tube(eye,[.19,.63,.194],[.195,.671,.195],.071,.07,8,true)
  })
  // Throat, articulated jaw, narrowed visor and swept crest.
  p.fus(coal,[[-.242,.876,.093,.117],[-.119,.899,.175,.177],[.078,.921,.177,.165],[.189,.935,.111,.101]])
  p.fus(armour,[[-.241,.974,.098,.061],[-.094,1.014,.181,.094],[.077,1.009,.179,.1],[.204,.953,.106,.057]])
  p.fus(steel,[[-.261,.825,.06,.043],[-.132,.804,.142,.086],[-.055,.861,.149,.079]])
  p.box(rubber,0,.865,-.235,.156,.081,.051,.41)
  both(p,()=>{
    p.at(.082,.916,-.226,.069,-.576,.147,()=>{
      p.box(rubber,0,0,0,.202,.096,.056,.27)
      p.light(eye,0,.006,-.033,.183,.037,.015)
      p.light(white,-.025,.009,-.041,.07,.012,.006)
    })
    p.tube(armour,[.142,.899,-.041],[.204,.912,-.037],.089,.078,8)
    p.tube(accent,[.173,.931,-.112],[.163,1.044,.159],.042,.037)
    p.tube(steel,[.139,.857,-.128],[.096,.779,-.222],.043,.025)
    if(enemy)p.tube(accent,[.136,1,.063],[.253,1.197,.244],.072,.003,6)
    else p.box(bone,.114,1.052,0,.045,.065,.207,.41)
  })
  p.bake(body)
  // Fixed firing stance with independent upper-body recoil.
  const arms=link(body,'arms',0,.576,0)
  const a=new Parts()
  for(const s of [-1,1]){
    const elbow=[s*.414,-.337,-.183]
    const palm=s===1?[.169,-.145,-.444]:[.09,-.133,-.746]
    a.tube(rubber,[s*.303,.024,0],elbow,.115,.098)
    a.tube(armour,[s*.348,-.106,-.067],[s*.394,-.264,-.136],.126,.101)
    a.box(armour,s*.354,.008,-.015,.264,.283,.345,.47)
    a.box(accent,s*.354,.071,-.024,.272,.078,.353,.34)
    a.light(eye,s*.367,.019,-.196,.134,.023,.015)
    a.tube(coal,elbow,palm,.112,.073)
    const at=t=>v(elbow).lerp(v(palm),t).toArray()
    a.tube(armour,at(.141),at(.721),.131,.111)
    a.tube(steel,at(.65),at(.75),.116,.114)
    a.tube(accent,at(.32),at(.42),.126,.125)
    a.box(rubber,...palm,.165,.151,.161,.42)
  }

  // Compact coil rifle.
  a.box(coal,.169,-.044,-.484,.144,.166,.623,.26)
  a.box(armour,.169,-.023,-.593,.179,.143,.293,.32)
  a.box(coal,.169,.066,-.471,.071,.067,.223,.44)
  a.disc(steel,.169,-.014,-.85,.076,.274)
  a.disc(rubber,.169,-.014,-.971,.086,.125)
  a.disc(eye,.169,-.014,-1.041,.052,.018,true)
  a.disc(eye,.169,.066,-.586,.026,.014,true)
  for(let j=0;j<3;j++)a.disc(accent,.169,-.014,-.771-j*.04,.083,.018)
  a.bake(arms)
  const flash=new Parts()
  flash.tube(yellow,[0,0,0],[0,0,-.27],.097,.011,8,true)
  flash.bake(link(arms,'flash',.169,-.014,-1.054))
  for(const s of [-1,1]){
    const leg=link(root,'hip'+s,s*.163,1.021,0)
    const lower=link(leg,'knee'+s,s*.023,-.483,0)
    const ankle=link(lower,'ankle'+s,0,-.407,0)
    const l=new Parts(),k=new Parts(),foot=new Parts()
    l.tube(rubber,[0,0,0],[s*.023,-.483,-.023],.122,.106)
    l.tube(armour,[0,-.115,0],[s*.018,-.394,-.022],.144,.125)
    l.box(steel,s*.061,-.246,-.027,.181,.271,.243,.31)
    l.box(accent,s*.076,-.213,-.031,.18,.043,.25,.27)
    l.box(coal,0,-.481,-.018,.211,.188,.222,.43)
    l.bake(leg)
    k.box(armour,0,-.021,-.107,.221,.21,.138,.38)
    k.box(steel,0,-.009,-.175,.141,.114,.035,.35)
    k.tube(steel,[0,-.049,.006],[0,-.439,.024],.109,.083)
    k.tube(armour,[0,-.146,.011],[0,-.333,.023],.124,.101)
    k.bake(lower)
    foot.box(coal,0,-.04,-.036,.226,.178,.352,.31)
    foot.box(armour,0,-.027,-.145,.231,.11,.17,.27)
    foot.box(rubber,0,-.096,-.053,.237,.065,.369,.24)
    foot.bake(ankle)
  }
  return root
}
export function guard(enemy=true){
  const root=replica('guard-'+enemy,()=>infantry(enemy))
  const body=root.getObjectByName('body'),arms=root.getObjectByName('arms'),flash=root.getObjectByName('flash')
  const legs=[-1,1].map(s=>[root.getObjectByName('hip'+s),root.getObjectByName('knee'+s),root.getObjectByName('ankle'+s)])
  root.userData.animate=(time,walk=0,fire=0)=>{
    const step=time*9
    const bounce=walk*(-.047+.038*Math.cos(step*2))
    body.position.y=.981+.01*Math.sin(time*2.56)+bounce
    body.rotation.x=-.044-walk*.114+fire*.041
    body.rotation.y=walk*.092*Math.sin(step)
    body.rotation.z=walk*.037*Math.cos(step)
    arms.rotation.x=fire*.113+.012*Math.sin(time*2.82)+walk*.038*Math.cos(step)
    arms.position.z=fire*.087
    flash.visible=fire>.66
    flash.scale.setScalar(.58+fire*.73)
    for(let i=0;i<2;i++){
      const [hip,knee,ankle]=legs[i]
      const beat=step+i*Math.PI
      // Two-link inverse kinematics. The planted sole stays level as the
      // pelvis bobs; the returning boot lifts through the swing phase.
      hip.position.y=.997+bounce
      const lift=Math.max(0,Math.cos(beat))**2*walk
      const z=.345*Math.sin(beat)*walk+(i?-.092:.092)*(1-walk)
      const y=hip.position.y-.129-.206*lift
      const thigh=.483,shin=.407
      const cosine=(y*y+z*z-thigh*thigh-shin*shin)/(2*thigh*shin)
      knee.rotation.x=-Math.acos(Math.max(-1,Math.min(1,cosine)))
      hip.rotation.x=Math.atan2(z,y)-Math.atan2(shin*Math.sin(knee.rotation.x),thigh+shin*Math.cos(knee.rotation.x))
      ankle.rotation.x=-hip.rotation.x-knee.rotation.x-.29*lift
    }
  }
  root.userData.animate(0)
  return root
}
export {Parts,link,replica}

// Offset breech and three independent tubes so the sight line remains clear.
function launcher(root,p){
 const q=new T.Quaternion().setFromEuler(new T.Euler(.126,.166,-.077))
 const origin=[.235,-.169,-.51],point=(x,y,z)=>v([x,y,z]).applyQuaternion(q).add(v(origin)).toArray()
 const armor=0xbe461e,amber=0xffaa4b
 arm(p,point(.014,-.144,.038),[.41,-.46,-.137],orange)
 arm(p,point(-.078,-.136,-.254),[-.25,-.48,-.17],orange)
 p.at(...origin,.126,.166,-.077,()=>{
  p.box(coal,0,-.133,.011,.065,.197,.082,.36)
  p.box(steel,0,-.096,-.089,.125,.046,.293,.33)
  p.box(coal,0,-.127,-.245,.097,.067,.12,.23)
  for(let i=0;i<4;i++)p.tube(rubber,[-.061,-.135,-.294+i*.025],[.036,-.136,-.294+i*.025],.019,.016)
  p.tube(steel,[-.074,-.132,-.197],[-.104,-.031,-.265],.031,.021)
  for(const [x,y] of [[-.055,.028],[.055,.028],[0,-.049]]){
   p.disc(coal,x,y,-.244,.056,.765,false,12)
   p.disc(steel,x,y,-.51,.057,.191)
   p.disc(orange,x,y,-.539,.059,.027)
   p.disc(rubber,x,y,.131,.054,.039)
   p.disc(silver,x,y,.15,.043,.008)
   p.disc(coal,x,y,.157,.039,.009)
   p.disc(amber,x,y,.163,.022,.007,true)
   p.disc(coal,x,y,.169,.013,.006)
  }
  for(const z of [-.38,-.15,.068]){
   p.box(coal,0,0,z,.242,.237,.109,.43)
   p.box(z===-.15?bone:armor,0,0,z,.246,.242,.081,.43)
   p.box(coal,0,.126,z,.101,.016,.076,.28)
   for(let i=0;i<4;i++)p.box(silver,0,.138,z-.031+i*.019,.1,.012,.009,.2)
  }
  p.box(rubber,0,.112,-.205,.068,.026,.379,.22)
  for(const side of [-1,1]){
   p.box(steel,side*.113,.002,-.203,.018,.091,.514,.27)
   for(let j=0;j<14;j++)p.box(rubber,side*.123,.014,-.39+.027*j,.011,.059,.012,.22)
   p.box(bone,side*.125,-.011,-.068,.025,.111,.147,.34)
   p.light(amber,side*.14,.01,-.064,.003,.008,.065)
  }
  p.box(coal,0,0,.104,.231,.217,.025,.43)
  p.box(steel,0,.11,.04,.071,.042,.14,.29)
  p.disc(rubber,0,.151,-.014,.047,.146)
  p.disc(steel,0,.151,.059,.05,.023)
  p.disc(0x13394b,0,.151,.074,.04,.012)
  p.disc(ice,0,.151,.082,.014,.005,true)
  p.light(ice,-.091,-.052,.12,.018,.007,.014)
 })
 link(root,'muzzle',...point(-.045,.012,-.62))
}
