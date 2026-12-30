import {lodges} from './lodges.mjs'
import {furnish} from './outposts.mjs'
export const radius=88,extent=200,startZ=186
const driftAxis=[-40,-46,-38],driftLength=[24,22,26]
export function caveLayout(map){
 let caves=[]
 for(let j of [1,-1]){
  caves.push({x:j*driftAxis[map],z:128*j,d:driftLength[map],w:14,j,name:['Blue Hollow','Freight Cut','Wolf Hollow'][map]})
  caves.push({x:73*j,z:[52,55,50][map]*j,d:[17,20,19][map],w:12,j,name:['Signal Gap','Salt Grotto','Fox Den'][map]})
 }
 return caves
}
export function terrain(x,z,map=0){
 let t=Math.abs(z)
 if(t<=96||t>=160)return 0
 let u=x*Math.sign(z),p=(t-96)*Math.PI/64,a=Math.sin(p),bend=map===2?18*Math.sin(p*2):map===1?-10:3
 let ridge=(centre,span)=>Math.max(0,1-Math.abs(u-bend-centre)/span)
 // A flat cave floor cuts through the west ridge. The opposite ridge is climbable.
 let fade=Math.max(0,Math.min(1,(Math.abs(u-driftAxis[map])-10)/15))
 // Drifts bracket the valley but taper to zero before the cave entrances.
 const lip=Math.max(0,1-((u+17)/9)**2)
 const snow=lip*lip*(6.2+1.2*Math.cos(.31*z))
 return fade*a*a*(snow+(map===2?23:map===1?19:21)*ridge(45,36)+(map===1?13:11)*ridge(-64,27)-4*ridge(0,22)+1.7*Math.sin(.21*u+2*p)*Math.cos(3*p))
}
export const names=['Kestrel Relay','Drift Terminal','Ghost Pass']
export const descriptions=['Daybreak • Satellite array and a central transmitter hall','Blue hour • Freight cranes, stacked containers and loading bays','Overcast • Timber cabins, rock cuts and a forest road']
export function floor(x,z,map=0){
 let t=z*Math.sign(x)
 return Math.abs(Math.abs(x)-48)<=5.1&&t>=37&&t<=65?Math.min(5,(65-t)*5/18):terrain(x,z,map)
}
export const hull={sled:100,heli:320,tank:480}
export const rebuild={sled:30,heli:45,tank:60}
export const vehicleName={sled:'Snowmobile',heli:'Helicopter',tank:'Tank'}
export function field(map,frontier=false){
 const span=frontier?112:radius
 let walls=[],ceilings=[],vehicles=[],posts=[],med=[],pads=[],doors=[],roofs=[]
 const add=(x,z,w,d,h,k,base=0)=>walls.push({x,z,w:w/2,d:d/2,h,k,base})
 const pair=(x,z,w,d,h,k)=>{for(let j of [1,-1])add(x*j,z*j,w,d,h,k)}
 const block=(x,z,w=6,d=2.6,h=2.7)=>pair(x,z,w,d,h,'freight')
 const low=(x,z,w=6,d=1,h=1.06)=>pair(x,z,w,d,h,'barrier')
 const lab=(x,z,w=11,d=9,h=5.8,k=['lab','shed','lodge'][map])=>pair(x,z,w,d,h,k)
 const trees=(array)=>array.forEach(([x,z])=>pair(x,z,2,2,10,'pine'))
 for(const j of [1,-1]){
  let put=(x,z,...args)=>add(j*x,j*z,...args)
  for(let [type,x,z] of [['sled',-7,177],['heli',12,176]]){
   vehicles.push({x:j*x,z:j*z,y:0,yaw:j===1?0:Math.PI,type,driver:-1,hp:100,respawn:0,speed:0,ox:j*x,oz:j*z})
   pads.push({x:j*x,z:j*z,type})
  }
  for(let [x,z] of [[-42,175],[43,145],[-49,119],[14,86],[-36,61],[31,25],[72,4],[-20,17]])med.push({x:j*x,z:j*z,cool:0})
  for(let [cx,cz] of [[-27,43],[28,89],[-24,172]]){
   const place=(x,z,...args)=>put(cx+x,cz+z,...args)
   const roof=roofs.length
   posts.push({x:cx*j,z:cz*j,type:'bunker'})
   roofs.push({x:cx*j,z:cz*j,j,h:4.49,lx:(cx-8.2)*j,lz:cz*j})
   for(let x of [-4.5,4.5])place(x,-5,5,.7,4,'wall')
   place(0,-5,4,.7,1.08,'barrier');place(0,-5,4,.7,4,'lintel',2.3)
   place(-6.65,0,.7,10,4,'wall');place(6.65,-3,.7,4,4,'wall')
   place(6.65,4,.7,2,4,'wall');place(-4,5,6,.7,4,'wall');place(5,5,4,.7,4,'wall')
   place(-4,1,2,2,2,'case')
   for(let [x,z,w,d] of [[1,5,2,.34],[6.65,1,.34,2]]){
    place(x,z,w*2,d*2,4,'lintel',3)
    doors.push({x:(cx+x)*j,z:(cz+z)*j,w,d,h:3,base:0,k:'door',roof,open:false})
   }
   ceilings.push({x:cx*j,z:cz*j,w:7.25,d:5.3,h:4.4,base:4,k:'roof'})
   for(let x of [-3.35,3.35])ceilings.push({x:(cx+x)*j,z:(cz-4.85)*j,w:3.32,d:.25,base:4.4,h:5.42,k:'parapet',roof})
   ceilings.push({x:(cx+3.9)*j,z:(cz+2)*j,w:1.3,d:1.1,base:4.4,h:6.28,k:'case',roof})
  }
  posts.push({x:48*j,z:39*j,type:'deck'})
  // Elevated watch platform and ramp.
  put(48,37,10.4,.55,5.96,'rail')
  put(44.5,40,2,3,7.1,'case',5)
  put(51.3,45,2,2,7.1,'case',5)
  for(let x of [43,53]){
   put(x,42,.56,10,5.97,'rail')
   for(let i=0;i<9;i++)put(x,48+i*2,.56,2,5-(i+.5)*5/9+1.1,'rail')
  }
 }
 lab(31,177,14,12,7);lab(-50,180,11,12,7);lab(64,168,10,12,7,map===0?'radar':map===1?'shed':'lodge')
 block(1,163,11,3)
 for(const j of [1,-1])add(0,163*j,24,2.9,5.4,'lintel',2.62)
 low(-10,166);block(18,159,3,8);block(-55,163,7)
 block(-12,89,10);low(-45,90,8);low(60,87,10)
 trees([[-38,188],[47,182],[73,188],[-76,168],[-36,154],[55,155],[-65,94],[80,92],[9,103],[-29,115],[25,136],[-72,144],[70,111],[-78,128],[57,137],[-56,132]])
 for(let [x,z,w,d,h] of [[-36,107,6,6,5],[31,111,7,8,6],[71,132,7,11,5],[-61,149,7,8,5],[-15,138,5,9,4],[14,122,4,7,4],[48,151,5,5,3],[-45,124,3,3,2.4]])pair(x,z,w,d,h,'rock')
 if(map===2)trees([[-14,116],[34,126],[65,131],[30,145],[42,135],[-62,117],[-27,129],[-16,153],[78,117],[-42,145],[8,142],[26,103],[69,146],[-77,105],[-30,145]])
 if(map===1){block(-5,109,9);block(18,144,8);block(6,128,3,9);block(-30,93);pair(-64,165,3,4,12,'crane')}
 if(map===0){lab(-59,85,11,10,7,'radar');block(-12,144,9);low(6,116,7)}
 lab(-20,70,11,10,6);lab(34,69,12,10,6)
 block(1,55,11,3);low(-10,56,6);block(20,50,3,10);block(-43,52,6)
 lab(65,47,11,14,7);lab(-58,63,13,9);low(63,31,9);block(-71,48,9)
 low(32,43,6);block(-12,34,3,7)
 trees([[-37,73],[40,80],[63,71],[-76,69],[78,39],[-56,43],[36,52],[-41,34],[75,15],[-65,28]])
 if(map===0){
  lab(19,26,14,12,8,'radar');lab(-10,18,9,12,5)
  lab(-66,16,12,12,7,'radar');lab(57,7,9,18,5)
  block(3,34,3,12);block(37,11,5,10);low(-21,7);low(7,16,3,7)
  block(-34,23,5,3);block(68,22,8);block(78,0,3,12)
  pair(10,0,2,10,6,'wall');pair(4,6,4,2,2,'case')
  ceilings.push({x:0,z:0,w:11.3,d:5.6,h:6.4,base:6,k:'roof'})
  trees([[31,34],[-38,5],[-15,25],[61,20],[-75,10]])
 }else if(map===1){
  lab(9,30,13,9,7);lab(-65,10,12,15,8)
  for(let p of [[-15,22,11,3,5.4],[-7,14,3,12],[1,21,3,10],[10,14,11,3],[20,5,3,13,5.4],[10,3,3,12],[-32,16,3,13],[36,27,3,11,5.4],[61,21,11,3],[57,10,3,11],[75,27,3,13],[74,8,11,3],[34,4,4,9]])block(...p)
  for(let p of [[-14,6],[5,8],[-37,28],[28,15],[-53,23]])low(...p)
  pair(40,0,3,4,12,'crane')
 }else{
  for(let p of [[12,29],[27,11],[-17,11],[64,11],[-63,33],[-38,17]])lab(...p)
  for(let p of [[-23,24,5,10,4],[5,6,6,7,4.6],[35,32,6,9,6],[59,25,8,7,4],[79,19,7,14,5],[10,17,4,4,3],[-35,7,7,6,4],[-12,24,6,5,4]])pair(...p,'rock')
  trees([[0,27],[3,23],[-6,29],[16,5],[33,22],[39,12],[-29,6],[23,35],[68,26],[57,5],[79,7],[-41,24],[-41,15],[-16,3],[-7,16],[28,26],[-56,15],[-71,15],[-70,10]])
 }
 for(const j of [1,-1]){
  const x=-14*j,z=180*j
  vehicles.push({x,z,y:0,yaw:j===1?0:Math.PI,type:'tank',driver:-1,respawn:0,speed:0,ox:x,oz:z})
  pads.push({x,z,type:'tank'})
 }
 for(const v of vehicles){v.max=hull[v.type];v.hp=v.max;if(v.type==='heli'){v.flares=1;v.jam=0}}
 // Two opposed signal towers, with independent ladder approaches.
 for(const j of [1,-1]){
  const x=(map===2?13:12)*j,z=(map===2?69:70)*j,h=14.5,roof=roofs.length
  roofs.push({x,z,h,j,tower:true,lx:x-8.2*j,lz:z,rx:x+8.2*j})
  posts.push({x,z,type:'tower'})
  ceilings.push({x,z,w:7.25,d:5.3,h:h-.09,base:h-.6,k:'roof'})
  for(const s of [-1,1]){
   ceilings.push({x,z:z+s*4.95,w:7.14,d:.24,h:h+1,base:h-.15,k:'parapet',roof})
   for(const k of [-1,1]){
    add(x+s*6,z+k*4,.74,.74,h-.6,'pylon')
    ceilings.push({x:x+s*6.92,z:z+k*3.1,w:.22,d:1.78,h:h+1,base:h-.1,k:'parapet',roof})
   }
  }
  ceilings.push({x:x+3*j,z:z+1.9*j,w:1.36,d:1,h:h+2.13,base:h-.1,k:'case',roof})
 }
 // Freight cranes have a snow-covered service deck and two access ladders.
 for(const {x,z} of walls.filter(o=>o.k==='crane')){
  const h=14.15,roof=roofs.length
  roofs.push({x,z,h,j:1,crane:true,lx:x,lz:z+4.4,rx:x,rz:z-4.4})
  ceilings.push({x,z,w:3.65,d:3.65,base:h-.52,h:h-.09,k:'roof'})
  for(const s of [-1,1]){
   ceilings.push({x:x+s*3.52,z,w:.13,d:3.6,base:h-.1,h:h+.92,k:'parapet',roof})
   for(const j of [-1,1])ceilings.push({x:x+j*2.35,z:z+s*3.52,w:1.25,d:.13,base:h-.1,h:h+.92,k:'parapet',roof})
  }
 }
 const caves=caveLayout(map)
 for(let c of caves){
  // Reserve an unobstructed entrance at each end and a pocket off the main passage.
  walls=walls.filter(o=>Math.abs(o.x-c.x)>c.w+o.w+1||Math.abs(o.z-c.z)>c.d+o.d+5)
  med=med.filter(o=>Math.abs(o.x-c.x)>c.w+1||Math.abs(o.z-c.z)>c.d+2)
  med.push({x:c.x+7*c.j,z:c.z,cool:0})
 }
 if(frontier){
  lab(99,78,12,10);lab(-99,35,12,10)
  block(97,166,9);block(-96,91,9);block(95,17,8)
  low(98,54,7);low(-100,152,8);low(-99,66,9);low(98,103,8)
  trees([[96,188],[-92,177],[104,144],[-105,134],[94,121],[-92,115],[106,92],[-105,86],[90,68],[-93,49],[106,27],[-94,9],[104,5]])
 }
 const halls=lodges(walls,ceilings,doors)
 const {huts,loot}=furnish(map,walls,ceilings,doors,med,frontier)
 for(const h of huts)h.maxHP=h.hp
 for(const h of halls){
  Object.assign(h,{w:6,d:6,hp:320,maxHP:320})
  if(h.levels===3)loot.push({x:h.x+4,z:h.z+4,y:8,hall:h.id,k:10,at:0})
 }
 for(const h of [...halls,...huts]){
  const lodge=!!h.levels,w=lodge?6:h.w,d=lodge?6:h.d
  const r={x:h.x,z:h.z,w,d,h:lodge?h.levels*4+.06:4.64,lx:h.x-w-1.25,lz:h.z,building:true}
  if(lodge){
   r.hall=h.id;r.hatch={x:h.x+.92,z:h.z+(h.levels===3?4.35:-4.35)}
  }else r.hut=h.id
  roofs.push(r)
 }
 for(let o of walls){
  let y=terrain(o.x,o.z,map)
  if(y){o.h+=y;o.base=y-3;o.slope=true}
 }
 for(let m of med)m.y=floor(m.x,m.z,map)
 for(let c of caves){
  const side=(s,inner,z,d)=>add(c.x+s*(c.w+inner)/2,c.z+z,c.w-inner,2*d,7,'cliff',-3)
  side(-c.j,5.8,0,c.d)
  side(c.j,9.5,0,5)
  for(let s of [-1,1]){
   side(c.j,5.8,s*(c.d+5)/2,(c.d-5)/2)
   add(c.x+s*4.25,c.z+s*c.d*.48,3.1,4,2.75,'spire')
  }
  for(let k=0;k<8;k++){
   let f=(k+.5)/4-1
   ceilings.push({x:c.x,z:c.z+f*c.d,w:c.w,d:c.d/8,h:9+15*(1-Math.abs(f)),k:'vault',base:6})
  }
 }
 return {map,span,frontier,halls,caves,walls,ceilings,vehicles,posts,med,pads,doors,roofs,huts,loot,solid:walls.concat(ceilings,doors),structure(id,hp,house=false){
  const h=(house?halls:huts)[id],key=house?"hall":"hut"
  if(!h||h.hp===hp)return
  const change=!!h.hp!==!!hp
  h.hp=hp
  if(!change)return
  const intact=o=>(o.hut==null||huts[o.hut].hp)&&(o.hall==null||halls[o.hall].hp)
  this.walls=walls.filter(intact);this.ceilings=ceilings.filter(intact)
  for(const d of doors)if(d[key]===id){d.broken=!hp;d.open=!hp}
  this.solid=this.walls.concat(this.ceilings,doors)
  if(!hp)for(const a of [...(this.players||[]),...(this.squad||[]),this.yeti])if(a&&([a.roof,a.climb?.n].some(n=>roofs[n]?.[key]===id)||house&&!a.air&&Math.abs(a.x-h.x)<6.3&&Math.abs(a.z-h.z)<6.3&&a.y<=4*h.levels+1)){
   a.roof=-1;a.climb=null;a.leap=null;a.mounted=false;a.y=floor(a.x,a.z,map)
  }
  if(this.traps)this.traps=this.traps.filter(t=>!doors[t.door]?.broken)
  cache.delete(this)
 }}
}
export function blocked(g,x,z,r=.45,ignoreDoors=false,y=0){
 return (y>0&&g.halls?.some(h=>h.hp&&Math.abs(x-h.x)<6+r&&Math.abs(z-h.z)<6+r&&(Math.abs(x-h.x)>5.6-r||Math.abs(z-h.z)>5.6-r||Math.abs(z-h.z)<.2+r&&Math.abs(x-h.x)>2-r&&Math.abs(x-h.x)<2.54+r)))||Math.abs(x)>(g.span||radius)-r||Math.abs(z)>extent-r||(!ignoreDoors&&g.doors.some(o=>!o.open&&Math.abs(o.base-y)<2.1&&Math.abs(o.x-x)<o.w+r&&Math.abs(o.z-z)<o.d+r))||g.walls.some(o=>(o.k!=='lintel')&&(o.k!=='divider'||o.h>y)&&Math.abs(o.x-x)<o.w+r&&Math.abs(o.z-z)<o.d+r)
}
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const bearing=(a,b)=>Math.atan2(b.x-a.x,a.z-b.z)
export const clamp=(x,l,h)=>Math.min(h,Math.max(l,x))
export const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x))
// Slab test against static scenery. Returns distance in world units.
export function ray(g,x,y,z,dx,dy,dz,limit=260,pad=0,contact=null){
 let surface=null
 let end=limit
 for(let o of g.solid){
  if(o.open)continue
  let u=o.x-x,v=o.z-z,w=o.w+pad,d=o.d+pad
  if(Math.abs(u)>Math.abs(dx)*end+w||Math.abs(v)>Math.abs(dz)*end+d)continue
  let near=0,far=end
  if(dx){let a=(u-w)/dx,b=(u+w)/dx;near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b))}
  if(near>far)continue
  if(dz){let a=(v-d)/dz,b=(v+d)/dz;near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b))}
  if(near>far)continue
  if(dy){let a=(o.base-y)/dy,b=(o.h-y)/dy;near=Math.max(near,Math.min(a,b));far=Math.min(far,Math.max(a,b))}
  else if(y<o.base||y>o.h)continue
  if(near<=far){end=near;surface=o}
 }
 if(y+Math.min(0,end*dy)<25){
  for(let t=0;t<end;t+=.75){
   if(y+t*dy<terrain(x+t*dx,z+t*dz,g.map)-.001){
    let lo=Math.max(0,t-1),hi=t
    for(let i=0;i<6;i++){let mid=(lo+hi)*.5;if(y+dy*mid<terrain(x+mid*dx,z+mid*dz,g.map))hi=mid;else lo=mid}
    end=hi;surface=null;break
   }
  }
 }
 // Deck surface, including the sloping portion.
 if(dy<0||y<5)for(let j of [-1,1]){
  let t=(5-y)/dy
  if(t>0&&t<end&&Math.abs(x+dx*t-48*j)<5.1&&j*(z+dz*t)>=37&&j*(z+dz*t)<=47){end=t;surface=null}
  t=(5*(65-j*z)-18*y)/(18*dy+5*j*dz)
  if(t>0&&t<end&&Math.abs(x+dx*t-48*j)<5.1&&j*(z+dz*t)>=47&&j*(z+dz*t)<=65){end=t;surface=null}
 }
 if(contact&&end<limit){
  const X=x+dx*end,Y=y+dy*end,Z=z+dz*end
  if(surface){
   const o=surface,ax=Math.abs(Math.abs(X-o.x)-o.w),az=Math.abs(Math.abs(Z-o.z)-o.d),ay=Math.min(Math.abs(Y-o.h),Math.abs(Y-o.base))
   const axis=ay<Math.min(ax,az)?'y':ax<az?'x':'z'
   contact.face=axis==='x'?Math.sign(X-o.x):axis==='y'?(Y>=(o.base+o.h)/2?2:-2):3*Math.sign(Z-o.z)
   contact.kind=contact.face===2?'snow':o.k
  }else{contact.kind='snow';contact.face=2}
 }
 return end
}
export function sight(g,a,b,ya,yb,pad=0){
 let d=dist(a,b)||.001
 return ray(g,a.x,ya,a.z,(b.x-a.x)/d,(yb-ya)/d,(b.z-a.z)/d,d,pad)>=d-.01
}
const cache=new WeakMap()
export function path(g,a,b){
 // Navigation uses the same footprints as movement, including barriers on slopes.
 let clear=p=>{
  let dx=p.x-a.x,dz=p.z-a.z
  for(const o of g.walls){
   if(o.k==='lintel')continue
   const w=o.w+.45,d=o.d+.45,x=o.x-a.x,z=o.z-a.z
   if(Math.abs(x)>w+Math.abs(dx)||Math.abs(z)>d+Math.abs(dz))continue
   if(Math.abs(x-dx*.5)<=w+Math.abs(dx*.5)&&Math.abs(z-dz*.5)<=d+Math.abs(dz*.5)&&
      Math.abs(x*dz-z*dx)<w*Math.abs(dz)+d*Math.abs(dx))return false
  }
  return true
 }
 if(clear(b))return bearing(a,b)
 const width=g.span||radius
 let n=2*width+1,size=n*(extent*2+1),x=i=>i%n-width,z=i=>Math.floor(i/n)-extent
 if(!cache.has(g)){
  let free=new Uint8Array(size);free.fill(1)
  for(let i=0;i<size;i++)if(Math.abs(x(i))===width||Math.abs(z(i))===extent)free[i]=0
  for(let o of g.walls)if(o.k!=='lintel'){
   for(let j=Math.ceil(o.z-o.d-.49);j<=o.z+o.d+.49;j++)
    for(let k=Math.ceil(o.x-o.w-.49);k<=o.x+o.w+.49;k++)free[(j+extent)*n+k+width]=0
  }
  cache.set(g,{free,prev:new Int32Array(size),q:new Int32Array(size)})
 }
 let {free,prev,q}=cache.get(g)
 const start=Math.round(a.x)+width+(Math.round(a.z)+extent)*n
 let end=1,best=start,cost=Infinity
 q[0]=start;prev.fill(-1);prev[start]=start
 for(let k=0;k<end;k++){
  let u=q[k],d=(x(u)-b.x)**2+(z(u)-b.z)**2
  if(d<cost){cost=d;best=u;if(cost<1)break}
  for(let j=0;j<4;j++){let v=u+(j===0?1:j===1?-1:j===2?n:-n);if(free[v]&&prev[v]===-1){prev[v]=u;q[end++]=v}}
 }
 while(best!==start){
  let p={x:x(best),z:z(best)}
  if(prev[best]===start||(dist(a,p)<24&&clear(p)))return bearing(a,p)
  best=prev[best]
 }
 return bearing(a,b)
}
