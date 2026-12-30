import * as T from 'three'

// Share vertices between the ridges. Their silhouette is sampled more closely
// than the distant skirt, with the whole perimeter rendered in one draw.
export function ridgeline(scene,map,coat){
 const vertices=[],indices=[],colours=[]
 for(let side=0;side<4;side++){
  const a=side*Math.PI/2,c=Math.cos(a),s=Math.sin(a)
  const half=side%2?200:88,edge=side%2?88:200
  const steps=2*(half+89),cols=Math.ceil(steps/2.55),offset=vertices.length/3
  const seed=map*137+side*57
  for(let i=0;i<=cols;i++){
   const along=(i/cols-.5)*steps
   for(let j=0;j<=12;j++){
    const f=j/12,t=along+seed+3*f
    const crag=Math.sin(1.81*t+f*17)+1.85*Math.sin(.68*t+f*7)+3.9*Math.cos(.29*t+f*5)
    const mass=52+17*Math.sin(.034*t+5)+13*Math.cos(.086*t)+7*Math.sin(.18*t)
    const toe=Math.sin(.08*t)*3.5+1.7*Math.sin(.29*t)
    const depth=edge+7+f*53+toe+f*(3*Math.cos(t*.1)+1.18*Math.sin(t*.27))
    const taper=Math.min(1,(steps*.5-Math.abs(along))/33)
    const y=-6+taper*(Math.pow(f,1.27)*(mass+7)+crag*(.14+.76*f)+3.8*Math.sin(f*9+t*.11)*f)
    vertices.push(along*c+depth*s,y,depth*c-along*s)
    colours.push(.33,.36,.405)
    const idx=offset+i*13+j
    if(i&&j)indices.push(idx-14,idx-13,idx,idx-14,idx,idx-1)
   }
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colours,3))
 geo.setIndex(indices);geo.computeVertexNormals()
 const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
 coat(mat,'horizon')
 const peaks=new T.Mesh(geo,mat);peaks.receiveShadow=true;scene.add(peaks)
}

export function forest(scene,tex,map,refresh){
 const position=[],uv=[],shade=[],indices=[]
 let seed=113
 const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function pine(x,y,z,h,far=false){
  const turn=rnd()*3.14159
  const width=h*(.195+.055*rnd()),base=y-.18
  const start=rnd()>.47?.5:0
  const tint=(.77+rnd()*.21)*(map===1?.69:.98)
  const sides=far?2:3
  for(let k=0;k<sides;k++){
   const angle=turn+k*Math.PI/sides,dx=width*Math.cos(angle),dz=width*Math.sin(angle)
   const id=position.length/3
   position.push(x-dx,base,z-dz,x+dx,base,z+dz,x+dx,base+h,z+dz,x-dx,base+h,z-dz)
   const u=start+.004,v=start+.496
   uv.push(u,0,v,0,v,1,u,1)
   for(const gain of [.56,.56,1.23,1.23])shade.push(.87*gain*tint,.96*gain*tint,1.1*gain*tint)
   indices.push(id,id+1,id+2,id,id+2,id+3)
  }
 }
 function finish(){
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setAttribute('color',new T.Float32BufferAttribute(shade,3));geo.setIndex(indices)
  const atlas=tex.load('fir.webp',()=>{trees.visible=true;refresh()})
  atlas.colorSpace=T.SRGBColorSpace
  const trees=new T.Mesh(geo,new T.MeshBasicMaterial({map:atlas,alphaTest:.4,side:T.DoubleSide,vertexColors:true,alphaToCoverage:true}))
  trees.castShadow=true;trees.visible=!!atlas.image;scene.add(trees)
 }
 return {pine,finish}
}
