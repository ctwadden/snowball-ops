import {T,bar,orb,batch,group,edge} from './gear.js'
import {terrain} from './world.mjs'

// An orthographic shadow atlas lets hills, roads and the frozen lake share
// the same soft shadows. Built only at deployment, no per-frame shadow pass.
export function shadeAtlas(w){
 const canvas=document.createElement('canvas')
 canvas.height=canvas.width=2048
 const ctx=canvas.getContext('2d')
 ctx.setTransform(2,0,0,2,1024,1024)
 ctx.fillStyle='#fff';ctx.fillRect(-512,-512,1024,1024)
 ctx.fillStyle='#6684ab'
 for(const o of w.blocks){
  if(['tree','glass','wall'].includes(o.k))continue
  const {x,z,w:a,d:b}=o,h=Math.min(20,o.h-terrain(x,z))
  const dx=h*1.22,dz=h*.52
  ctx.beginPath()
  for(const [u,v] of [[-a,-b],[a,-b],[a+dx,-b+dz],[a+dx,b+dz],[-a+dx,b+dz],[-a,b]])ctx.lineTo(x+u,z+v)
  ctx.closePath();ctx.fill()
 }
 for(const {x,z,size:h} of w.trees){
  ctx.save();ctx.translate(x,z);ctx.rotate(.402);ctx.scale(h,h)
  ctx.fillStyle='#6384ab';ctx.fillRect(0,-.028,1.27,.056)
  ctx.beginPath();ctx.moveTo(1.34,0)
  for(const side of [-1,1]){
   for(let i=0;i<11;i++){
    const v=side<0?i:10-i,t=v/11
    ctx.lineTo(1.28-t*1.18,side*(.045+t*.18))
    ctx.lineTo(1.28-t*1.18+.07,side*(.02+t*.085))
   }
  }
  ctx.closePath();ctx.fill();ctx.restore()
 }
 const tex=new T.CanvasTexture(canvas)
 tex.flipY=false
 return function apply(mat){
  mat.userData.atlas=tex
  mat.onBeforeCompile=s=>{
   s.uniforms.lightField={value:tex}
   s.vertexShader='varying vec2 shadowCoords;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n shadowCoords=(modelMatrix*vec4(position,1.)).xz/1024.+.5;')
   s.fragmentShader='uniform sampler2D lightField; varying vec2 shadowCoords;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=texture2D(lightField,shadowCoords).rgb;\n vec2 windCoord=shadowCoords*1024.;float driftBands=sin(windCoord.x*2.1+windCoord.y*.38+sin(windCoord.y*.57)*1.4);diffuseColor.rgb*=.967+.033*driftBands;float lampWash=exp(-.08*dot(windCoord-vec2(771.,500.),windCoord-vec2(771.,500.)))+exp(-.08*dot(windCoord-vec2(771.,488.),windCoord-vec2(771.,488.)));diffuseColor.rgb+=lampWash*vec3(.53,.14,.004);')
  }
  return mat
 }
}
export function buildings(w,add){
 const dark=0x233442,light=0xe2edf5,frame=0x8199a4,amber=0xffb764
 for(const {x,y,z,top} of w.homes){
  const h=top-y
  add(0x344149,x,y+.02,z,11.88,.04,9.76)
  add(dark,x,top-.38,z,12.98,.18,11.22)
  add(light,x,top-.09,z,13.08,.21,11.32)
  for(const f of [-1,1]){
   const face=z+5.26*f
   for(const sign of [-1,1]){
    const side=x+sign*3.82
    add(dark,side,y+1,face,3.18,.15,.28)
    add(light,side,y+1.095,face,3.14,.05,.32)
    add(frame,side,y+2.41,face,3.22,.105,.21)
    add(dark,x+sign*1.58,y+1.25,face,.14,2.5,.21)
    add(frame,x+sign*6.08,y+h*.5,face,.32,h,.29)
    add(dark,x+sign*2.08,y+2.06,face,.28,.55,.16)
    add(amber,x+sign*2.08,y+2.07,face+f*.1,.19,.35,.13)
    for(let j=0;j<4;j++)add(frame,x+sign*(2.68+.69*j),y+.49,face,.06,.98,.075)
   }
   add(dark,x,y+2.66,face+.51*f,4.3,.22,1.55)
   add(light,x,y+2.8,face+.5*f,4.4,.1,1.66)
   if(h>5){
    add(dark,x,y+3.54,face,12.56,.16,.21)
    for(let sign of [-1,1]){
     const a=x+sign*4.29
     add(dark,a,y+5.43,face,2.34,1.73,.19)
     for(let j of [-1,1])add(0x456478,a+j*.52,y+5.44,face+f*.12,.95,1.47,.09)
     add(light,a,y+4.56,face,2.39,.125,.46)
    }
    add(light,x,y+4.65,face,5.69,.14,.36)
    add(dark,x,y+6.22,face,5.68,.17,.26)
    for(let j=-2;j<=2;j++)add(j===0||j===1?0xffb465:0x477185,x+j*1.06,y+5.44,face,.94,1.37,.065)
    add(dark,x,y+5.68,face+f*.055,5.5,.072,.092)
   }
   add(dark,x+f*6.27,y+.32,z,.17,.64,10)
   for(let j of [-1,1])add(dark,x+f*6.25,top-.93,z+3.74*j,.31,1.65,.19)
  }
  add(0x2a3940,x+3,top+.37,z-2.4,2,.74,1.24)
  add(light,x+3,top+.77,z-2.4,2.18,.105,1.37)
  for(let i=0;i<5;i++)add(frame,x+3,top+.13+i*.116,z-1.758,1.83,.043,.078)
  add(dark,x-4,top+1.48,z+2,.085,2.96,.085)
  add(0xff7442,x-4,top+3,z+2,.14,.18,.14)
 }
}
export function wing(parent,bot){
 const chute=group(parent),cloth=bot?0xb74927:0x216478
 for(let j=-6;j<=6;j++){
  const h=6.63-j*j*.032
  edge(chute,Math.abs(j)===4?0xf6e7c6:Math.abs(j)>4?0x253743:cloth,j*.61,h,0,.692,.62,3.36-j*j*.017,-.08,0,-.103*j)
  if(j%2===0)for(let f of [-1,1]){
   const k=Math.sign(j)||1
   bar(chute,0x343942,[.24*k,1.43,.098*f],[j*.61,h-.27,1.16*f],.018)
  }
 }
 batch(chute);return chute
}
export function boulder(){
 const geo=new T.IcosahedronGeometry(1,3),a=geo.attributes.position,colors=[]
 for(let i=0;i<a.count;i++){
  const x=a.getX(i),y=a.getY(i),z=a.getZ(i),v=.11*Math.sin(x*6.2+z*4.5)+.067*Math.cos(y*9.2-z*6.3)
  a.setXYZ(i,x*(1+v)+.13*y,Math.min(.91,y*(1+v)),z*(1+v))
  new T.Color(y+v>.54?0xffffff:0x7a8492).multiplyScalar(y+v>.54?2.2:1).toArray(colors,3*i)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 return geo
}
