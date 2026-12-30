// Move toward the character immediately on obstruction, ease back into open space.
export function followCamera(){
 let range=1
 return (cam,yaw,pitch,back,side,lift,clear,dt,focus=32)=>{
  const x=cam.position.x,y=cam.position.y,z=cam.position.z
  const s=Math.sin(yaw),c=Math.cos(yaw),u=Math.cos(pitch),v=Math.sin(pitch)
  const dx=-back*u*s+side*c,dy=lift-back*v,dz=back*u*c+side*s
  let limit=1
  if(!clear(x+dx,y+dy,z+dz)){
   let lo=0,hi=1
   for(let k=0;k<7;k++){
    const t=(lo+hi)/2
    if(clear(x+dx*t,y+dy*t,z+dz*t))lo=t
    else hi=t
   }
   limit=lo
  }
  range=Math.min(limit,range+Math.max(dt,0)*2.8)
  if(range*back<Math.min(back*.68,back>9?7:4.25))return false
  cam.position.set(x+dx*range,y+dy*range,z+dz*range)
  cam.lookAt(x+focus*s*u,y+focus*v,z-focus*c*u)
  return true
 }
}

export function cameraSwitch(input,mode,active,toast){
 const button=document.getElementById('perspective')
 const key=mode+'-view'
 let saved
 try{saved=localStorage.getItem(key)}catch{}
 input.third=saved?saved==='third':mode==='polar'
 function label(){
  button.textContent=input.third?'3P':'1P'
  button.title='Switch to '+(input.third?'first':'third')+' person (K)'
  button.setAttribute('aria-label',button.title)
 }
 function flip(){
  if(!active())return
  input.third=!input.third
  try{localStorage.setItem(key,input.third?'third':'first')}catch{}
  label();toast(input.third?'Third person · Aim for first person':'First person')
 }
 label();button.onclick=flip
 addEventListener('keydown',e=>{if(e.code==='KeyK'&&!e.repeat)flip()})
}
