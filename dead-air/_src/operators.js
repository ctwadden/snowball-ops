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
function pattern(friend,metal){
 const base=friend?0xccdfe1:0xa5afb4,accent=friend?0x65f6ff:0xff7b21
 let root=new T.Group(),core=group(root),head=group(core,0,1.49,0)
 shell(core,base,[[.76,.16,.12],[.8,.228,.164],[.83,.239,.174],[.852,.214,.154],[.9,.225,.17],[.94,.209,.163],[1.07,.202,.152],[1.14,.234,.171],[1.2,.224,.162],[1.27,.24,.17],[1.37,.266,.154],[1.416,.194,.136],[1.464,.103,.106]],28,.05)
 shell(core,ink,[[.96,.22,.168],[1,.235,.183],[1.33,.244,.18],[1.39,.192,.139]])
 shell(core,web,[[1.375,.154,.135],[1.395,.198,.17],[1.43,.216,.193],[1.47,.204,.183],[1.5,.193,.171],[1.532,.151,.143]],24,.06)
 shell(head,ink,[[-.056,.083,.086],[.004,.104,.128,0,-.038],[.037,.112,.152,0,-.026],[.112,.117,.16,0,-.017],[.19,.129,.158],[.26,.108,.124],[.29,.002,.003]])
 shell(head,base,[[.177,.148,.181],[.19,.16,.192],[.225,.162,.186],[.276,.146,.17],[.307,.121,.137],[.332,.076,.084],[.341,.002,.002]],32,.012)
 shell(head,rubber,[[.171,.152,.188],[.185,.161,.197],[.192,.158,.195]])
 edge(head,ink,0,.248,-.181,.087,.09,.034,-.28)
 edge(head,steel,0,.248,-.201,.047,.052,.014,-.28)
 for(let s of [-1,1]){
  edge(head,web,s*.144,.117,.013,.055,.127,.104)
  edge(head,rubber,s*.151,.211,.006,.032,.051,.186)
  edge(head,rubber,s*.072,.135,-.159,.158,.11,.072,0,s*.34)
  edge(head,accent,s*.068,.138,-.18,.139,.079,.056,.035,s*.34)
  edge(head,0xffe5ad,s*.065,.161,-.209,.115,.009,.008,0,s*.34)
  bar(head,steel,[s*.135,.098,-.009],[s*.066,-.004,-.142],.018)
  for(let j=0;j<4;j++)bar(head,web,[0,.022+j*.014,-.181],[s*.076,.017+j*.012,-.14],.007)
  bar(core,web,[s*.147,1.41,.083],[s*.166,1.24,-.17],.069)
  edge(core,ink,s*.15,1.32,-.161,.074,.055,.024)
  edge(core,web,s*.15,1.32,-.177,.05,.026,.014)
  for(let j=0;j<5;j++)box(core,web,s*.102,1.14+.034*j,-.175,.19,.014,.018)
  const elbow=[s*.293,1.116,-.177],wrist=[.113,1.305,s===1?-.337:-.655]
  shell(core,base,[[1.044,.068,.077,elbow[0],-.157],[1.08,.091,.096,s*.296,-.145],[1.146,.094,.106,s*.307,-.111],[1.178,.078,.092,s*.301,-.09],[1.22,.098,.111,s*.296,-.069],[1.278,.105,.116,s*.28,-.03],[1.36,.108,.124,s*.258,-.015],[1.401,.081,.092,s*.244,-.015],[1.42,.012,.018,s*.236,0]],18,.06)
  const sleeve=group(core,...elbow),delta=new T.Vector3(...wrist).sub(sleeve.position),l=delta.length()
  sleeve.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize())
  shell(sleeve,base,[[-.071,.001,.001],[-.032,.078,.085],[.02,.093,.098],[l*.3,.077,.076],[l*.53,.086,.085],[l*.66,.069,.068],[l*.73,.074,.076],[l*.95,.057,.061]],18,.06)
  cyl(sleeve,ink,0,l*.95,0,.12,.067,.114)
  orb(core,rubber,...wrist,.066,.072,.086)
  edge(core,web,s*.377,1.287,-.042,.032,.127,.142)
  box(core,accent,s*.397,1.291,-.043,.013,.036,.121)
  edge(core,ink,s*.213,.906,.029,.093,.125,.131)
  bar(core,ink,[s*.153,.959,.21],[s*.141,1.394,.237],.046)
 }
 edge(core,ink,0,1.164,.216,.408,.534,.201)
 edge(core,web,0,1.168,.303,.342,.429,.116)
 for(let j=0;j<6;j++)box(core,ink,0,1.02+j*.05,.362,.32,.023,.02)
 bar(core,ink,[-.19,1.264,.243],[-.238,1.84,.272],.012)
 for(let j=-1;j<=1;j++){
  edge(core,web,.131*j,1.052,-.195,.12,.166,.082)
  box(core,ink,.131*j,1.093,-.242,.117,.035,.018)
 }
 edge(core,rubber,.106,1.374,-.407,.082,.124,.651)
 edge(core,ink,.106,1.31,-.503,.07,.194,.108,-.17)
 cyl(core,rubber,.106,1.38,-.826,.042,.414,.042,Math.PI/2)
 cyl(core,ink,.106,1.48,-.436,.075,.207,.075,Math.PI/2)
 for(let i=0;i<9;i++)box(core,web,.106,1.441,-.511-i*.024,.085,.016,.017)
 for(let side of [-1,1]){
  let leg=group(root,side*.109,.851,0),shin=group(leg,0,-.428,-.022)
  shell(leg,base,[[-.469,.08,.089],[-.405,.098,.113],[-.354,.088,.106],[-.31,.103,.113],[-.274,.097,.112],[-.201,.117,.125],[-.09,.118,.134],[.054,.104,.12]],18,.046)
  edge(leg,web,side*.096,-.209,.014,.061,.169,.174)
  edge(leg,ink,0,-.399,-.103,.147,.131,.062)
  shell(shin,base,[[-.327,.086,.083],[-.304,.091,.106],[-.258,.082,.092],[-.22,.096,.108],[-.15,.088,.095],[-.107,.097,.092],[-.051,.085,.086],[.041,.088,.087]],18,.055)
  edge(shin,ink,0,-.34,-.018,.174,.134,.209)
  edge(shin,rubber,0,-.375,-.064,.179,.094,.297)
  for(let i=0;i<4;i++)box(shin,steel,0,-.287-i*.016,-.129,.112,.007,.012)
  batch(shin);shin.removeFromParent();batch(leg);leg.add(shin)
 }
 batch(core);core.children[0].position.y=-.86;core.position.y=.86
 root.traverse(o=>{if(o.material)equipment(o.material,metal,{value:friend?.54:.18})})
 return root
}
export function operators(metal){
 const models=[pattern(false,metal),pattern(true,metal)]
 const simple=models.map((_,i)=>{
  const g=new T.Group()
  orb(g,i?0xbddee6:0x808b90,0,1.15,0,.36,.41,.231)
  orb(g,ink,0,1.64,0,.169,.198,.172)
  for(let s of [-1,1])cyl(g,web,.126*s,.433,0,.211,.867,.214)
  bar(g,ink,[.08,1.4,0],[.1,1.4,-.87],.096)
  batch(g);return g
 })
 return friend=>{
  const root=new T.Group(),body=models[+friend].clone(),far=simple[+friend].clone()
  root.add(body,far)
  root.pose=(p,close,t)=>{
   body.visible=close;far.visible=!close
   root.position.set(p.x,p.y+(p.dead?.27:0),p.z);root.rotation.order='YXZ';root.rotation.y=-p.yaw
   const death=p.dead?Math.min(1,(t-p.fell)/.74):0
   root.rotation.x=p.down?-.83+.04*Math.sin(t*3):-death*1.54
   root.rotation.z=death*(p.i%2?.11:-.11)+Math.sin(17*t)*p.hit*.26
   root.scale.y=p.down?.56:p.low?.69:1
   if(!close)return
   const [core,left,right]=body.children
   core.rotation.x=p.pitch*.58-.07-.56*p.hit-.16*death
   core.position.y=.86+Math.sin(t*2.4)*.005
   for(let [s,leg] of [[-1,left],[1,right]]){
    const swing=death?s*.46:s*Math.sin(p.walk)
    leg.rotation.x=swing*.5+.09;leg.children[1].rotation.x=.1+Math.max(0,-swing)*.52
   }
  }
  return root
 }
}
