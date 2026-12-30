// Both halves of the field use identical switchbacks. Keep stair heights,
// sight volumes and the rendered treads in one shared layout.
export const rise=4,run=6
export function lodges(walls,ceilings,doors){
 const halls=[]
 for(const j of [1,-1])for(const [u,v,levels] of [[34,69,3],[-50,180,2]]){
  const x=u*j,z=v*j,id=halls.length
  const h={id,x,z,levels,parts:[]};halls.push(h)
  const old=walls.findIndex(o=>o.x===x&&o.z===z)
  if(old<0)throw Error('Missing lodge')
  walls.splice(old,1)
  function part(dx,dz,w,d,base,top,k,solid=false){
   const p={hall:id,x:x+dx,z:z+dz,w:w/2,d:d/2,h:top,base,k}
   h.parts.push(p);(solid?walls:ceilings).push(p)
  }
  function door(dz,b){
   doors.push({hall:id,x,z:z+dz,w:2,d:.25,base:b,h:b+3,j:dz<0?-1:1,k:'door',open:false})
   part(0,dz,4,.4,b+3,b+4,'lintel')
  }
  for(let l=0;l<levels;l++){
   const b=rise*l
   if(l){
    const side=l===1?1:-1
    part(-side*1.7,0,8.6,12,b-.25,b,'deck')
    for(const s of [-1,1])part(side*4.3,s*4.5,3.4,3,b-.25,b,'deck')
    door(0,b)
    for(const s of [-1,1])part(s*2.27,0,.54,.4,b,b+4,'wall')
   }
   for(const s of [-1,1]){
    if(!l)door(s*5.8,b)
    else{
     part(0,s*5.8,4,.4,b,b+1,'sill')
     part(0,s*5.8,4,.4,b+2.5,b+4,'lintel')
    }
    for(const t of [-1,1]){
     part(t*4,s*5.8,4,.4,b,b+1,'sill',!l)
     part(t*4,s*5.8,4,.4,b+2.5,b+4,'lintel')
     for(const edge of [2.22,5.66])part(t*edge,s*5.8,edge<3?.44:.68,.4,b+1,b+2.5,'post')
    }
    part(s*5.8,0,.4,11.2,b,b+4,'wall',!l)
   }
   if(l<levels-1){
    const side=l?-1:1
    part(side*2.6,0,.2,6,b,b+5,'divider',!l)
    for(let n=0;n<20;n++)part(side*4.15,side*(2.85-.3*n),2.9,.3,b,b+(n+1)*.2,'tread')
   }
  }
  part(0,0,12.35,12.35,levels*4-.24,levels*4,'roof')
 }
 return halls
}
export function hallAt(g,p){
 return g.halls?.find(h=>h.hp&&Math.abs(p.x-h.x)<6&&Math.abs(p.z-h.z)<6&&p.y<h.levels*rise)
}
export function levelAt(g,x,z,y){
 for(const h of g.halls){
  if(!h.hp)continue
  const u=x-h.x,v=z-h.z
  if(Math.abs(u)>=6||Math.abs(v)>=6)continue
  let level=Math.round(y/rise),height=level*rise
  if(Math.abs(u)>2.1&&Math.abs(v)<3.38){
   const k=u>0?0:1,side=u>0?1:-1
   if(k<h.levels-1&&(level===k||level===k+1)){
    if(Math.abs(u)<3.13)return null
    height=k*rise+rise*Math.min(1,Math.max(0,.5-v*side/run))
   }
  }
  if(Math.abs(height-y)>.55)return null
  return height
 }
}
// Move along a continuous slope under the individual stair treads. A high
// landing cannot be entered from below or from the side of a flight.
export function footstep(g,a,x,z,r,blocked,floor){
 const height=levelAt(g,x,z,a.y)
 if(height===null||blocked(g,x,z,r,false,height??0))return
 a.x=x;a.z=z;a.y=height??floor(x,z,g.map)
}
