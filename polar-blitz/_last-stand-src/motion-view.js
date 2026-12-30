// Secondary first-person motion never changes camera, reticle or simulated shot.
export function gunMotion(){
 let yaw,pitch,walk,side=0,lift=0,speed=0,clock=0,kick=0,velocity=0,shot=0,strength=0
 return {
  advance(p,input,dt,aim){
   dt=Math.min(.062,Math.max(.001,dt))
   let x=input.yaw??p.yaw,y=input.pitch??p.pitch,w=p.walk||0
   const f=1-Math.exp(-12*dt)
   const delta=x-(yaw??x)
   const limit=n=>Math.min(1,Math.max(-1,n))
   side+=(limit(Math.atan2(Math.sin(delta),Math.cos(delta))*.31/dt)-side)*f
   lift+=(limit((y-(pitch??y))*.4/dt)-lift)*f
   speed+=(Math.min(1,Math.abs(w-(walk??w))/(dt*9))-speed)*f
   if(p.shot>shot+.002)velocity+=1.18
   for(let n=0;n<5;n++){
    velocity-=dt*.2*(360*kick+23*velocity);kick+=velocity*dt*.2
   }
   strength=aim||p.reload||p.ride>=0?0:1
   clock+=dt;shot=p.shot||0;yaw=x;pitch=y;walk=w
  },
  apply(m){
   const b=Math.sin(clock*2.2)
   m.position.x+=strength*(side*.024+.003*b)
   m.position.y+=strength*(.004*b-.022*speed-.017*lift)
   m.position.z+=strength*kick*.62
   m.rotation.z+=strength*(-.065*side+.024*Math.sin(walk)*speed+.53*kick)
   m.rotation.x+=strength*(.009*b+.019*lift-.03*speed+.53*kick)
  }
 }
}
