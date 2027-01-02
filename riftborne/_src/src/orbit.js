import * as T from 'three'
import { worlds } from './campaign.js'
const TAU=Math.PI*2
function rng(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
// Periodic, fractal colour fields for day/night surfaces and the orbital chart.
const textureCache=new Map()
const colors=[
 ['021931','075182','158caa','8cb58c','45665b','cce4d6'],
 ['5b2e24','955039','cb6b3e','ffb764','ca6641','ffdd95'],
 ['06274b','21658d','4c99af','d4f4ff','81bfd6','f1ffff'],
 ['180e43','413189','357ba0','ca8fc8','854695','f8c4ff'],
 ['221620','18131f','fc4216','5a2e32','332026','ba5140'],
 ['192933','296975','3e9f9c','ffe799','ac7945','fff4bf']
]
export function paint(i){
 if(textureCache.has(i))return textureCache.get(i)
 let c=document.createElement('canvas'),W=c.width=1024,H=c.height=512,g=c.getContext('2d'),pix=g.createImageData(W,H)
 const rand=rng(124+i*137),buf=Float32Array.from({length:65536},rand)
 const palette=colors[i].map(n=>n.match(/../g).map(x=>parseInt(x,16)))
 function noise(x,y,l){
  let a=x*l,b=y*l,X=Math.floor(a),Y=Math.floor(b)&255
  let x0=X&(l-1),x1=(X+1)&(l-1),y0=Y<<8,y1=((Y+1)&255)<<8
  a-=X;b-=Math.floor(b);a*=a*(3-2*a);b*=b*(3-2*b)
  return (buf[y0+x0]*(1-a)+buf[y0+x1]*a)*(1-b)+(buf[y1+x0]*(1-a)+buf[y1+x1]*a)*b
 }
 for(let y=0,j=0;y<H;y++)for(let x=0;x<W;x++){
  const u=x/W,v=y/W,f=noise(u,v,8),q=noise(u+.038*f,v,32)
  let xx=u+.047*f+.014*q,yy=v+.044*q+.015*f
  let m=noise(xx,yy,8)*.45+noise(xx,yy,16)*.26+noise(xx,yy,32)*.14+noise(xx,yy,64)*.08+noise(xx,yy,128)*.05+rand()*.02
  const fine=noise(xx+.008*q,yy,128)*.5+noise(xx,yy,256)*.36+rand()*.14
  m+=(fine-.5)*.1
  let h=Math.max(0,Math.min(4.999,(m-.26)*10)),lo=Math.floor(h),delta=h-lo
  if(i===4&&Math.abs(m-.47)>.015){lo=m>.47?3:0;delta=fine}
  if(i===0&&m<.51){lo=m<.41?0:1;delta=m<.41?m*1.8:(m-.41)*9}
  let clouds=Math.max(0,Math.min(1,(noise(xx+v*.14,yy*2.8,16)*.45+noise(xx+yy*.2,yy*1.8,32)*.28+fine*.27-.55)*5))*(i===4?.19:.86)
  let pole=Math.max(0,Math.abs(y/H-.5)*2-.73)*4
  if([0,2].includes(i))clouds=Math.min(1,clouds+pole*pole)
  let gain=.68+fine*.6
  for(let k=0;k<3;k++)pix.data[j++]=((1-delta)*palette[lo][k]+delta*palette[lo+1][k])*gain*(1-clouds)+[228,240,255][k]*clouds
  pix.data[j++]=255
 }
 g.putImageData(pix,0,0)
 textureCache.set(i,c);return c
}
function texture(canvas){
 const t=new T.CanvasTexture(canvas);t.colorSpace=T.SRGBColorSpace;t.wrapS=T.RepeatWrapping;return t
}
export function flare(){
 const c=document.createElement('canvas');c.width=c.height=128
 const g=c.getContext('2d'),f=g.createRadialGradient(64,64,0,64,64,64)
 ;[[0,1],[.1,.8],[.23,.38],[.47,.12],[1,0]].forEach(([a,b])=>f.addColorStop(a,'rgba(255,255,255,'+b+')'))
 g.fillStyle=f;g.fillRect(0,0,128,128);return texture(c)
}
export function orbit(scene,i){
 const rand=rng(i+253),tint=new T.Color(worlds[i][2])
 const pos=[],clrs=[]
 for(let j=0;j<6400;j++){
  let a=rand()*TAU,y=rand()*2-1,r=Math.sqrt(1-y*y),b=.16+Math.pow(rand(),4)*2.4
  pos.push(Math.cos(a)*r*1740,y*1740,Math.sin(a)*r*1740);clrs.push(b*(rand()*.5+.5),b*.9,b)
 }
 const stars=new T.BufferGeometry()
 stars.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 stars.setAttribute('color',new T.Float32BufferAttribute(clrs,3))
 scene.add(new T.Points(stars,new T.PointsMaterial({size:1.45,sizeAttenuation:false,vertexColors:true,transparent:true,blending:T.AdditiveBlending})))
 const field=new T.Mesh(new T.SphereGeometry(1950,32,16),new T.ShaderMaterial({
  side:T.BackSide,depthWrite:false,uniforms:{tint:{value:tint}},
  vertexShader:`varying vec3 ray;
   void main(){ ray=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader:`varying vec3 ray;
  uniform vec3 tint;
  float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float n(vec3 p){
   vec3 a=floor(p), f=fract(p); f=f*f*(3.-2.*f);vec2 o=vec2(0.,1.);
   return mix(mix(mix(hash(a),hash(a+o.yxx),f.x),mix(hash(a+o.xyx),hash(a+o.yyx),f.x),f.y),mix(mix(hash(a+o.xxy),hash(a+o.yxy),f.x),mix(hash(a+o.xyy),hash(a+o.yyy),f.x),f.y),f.z);}
  float fb(vec3 p){float q=0.,b=.54;for(int j=0;j<6;j++){q+=n(p)*b;p=p*2.06+5.1;b*=.51;}return q;}
  void main(){vec3 d=normalize(ray);
   float w=fb(d*3.2);float q=fb(d*7.+w*2.);
   float belt=exp(-abs(d.y+.32*d.x-.18+w*.28)*5.);
   vec3 c=vec3(.0014,.003,.009)+vec3(.007,.01,.018)*q+
    mix(vec3(.18,.14,.36),tint,w)*belt*(.036+.6*pow(max(.01,q),4.))*w;
   float glow=max(0.,dot(d,normalize(vec3(-.64,.32,-1.))));
   c+=vec3(1.,.59,.29)*(.14*pow(glow,37.)+.86*pow(glow,310.)+6.*pow(glow,3000.));
   gl_FragColor=vec4(c,1.);
   #include <tonemapping_fragment>
   #include <colorspace_fragment>
  }`
 }));field.renderOrder=-10;scene.add(field)
 const hemi=new T.HemisphereLight(0xb5dfff,0x8e7699,1.45),sun=new T.DirectionalLight(0xffebcf,4)
 sun.position.set(-6,3,2);scene.add(sun,hemi)
 const sphere=new T.SphereGeometry(1,96,64)
 const planet=new T.Mesh(sphere,new T.MeshStandardMaterial({map:texture(paint(i)),roughness:.84}))
 planet.scale.setScalar(485);planet.position.set(182,-230,-1020);planet.rotation.z=.26;scene.add(planet)
 const air=new T.Mesh(sphere,new T.ShaderMaterial({side:T.BackSide,transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{tint:{value:tint}},
  vertexShader:`varying vec3 N;varying vec3 V;void main(){vec4 v=modelViewMatrix*vec4(position,1.);N=normalMatrix*normal;V=-v.xyz;gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec3 N; varying vec3 V;uniform vec3 tint;void main(){float rim=abs(dot(normalize(N),normalize(V)));gl_FragColor=vec4(mix(tint,vec3(1.),.25),smoothstep(.03,.39,rim)*.75);
  #include <colorspace_fragment>
  }`}))
 air.scale.setScalar(512);air.position.copy(planet.position);scene.add(air)
 const moon=new T.Mesh(sphere,new T.MeshStandardMaterial({map:texture(paint((i+2)%6)),color:0x9aa6bd}))
 moon.scale.setScalar(70);moon.position.set(-472,148,-1035);scene.add(moon)
 if(i!==1&&i!==4){
  let c=document.createElement('canvas');c.width=1024;c.height=2
  let g=c.getContext('2d')
  for(let k=0;k<1024;k++){
   let a=(Math.sin(k*.045)*.12+.5)*(.4+rand()*.6)
   if(k<20||(k>309&&k<342)||(k>910&&k<970))a*=.06
   g.fillStyle='rgba(242,209,175,'+a+')';g.fillRect(k,0,1,2)
  }
  let ring=new T.RingGeometry(570,837,180),p=ring.attributes.position
  for(let k=0;k<p.count;k++)ring.attributes.uv.setXY(k,(Math.hypot(p.getX(k),p.getY(k))-570)/267,.5)
  let disc=new T.Mesh(ring,new T.MeshBasicMaterial({map:texture(c),side:T.DoubleSide,transparent:true,depthWrite:false}))
  disc.position.copy(planet.position);disc.rotation.set(1.32,0,-.3);disc.rotateOnWorldAxis(new T.Vector3(0,0,1),.34);scene.add(disc)
 }
 const stone=new T.IcosahedronGeometry(1,1),verts=stone.attributes.position
 for(let k=0;k<verts.count;k++){
  let f=.78+.18*Math.sin(verts.getX(k)*10+verts.getY(k)*25)
  verts.setXYZ(k,verts.getX(k)*f,verts.getY(k)*f*.7,verts.getZ(k)*f)
 }
 stone.computeVertexNormals()
 const asteroids=new T.InstancedMesh(stone,new T.MeshStandardMaterial({color:0x74677a,roughness:1,flatShading:true}),350)
 for(let j=0;j<350;j++){
  const a=rand()*TAU,r=405+rand()*335,o=new T.Object3D()
  o.position.set(Math.cos(a)*r,(rand()-.55)*130+Math.sin(a*3)*90,Math.sin(a)*r)
  o.scale.setScalar(1+Math.pow(rand(),4)*31);o.rotation.set(a,rand()*6,rand()*6);o.updateMatrix();asteroids.setMatrixAt(j,o.matrix)
 }
 scene.add(asteroids)
 const lines=[],trail=new T.Group()
 for(let j=0;j<600;j++){
  let a=rand()*TAU,r=3+rand()*39,z=-rand()*80
  lines.push(Math.cos(a)*r,Math.sin(a)*r,z,Math.cos(a)*r,Math.sin(a)*r,z-1-rand()*15)
 }
 let paths=new T.BufferGeometry();paths.setAttribute('position',new T.Float32BufferAttribute(lines,3))
 let warp=new T.LineSegments(paths,new T.LineBasicMaterial({color:0x7decff,blending:T.AdditiveBlending,transparent:true}))
 trail.add(warp);scene.add(trail)
 return {obstacles:[],update(t,dt,cam,jumping){
  planet.rotation.y=t*.008;moon.rotation.y=t*.006
  field.position.copy(cam.position)
  trail.visible=jumping
  if(jumping){trail.position.copy(cam.position);trail.quaternion.copy(cam.quaternion);warp.position.z=t*90%23}
 }}
}
