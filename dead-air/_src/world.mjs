import {basinPaths} from './alpine.mjs'
export const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
export const rng=seed=>()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export const sites=[
 ['Port Rime',-262,-266,1],['Black Ridge',4,-284,54],['North Airfield',264,-258,9],
 ['Glacier Lift',-285,-6,35],['Beacon Village',0,0,14],['Relay Six',284,0,25],
 ['Frost Dam',-268,266,16],['Mirror Lake',0,277,0],['Pinewatch',265,256,18],['Vault 09',-131,120,6]
].map(([name,x,z,h],i)=>({name,x,z,h,i}))
export const roads=[[0,1],[1,2],[0,3],[1,4],[2,5],[3,4],[4,5],[3,6],[6,7],[7,8],[5,8],[4,7],[9,6],[9,4],[9,3]].map(([u,v])=>[sites[u],sites[v]])
export function terrain(x,z){
 const a=Math.sin(x*.029+z*.011),b=Math.sin(z*.035-x*.009),c=Math.cos(x*.054+z*.027)
 let y=12+6*a+5*b+3*c+25*Math.max(0,Math.sin(x*.017-z*.021))**3
 // A scooped valley with wind-loaded banks. Apply before grading the
 // settlements so roofs, roads into town and helipads keep their level base.
 for(const q of basinPaths){
  const u=(x-q.x)*q.dir/76,v=(z-q.z)/53
  if(Math.abs(u)>=1||Math.abs(v)>=1)continue
  const saddle=(1-u*u)**2*(1-v*v)**2
  y+=saddle*(v*v*91-5.6-6*u+1.7*Math.sin(x*.14+z*.05))
 }
 for(const o of sites){
  const r=(x-o.x)**2+(z-o.z)**2
  if(r>19321)continue
  const t=clamp((Math.sqrt(r)-(o.i===7?87:67))/(o.i===7?52:72),0,1)
  y=o.h+(y-o.h)*t*t*(3-2*t)
 }
 const edge= Math.max(0,Math.max(Math.abs(x),Math.abs(z))-395)
 return y+edge*(.55+.18*a+.17*c)+Math.min(1,edge/55)*(14*b+12*c+5*Math.sin(x*.37+z*.42))
}
const bin=(x,z)=>Math.floor(x/16)*128+Math.floor(z/16)
export function field(){
 const rand=rng(3041),blocks=[],bins=new Map(),trees=[],loot=[],rides=[],homes=[]
 function block(x,z,w,d,h,k,base=terrain(x,z),tone=0){
  const o={x,z,w,d,h:base+h,base,k,tone}
  blocks.push(o)
  for(let a=x-w-3;a<=x+w+19;a+=16)for(let b=z-d-3;b<=z+d+19;b+=16){
   let n=bin(a,b);if(!bins.has(n))bins.set(n,[])
   bins.get(n).push(o)
  }
 }
 for(let o of sites){
  const {x,z,h,i}=o
  const put=(a,b,w,d,t,k,c=0)=>block(x+a,z+b,w,d,t,k,h,c)
  const house=(a,b,levels)=>{
   const first=blocks.length,top=levels*3.7,roof=h+top
   homes.push({x:x+a,z:z+b,y:h,top:roof,hp:3})
   for(let s of [-1,1]){
    put(a+s*6,b,.22,5,top,'wall',i)
    for(let f of [-1,1]){
     put(a+f*4,b+s*5,2,.22,1,'wall',i)
     put(a+f*5.6,b+s*5,.4,.22,top,'wall',i)
     put(a+f*2,b+s*5,.45,.22,top,'wall',i)
    }
    block(x+a,z+b+s*5,6,.22,top-2.45,'wall',h+2.45,i)
    if(levels===2)block(x+a,z+b+s*5,2.7,.24,1.45,'glass',h+4.7)
   }
   block(x+a,z+b,6.42,5.45,.32,'roof',roof-.32)
   put(a+3,b-1,1.4,.8,1.25,'case')
   for(let n=first;n<blocks.length;n++)blocks[n].home=homes.length-1
   loot.push({x:x+a+(i===5&&a===-25?-3:0),z:z+b,y:h})
  }
  if(i!==7){
   house(-25,-18,2);house(26,18,i%2?1:2)
   if([3,4,8,1].includes(i)){house(-24,25,1);house(24,-24,2)}
   for(let s of [-1,1]){put(10*s,9*s,2,1.05,1.45,'case');put(-14*s,12*s,3,.6,1.2,'barrier')}
   if(i===0||i===2||i===6||i===9)for(let n=0;n<10;n++)put(16+8*(n%4),-18-7*Math.floor(n/4),3.55,1.45,2.86,'cargo',n%3)
   if(i===0)for(let a of [-44,44])put(a,-12,2.4,2.4,22,'crane')
   if(i===1||i===5||i===4)put(14,-14,2.6,2.6,20,'mast')
   if(i===2){put(-42,19,10,15,9,'hangar');put(-16,29,2,2,16,'mast')}
   if(i===3)for(let n=0;n<4;n++)put(-49,-45+n*28,.55,.55,11,'lift')
   if(i===5)for(let a of [-40,-21])put(a,28,6,6,10,'dome')
   if(i===6)for(let j=0;j<5;j++)put(11+j*9,36,4.5,2.5,8+j%2*4,'dam')
   if(i===9){put(-23,24,12,9,5,'bunker');put(26,-36,8,7,4,'bunker')}
  }else for(let n=0;n<9;n++)put(27*Math.sin(n*2.4),29*Math.cos(n*2.4),2,1,1.6,'ice')
  loot.push({x:x+7,z:z-6,y:h},{x:x-8,z:z+5,y:h})
  for(const [a,b,type] of [[-6,12,'sled'],[6,-18,['heli','tank','heli','sled','tank','heli','tank','sled','heli','tank'][i]]]){
   const max={sled:135,heli:360,tank:460}[type]
   rides.push({x:x+a,z:z+b,y:h,type,max,hp:max,driver:-1,yaw:0})
  }
 }
 for(let i=0;i<3400;i++){
  let x=rand()*840-420,z=rand()*840-420
  if(sites.some(o=>dist(o,{x,z})<(o.i===7?87:57))||roads.some(([a,b])=>{
   const u=b.x-a.x,v=b.z-a.z,t=clamp(((x-a.x)*u+(z-a.z)*v)/(u*u+v*v),0,1)
   return (a.x+u*t-x)**2+(a.z+v*t-z)**2<81
  }))continue
  if(rand()>.53&&Math.hypot(x-263,z-256)>183)continue
  let h=terrain(x,z)
  if(i%8===0)block(x,z,1+rand()*2,1+rand()*2,1.8+rand()*3,'rock',h)
  else{let size=6+rand()*11;trees.push({x,z,y:h,size});if(size>10)block(x,z,.38,.38,size*.6,'tree',h)}
 }
 // Rooftop stashes, arrival kits and roadside resupply.
 for(const o of homes)loot.push({x:o.x-3,y:o.top,z:o.z})
 for(const o of sites)for(const [a,b] of [[2,36],[-33,-7],[10,-39]]){
  const x=o.x+a,z=o.z+b,y=terrain(x,z)
  if(!blocks.some(q=>Math.abs(q.x-x)<q.w+1.6&&Math.abs(q.z-z)<q.d+1.6))loot.push({x,y,z})
 }
 for(const [a,b] of roads){
  const x=(a.x+b.x)/2+(a.z===b.z?0:6),z=(a.z+b.z)/2+(a.z===b.z?6:0)
  if(!blocks.some(q=>Math.abs(q.x-x)<q.w+1.6&&Math.abs(q.z-z)<q.d+1.6))loot.push({x,z,y:terrain(x,z)})
 }

 // Gaps between firs preserve the road and keep both station entrances usable.
 for(const [x,z] of [[207,-23],[211,14],[232,25],[243,-22],[239,-37],[265,-40],[269,8],[277,34],[310,-44],[327,40],[220,4],[318,-27],[227,-50],[243,56],[284,51],[252,7],[251,-45],[299,-40],[277,-62],[235,-56],[284,-46],[224,42]]){
  for(let i=0;i<3;i++){
   const a=x+Math.sin(i*2.3+x)*3,b=z+Math.cos(i*2.3+x)*3
   if(Math.abs(a-259)<8||Math.abs(a-284)<6||Math.abs(b)<5||Math.abs(a+b-226)<3)continue
   const size=9+(i*5+x)%10
   trees.push({x:a,z:b,size,y:terrain(a,b)});block(a,b,.32,.32,size*.62,'tree')
  }
 }
 for(const [x,z,w,d,h] of [[218,-13,2.4,1.8,2.4],[237,16,3,2.1,2.8],[249,-34,2,2,1.5],[279,19,2,3,2],[304,-41,2,1.5,2.2],[310,38,3,2,2.1],[240,-48,2,2,2.2],[204,10,2,1.6,1.9]])block(x,z,w,d,h,'rock')
 const decks=blocks.filter(o=>['crane','mast','lift'].includes(o.k)).map(o=>({...o,top:o.h+.75}))
 for(const d of decks)block(d.x,d.z,d.k==='lift'?3.5:4.5,2.5,.24,'platform',d.top-.24)
 return {blocks,bins,trees,rides,loot,homes,decks}
}
const empty=[]
export const nearby=(world,x,z)=>world.bins.get(bin(x,z))||empty
export function blocked(world,x,y,z,r=.48,height=1.78){
 if(Math.abs(x)>396||Math.abs(z)>396)return true
 for(const b of nearby(world,x,z))if(y<b.h-.02&&y+height>b.base&&Math.abs(x-b.x)<b.w+r&&Math.abs(z-b.z)<b.d+r)return true
 return false
}
// Grid traversal, exact ray against cover, sampled terrain.
export function trace(w,x,y,z,dx,dy,dz,max=450){
 let last=-1e7
 for(let t=0;t<max;t+=2.6){
  const u=x+dx*t,v=z+dz*t
  if(terrain(u,v)>y+dy*t){let a=Math.max(0,t-2.6);while(a<t&&terrain(x+dx*a,z+dz*a)<y+dy*a)a+=.16;return a}
  const n=bin(u,v)
  if(last===n)continue
  last=n
  for(let o of w.bins.get(n)||empty){
   const X=(o.x-x)/(dx||1e-9),Z=(o.z-z)/(dz||1e-9),W=o.w/Math.abs(dx||1e-9),D=o.d/Math.abs(dz||1e-9)
   const a=(o.base-y)/(dy||1e-9),b=(o.h-y)/(dy||1e-9)
   const start=Math.max(X-W,Z-D,Math.min(a,b),0)
   if(start<max&&Math.min(X+W,Z+D,Math.max(a,b))>=start)max=start
  }
 }
 return max
}
