import {T,transport,weapon,handle,equipment,group,box,bar,orb,batch} from './gear.js'
import {operators} from './operators.js'
import {terrain,dist,roads,sites,trace,clamp} from './world.mjs'
import {eye} from './match.mjs'
const V=T.Vector3
const loader=new T.TextureLoader()
function texture(name,n=1){
 const t=loader.load('../whiteout/'+name+'.webp')
 t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(n,n)
 return t
}
function landscape(s,w){
 const sky=texture('range');sky.wrapS=T.MirroredRepeatWrapping;sky.repeat.x=2
 let dome=new T.Mesh(new T.SphereGeometry(1100,72,48),new T.MeshBasicMaterial({side:T.BackSide,map:sky,fog:false}))
 const uv=dome.geometry.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setY(i,.45+.55*Math.tanh((uv.getY(i)-.5)*5.6))
 s.add(dome)
 const grid=new T.PlaneGeometry(1056,1056,264,264).rotateX(-Math.PI/2)
 const pos=grid.attributes.position,colors=[],c=new T.Color()
 for(let i=0;i<pos.count;i++){
  const x=pos.getX(i),z=pos.getZ(i),y=terrain(x,z)
  pos.setY(i,y)
  let shade=1.16+.043*Math.sin(x*.088+z*.07)+.027*Math.sin(z*.14)
  for(let b of w.bins.get(Math.floor(x/16)*128+Math.floor(z/16))||[]){
   if(Math.abs(b.x+1-x)<b.w+1.8&&Math.abs(b.z+1-z)<b.d+2){shade*=.62;break}
  }
  c.set(y>49?0x96a6b0:0xe0ecfc).multiplyScalar(shade).toArray(colors,i*3)
 }
 grid.setAttribute('color',new T.Float32BufferAttribute(colors,3));grid.computeVertexNormals()
 const ground=new T.Mesh(grid,new T.MeshLambertMaterial({map:texture('snow',94),vertexColors:true}))
 s.add(ground)
 const roadTex=texture('snow')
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
  for(let i=0;i<y.length/3;i++)uv.push(i%8/7,Math.floor(i/8)/4),c.set([0xc8d6e3,0x96acba,0x96acba,0x748d9e,0x748d9e,0x96acba,0x96acba,0xc8d6e3][i%8]).toArray(col,i*3)
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('position',new T.Float32BufferAttribute(y,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals()
  s.add(new T.Mesh(g,new T.MeshLambertMaterial({side:T.DoubleSide,map:roadTex,vertexColors:true})))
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
 const pieces=[],rocks=[],ice=sites[7],plate=new T.Mesh(new T.CircleGeometry(80,72),new T.MeshPhongMaterial({color:0x75a7bd,shininess:62,bumpMap:texture('snow',16),bumpScale:.15}))
 plate.rotation.x=-Math.PI/2;plate.position.set(ice.x,.04,ice.z);s.add(plate)
 const add=(color,x,y,z,w,h,d,r=0)=>pieces.push({color,x,y,z,w,h,d,r})
 const ink=0x253744,orange=0xe77537,white=0xf0f6ff
 for(let o of w.blocks){
  const {x,z,base:y,k,h,tone:i}=o,b=o.w*2,d=o.d*2,l=h-y
  const base=(c)=>add(c,x,y+l/2,z,b,l,d)
  if(k==='tree')continue
  if(k==='rock'||k==='ice'||k==='dome'){rocks.push(o);continue}
  if(k==='mast'||k==='crane'||k==='lift'){
   for(let a of [-1,1])for(let f of [-1,1])add(ink,x+a*b*.39,y+l/2,z+f*d*.39,.38,l,.38)
   for(let j=0;j<l;j+=3)add(j%2?white:orange,x,y+j,z,b,.34,d)
   add(orange,x,h,z,k==='lift'?7:9,1.3,5)
   if(k==='crane'){add(orange,x-6,h+2,z,29,1.45,2);add(ink,x-19,h-4,z,.13,12,.13)}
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
   base(k==='case'?0x465c52:[0x974328,0x356170,0x495053][i])
   for(let a=-b/2+.12;a<b/2;a+=k==='case'?1.24:.46)add(ink,x+a,y+l/2,z,.07,l,d+.11)
  }else{
   base(k==='hangar'?0x566873:0x737f85)
   if(k==='hangar')add(ink,x,y+3.5,z+d/2,15,7,.18)
   if(k==='barrier')for(let a=-2;a<=2;a++)add(orange,x+a,y+.58,z,.42,.8,d+.04,.34)
  }
  add(white,x,h,z,b+.08,.14,d+.08)
 }
 for(let site of sites)for(let a of [-1,1]){
  let x=site.x+5*a,z=site.z+29
  add(ink,x,site.h+1.45,z,.15,2.9,.15);add(orange,x,site.h+2.67,z,.21,.43,.21)
 }
 const dummy=new T.Object3D()
 function instances(geo,material,items){
  const mesh=new T.InstancedMesh(geo,material,items.length)
  items.forEach(({x,y,z,w,h,d,r,color},i)=>{
   dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.z=r||0;dummy.updateMatrix()
   mesh.setMatrixAt(i,dummy.matrix);mesh.setColorAt(i,c.set(color))
  })
  s.add(mesh)
 }
 const paint=texture('metal');paint.colorSpace=T.NoColorSpace
 instances(new T.BoxGeometry(),new T.MeshLambertMaterial({map:paint}),pieces)
 // Baked contact shadows on level ground keep mobile rendering to one pass.
 const shadows=[],shadowIndex=[]
 for(const o of w.blocks){
  if(o.k==='rock'||o.k==='tree'||o.k==='ice'||o.k==='glass')continue
  const h=Math.min(14,o.h-terrain(o.x,o.z)),dx=h*.66,dz=h*.31
  const i=shadows.length/3
  for(let [u,v] of [[-o.w,-o.d],[o.w,-o.d],[o.w+dx,-o.d+dz],[o.w+dx,o.d+dz],[-o.w+dx,o.d+dz],[-o.w,o.d]])shadows.push(o.x+u,terrain(o.x+u,o.z+v)+.055,o.z+v)
  shadowIndex.push(i,i+1,i+2,i,i+2,i+3,i,i+3,i+4,i,i+4,i+5)
 }
 const sh=new T.BufferGeometry();sh.setAttribute('position',new T.Float32BufferAttribute(shadows,3));sh.setIndex(shadowIndex)
 s.add(new T.Mesh(sh,new T.MeshBasicMaterial({side:T.DoubleSide,color:0x233c56,depthWrite:false,transparent:true,opacity:.24,forceSinglePass:true})))
 instances(new T.IcosahedronGeometry(1,2),new T.MeshLambertMaterial({map:texture('stone')}),rocks.map(o=>({...o,y:o.base,h:o.h-o.base,color:o.k==='rock'?0x99a4a9:o.k==='ice'?0x9feaff:white})))
 return dome
}
export function renderer(canvas){
 const r=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'})
 const cam=new T.PerspectiveCamera(70,1,.06,1400),lens=new T.PerspectiveCamera(64,1,.02,5)
 r.autoClear=false
 let scene,hands,sky,wall,actors,vehicles,loot,snow,guns,fx,shadows,makeActor,level
 const metal=texture('metal')
 function init(g){
  for(const world of [scene,hands])world?.traverse(m=>{if(m.isMesh||m.isPoints||m.isLine){m.geometry.dispose();m.material.map?.dispose();m.material.bumpMap?.dispose();m.material.dispose();if(m.isInstancedMesh)m.dispose()}})
  scene=new T.Scene();hands=new T.Scene();scene.background=new T.Color(0xc6dce8)
  scene.fog=new T.FogExp2(0xc0d6e5,.0038)
  for(const world of [scene,hands]){
   world.add(new T.HemisphereLight(0xf3faff,0x9cabbc,1.64))
   const sun=new T.DirectionalLight(0xffead0,2.03);sun.position.set(-230,280,-96);world.add(sun)
  }
  sky=landscape(scene,g.w)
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
  actors=g.players.map(o=>{const body=makeActor(g.cfg.coop&&!o.bot);scene.add(body)
   const chute=group(scene)
   orb(chute,o.bot?0x985438:0x516b79,0,6,0,3.92,1.1,2.3)
   for(let f of [-1,1])for(let j of [-1,1])bar(chute,0x424851,[.23*f,1.3,.1*j],[3.28*f,5.95,1.17*j],.032)
   batch(chute);return {body,chute}
  })
  const proto={}
  vehicles=g.rides.map(v=>{
   if(!proto[v.type])proto[v.type]=transport(new T.Group(),v.type)
   const car=proto[v.type].clone();scene.add(car);return car
  })
  loot=g.w.loot.map(o=>{
   let crate=group(scene,o.x,o.y,o.z)
   box(crate,0x177971,0,.43,0,1.8,.86,1.14)
   for(let f of [-1,1])box(crate,0xa2ffe1,f*.57,.47,0,.14,.95,1.2)
   box(crate,0x1b343f,0,.74,0,1.89,.23,1.24);batch(crate)
   const beacon=new T.Mesh(new T.CylinderGeometry(.11,.11,6),new T.MeshBasicMaterial({color:0x73ffff,transparent:true,opacity:.53}))
   beacon.position.y=3.97;crate.add(beacon);return crate
  })
  const shadow=new T.CircleGeometry(1,14).rotateX(-Math.PI/2)
  shadows=g.players.concat(g.rides).map(()=>{let m=new T.Mesh(shadow,new T.MeshBasicMaterial({transparent:true,color:0x213847,opacity:.39,depthWrite:false}));scene.add(m);return m})
  guns=[0,1,2].map(k=>{const m=weapon(hands,k);m.traverse(o=>{if(o.material?.vertexColors)equipment(o.material,metal,{value:k===1?.43:0})});return m})
  fx=[]
  const data=new T.BufferGeometry()
  data.setAttribute('position',new T.BufferAttribute(Float32Array.from({length:2700},()=>Math.random()*48-24),3))
  snow=new T.Points(data,new T.PointsMaterial({size:.062,color:0xffffff,opacity:.81,transparent:true,depthWrite:false}));scene.add(snow)
 }
 function burst(e){
  if(e.k==='shot'){
   const a=new V(e.sx,e.sy,e.sz),b=new V(e.x,e.y,e.z)
   const m=new T.Line(new T.BufferGeometry().setFromPoints([a.lerp(b,.04),b]),new T.LineBasicMaterial({color:0xffb14b,transparent:true}))
   scene.add(m);fx.push({m,t:.1})
  }
  if(e.k==='blast'){
   let m=new T.Mesh(new T.IcosahedronGeometry(1,2),new T.MeshBasicMaterial({color:0xff8822,transparent:true}))
   m.position.set(e.x,e.y,e.z);scene.add(m);fx.push({m,t:.46})
  }
 }
 function resize(quality){
  level=quality
  r.setPixelRatio(Math.min(devicePixelRatio,Math.sqrt([850000,1550000,2800000][quality]/(innerWidth*innerHeight))))
  r.setSize(innerWidth,innerHeight,false);lens.aspect=cam.aspect=innerWidth/innerHeight;lens.updateProjectionMatrix()
 }
 function draw(g,p,c,dt,third){
  const t=g.time,ride=g.rides[p.ride],aim=c.aim&&!p.drop,scope=aim&&!ride&&p.gun===1
  const yaw=c.yaw,pitch=c.pitch
  cam.fov=scope?13:aim?43:72;cam.updateProjectionMatrix()
  const outside=dist(p,g.ring)>g.ring.r
  scene.fog.density=outside?.042:scope?.002:.00335
  cam.rotation.set(pitch-(p.drop?.32:0),-yaw,0,'YXZ')
  cam.position.set(p.x,eye(p)+(ride?.type==='tank'?.7:0),p.z)
  const follow=(!aim&&(third||ride||p.drop))
  if(follow){
   const reach=ride?11:p.drop?8:4.6
   const off=new V(ride||p.drop?0:.72,ride?3.3:1.25,reach).applyQuaternion(cam.quaternion)
   const d=off.length();off.normalize()
   cam.position.addScaledVector(off,Math.max(.1,trace(g.w,...cam.position.toArray(),...off.toArray(),d)-.25))
   cam.position.y=Math.max(terrain(cam.position.x,cam.position.z)+.7,cam.position.y)
   cam.rotateX(p.drop?-.12:ride?-.045:-.021)
  }
  sky.position.copy(cam.position);sky.visible=!outside
  wall.position.set(g.ring.x,55,g.ring.z);wall.scale.set(g.ring.r,1,g.ring.r);wall.material.uniforms.time.value=t
  const pos=snow.geometry.attributes.position
  for(let i=0;i<pos.count;i++){let y=pos.getY(i)-dt*(outside?13:3);pos.setY(i,y< -24?24:y)}
  pos.needsUpdate=true;snow.position.copy(cam.position)
  snow.rotation.y=t*(outside?.34:.04);snow.material.size=outside?.19:.056
  function shade(o,i,size,show){
   let m=shadows[i];m.visible=!!show
   if(show){m.position.set(o.x,o.y+.095,o.z);m.scale.set(size,1,size*1.26)}
  }
  actors.forEach(({body,chute},j)=>{
   let v=g.players[j],d=dist(v,p)
   const visible=(v!==p||follow)&&(!v.dead||t-v.fell<4)&&v.ride<0&&d<370
   body.visible=!!visible;chute.visible=!!(visible&&v.drop)
   if(chute.visible)chute.position.set(v.x,v.y,v.z)
   if(visible)body.pose(v,d<(scope?260:[45,82,114][level]),t)
   shade(v,j,.66,visible&&!v.drop)
  })
  vehicles.forEach((m,i)=>{
   let v=g.rides[i]
   m.visible=!!(v.hp&&(v!==ride||follow)&&dist(p,v)<370)
   if(m.visible){
    m.position.set(v.x,v.y,v.z);m.rotation.y=-v.yaw
    if(v.type==='heli'){m.children[1].rotation.y=t*(v.driver>=0?26:.24);m.children[2].rotation.x=t*23}
   }
   shade(v,actors.length+i,v.type==='sled'?1.03:2.34,m.visible&&v.y<terrain(v.x,v.z)+2)
  })
  loot.forEach((m,i)=>m.visible=g.boxes[i]&&dist(p,m.position)<180)
  fx=fx.filter(f=>{
   f.t-=dt
   if(f.t<0){scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();return false}
   f.m.material.opacity=Math.min(1,f.t*8)
   if(f.m.isMesh)f.m.scale.setScalar(1+(.46-f.t)*14)
   return true
  })
  for(let j=0;j<3;j++){
   let m=guns[j];m.visible=!follow&&!ride&&!scope&&p.gun===j
   if(!m.visible)continue
   handle(m,j,p,dt,false)
   const reload=Math.sin(Math.PI*p.reload/[2,2.7,1.6][j])
   m.position.set(aim?0:.243+.014*Math.sin(p.walk),aim?-.174:(j===1?-.34:-.286)+.008*Math.cos(p.walk*2)-.19*reload,(aim?-.33:j===1?-.52:-.411)+p.shot*.39)
   m.rotation.set((aim?0:.056)+p.shot*.36-reload*.26,aim?0:.141+.24*reload,.018-reload*.93)
  }
  r.clear();r.render(scene,cam);r.clearDepth();r.render(hands,lens)
 }
 return {init,resize,draw,burst}
}
