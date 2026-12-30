import * as T from 'three'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Static paint, serial plates and gate markers use a single atlas and draw.
export function markings(scene,map){
 const c=document.createElement('canvas');c.width=1024;c.height=512
 const p=c.getContext('2d'),parts=[],lights=[]
 const label=(word,x,y,size,width,col='#e3e9df')=>{
  p.fillStyle=col;p.font='900 '+size+'px Arial, sans-serif';p.fillText(word,x,y,width)
 }
 const rect=(col,...v)=>{p.fillStyle=col;p.fillRect(...v)}
 for(let n=0;n<2;n++){
  const y=n*160
  rect('#232f38',0,y,1024,160)
  rect('#ec8534',810,y+6,207,148)
  label(['KESTREL','DRIFT','GHOST'][map],45,y+127,133,713)
  label('0'+(n+1),840,y+128,138,152,'#1a2930')
  rect('#839098',9,y+9,8,142)
  rect('#d9e4e6',40,y+12,727,4)
 }
 rect('#e3e4d8',0,327,426,178)
 label('N L X U   7 5 8 6 3 1',16,377,40,391,'#14232c')
 for(let i=19;i<410;i+=7)rect('#282e32',i,393,2+Math.sin(i*.6)*1.9,66)
 label('MAX GROSS   32 500 KG',19,493,27,379,'#14232c')
 label('NORTHLINE',452,433,103,556)
 label('A R C T I C    F R E I G H T',468,488,38,517)
 for(let n=0;n<10000;n++)rect(n%3?'#0f1f2740':'#cbc09c55',n*337.178%1024,n*1.173%512,1+(n%6),1)
 function paint(x,y,z,angle,w,h,u,v,tw,th){
  const pl=new T.PlaneGeometry(w,h),a=pl.attributes.uv
  for(let i=0;i<a.count;i++)a.setXY(i,(u+a.getX(i)*tw)/1024,1-(v+th*(1-a.getY(i)))/512)
  pl.rotateY(angle);pl.translate(x,y,z);parts.push(pl)
 }
 return {
  beacon(x,y,z){lights.push(x,y,z)},
  gate(x,y,z,j){paint(x,y,z,j>0?0:Math.PI,8.13,1.26,3,j>0?4:164,1018,152)},
  cargo(x,z,w,d,h,rot){
   for(const j of [-1,1]){
    let at=(offset,y,width,height,...uv)=>{
     const a=rot+(j<0?Math.PI:0),s=Math.sin(a),c=Math.cos(a)
     paint(x+c*offset+s*(d+.13),y,z-s*offset+c*(d+.13),a,width,height,...uv)
    }
    at(-w*.61,h-.65,Math.min(1.04,w*.42),.43,4,332,416,169)
    if(w>2.6)at(w*.21,1.34,Math.min(w,3.6),.99,449,334,572,167)
   }
  },
  finish(){
   const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
   const sign=new T.Mesh(mergeGeometries(parts),new T.MeshLambertMaterial({map,alphaTest:.43}))
   sign.receiveShadow=true;scene.add(sign)
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(lights,3))
   const halo=new T.Points(geo,new T.ShaderMaterial({
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,
    vertexShader:`varying float gain;
     void main(){
      vec4 spot=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*spot;
      gl_PointSize=clamp(1380./max(1.,-spot.z),3.,146.);
      gain=1.-smoothstep(34.,124.,-spot.z);
     }`,
    fragmentShader:`varying float gain;
     void main(){
      vec2 v=gl_PointCoord-.5;
      float glow=pow(max(0.,1.-length(v)*2.),3.);
      float streak=max(0.,1.-abs(v.y)*47.)*max(0.,1.-abs(v.x)*2.);
      gl_FragColor=vec4(1.,.57,.16,gain*(.78*glow+.13*streak));
     }`
   }))
   scene.add(halo)
  }
 }
}

// The packed snow is drawn once per map. Vary tread pressure and bend paths
// through the motor pool, leaving the infrared player trail independent.
export function tracks(ctx){
 for(let [lane,x] of [-77,-47,-9,0,9,47,77].entries()){
  for(let i=-475;i<476;i++){
   const t=i*.42,bend=lane===3?1.1:2.35
   const path=z=>x+bend*Math.sin(z*.077+lane*4)+.67*Math.sin(z*.17)
   const strength=.68+.26*Math.cos(t*.34+lane)+.15*Math.sin(i*45)
   ctx.save();ctx.translate(path(t),t);ctx.rotate(-Math.atan(path(t+.5)-path(t-.5)))
   for(let s of [-1,1]){
    ctx.save();ctx.translate(.96*s,0)
    ctx.fillStyle='rgba(72,108,144,'+(.15*strength)+')';ctx.fillRect(-.36,-.22,.72,.46)
    ctx.fillStyle='rgba(54,79,115,'+(.34*strength)+')'
    ctx.rotate(s*.35);ctx.fillRect(-.23,-.095,.46,.19)
    ctx.restore()
   }
   ctx.restore()
  }
 }
}
