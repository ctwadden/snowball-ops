import {dist} from './fields.mjs'

// Each viewer keeps a short trail from the opponent positions already received.
// No extra network traffic or permanent history.
export function footprints(){
 let anchor=null,side=1
 const prints=[]
 return (time,a,b)=>{
  while(prints.length&&time-prints[0].at>=10)prints.shift()
  if(b.dead||b.ride>=0||b.climb)anchor=null
  else if(!anchor||b.life!==anchor.life||dist(b,anchor)>4||Math.abs(b.y-anchor.y)>1.35){
   anchor={x:b.x,y:b.y,z:b.z,life:b.life}
  }else{
   let d=dist(anchor,b)
   while(d>=.85){
    let dx=(b.x-anchor.x)/d,dz=(b.z-anchor.z)/d
    anchor.x+=dx*.85;anchor.z+=dz*.85;anchor.y+=(b.y-anchor.y)*.85/d
    prints.push({x:anchor.x-dz*.14*side,z:anchor.z+dx*.14*side,y:anchor.y,yaw:Math.atan2(dx,-dz),at:time,roof:b.roof>=0})
    side=-side;d-=.85
    if(prints.length>128)prints.shift()
   }
  }
  return a.ir&&!a.dead?prints.filter(p=>Math.hypot(p.y-a.y,dist(a,p))<36):[]
 }
}
export function echoPing(t,i){
 return t.i%2!==i%2&&t.type===3&&t.arm<=0&&(-t.arm)%3<1.6
}
