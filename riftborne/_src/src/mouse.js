// Keep companion pointer and mouse events in separate accumulators. At a frame
// boundary use one stream, even when both describe the same physical movement.
export function mouseLook(canvas,settings){
 let native,alternate,edgeX,edgeY,free=false
 const locked=()=>document.pointerLockElement===canvas||document.webkitPointerLockElement===canvas
 const stream=()=>({x:null,y:null,dx:0,dy:0})
 function clear(){
  native=stream();alternate=stream();edgeX=edgeY=0
 }
 clear()
 function lock(){
  free=false
  const request=canvas.requestPointerLock||canvas.webkitRequestPointerLock
  if(!request||locked()||settings.mouseMode===1)return
  try{request.call(canvas)?.catch(()=>{})}catch{} // The uncaptured path is always available.
 }
 function release(){
  if(locked())(document.exitPointerLock||document.webkitExitPointerLock)?.call(document)
  clear()
 }
 function toggle(){
  if(free){lock();return}
  free=true;release()
 }
 function move(e,isMouseEvent){
  if(free)return
  const s=isMouseEvent?native:alternate,relative=locked()
  if(!relative&&e.target?.closest?.('button, input, select, #ui')){
   clear();return
  }
  const x=e.clientX,y=e.clientY
  const mx=e.movementX??e.webkitMovementX??0,my=e.movementY??e.webkitMovementY??0
  const positioned=Number.isFinite(x)&&Number.isFinite(y)
  const ax=positioned&&s.x!==null?x-s.x:0,ay=positioned&&s.y!==null?y-s.y:0
  // Some browsers report fixed client coordinates in lock. Others only
  // provide usable client positions after a capture request was declined.
  const vx=relative?mx||ax:ax||mx,vy=relative?my||ay:ay||my
  if(positioned){s.x=x;s.y=y}
  if(Number.isFinite(vx)&&Number.isFinite(vy)){
   s.dx+=vx;s.dy+=vy
  }
  edgeX=edgeY=0
  if(!relative&&positioned&&canvas.clientWidth>100&&canvas.clientHeight>100){
   const rate=(v,span)=>Math.min(1,Math.max(0,1-(span-v)/18))-Math.min(1,Math.max(0,1-v/18))
   edgeX=-rate(x,canvas.clientWidth);edgeY=-rate(y,canvas.clientHeight)
  }
 }
 function read(){
  const s=native.dx||native.dy?native:alternate
  const result={dx:s.dx,dy:s.dy,turn:edgeX,tilt:edgeY}
  native.dx=native.dy=alternate.dx=alternate.dy=0
  return result
 }
 for(const ev of ['pointerlockchange','pointerlockerror','webkitpointerlockchange','webkitpointerlockerror'])document.addEventListener(ev,clear)
 canvas.addEventListener('mouseleave',()=>{if(!locked())clear()})
 return {lock,release,toggle,clear,read,move,locked,get free(){return free},resume(){free=false;clear()}}
}
