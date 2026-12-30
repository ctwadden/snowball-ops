import {T,group,batch,box,edge,bar,cyl,orb,equipment} from './gear.js'
const ink=0x1c2a35, rubber=0x0e171e, web=0x475964,steel=0x677379
// Elliptical sections around a centreline. Wrinkles follow the garment, not world coordinates.
function shell(parent,c,sections,n=24,rough=.02){
 const pos=[],tri=[]
 sections.forEach(([y,w,d,x=0,z=0],i)=>{
  for(let j=0;j<n;j++){
   const a=j/n*Math.PI*2,f=1+rough*(Math.sin(7*a+2*i)+.4*Math.cos(13*a-i))
   pos.push(x+w*Math.cos(a)*f,y+rough*w*Math.sin(5*a+i),z+d*Math.sin(a)*f)
   if(i){let u=i*n+j,v=i*n+(j+1)%n;tri.push(u-n,u,v,v,v-n,u-n)}
  }
 })
 const mesh=new T.BufferGeometry()
 mesh.setAttribute('position',new T.Float32BufferAttribute(pos,3));mesh.setIndex(tri);mesh.computeVertexNormals()
 parent.add(new T.Mesh(mesh,new T.MeshLambertMaterial({color:c})))
}

// A shared metre-scale rig for both Whiteout simulations. The shader uses the
// undeformed coordinates of each panel so the fabric moves with the limbs.
const V=T.Vector3, PI=Math.PI, clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x))
const snow=0xd4dcdc,slate=0x33434b,strap=0x5d6869,trim=0x97a4a0,visor=0xff00d4
function textile(){
 const n=256,data=new Uint8Array(n*n*4)
 let seed=51
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const fields=[4,8,16,32,64].map(s=>{
  const a=Float32Array.from({length:s*s},random)
  return (x,y)=>{
   const u=x*s/n,v=y*s/n,i=u|0,j=v|0,r=u-i,t=v-j
   const f=(x,y)=>a[(x%s)+(y%s)*s]
   return (1-t)*((1-r)*f(i,j)+r*f(i+1,j))+t*((1-r)*f(i,j+1)+r*f(i+1,j+1))
  }
 })
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4,u=x&~1,v=y&~1
  const value=fields.reduce((sum,f,k)=>sum+[.28,.29,.23,.13,.07][k]*f(u,v),0)
  data[i]=value<.359?47:value<.46?125:value<.538?198:246
  data[i+1]=135+60*Math.sin(x*PI/2)*Math.cos(y*PI/2)+random()*54
  data[i+2]=255*random();data[i+3]=255
 }
 const t=new T.DataTexture(data,n,n)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter;t.generateMipmaps=true;t.needsUpdate=true
 return t
}
function weave(tex,friend){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.79,metalness:.08})
 mat.userData.operator=true
 mat.customProgramCacheKey=()=>friend?'arctic25':'basalt25'
 mat.onBeforeCompile=shader=>{
  shader.uniforms.weave={value:tex}
  shader.vertexShader='varying vec3 suitPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsuitPos=position;')
  shader.fragmentShader='uniform sampler2D weave; varying vec3 suitPos;\n'+shader.fragmentShader
  .replace('#include <color_fragment>',`#include <color_fragment>
   vec2 st=vec2(suitPos.x+.68*suitPos.z,suitPos.y-.37*suitPos.z);
   vec3 cloth=texture2D(weave,st*1.57).rgb;
   float fabric=step(.56,diffuseColor.r)*step(.59,diffuseColor.g)*step(.59,diffuseColor.b);
   float lens=step(.96,diffuseColor.r)*(1.-step(.02,diffuseColor.g))*step(.5,diffuseColor.b);
   vec3 panel=mix(${friend?'vec3(.026,.046,.074),vec3(.81,.87,.91)':'vec3(.026,.026,.031),vec3(.43,.41,.36)'},cloth.r*cloth.r);
   diffuseColor.rgb=mix(diffuseColor.rgb,panel,fabric);
   diffuseColor.rgb*=.83+.28*cloth.g+.085*(cloth.b-.5);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.088,.11),lens);`)
  .replace('#include <opaque_fragment>',`
   float rim=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
   vec3 reflection=reflect(-normalize(vViewPosition),normal);
   float sky=smoothstep(-.11,.13,reflection.y+sin(reflection.x*11.)*.038);
   vec3 glass=mix(vec3(.014,.027,.039),${friend?'vec3(.07,.46,.77)':'vec3(.94,.33,.037)'},sky);
   glass+=vec3(.75,.9,1.)*pow(max(0.,dot(reflection,normalize(vec3(-.42,.32,1.)))),32.);
   outgoingLight=mix(outgoingLight,glass*.88+pow(rim,3.)*.77,lens);
   outgoingLight+=pow(rim,3.)*vec3(.065,.107,.15);
   #include <opaque_fragment>`)
 }
 return mat
}
function build(friend,tex){
 const tape=friend?0x2ed3df:0xf57e34
 const mat=weave(tex,friend)
 const pieces={}
 function part(id,paint){
  const g=new T.Group();paint(g)
  const m=batch(g);m.material.dispose();m.material=mat;m.name=id
  m.castShadow=false;m.receiveShadow=true
  pieces[id]=m
 }
 part('jacket',p=>{
  shell(p,snow,[[-.095,.108,.109],[-.07,.206,.155],[.02,.219,.148],[.076,.195,.14],[.12,.21,.164],[.17,.198,.15],[.29,.209,.16],[.39,.258,.149],[.465,.258,.132],[.504,.168,.12],[.54,.118,.096]],32,.048)
  shell(p,slate,[[.045,.205,.155],[.09,.226,.169],[.11,.218,.159],[.23,.222,.176],[.36,.236,.166],[.398,.209,.156],[.466,.168,.122]],26,.017)
  shell(p,snow,[[.431,.146,.154],[.459,.202,.164],[.486,.185,.163],[.5,.212,.162],[.525,.194,.164],[.568,.182,.15],[.581,.139,.131],[.596,.113,.111]],28,.068)
  shell(p,ink,[[.505,.158,.129],[.539,.165,.151],[.56,.154,.149],[.579,.171,.146],[.61,.132,.129],[.65,.106,.11]],22,.04)
  edge(p,ink,0,.284,-.16,.35,.28,.081)
  for(let i=0;i<5;i++)box(p,strap,0,.231+i*.041,-.203,.316,.019,.008)
  edge(p,rubber,0,.363,-.216,.189,.064,.017)
  for(let i=0;i<4;i++)box(p,trim,(i-1.5)*.035,.362,-.226,.013,.039,.006,0,0,-.33)
  for(const s of [-1,1]){
   bar(p,strap,[s*.136,.475,.115],[s*.145,.3,-.178],.065)
   bar(p,ink,[s*.154,.319,-.195],[s*.156,.473,-.109],.058)
   edge(p,rubber,s*.154,.344,-.184,.075,.066,.033)
   box(p,trim,s*.154,.346,-.202,.05,.012,.007)
   edge(p,ink,s*.207,.028,.016,.099,.147,.179)
   box(p,strap,s*.25,.038,.018,.018,.034,.169)
   edge(p,strap,s*.183,.245,.216,.1,.247,.182)
   for(let j=0;j<3;j++)box(p,ink,s*.234,.17+j*.065,.215,.012,.026,.15)
  }
  for(let i=-1;i<=1;i++){
   edge(p,web,i*.114,.151,-.193,.106,.185,.092)
   edge(p,ink,i*.114,.207,-.233,.099,.06,.034)
   box(p,rubber,i*.114,.151,-.243,.031,.153,.018)
   box(p,steel,i*.114,.152,-.254,.038,.034,.012)
  }
  // Zip panels, webbing, rolled shelter, radio and climbing cord.
  edge(p,rubber,0,.234,.191,.375,.496,.167)
  edge(p,strap,0,.249,.259,.352,.473,.155)
  edge(p,ink,0,.246,.31,.326,.436,.075)
  edge(p,web,0,.16,.35,.294,.211,.092)
  for(let i=0;i<3;i++)box(p,rubber,0,.11+i*.05,.401,.265,.022,.009)
  edge(p,slate,0,.35,.345,.295,.135,.062)
  box(p,tape,0,.353,.378,.215,.022,.008)
  cyl(p,snow,0,.482,.237,.072,.439,.072,0,0,PI/2)
  for(const s of [-1,1]){
   cyl(p,rubber,s*.135,.482,.237,.075,.037,.075,0,0,PI/2)
   box(p,ink,s*.111,.235,.39,.021,.371,.025)
   edge(p,steel,s*.11,.243,.41,.043,.059,.012)
   box(p,rubber,s*.11,.243,.419,.029,.029,.009)
  }
  edge(p,rubber,-.204,.32,.216,.084,.214,.117)
  bar(p,ink,[-.203,.393,.22],[-.228,.893,.253],.009)
  cyl(p,rubber,-.211,.451,.225,.015,.127,.015)
  for(let i=0;i<3;i++)cyl(p,i===1?tape:steel,-.222,.33+i*.026,.28,.013,.013,.013,PI/2)
 })
 part('helmet',p=>{
  shell(p,rubber,[[-.071,.043,.068],[0,.102,.128,0,-.031],[.054,.116,.155,0,-.021],[.152,.132,.152],[.23,.099,.113],[.255,.012,.014]],28)
  shell(p,snow,[[.133,.139,.172],[.145,.151,.187],[.181,.156,.19],[.225,.145,.171],[.268,.126,.146],[.296,.091,.115],[.314,.038,.052],[.317,.001,.001]],32,.01)
  shell(p,ink,[[.122,.141,.173],[.135,.151,.187],[.155,.154,.19]],32,.003)
  edge(p,ink,0,.205,-.184,.083,.101,.036,-.32)
  edge(p,steel,0,.204,-.201,.055,.058,.024,-.32)
  box(p,rubber,0,.202,-.219,.034,.037,.01,-.32)
  edge(p,ink,0,.193,.182,.177,.09,.043,.19)
  box(p,tape,0,.195,.205,.128,.018,.009,.19)
  edge(p,slate,0,.003,-.152,.141,.09,.068)
  for(const s of [-1,1]){
   edge(p,rubber,s*.144,.089,.01,.06,.142,.119)
   edge(p,strap,s*.173,.088,.014,.032,.101,.084)
   edge(p,rubber,s*.15,.187,0,.026,.047,.181)
   for(let i=0;i<4;i++)box(p,steel,s*.165,.185,-.063+i*.042,.007,.025,.016)
   edge(p,ink,s*.068,.098,-.155,.159,.124,.085,0,s*.35)
   orb(p,visor,s*.066,.098,-.181,.08,.048,.037,.07,s*.35,0)
   for(let i=0;i<4;i++)bar(p,rubber,[0,-.019+.015*i,-.191],[s*.056,-.028+.015*i,-.187],.006)
   bar(p,strap,[s*.142,.049,-.021],[s*.065,-.026,-.151],.014)
  }
  bar(p,rubber,[-.171,.063,0],[-.155,-.018,-.162],.009)
  bar(p,ink,[-.155,-.018,-.162],[-.077,.002,-.204],.01)
  edge(p,rubber,-.079,.002,-.201,.056,.024,.028)
 })
 // Bones point down in the bind pose. The trouser and sleeve cross sections
 // tuck through neighbouring joints so flexion doesn't open a seam.
 for(const s of [-1,1]){
  part('arm'+s,p=>{
   shell(p,snow,[[-.368,.019,.015],[-.332,.075,.074],[-.29,.099,.094],[-.257,.085,.089],[-.221,.094,.098],[-.177,.087,.094],[-.142,.105,.108],[-.074,.112,.118],[0,.107,.109],[.056,.081,.078],[.083,.004,.004]],18,.065)
   edge(p,web,s*.091,-.094,0,.046,.166,.157)
   box(p,ink,s*.115,-.094,0,.012,.112,.137)
   for(let n=0;n<2;n++)box(p,tape,s*.123,-.087+n*.031,0,.009,.017,.113)
   cyl(p,ink,0,-.219,0,.097,.034,.1)
  })
  part('sleeve'+s,p=>{
   shell(p,snow,[[-.308,.04,.046],[-.262,.071,.069],[-.23,.066,.07],[-.205,.081,.082],[-.158,.071,.071],[-.14,.085,.084],[-.083,.09,.083],[-.04,.079,.078],[0,.084,.088],[.049,.063,.062],[.075,.006,.004]],18,.061)
   cyl(p,ink,0,-.258,0,.074,.067,.074)
   cyl(p,steel,0,-.242,0,.076,.014,.076)
   edge(p,rubber,0,-.334,0,.105,.142,.129)
   for(let i=0;i<4;i++)edge(p,slate,0,-.381+i*.028,-.048,.113,.026,.049)
   orb(p,ink,-s*.052,-.332,.032,.03,.059,.027)
  })
  part('thigh'+s,p=>{
   shell(p,snow,[[-.451,.042,.068],[-.407,.087,.085],[-.367,.095,.092],[-.331,.094,.111],[-.308,.086,.094],[-.27,.107,.119],[-.239,.102,.106],[-.19,.123,.128],[-.069,.116,.137],[.018,.108,.114],[.074,.083,.091],[.09,.01,.01]],20,.054)
   edge(p,web,s*.094,-.192,.013,.068,.156,.187)
   box(p,slate,s*.126,-.155,.016,.023,.059,.193)
   cyl(p,slate,0,-.294,0,.104,.036,.114)
   edge(p,ink,0,-.39,-.087,.151,.152,.069,-.15)
   edge(p,strap,0,-.386,-.119,.103,.097,.032,-.15)
  })
  part('calf'+s,p=>{
   shell(p,snow,[[-.341,.064,.069],[-.281,.073,.07],[-.204,.085,.085],[-.171,.096,.091],[-.145,.081,.076],[-.092,.098,.09],[-.048,.085,.089],[.008,.084,.082],[.063,.039,.045]],18,.05)
   cyl(p,ink,0,-.293,0,.088,.144,.091)
   cyl(p,web,0,-.227,0,.092,.038,.094)
   for(let i=0;i<4;i++)box(p,steel,0,-.264-i*.024,-.088,.104,.008,.012,0,0,i%2?.13:-.13)
  })
 }
 part('boot',p=>{
  edge(p,ink,0,.008,-.046,.172,.147,.27)
  edge(p,rubber,0,-.042,-.059,.177,.087,.322)
  box(p,web,0,-.059,-.06,.18,.013,.317)
  for(let i=0;i<7;i++)box(p,rubber,0,-.094,.07-i*.044,.169,.017,.032)
 })
 part('medic',p=>{
  edge(p,0x267067,0,.154,.411,.178,.159,.018)
  for(let i=0;i<2;i++)box(p,0xe5f1e3,0,.154,.424,i?.106:.037,i?.037:.106,.008)
 })
 return pieces
}

function kit(){
 const make=fn=>{const p=new T.Group();fn(p);const m=batch(p);m.castShadow=false;m.material.userData.operator=true;return m}
 const axis=(p,c,y,z,r,l)=>cyl(p,c,0,y,z,r,l,r,PI/2)
 const rifle=make(p=>{
  edge(p,ink,0,0,.06,.084,.119,.45)
  edge(p,slate,0,.01,-.24,.082,.106,.287)
  edge(p,rubber,0,-.071,-.007,.057,.158,.08,.25)
  edge(p,web,0,0,.244,.081,.133,.078)
  for(let j=0;j<15;j++)box(p,steel,0,.073,.138-.031*j,.073,.014,.018)
  for(let s of [-1,1]){
   for(let j=0;j<6;j++)box(p,rubber,s*.042,.021,-.348+j*.04,.005,.028,.02)
   box(p,strap,.044*s,.007,.025,.012,.047,.097)
  }
  axis(p,rubber,0,-.474,.022,.227);axis(p,steel,0,-.566,.033,.081)
  edge(p,ink,0,.113,.026,.062,.068,.095)
  axis(p,rubber,.137,.027,.045,.106)
  axis(p,0x4088a4,.137,.082,.034,.01)
 })
 const mag=make(p=>{edge(p,ink,0,0,0,.074,.185,.093,-.13);for(let j=0;j<4;j++)box(p,strap,0,-.079+j*.033,j*.005,.077,.007,.095,-.13)})
 const scope=make(p=>{
  axis(p,rubber,.144,.01,.044,.322)
  for(let i of [-1,1]){
   axis(p,ink,.144,.159*i,.062,.079)
   axis(p,0x28566d,.144,.2*i,.048,.004)
   axis(p,strap,.144,.09*i,.053,.019)
  }
  cyl(p,steel,0,.201,.035,.032,.047,.032);axis(p,rubber,0,-.703,.037,.26)
 })
 const tube=make(p=>{
  axis(p,web,.049,-.191,.089,1.09)
  for(const z of [.27,.33,-.22,-.6,-.714])axis(p,rubber,.049,z,.101,.026)
  axis(p,rubber,.049,-.742,.072,.021);box(p,slate,0,-.083,0,.041,.138,.067)
 })
 const blade=make(p=>{edge(p,ink,0,0,0,.042,.043,.174);edge(p,steel,0,0,-.176,.012,.04,.194);box(p,rubber,0,0,-.08,.047,.088,.015)})
 return {rifle,mag,scope,tube,blade}
}
const down=new V(0,-1,0)
// Analytic two-link reach with a pole vector. Feet keep their sole orientation
// while knees flex, and support hands target the actual moving magazine.
const ray=new V(),pole=new V(),bend=new V()
function reach(a,b,start,end,poleX,poleY,poleZ,l1,l2){
 ray.subVectors(end,start)
 const d=clamp(ray.length(),Math.abs(l1-l2)+.001,l1+l2-.0001)
 ray.normalize();const mid=(d*d+l1*l1-l2*l2)/(2*d)
 pole.set(poleX,poleY,poleZ);pole.addScaledVector(ray,-ray.dot(pole)).normalize()
 bend.copy(start).addScaledVector(ray,mid).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-mid*mid)))
 a.position.copy(start);a.quaternion.setFromUnitVectors(down,pole.subVectors(bend,start).normalize())
 b.position.copy(bend);b.quaternion.setFromUnitVectors(down,pole.subVectors(end,bend).normalize())
}
function rig(parts,gear,friend,role){
 const root=new T.Group(),near=group(root),hip=group(near),upper=group(hip),hands=group(upper)
 const put=(node,k)=>{const m=parts[k].clone();node.add(m);return m}
 put(upper,'jacket')
 const head=put(upper,'helmet')
 if(role===0)put(upper,'medic')
 const arms=[-1,1].map(s=>({s,arm:put(upper,'arm'+s),sleeve:put(upper,'sleeve'+s),leg:put(hip,'thigh'+s),shin:put(hip,'calf'+s),foot:put(hip,'boot')}))
 const gun={}
 for(const k of Object.keys(gear)){gun[k]=gear[k].clone();gun[k].name=k;hands.add(gun[k])}
 const far=put(root,'distant')
 const start=new V(),end=new V()
 let old,phase=0,effort=0,side=0,forward=1,kneeling=0,load=0,landing=0,prevAir=false
 root.pose=(p,close,t,opt={})=>{
  const delta=old?clamp(t-old.t,0,.1):.017
  const yaw=opt.yaw??p.yaw??0,walk=p.walk||0
  const dx=p.x-(old?.x??p.x),dz=p.z-(old?.z??p.z),travel=Math.hypot(dx,dz)
  const drop=!!(p.drop||opt.drop),air=drop||!!p.leap||Math.abs(p.vy||0)>1.2
  if(prevAir&&!air)landing=1
  prevAir=air;landing=Math.max(0,landing-delta*4)
  const climb=p.climb,ride=(p.ride??-1)>=0,dead=!!p.dead,low=!!(p.low||p.down||p.healing||p.mounted)
  const death=dead?clamp((opt.age??(t-(p.fell??t)))/.87):0
  const prone=dead?0:p.prone?1:p.down?.82:0
  const deep=opt.classic&&!ride&&!dead&&!prone&&!p.mounted?1:0
  upper.visible=!opt.legsOnly
  if(old&&delta>0&&travel>.001&&travel<3){
   side=(Math.cos(yaw)*dx+Math.sin(yaw)*dz)/travel
   forward=(Math.sin(yaw)*dx-Math.cos(yaw)*dz)/travel
  }
  let pace=opt.pace??(old&&delta?Math.min(1,Math.abs(walk-old.walk)/delta/7):0)
  if(!delta&&old)pace=effort
  const rate=1-Math.exp(-delta*14)
  effort+=((ride||air||dead||climb?0:pace)-effort)*rate
  kneeling+=(Number(low)-kneeling)*(old?rate:1)
  phase+=Math.min(.95,Math.abs(walk-(old?.walk??walk)))*(opt.classic?.92:1.09)
  old??={};old.x=p.x;old.z=p.z;old.walk=walk;old.t=t
  root.position.set(p.x,p.y+(opt.altitude||0),p.z)
  root.rotation.set(0,-yaw,0,'YXZ')
  near.visible=close;far.visible=!close
  if(!close){
   far.scale.y=dead||p.down?.19:low?(deep?.54:.68):1
   far.rotation.x=prone?-1.48:0
   far.position.set(0,.28*prone,1.43*prone)
   return
  }
  const run=effort*(1-kneeling*.48)*(1-prone),step=Math.sin(phase)*run
  const cycle=climb?Math.sin((climb.elapsed??t)*10):0
  const recoil=clamp((p.shot||0)/.127),hit=Math.sin(PI*clamp((p.hit||0)/.28))
  const fall=clamp((death-.21)/.71),tilt=fall*fall*(3-2*fall)
  const fold=clamp(death*2.65)*(1-tilt),sign=(p.i||0)%2?-1:1
  const crouch=dead?fold:kneeling
  const h=ride?.52:prone?.272:dead?.877-.39*fold-.651*tilt:.882-(.376+.158*deep)*crouch-.1*landing-.045*run-.049*Math.abs(step)+.006*Math.sin(t*3)
  hip.position.set(.029*step,h,ride?.07:prone?.63*prone:(.087+.234*deep)*crouch)
  hip.rotation.set(-PI*.5*prone+1.51*tilt,0,sign*.27*tilt,'YXZ')
  upper.rotation.set(-.078-.145*run-(.53+.203*deep)*crouch+.135*hit+.063*recoil+.19*prone-.226*fold+(p.pitch||0)*.38,
    .087*step+sign*.1*hit,-.54*(p.lean||0)+.045*step-.12*side*run+.14*hit,'YXZ')
  head.position.set(.015,.597,-.03-.054*run)
  head.rotation.set(-upper.rotation.x*.66+(p.pitch||0)*.59+prone*1.14+.012*Math.sin(2*t),-.73*upper.rotation.y+.024*Math.sin(1.69*t),.12*hit)
  const kind=opt.kind??p.gun??0,sniper=kind===1||kind===8,launcher=kind===5,knife=!!p.knife
  if(!p.reload)load=0
  else load=Math.max(load,opt.duration||p.reload)
  const progress=p.reload?clamp(1-p.reload/load):0
  const swing=Math.sin(PI*progress),pull=Math.sin(PI*clamp((progress-.18)/.59))
  const holster=!!(climb||drop||p.healing)
  hands.visible=!holster
  gun.rifle.visible=gun.mag.visible=!launcher&&!knife;gun.blade.visible=knife;gun.tube.visible=launcher&&!knife;gun.scope.visible=sniper&&!knife
  gun.mag.position.set(.016*pull,-.114-.168*pull,-.073-.061*pull)
  gun.mag.rotation.x=-pull*.44
  const aim=p.aim?1:0
  hands.position.set(.147-.038*aim-.026*swing,.491+.05*aim-.056*run-.045*swing+.009*Math.cos(phase*2)*run,-.34+.049*recoil+.06*swing)
  hands.rotation.set(.088+.11*run+.28*crouch+.09*recoil+.54*(p.pitch||0)-.3*run*(1-aim)-.23*swing,
    .14+.23*run*(1-aim)+.37*swing,-.74*swing+.041*step,'YXZ')
  // Counter-rotate the weapon when the player's chest goes horizontal.
  if(prone){
   hands.position.set(.14,.79-.046*recoil,-.034+.04*swing)
   hands.rotation.x+=(PI*.5-.19)*prone
  }else if(knife){
   const strike=Math.sin(PI*clamp((p.swing||0)/.39))
   hands.position.set(.245-.112*strike,.282+.134*strike,-.32-.284*strike)
   hands.rotation.set(.15+.2*strike,-.12+.38*strike,-.8+.74*strike,'YXZ')
  }else hands.rotation.x+=(.244+.202*deep)*crouch
  for(const {s,arm,sleeve,leg,shin,foot} of arms){
   const little=s<0
   start.set(s*.249,.422,0)
   if(drop)end.set(s*.387,.91,-.148)
   else if(climb)end.set(s*.201,.565+cycle*.32*s,-.33)
   else if(p.healing||knife&&little)end.set(s*.126,.052+.07*Math.sin(t*6),-.355)
   else{
    end.set(0,little?-.018:-.061,little?-.257:.012)
    if(little&&p.reload)end.lerp(gun.mag.position,clamp(swing*2))
    end.applyQuaternion(hands.quaternion).add(hands.position)
   }
   reach(arm,sleeve,start,end,s*.48,-1,.3,.305,.333)
   start.set(s*.114,0,0)
   // Lift the boot moving forward relative to the hip, plant the returning boot.
   const swingFoot=s*step,lift=Math.max(0,s*Math.cos(phase))*run
   const stride=swingFoot*(1-crouch*.58)
   end.set(s*(.143+.062*crouch)+.235*stride*side,
    .103-h+.184*lift,-.335*stride*forward+.075*s+.08*crouch*s-.23*deep*crouch)
   if(air||climb)end.set(s*.172,-.625+.13*s+.147*cycle*s,climb?-.103:.126*s)
   if(ride)end.set(s*.25,-.434,-.356)
   if(prone||tilt)end.lerp(pole.set(s*.168,-.798,.104),Math.max(prone,tilt))
   const length=end.distanceTo(start)
   if(length>.797)end.sub(start).multiplyScalar(.797/length).add(start)
   reach(leg,shin,start,end,s*.22,0,-1,.406,.395)
   foot.position.copy(end);foot.rotation.set(-.46*lift+.51*Number(air)+prone*.96-tilt*.92,-s*.099,0)
  }
 }
 return root
}
export function operators(){
 const tex=textile(),gear=kit()
 const sets=[false,true].map(friend=>{
  const parts=build(friend,tex),p=new T.Group()
  edge(p,slate,0,1.13,0,.47,.61,.352)
  orb(p,friend?snow:web,0,1.67,0,.163,.18,.184)
  for(const s of [-1,1]){
   bar(p,web,[s*.109,.867,0],[s*.16,.086,s*.136],.164)
   bar(p,friend?snow:steel,[s*.28,1.38,0],[s*.146,1.13,-.31],.159)
  }
  box(p,ink,.1,1.294,-.513,.081,.09,.74)
  parts.distant=batch(p);parts.distant.name='distant';parts.distant.material.userData.operator=true;parts.distant.castShadow=false
  return parts
 })
 const make=(friend,role=-1)=>rig(sets[+!!friend],gear,friend,role)
 make.dispose=()=>{
  tex.dispose()
  const parts=[...Object.values(gear),...sets.flatMap(s=>Object.values(s))]
  for(const mesh of parts)mesh.geometry.dispose()
  for(const mat of new Set(parts.map(m=>m.material)))mat.dispose()
 }
 return make
}
