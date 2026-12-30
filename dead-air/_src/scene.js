import {sector} from './air-view.js'
import {snowView} from './snow-view.js'
import {evidence} from './evidence.js'
import {tracks,outpost,wake} from './powder.js'
import {power,zoom,guns as weapons,loadTime,equipped,contents} from './armory.mjs'
import {lineOfFire} from './match.mjs'
import {district,signals} from './basin.js'
import {shadeAtlas,buildings,wing,boulder} from './winter.js'
import {cabin,dash,T,cyl,transport,weapon,handle,equipment,group,box,bar,orb,batch} from './gear.js'
import {operators} from './operators.js'
import {terrain,dist,roads,sites,trace,clamp} from './world.mjs'
import {eye} from './match.mjs'
function edgeBag(bag){
 box(bag,0x253336,0,.23,0,.66,.44,.39)
 for(const x of [-.215,.215])box(bag,0xf9aa32,x,.24,0,.082,.46,.418)
 box(bag,0xffe1ad,0,.473,0,.22,.042,.11)
 batch(bag)
}
const V=T.Vector3
const loader=new T.TextureLoader()
function texture(name,n=1){
 const t=loader.load(window.assets[name])
 t.anisotropy=4;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n)
 return t
}
function landscape(s,w){
 const shadeGround=shadeAtlas(w)
 const sky=texture('range');sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.x=2;sky.wrapT=T.ClampToEdgeWrapping
 let dome=new T.Mesh(new T.SphereGeometry(1100,72,48),new T.MeshBasicMaterial({side:T.BackSide,map:sky,fog:false}))
 const uv=dome.geometry.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,.34+.66*Math.tanh((uv.getY(i)-.5)*4.38))
 s.add(dome)
 const grid=new T.PlaneGeometry(1056,1056,352,352).rotateX(-Math.PI/2)
 const pos=grid.attributes.position,colors=[],c=new T.Color(),stoneTint=new T.Color(0x4c5a69)
 // Break up the skyline outside the playable boundary, leaving collision terrain intact.
 const rim=(x,z)=>{
  const d=Math.max(Math.abs(x),Math.abs(z))-410
  if(d<=0)return terrain(x,z)
  const k=clamp(d/67,0,1)
  const strata=Math.sin(x*.038+z*.056)+.6*Math.cos(z*.081-x*.1)+.36*Math.sin(x*.19+z*.21)
  const peak=1-Math.abs(Math.sin(x*.045-z*.033+strata*.36))
  const scree=3*Math.sin(x*.52+z*.66)+1.9*Math.cos(x*2-z*7)
  return terrain(x,z)*(1-k)+k*(17+.14*d+9*strata+12*peak*peak+scree*.63)
 }
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=rim(x,z)
  pos.setY(i,y)
  const ridge=Math.abs(rim(x+1,z)-rim(x-1,z))+Math.abs(rim(x,z+1)-rim(x,z-1))
  let shade=1.16+.055*Math.sin(x*.088+z*.07)+.04*Math.sin(z*.14)
  c.set(0xe1efff).lerp(stoneTint,clamp((ridge-1.32)*.34,0,.83)).multiplyScalar(shade).toArray(colors,i*3)
 }
 grid.setAttribute('color',new T.Float32BufferAttribute(colors,3));grid.computeVertexNormals()
 const powder=texture('snow',151)
 const snowMat=shadeGround(new T.MeshPhongMaterial({map:powder,bumpMap:powder,bumpScale:.105,shininess:32,specular:0x354656,vertexColors:true}))
 // Keep off-camera snowfields out of the GPU's vertex workload.
 const index=grid.index.array
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
  const tile=new T.BufferGeometry(),triangles=new Uint32Array(88*88*6)
  for(let [key,attr] of Object.entries(grid.attributes))tile.setAttribute(key,attr)
  for(let k=0;k<88;k++){
   const start=((j*88+k)*352+i*88)*6
   triangles.set(index.subarray(start,start+88*6),k*88*6)
  }
  tile.setIndex(new T.BufferAttribute(triangles,1))
  tile.boundingSphere=new T.Sphere(new V((i-1.5)*264,40,(j-1.5)*264),207)
  const ground=new T.Mesh(tile,snowMat)
  ground.name='snowfield';s.add(ground)
 }
 const roadTex=tracks()
 for(const [a,b] of roads){
  const y=[],idx=[],n=Math.ceil(dist(a,b)/2),ang=Math.atan2(b.z-a.z,b.x-a.x)
  for(let k=0;k<=n;k++){
   for(let f of [-4.4,-3.8,-2,-1,1,2,3.8,4.4]){
    const x=a.x+(b.x-a.x)*k/n+f*Math.sin(ang),z=a.z+(b.z-a.z)*k/n-f*Math.cos(ang)
    const j=y.length/3
    if(k&&f!==-4.4)idx.push(j-9,j-8,j,j-9,j,j-1)
    y.push(x,terrain(x,z)+.13,z)
   }
  }
  const g=new T.BufferGeometry(),col=[],uv=[]
  for(let i=0;i<y.length/3;i++)uv.push(i%8/7,Math.floor(i/8)/4),c.set([0xf5faff,0xb7c7d2,0x6b8498,0xa2b6c4,0xa2b6c4,0x6b8498,0xb7c7d2,0xf5faff][i%8]).toArray(col,i*3)
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('position',new T.Float32BufferAttribute(y,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
  s.add(new T.Mesh(g,shadeGround(new T.MeshLambertMaterial({side:T.DoubleSide,map:roadTex,vertexColors:true}))))
 }
 const trees=[],tu=[],ti=[],tc=[]
 for(let {x,y,z,size:h} of w.trees){
  const start=x%2>1?.5:0
  for(let k=0;k<2;k++){
   const a=x+k*1.57,u=.24*h*Math.cos(a),v=.24*h*Math.sin(a),n=trees.length/3
   trees.push(x-u,y-.4,z-v,x+u,y-.4,z+v,x+u,y+h,z+v,x-u,y+h,z-v);ti.push(n,n+1,n+2,n,n+2,n+3)
   tu.push(start+.003,0,start+.497,0,start+.497,1,start+.003,1)
   tc.push(.46,.54,.63,.46,.54,.63,1,1,1,1,1,1)
  }
 }
 const pine=new T.BufferGeometry()
 for(const [key,arr,count] of [['position',trees,3],['uv',tu,2],['color',tc,3]])pine.setAttribute(key,new T.Float32BufferAttribute(arr,count))
 pine.setIndex(ti)
 s.add(new T.Mesh(pine,new T.MeshBasicMaterial({map:texture('fir'),vertexColors:true,side:T.DoubleSide,alphaTest:.44})))
 const pieces=[],rocks=[],ice=sites[7],plate=new T.Mesh(new T.CircleGeometry(80,72),shadeGround(new T.MeshPhongMaterial({color:0x75a7bd,shininess:62,bumpMap:texture('snow',16),bumpScale:.15})))
 plate.rotation.x=-Math.PI/2;plate.position.set(ice.x,.04,ice.z);s.add(plate)
 const add=(color,x,y,z,w,h,d,r=0)=>pieces.push({color,x,y,z,w,h,d,r})
 buildings(w,add);district(s,w,add);outpost(s,w,add)
 const ink=0x253744,orange=0xe77537,white=0xf0f6ff
 for(let o of w.blocks){
  const {x,z,base:y,k,h,tone:i}=o,b=o.w*2,d=o.d*2,l=h-y
  const base=(c)=>add(c,x,y+l/2,z,b,l,d)
  if(k==='tree'||k==='platform')continue
  if(k==='rock'||k==='ice'||k==='dome'){rocks.push(o);continue}
  if(k==='mast'||k==='crane'||k==='lift'){
   for(let a of [-1,1])for(let f of [-1,1])add(ink,x+a*b*.39,y+l/2,z+f*d*.39,.38,l,.38)
   for(let j=0;j<l;j+=3)add(j%2?white:orange,x,y+j,z,b,.34,d)
   for(let j=1;j<l-2;j+=3)for(let side of [-1,1]){
    const cross=b*.78
    add(0x667e8c,x,y+j+1,z+side*d*.39,.16,Math.hypot(3,cross),.16,Math.atan(cross/3)*(j%2?1:-1))
   }
   const width=k==='lift'?7:9
   add(orange,x,h,z,width,1.3,5)
   add(white,x,h+.68,z,width+.15,.14,5.1)
   for(let side of [-1,1]){
    add(ink,x,h+1.57,z+side*2.45,width,.1,.12)
    for(let j=-2;j<=2;j++)add(ink,x+j*width*.245,h+1.12,z+side*2.45,.09,1,.1)
   }
   add(0xff6022,x,h+2,z,.38,.5,.38)
   if(k==='crane'){for(let dir of [-1,1]){
     for(let y of [1.41,2.77])add(orange,x-6,h+y,z+dir*.92,29,.23,.19)
     for(let j=0;j<22;j++)add(orange,x-19.8+j*1.31,h+2.1,z+dir*.92,.16,1.92,.16,(j%2?1:-1)*.76)
    }
    add(ink,x+6,h+1.9,z,4.9,1.52,2.55);add(0xff852e,x-16,h-10,z,1.4,1.2,1.2)
    add(ink,x-16,h-4,z,.07,12,.07);add(ink,x-19,h-4,z,.13,12,.13)}
   if(k==='mast')add(white,x,h+3,z,.32,6,.32)
   continue
  }
  if(k==='roof'){
   for(const f of [-1,1]){
    const bottom=terrain(x,z)
    add(0x93a4a7,x+f*6.28,bottom+(h-bottom)/2,z-2.3,.17,h-bottom,.17)
    add(orange,x+f*6.28,bottom+(h-bottom)/2,z-1.16,.17,h-bottom,.17)
    for(let k=bottom+.29;k<h;k+=.43)add(0x96b1ba,x+f*6.28,k,z-1.72,.14,.066,1.25)
    for(let end of [-1,1])add(0xdba94e,x+f*2.27,bottom+2.13,z+end*5.26,.29,.17,.13)
   }
   base(white);add(ink,x,h-.33,z,b+.1,.26,d+.1);add(ink,x-4,h+.65,z+2,1,1.3,1)
   for(let j=0;j<3;j++)add(0x9eb3c3,x-4,h+.42+j*.31,z+2,1.05,.1,1.05)
   continue
  }
  if(k==='wall'){
   base([0x786156,0x4c6877,0x963f31,0x344854][i%4])
   if(l>3&&b<1){
    for(let v of [-1,1])add(ink,x,y+l/2,z+v*(d/2-.13),b+.21,l,.28)
    for(let j=.4;j<l;j+=.53)add(0x354655,x,y+j,z,b+.03,.046,d)
   }
   if(b>10)add(orange,x,y+.23,z,b,.25,d+.14)
   continue
  }
  if(k==='glass'){base(0x244052);for(let j=-2;j<=2;j++)add(0x81969e,x,y+.72,z,.09,1.45,.51,0),pieces.at(-1).x+=j*1.05;continue}
  if(k==='cargo'||k==='case'){
   if(k==='case'){
    for(let face of [-1,1]){
     add(ink,x,y+.18,z+face*d*.5,b,.14,.1)
     add(ink,x,h-.2,z+face*d*.5,b,.16,.12)
     for(let r of [-1,1]){
      add(0x92a2a6,x+r*b*.34,h-.23,z+face*d*.5,.21,.32,.145)
      add(0xd29a47,x+r*b*.39,y+.57,z+face*d*.5,.28,.078,.13)
     }
    }
   }
   base(k==='case'?0x60766d:[0x974328,0x356170,0x495053][i])
   for(let a=-b/2+.12;a<b/2;a+=k==='case'?1.24:.46)add(ink,x+a,y+l/2,z,.07,l,d+.11)
  }else{
   base(k==='hangar'?0x566873:0x737f85)
   if(k==='hangar'){
    add(ink,x,y+3.5,z+d/2,15,7,.18)
    for(let j=0;j<15;j++)add(0x435561,x,y+.24+j*.45,z+d/2+.12,14.3,.39,.09)
    for(let i=-4;i<=4;i++)add(0xffc77a,x+i*1.84,y+7.83,z+d/2+.11,1.47,.79,.16)
    for(let sign of [-1,1])for(let i=-4;i<=4;i++)add(ink,x+sign*b/2,y+4.5,z+i*3.54,.35,9,.26)
   }
   if(k==='barrier')for(let a=-2;a<=2;a++)add(orange,x+a,y+.58,z,.42,.8,d+.04,.34)
  }
  add(white,x,h,z,b+.08,.14,d+.08)
 }
 for(let site of sites)for(let a of [-1,1]){
  let x=site.x+5*a,z=site.z+29
  add(ink,x,site.h+1.45,z,.15,2.9,.15);add(orange,x,site.h+2.67,z,.21,.43,.21)
 }
 const dummy=new T.Object3D()
 const homes=w.homes
 function instances(geo,material,items){
  const cells=new Map()
  for(const part of items){
   const id=Math.round(part.x/216)*12+Math.round(part.z/216)
   if(!cells.has(id))cells.set(id,[])
   cells.get(id).push(part)
  }
  for(const parts of cells.values()){
  const mesh=new T.InstancedMesh(geo,material,parts.length)
  parts.forEach(({x,y,z,w,h,d,r,color},i)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.z=r||0;dummy.updateMatrix()
   mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,c.set(color))
   if(items===pieces){
    const home=homes.find(a=>Math.abs(x-a.x)<6.8&&Math.abs(z-a.z)<6.1)
    if(home)(home.parts??=[]).push({mesh,i})
   }
  })
  s.add(mesh)
  }
 }
 const paint=texture('metal');paint.colorSpace=T.NoColorSpace
 instances(new T.BoxGeometry(),new T.MeshLambertMaterial({map:paint}),pieces)
 const stone=texture('stone')
 instances(boulder(),new T.MeshLambertMaterial({map:stone,vertexColors:true}),rocks.filter(o=>o.k==='rock').map(o=>({...o,y:o.base,h:o.h-o.base,color:0xe8f1ff})))
 instances(new T.IcosahedronGeometry(1,2),new T.MeshPhongMaterial({map:paint,shininess:55}),rocks.filter(o=>o.k!=='rock').map(o=>({...o,y:o.base,h:o.h-o.base,color:o.k==='ice'?0x92eaff:white})))
 return dome
}
export function renderer(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 const cam=new T.PerspectiveCamera(70,1,.06,1400),lens=new T.PerspectiveCamera(64,1,.02,5)
 r.autoClear=false
 let drawSector,snowfield,cockpits,tracks,trails,effects,scene,hands,sky,wall,actors,vehicles,loot,snow,guns,fx,shadows,makeActor,level
 const metal=texture('metal');metal.colorSpace=T.NoColorSpace
 function init(g){
  for(const world of [scene,hands])world?.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine||m.isSprite){if(!m.isSprite)m.geometry.dispose();m.material.map?.dispose();m.material.userData.atlas?.dispose();m.material.bumpMap?.dispose();m.material.dispose();if(m.isInstancedMesh)m.dispose()}})
  scene=new T.Scene();hands=new T.Scene();scene.background=new T.Color(0xc6dce8)
  scene.fog=new T.FogExp2(0x98b1c8,.0038)
  for(const world of [scene,hands]){
   world.add(new T.HemisphereLight(0xa6c9ff,0x748fb4,1.56))
   const sun=new T.DirectionalLight(0xffdbad,2.5);sun.position.set(-278,226,-117);world.add(sun)
  }
  sky=landscape(scene,g.w);drawSector=sector(scene,g,sky);effects=signals(scene);trails=wake(scene)
  wall=new T.Mesh(new T.CylinderGeometry(1,1,268,160,1,true),new T.ShaderMaterial({
   transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{time:{value:0}},
   vertexShader:'varying vec3 p;void main(){vec4 v=modelMatrix*vec4(position,1.);p=v.xyz;gl_Position=projectionMatrix*viewMatrix*v;}',
   fragmentShader:`uniform float time;varying vec3 p;void main(){
    float wind=sin(.46*p.x+p.z*.13+time*3.+.02*p.y)+cos(p.z*.76-p.x*.08+time*2.2+p.y*.065);
    float f=clamp(1.-p.y/157.,0.,1.);
    gl_FragColor=vec4(mix(vec3(.13,.58,.87),vec3(.9,1.,1.),wind*.23+.56),(.68+.15*wind)*f);
   }`
  }));scene.add(wall)
  makeActor=operators(metal)
  actors=g.players.map(o=>{const body=makeActor(!!(o.unit||g.cfg.coop&&!o.bot));scene.add(body)
   const chute=wing(scene,o.bot)
   const bag=group(scene)
   edgeBag(bag)
   return {body,chute,bag}
  })
  const proto={}
  vehicles=g.rides.map(v=>{
   if(!proto[v.type])proto[v.type]=transport(new T.Group(),v.type)
   const car=proto[v.type].clone()
   car.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,metal,{value:.018})})
   scene.add(car);return car
  })
  loot=g.w.loot.map((o,i)=>{
   const tone=contents(g,i).k>=4?0xffbd63:0x73ffdd
   let crate=group(scene,o.x,o.y,o.z)
   box(crate,0x177971,0,.43,0,1.8,.86,1.14)
   for(let f of [-1,1])box(crate,tone,f*.57,.47,0,.14,.95,1.2)
   box(crate,0x1b343f,0,.74,0,1.89,.23,1.24)
   for(let side of [-1,1]){
    box(crate,0xd7ffff,0,.36,side*.58,.115,.41,.04)
    box(crate,0xd7ffff,0,.36,side*.58,.42,.114,.04)
    for(let j of [-1,1])box(crate,0x1d2c3d,j*.8,.4,side*.565,.14,.86,.16)
   }
   batch(crate)
   const contact=new T.Mesh(new T.PlaneGeometry(2.25,1.66),new T.MeshBasicMaterial({color:0x283a47,transparent:true,opacity:.38,depthWrite:false}))
   contact.rotation.x=-Math.PI/2;contact.position.set(.19,.071,.16);crate.add(contact)
   const beacon=new T.Mesh(new T.CylinderGeometry(.045,.075,2.4),new T.MeshBasicMaterial({color:tone,transparent:true,opacity:.57,depthWrite:false}))
   beacon.position.y=2.15;crate.add(beacon);return crate
  })
  const shadow=new T.CircleGeometry(1,24).rotateX(-Math.PI/2)
  const opacity=new Float32Array(shadow.attributes.position.count*4)
  opacity.set([.05,.12,.24,.64])
  shadow.setAttribute('color',new T.BufferAttribute(opacity,4))
  shadows=g.players.concat(g.rides).map(()=>{let m=new T.Mesh(shadow,new T.MeshBasicMaterial({transparent:true,vertexColors:true,depthWrite:false}));scene.add(m);return m})
  guns=weapons.map(({mesh:k})=>{const m=weapon(hands,k)
   m.suppressor=group(m,0,.008,-({1:1.02,2:.57,8:1.17,9:.96}[k]||.84)-.36)
   for(let j=0;j<5;j++)cyl(m.suppressor,j===1?0x838576:0x273440,0,0,.12-j*.061,.064,.06,.064,Math.PI/2)
   batch(m.suppressor)
   m.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,metal,{value:k===1?.43:0})});return m})
  tracks=evidence(scene);snowfield=snowView(scene,terrain,cam)
  cockpits={tank:cabin(hands),heli:dash(hands,true),sled:dash(hands,false)}
  fx=[]
  const data=new T.BufferGeometry()
  data.setAttribute('position',new T.BufferAttribute(Float32Array.from({length:2700},()=>Math.random()*48-24),3))
  snow=new T.Points(data,new T.PointsMaterial({size:.062,color:0xffffff,opacity:.81,transparent:true,depthWrite:false}));scene.add(snow)
 }
 function burst(e){
  if(e.k==='shot'){
   const a=new V(e.sx,e.sy,e.sz),b=new V(e.x,e.y,e.z)
   const m=new T.Line(new T.BufferGeometry().setFromPoints([a,b]),new T.LineBasicMaterial({color:0xffd28c,transparent:true,blending:T.AdditiveBlending}))
   scene.add(m);fx.push({m,t:.13,a,b})
   if(a.distanceTo(b)<185){
    const sparks=new T.BufferGeometry(),pts=[]
    for(let j=0;j<13;j++)pts.push(Math.sin(4*j)*.48,.18+Math.random()*.78,Math.cos(j*7)*.48)
    sparks.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    const hit=new T.Points(sparks,new T.PointsMaterial({color:e.y-terrain(e.x,e.z)<.55?0xffffff:0xffb661,size:.1,transparent:true,depthWrite:false}))
    hit.position.copy(b);scene.add(hit);fx.push({m:hit,t:.31})
   }
  }
  if(e.k==='blast'){
   effects.blast(e)
   let m=new T.Mesh(new T.IcosahedronGeometry(1,2),new T.MeshBasicMaterial({color:0xff8822,transparent:true}))
   m.position.set(e.x,e.y,e.z);scene.add(m);fx.push({m,t:.46})
  }
 }
 function resize(quality){
  level=quality
  const surface=scene?.getObjectByName('snowfield')?.material
  if(surface&&!!surface.bumpMap!==!!quality){
   surface.bumpMap=quality?surface.map:null;surface.needsUpdate=true
  }
  r.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt([780000,2100000,3500000][quality]/(innerWidth*innerHeight))))
  r.setSize(innerWidth,innerHeight,false);lens.aspect=cam.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix()
 }
 function draw(g,p,c,dt,third){
  const t=g.time,ride=g.rides[p.ride],aim=c.aim&&!p.drop&&!p.down,scope=aim&&!ride&&zoom(p)>=4
  effects.draw(g,p,dt);trails(g,p)
  const yaw=c.yaw,pitch=c.pitch
  cam.fov=aim?2*Math.atan(Math.tan(Math.PI/5)/(ride?1.8:power(p,c)))*180/Math.PI:p.drop?79:ride?74+Math.min(9,Math.hypot(ride.vx||0,ride.vz||0)*.21):72;cam.updateProjectionMatrix()
  const outside=dist(p,g.ring)>g.ring.r
  scene.fog.density=outside?.042:scope?.002:p.drop?.0031:.0039
  cam.rotation.set(pitch-(p.drop?.43:0),-yaw,p.down?.28:p.drop?.033*Math.sin(t*1.52):0,'YXZ')
  cam.position.set(p.x,eye(p)+(ride?.type==='tank'?.7:0),p.z)
  const follow=(!aim&&(third||p.drop||p.down))
  if(follow){
   const reach=ride?(ride.type==='sled'?6.7:11):p.drop?8:4.6
   const off=new V(ride?.type==='sled'?1.16:ride||p.drop?0:.72,ride?(ride.type==='sled'?2.45:3.5):1.25,reach).applyQuaternion(cam.quaternion)
   const d=off.length();off.normalize()
   cam.position.addScaledVector(off,Math.max(.1,trace(g.w,...cam.position.toArray(),...off.toArray(),d)-.25))
   cam.position.y=Math.max(terrain(cam.position.x,cam.position.z)+.7,cam.position.y)
   cam.rotateX(p.drop?-.12:ride?-.104:-.021)
  }
  // Transform the simulated impact point into screen coordinates in shoulder and chase views.
  const cross=document.getElementById?.('cross')
  if(cross){
   let x=50,y=50
   if(follow&&!p.drop&&!p.down){
    cam.updateMatrixWorld()
    const {end}=lineOfFire(g,p,yaw,pitch)
    const hit=new V(end.x,end.y,end.z).project(cam)
    x=50+hit.x*50;y=50-hit.y*50
   }
   for(const item of [cross,document.getElementById('hit')]){
    item.style.left=x+'%';item.style.top=y+'%'
   }
  }
  sky.position.copy(cam.position);sky.visible=!outside
  wall.visible=g.ring.r<563||outside;wall.position.set(g.ring.x,55,g.ring.z);wall.scale.set(g.ring.r,1,g.ring.r);wall.material.uniforms.time.value=t
  drawSector(g,p,level);const gust=g.mission.wind;scene.fog.density=gust?.013:scope?.0024:.0043;const pos=snow.geometry.attributes.position
  for(let i=0;i<pos.count;i++){let y=pos.getY(i)-dt*(outside?13:3);pos.setY(i,y< -24?24:y);let x=pos.getX(i)+dt*(gust?14:1.1);pos.setX(i,x>24?-24:x)}
  pos.needsUpdate=true;snow.position.copy(cam.position)
  snow.rotation.y=t*(outside?.34:.04);snow.material.size=gust?.12:.051
  function shade(o,i,size,show){
   let m=shadows[i];m.visible=!!show
   if(show){m.position.set(o.x,o.y+.095,o.z);m.scale.set(size,1,size*1.26)}
  }
  actors.forEach(({body,chute,bag},j)=>{
   let v=g.players[j],d=dist(v,p)
   const sled=g.rides[v.ride]?.type==='sled'
   bag.visible=!!(v.dead&&!v.ready&&!v.looted&&d<70)
   if(bag.visible){bag.position.set(v.x+.57,v.y+.05,v.z);bag.rotation.y=-v.yaw}
   const visible=!v.off&&!v.ready&&(v!==p||follow)&&(v.ride<0||sled)&&d<(v.dead?88:370)
   body.visible=!!visible;chute.visible=!!(visible&&v.drop)
   if(chute.visible){chute.position.set(v.x,v.y,v.z);chute.rotation.set(.055*Math.sin(t*1.8),-v.yaw,.063*Math.sin(t*1.6+v.i),'YXZ')}
   if(visible){
    body.pose(v,d<(scope?285:[58,95,135][level]),t)
    if(sled){body.position.y+=.56;body.position.z+=.34*Math.cos(g.rides[v.ride].yaw);body.position.x-=.34*Math.sin(g.rides[v.ride].yaw);body.rotation.y=-g.rides[v.ride].yaw;body.rotation.x=-.16}
   }
   shade(v,j,1.08,visible&&!v.drop)
  })
  vehicles.forEach((m,i)=>{
   let v=g.rides[i]
   m.visible=!!(v.hp&&(v!==ride||follow)&&dist(p,v)<370)
   if(m.visible){
    m.position.set(v.x,v.y,v.z);m.rotation.set(v.tilt||0,-v.yaw,v.bank||0,'YXZ')
    if(v.type==='tank'&&v.driver>=0){
     const driver=g.players[v.driver],turret=m.children[1]
     turret.rotation.y=v.yaw-driver.yaw
     turret.children.find(o=>o.isGroup).rotation.x=driver.pitch
    }
    if(v.type==='heli'){m.children[1].rotation.y=t*(v.driver>=0?26:.24);m.children[2].rotation.x=t*23}
   }
   shade(v,actors.length+i,v.type==='sled'?1.03:2.34,m.visible&&v.y<terrain(v.x,v.z)+2)
  })
  loot.forEach((m,i)=>{m.position.y=g.w.loot[i].y;m.visible=g.boxes[i]&&dist(p,m.position)<180})
  fx=fx.filter(f=>{
   f.t-=dt
   if(f.t<0){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();return false}
   f.m.material.opacity=Math.min(1,f.t*8)
   if(f.a){
    const frac=1-f.t/.13
    const a=f.a.clone().lerp(f.b,Math.max(.02,frac-.21)),b=f.a.clone().lerp(f.b,Math.min(1,frac+.14))
    const pos=f.m.geometry.attributes.position;pos.setXYZ(0,a.x,a.y,a.z);pos.setXYZ(1,b.x,b.y,b.z);pos.needsUpdate=true
   }
   if(f.m.isPoints)f.m.scale.setScalar((.31-f.t)*4)
   if(f.m.isMesh){f.m.scale.setScalar(.4+(.46-f.t)*9);f.m.material.opacity=f.t*.9}
   return true
  })
  for(let j=0;j<guns.length;j++){
   let m=guns[j];m.visible=!follow&&!ride&&!scope&&p.gun===j
   if(!m.visible)continue
   handle(m,weapons[j].mesh,p,dt,false,loadTime(p))
   const reload=Math.sin(Math.PI*p.reload/loadTime(p))
   m.position.set(aim?0:.243+.014*Math.sin(p.walk),aim?(j===1||j===6?-.31:-.174):(j===1?-.34:-.286)+.008*Math.cos(p.walk*2)-.19*reload,(aim?-.33:j===1?-.52:-.411)+p.shot*.39)
   m.suppressor.visible=equipped(p,1)===1
   m.rotation.set((aim?0:.056)+p.shot*(equipped(p,1)===2?.13:.31)-reload*.26,aim?0:.141+.24*reload,(aim?0:.018)-reload*.93)
  }
  tracks(g,p);snowfield(g,p)
  for(const k in cockpits)cockpits[k].visible=!follow&&!aim&&ride?.type===k
  r.clear();r.render(scene,cam);r.clearDepth();r.render(hands,lens)
  const panel=document.getElementById?.('labels')
  if(panel&&panel.children){
   let n=0
   const pin=(o,y,str,gold)=>{
    const v=new V(o.x,y,o.z).project(cam)
    if(!p.drop&&Math.abs(v.x)<.17&&Math.abs(v.y)<.11)v.y=.14
    if(v.z>1||v.z<0||Math.abs(v.x)>.9||Math.abs(v.y)>.78)return
    let el=panel.children[n++]
    if(!el){el=document.createElement('div');panel.append(el)}
    el.hidden=false;el.className=gold?'gold':''
    el.style.left=(v.x*50+50)+'%';el.style.top=(50-v.y*50)+'%'
    const text=str+' · '+Math.round(dist(p,o))+' m'
    if(el.textContent!==text)el.textContent=text
   }
   for(const a of g.players){
    if(!a.off&&!a.dead&&a.i!==p.i&&a.team===p.team&&!scope&&(!a.unit||dist(a,p)>4))pin(a,a.y+2.6,a.down?'✚ RESCUE':a.name,!!a.down)
    if(a.dead&&!a.ready&&!a.looted&&dist(a,p)<32&&!aim)pin(a,a.y+1.02,'▣ LOOT',true)
   }
   const m=g.mission
   if(!aim&&!m.bonus&&!p.team&&dist(p,m.log)<56)pin(m.log,m.log.y+2.5,'✦ FLIGHT LOG',true)
   if(!scope&&m.carrier<0&&dist(p,m.tape)>3)pin(m.tape,m.tape.y+(dist(p,m.tape)>18?15:1.6),'◎ RECORDER',true)
   if(!scope&&m.carrier>=0)for(let k=0;k<2;k++)pin(m.exits[k],m.exits[k].y+4,k?'EXIT B':'EXIT A',false)
   const mark=g.marks.find(o=>o.team===p.team)
   if(mark&&!scope)pin(mark,terrain(mark.x,mark.z)+3,'⚑',true)
   if(g.cache&&!scope)pin(g.cache,g.cache.y+3+Math.max(0,(g.cache.at-t)*7),'ELITE',true)
   for(;n<panel.children.length;n++)panel.children[n].hidden=true
  }
 }
 return {init,resize,draw,burst}
}
