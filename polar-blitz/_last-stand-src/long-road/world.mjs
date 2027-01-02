// The 2.7 km map: height field, supply road, landmarks, cover and every spatial query.
// Pure data, no rendering, so the simulation can also run under Node for tests.
// Axes: x east, z south. Yaw 0 looks north (-z), forward = (sin yaw, -cos yaw).
export const SIZE=2700,HALF=SIZE/2,N=1025,CELL=SIZE/(N-1)
const {abs,min,max,hypot,sin,cos,floor,sqrt,PI}=Math
export const clamp=(x,a=0,b=1)=>x<a?a:x>b?b:x
export const lerp=(a,b,t)=>a+(b-a)*t
export const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
export const wrap=a=>Math.atan2(sin(a),cos(a))
export function random(seed){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
const hash=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296}
export function noise(x,y){
 const i=floor(x),j=floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v)
 return lerp(lerp(hash(i,j),hash(i+1,j),a),lerp(hash(i,j+1),hash(i+1,j+1),a),b)
}
const fbm=(x,y)=>noise(x,y)*.53+noise(x*2.1+7,y*2.1-3)*.28+noise(x*4.3-11,y*4.3+5)*.19

const line=[[-1120,1085],[-1000,1030],[-830,980],[-620,905],[-400,832],[-120,740],[150,650],[360,575],[520,455],[590,300],[520,140],[350,45],[140,30],[-50,-20],[-190,-140],[-250,-290],[-262,-430],[-258,-580],[-225,-690],[-90,-765],[110,-800],[330,-785],[540,-800],[730,-880],[870,-965],[985,-1030]]
const riverZ=x=>-555+46*sin(x/210+1.1)+14*sin(x/71)
export const RIVER=-15

function roadPath(){
 const raw=[]
 for(let i=0;i<line.length-1;i++){
  const p=[line[max(0,i-1)],line[i],line[i+1],line[min(line.length-1,i+2)]]
  for(let k=0;k<60;k++){
   const t=k/60,t2=t*t,t3=t2*t
   raw.push([0,1].map(a=>.5*(2*p[1][a]+(p[2][a]-p[0][a])*t+(2*p[0][a]-5*p[1][a]+4*p[2][a]-p[3][a])*t2+(3*p[1][a]-p[0][a]-3*p[2][a]+p[3][a])*t3)))
  }
 }
 raw.push(line.at(-1))
 const out=[];let left=0
 for(let i=1;i<raw.length;i++){
  const [ax,az]=raw[i-1],[bx,bz]=raw[i],l=hypot(bx-ax,bz-az)
  while(left<=l){out.push({x:lerp(ax,bx,left/l),z:lerp(az,bz,left/l)});left+=STEP}
  left-=l
 }
 return out
}
export const STEP=3

export const ZONES=[
 {id:'mile',name:'The Dead Mile',from:330,to:1330,open:true,tip:'Open, empty road. Trucks can swerve, so lay mines in a wide band. Huge sight lines for the Lynx.'},
 {id:'pine',name:'Blackpine Forest',from:1560,to:2610,tip:'Nowhere to turn. Blow C4 beside a tree to drop it across the road.'},
 {id:'bridge',name:"Widow's Bridge",from:2690,to:2880,tip:'Put C4 on the deck. Blow it while they are crossing.'},
 {id:'throat',name:'The Throat',from:3010,to:3620,tip:'Narrow canyon. Set off an explosion at a snow cornice to start an avalanche.'},
]

export function createWorld(seed=2027){
 const rnd=random(seed)
 const road=roadPath(),count=road.length,length=(count-1)*STEP
 road.forEach((p,i)=>{
  const a=road[max(0,i-1)],b=road[min(count-1,i+1)],l=hypot(b.x-a.x,b.z-a.z)
  p.tx=(b.x-a.x)/l;p.tz=(b.z-a.z)/l;p.yaw=Math.atan2(p.tx,-p.tz);p.river=abs(p.z-riverZ(p.x))
 })
 // Zones are authored in approximate metres, then pinned to the real bridge.
 let mid=0;road.forEach((p,i)=>{if(p.river<road[mid].river&&abs(p.x+260)<90)mid=i})
 const bridge={s:mid*STEP,half:45,down:false,x:road[mid].x,z:road[mid].z,yaw:road[mid].yaw}
 const zones=ZONES.map(z=>({...z}))
 zones[2].from=bridge.s-75;zones[2].to=bridge.s+75
 zones[1].to=bridge.s-120;zones[3].from=bridge.s+190;zones[3].to=bridge.s+800
 for(const z of zones){const p=road[floor((z.from+z.to)/2/STEP)];z.x=p.x;z.z=p.z}
 const [mile,pine,,throat]=zones
 const inside=(z,s,soft=70)=>smooth(z.from-soft,z.from+soft*.3,s)*(1-smooth(z.to-soft*.3,z.to+soft,s))

 // Nearest road sample on a 10 m grid, refined per query.
 const G=270,near=new Int16Array(G*G)
 for(let j=0;j<G;j++)for(let i=0;i<G;i++){
  const x=(i+.5)*10-HALF,z=(j+.5)*10-HALF;let best=1e12,k=0
  for(let n=0;n<count;n+=3){const d=(road[n].x-x)**2+(road[n].z-z)**2;if(d<best){best=d;k=n}}
  near[j*G+i]=k
 }
 function toRoad(x,z){
  const c=near[clamp(floor((z+HALF)/10),0,G-1)*G+clamp(floor((x+HALF)/10),0,G-1)]
  let best=1e12,k=c
  for(let n=max(0,c-5);n<=min(count-1,c+5);n++){const d=(road[n].x-x)**2+(road[n].z-z)**2;if(d<best){best=d;k=n}}
  const p=road[k],along=(x-p.x)*p.tx+(z-p.z)*p.tz,lat=-(x-p.x)*p.tz+(z-p.z)*p.tx
  return {s:clamp(k*STEP+along,0,length),d:hypot(lat,max(0,abs(along)-STEP)),lat,i:k}
 }
 const base=(x,z)=>{
  const hills=(fbm(x/430,z/430)-.5)*105+(fbm(x/120+9,z/120)-.5)*24+(noise(x/31,z/31)-.5)*2.4
  return hills+12
 }
 // Road elevation follows smoothed hills.
 let ys=road.map(p=>base(p.x,p.z)*.55)
 for(let pass=0;pass<3;pass++){
  const w=22,acc=[0];ys.forEach((y,i)=>acc.push(acc[i]+y))
  ys=ys.map((_,i)=>{const a=max(0,i-w),b=min(count-1,i+w);return (acc[b+1]-acc[a])/(b+1-a)})
 }
 const deck=max(7,ys[mid])
 road.forEach((p,i)=>{const t=1-smooth(50,210,abs(i*STEP-bridge.s));p.y=lerp(ys[i],deck,t)})
 bridge.y=deck

 const H=new Float32Array(N*N)
 const overlooks=[]
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const x=i*CELL-HALF,z=j*CELL-HALF,r=toRoad(x,z),p=road[r.i]
  let h=base(x,z)
  const edge=max(abs(x),abs(z))
  const flat=inside(mile,r.s,120)*(1-smooth(150,370,r.d))
  h=lerp(h,p.y+(noise(x/47,z/47)-.45)*4.5+smooth(150,240,r.d)*9,flat)
  // A long firing ridge looks down on the Dead Mile from the south side.
  if(r.lat>0)h+=inside(mile,r.s,60)*25*Math.exp(-(((r.d-215)/58)**2))*(.65+.6*noise(x/90,z/90))
  const wood=inside(pine,r.s)*(1-smooth(60,210,r.d));h=lerp(h,p.y+(h-p.y)*.42+smooth(10,60,r.d)*5,wood)
  const gorge=inside(throat,r.s,60)
  if(gorge>0){
   const wall=smooth(10.5,37,r.d)*(34+15*noise(x/38,z/38))*(1-smooth(150,330,r.d)*.7)
   h=lerp(h,p.y+wall+(noise(x/13,z/13)-.5)*5*smooth(12,26,r.d),gorge*(1-smooth(180,330,r.d)))
  }
  h=lerp(h,p.y-.03,1-smooth(7.5,p.river<60?16:31,r.d))
  const rd=abs(z-riverZ(x));h=lerp(h,RIVER+.5*noise(x/9,z/9),1-smooth(17,43,rd))
  h+=smooth(1120,HALF,edge)*(120+120*fbm(x/170,z/170))*smooth(18,95,r.d)
  // Level ground for the fortress and the tunnel mouth.
  const fort=1-smooth(95,185,hypot(x-985,z+1030));h=lerp(h,road[count-1].y-.03,fort)
  H[j*N+i]=h
 }
 const at=(i,j)=>H[clamp(j,0,N-1)*N+clamp(i,0,N-1)]
 function height(x,z){
  const u=clamp((x+HALF)/CELL,0,N-1.001),v=clamp((z+HALF)/CELL,0,N-1.001),i=floor(u),j=floor(v),a=u-i,b=v-j,k=j*N+i
  // Matches the triangle split used by the renderer.
  return a+b<1?H[k]+(H[k+1]-H[k])*a+(H[k+N]-H[k])*b:H[k+N+1]+(H[k+N]-H[k+N+1])*(1-a)+(H[k+1]-H[k+N+1])*(1-b)
 }
 function normal(x,z,e=2){
  const nx=height(x-e,z)-height(x+e,z),nz=height(x,z-e)-height(x,z+e),l=hypot(nx,2*e,nz)
  return [nx/l,2*e/l,nz/l]
 }

 const boxes=[],trees=[],rocks=[],props=[],towers=[],barrels=[],cornices=[],poles=[]
 const C=16,M=Math.ceil(SIZE/C),grid=Array.from({length:M*M},()=>null)
 const cell=(x,z)=>clamp(floor((z+HALF)/C),0,M-1)*M+clamp(floor((x+HALF)/C),0,M-1)
 const index=(k,o,r)=>{
  for(let j=clamp(floor((o.z-r+HALF)/C),0,M-1);j<=clamp(floor((o.z+r+HALF)/C),0,M-1);j++)
   for(let i=clamp(floor((o.x-r+HALF)/C),0,M-1);i<=clamp(floor((o.x+r+HALF)/C),0,M-1);i++){
    const c=grid[j*M+i]??={tree:[],rock:[],box:[]};c[k].push(o)
   }
 }
 const along=(s,lat=0)=>{
  s=clamp(s,0,length);const i=min(count-2,floor(s/STEP)),t=s/STEP-i,a=road[i],b=road[i+1]
  const tx=lerp(a.tx,b.tx,t),tz=lerp(a.tz,b.tz,t),l=hypot(tx,tz)
  return {x:lerp(a.x,b.x,t)-tz/l*lat,z:lerp(a.z,b.z,t)+tx/l*lat,y:lerp(a.y,b.y,t),yaw:Math.atan2(tx,-tz),tx:tx/l,tz:tz/l}
 }
 // Oriented boxes: local (lx, lz) offsets inside a rotated site.
 function site(x,z,yaw,y){
  const c=cos(yaw),s=sin(yaw),gy=y??height(x,z)
  return {x,z,y:gy,yaw,at:(lx,lz)=>({x:x+lx*c-lz*s,z:z+lx*s+lz*c}),
   box(kind,lx,lz,w,d,y0,y1,turn=0,extra){
    const p=this.at(lx,lz),o={kind,x:p.x,z:p.z,w:w/2,d:d/2,y0:gy+y0,y1:gy+y1,yaw:yaw+turn,...extra}
    o.c=cos(o.yaw);o.s=sin(o.yaw);boxes.push(o);index('box',o,hypot(o.w,o.d));return o
   }}
 }
 const clear=[]
 const claim=(x,z,r)=>clear.push({x,z,r})
 function tower(x,z,yaw,name){
  const t=site(x,z,yaw);claim(x,z,9)
  for(const a of [-1,1])for(const b of [-1,1])t.box('post',a*1.8,b*1.8,.34,.34,-.6,8.6)
  t.box('deck',0,0,4.6,4.6,8.3,8.6)
  for(const a of [-1,1]){t.box('rail',a*2.2,0,.14,4.6,8.6,9.5);t.box('rail',0,a*2.2,4.6,.14,8.6,9.5)}
  t.box('roof',0,0,5.2,5.2,11.6,11.85)
  towers.push({x,z,y:t.y+8.6,foot:t.at(0,3.4),name})
 }
 // The Dead Mile: a closed filling station, abandoned cars and a line of dead telegraph poles.
 const stop=along(820,-24),gas=site(stop.x,stop.z,stop.yaw-PI/2,stop.y-.05);claim(stop.x,stop.z,40)
 gas.box('canopy',0,-8,15,8,4.6,5.2);for(const x of [-6,6])gas.box('post',x,-8,.5,.5,0,4.6)
 for(const x of [-3,3])gas.box('pump',x,-8,.8,.55,0,1.7)
 gas.box('wall',0,6,16,7.5,0,4);gas.box('sign',-13,-12,.5,2.6,0,8)
 for(const [x,z] of [[11,3],[12.6,4.4],[11.3,6]]){const p=gas.at(x,z);barrels.push({x:p.x,z:p.z,y:gas.y,hp:30,i:barrels.length,big:true})}
 const cars=[[460,-9,.5],[610,11,-.4],[742,-8.4,1.3],[905,9,.25],[1010,-12,-.9],[1085,10,.15],[1210,-9,.6]]
 for(const [s,l,turn] of cars){const p=along(s,l),c=site(p.x,p.z,p.yaw+turn,height(p.x,p.z));claim(p.x,p.z,5);c.box('car',0,0,1.9,4.3,-.1,1.35)}
 for(let s=350;s<1340;s+=46){const p=along(s,10.5);poles.push({x:p.x,z:p.z,y:height(p.x,p.z),yaw:p.yaw});const o={x:p.x,z:p.z,r:.17,y:height(p.x,p.z)-.3,h:8.5,pole:true};index('tree',o,1)}
 for(const [s,lat,n] of [[560,205,'South ridge'],[1040,212,'East ridge']]){const p=along(s,lat);tower(p.x,p.z,p.yaw,n)}
 // Blackpine: a sawmill yard beside the road, two hunting lodges and log stacks.
 const mill=along(pine.from+430,44),saw=site(mill.x,mill.z,mill.yaw+PI/2);claim(mill.x,mill.z,33)
 saw.box('barn',0,10,18,9,-2,6);saw.box('wall',-14,-3,5,5,-2,3.2);for(const x of [3,9])saw.box('logs',x,-6,2.6,8,-.8,1.7)
 for(const [s,lat] of [[pine.from+170,-52],[pine.from+790,58]]){const p=along(s,lat),l=site(p.x,p.z,p.yaw+.4);claim(p.x,p.z,13);l.box('lodge',0,0,8,6.5,-2,4.2)}
 for(const s of [250,610,840]){const p=along(pine.from+s,s%2?12:-13),l=site(p.x,p.z,p.yaw+.2);claim(p.x,p.z,7);l.box('logs',0,0,2.4,7,-.6,1.6)}
 {const p=along(pine.from+600,72);tower(p.x,p.z,p.yaw,'Ranger tower')}
 {const p=along(bridge.s-150,70);tower(p.x,p.z,p.yaw,'Bridge tower')}
 {const p=along(bridge.s+165,-88);tower(p.x,p.z,p.yaw,'Gorge tower')}
 // Cornices hang on the canyon rim above the road.
 for(const [s,side] of [[throat.from+170,1],[throat.from+420,-1]]){
  const p=along(s,side*35),f=along(s);cornices.push({x:p.x,z:p.z,y:height(p.x,p.z),s,side,road:f,down:false,i:cornices.length})
 }
 // Tunnel mouth and fortress.
 const gate=along(0),tun=site(gate.x,gate.z,gate.yaw,gate.y);claim(gate.x,gate.z,30)
 for(const a of [-1,1])tun.box('tunnel',a*7,2,4,26,-1,10);tun.box('tunnel',0,2,18,26,7,11)
 const end=along(length),fort=site(end.x,end.z,end.yaw,end.y-.05);claim(end.x,end.z,150)
 for(const a of [-1,1]){
  fort.box('bastion',a*36,0,52,7,-3,15);fort.box('bastion',a*60,-46,7,92,-3,15)
  fort.box('tower',a*12,1,9,10,-3,22);fort.box('tower',a*60,0,13,13,-3,25);fort.box('tower',a*60,-92,13,13,-3,25)
 }
 fort.box('bastion',0,-92,120,7,-3,15);fort.box('lintel',0,0,16,6,9.5,15);fort.box('keep',0,-62,44,30,-3,31);fort.box('keep',0,-62,22,18,31,44)
 const extracts=[along(930,118),along(pine.from+430,70),along(bridge.s+165,95)].map((p,i)=>({x:p.x,z:p.z,y:height(p.x,p.z),name:['Dry lake','Sawmill yard','North bank'][i]}))
 extracts.forEach(e=>claim(e.x,e.z,12))
 const drops=[
  {name:'South ridge',zone:'mile',...pick(along(700,225))},{name:'Filling station',zone:'mile',...pick(along(845,-62))},
  {name:'Sawmill',zone:'pine',...pick(along(pine.from+395,78))},{name:'West timber',zone:'pine',...pick(along(pine.from+780,-66))},
  {name:'Bridge bank',zone:'bridge',...pick(along(bridge.s-120,48))},{name:'Canyon rim',zone:'throat',...pick(along(throat.from+300,82))},
 ]
 function pick(p){claim(p.x,p.z,7);return {x:p.x,z:p.z,yaw:0}}
 for(const d of drops){const p=toRoad(d.x,d.z),q=along(p.s);d.yaw=Math.atan2(q.x-d.x,-(q.z-d.z))}

 const free=(x,z,pad=0)=>clear.every(c=>hypot(c.x-x,c.z-z)>c.r+pad)
 const wood=new Float32Array(256*256)
 for(let j=0;j<396;j++)for(let i=0;i<396;i++){
  const x=(i+.15+rnd()*.7)*6.8-HALF,z=(j+.15+rnd()*.7)*6.8-HALF,roll=rnd(),size=rnd(),tone=rnd()
  const r=toRoad(x,z);if(r.d<8.4)continue
  const edge=max(abs(x),abs(z));if(edge>1290)continue
  let p=smooth(.47,.68,fbm(x/210+40,z/210))*.4
  p=max(p,inside(pine,r.s,90)*(1-smooth(190,420,r.d))*(r.d<15?.34:r.d<85?.8:.6))
  p*=1-inside(mile,r.s,90)*(1-smooth(150,300,r.d))*.985
  p*=1-inside(throat,r.s,60)*(1-smooth(40,90,r.d))
  if(roll>p||abs(z-riverZ(x))<41||!free(x,z))continue
  const n=normal(x,z);if(n[1]<.79)continue
  const t={x,z,y:height(x,z)-.15,h:8.5+size*size*9.5,tone,r:.3+.14*size,i:trees.length,down:false}
  trees.push(t);index('tree',t,1.5)
  wood[clamp(floor((z+HALF)/SIZE*256),0,255)*256+clamp(floor((x+HALF)/SIZE*256),0,255)]+=.34
 }
 for(let n=0;n<1500;n++){
  const close=n<640,a=along(rnd()*length,(rnd()<.5?-1:1)*(close?9+rnd()*rnd()*110:0))
  const x=close?a.x:(rnd()-.5)*2500,z=close?a.z:(rnd()-.5)*2500,r=.7+rnd()*rnd()*2.1
  if(toRoad(x,z).d<7+r||!free(x,z,r)||abs(z-riverZ(x))<40)continue
  const o={x,z,r,y:height(x,z)+r*.16,turn:rnd()*6.28,flat:.62+rnd()*.35};rocks.push(o);index('rock',o,r)
 }

 function onBridge(x,z){
  if(bridge.down)return false
  const dx=x-bridge.x,dz=z-bridge.z;if(dx*dx+dz*dz>3200)return false
  const r=toRoad(x,z);return r.d<4.6&&abs(r.s-bridge.s)<=bridge.half+3
 }
 // Highest standable surface at or below the feet (with a step-up allowance).
 function ground(x,z,y=1e9,step=.55){
  let g=height(x,z)
  if(onBridge(x,z)&&y>bridge.y-1.6)g=max(g,toRoadY(x,z))
  const c=grid[cell(x,z)]
  if(c)for(const o of c.box){
   if(o.y1>y+step||o.y1<=g)continue
   const dx=x-o.x,dz=z-o.z;if(abs(dx*o.c+dz*o.s)<=o.w+.12&&abs(-dx*o.s+dz*o.c)<=o.d+.12)g=o.y1
  }
  return g
 }
 const toRoadY=(x,z)=>along(toRoad(x,z).s).y+.05
 // Push a circle out of trunks, rocks and walls.
 function collide(p,r=.35,tall=1.7){
  let hit=false
  for(let pass=0;pass<2;pass++){
   const ci=clamp(floor((p.x+HALF)/C),0,M-1),cj=clamp(floor((p.z+HALF)/C),0,M-1)
   for(let j=max(0,cj-1);j<=min(M-1,cj+1);j++)for(let i=max(0,ci-1);i<=min(M-1,ci+1);i++){
    const c=grid[j*M+i];if(!c)continue
    for(const t of c.tree){
     if(t.down)continue
     const dx=p.x-t.x,dz=p.z-t.z,m=t.r+r,d2=dx*dx+dz*dz;if(d2>=m*m||p.y>t.y+t.h)continue
     const d=sqrt(d2)||.01;p.x=t.x+dx/d*m;p.z=t.z+dz/d*m;hit=true
    }
    for(const t of c.rock){
     const top=t.y+t.r*t.flat;if(p.y>top-.35)continue
     const dx=p.x-t.x,dz=p.z-t.z,m=t.r*.86+r,d2=dx*dx+dz*dz;if(d2>=m*m)continue
     const d=sqrt(d2)||.01;p.x=t.x+dx/d*m;p.z=t.z+dz/d*m;hit=true
    }
    for(const o of c.box){
     if(p.y>=o.y1-.5||p.y+tall<=o.y0)continue
     const dx=p.x-o.x,dz=p.z-o.z;let u=dx*o.c+dz*o.s,v=-dx*o.s+dz*o.c
     const qu=clamp(u,-o.w,o.w),qv=clamp(v,-o.d,o.d),eu=u-qu,ev=v-qv,d2=eu*eu+ev*ev
     if(d2>=r*r)continue
     if(d2>1e-8){const d=sqrt(d2);u=qu+eu/d*r;v=qv+ev/d*r}
     else if(o.w-abs(u)<o.d-abs(v))u=(u<0?-1:1)*(o.w+r)
     else v=(v<0?-1:1)*(o.d+r)
     p.x=o.x+u*o.c-v*o.s;p.z=o.z+u*o.s+v*o.c;hit=true
    }
   }
  }
  p.x=clamp(p.x,-1290,1290);p.z=clamp(p.z,-1290,1290)
  return hit
 }
 function slab(o,x,y,z,dx,dy,dz,len){
  const px=x-o.x,pz=z-o.z,u=px*o.c+pz*o.s,v=-px*o.s+pz*o.c,a=dx*o.c+dz*o.s,b=-dx*o.s+dz*o.c
  let t0=0,t1=len
  for(const [p,d,lo,hi] of [[u,a,-o.w,o.w],[v,b,-o.d,o.d],[y,dy,o.y0,o.y1]]){
   if(abs(d)<1e-7){if(p<lo||p>hi)return -1;continue}
   let n=(lo-p)/d,f=(hi-p)/d;if(n>f)[n,f]=[f,n]
   t0=max(t0,n);t1=min(t1,f);if(t0>t1)return -1
  }
  return t0
 }
 // Static ray. Returns distance, what it struck and how much foliage it crossed.
 function cast(x,y,z,dx,dy,dz,len){
  let best=len,kind='',obj=null,leaf=0
  for(let t=0,last=0;t<=best;){
   const gap=y+dy*t-height(x+dx*t,z+dz*t)
   if(gap<0){
    let a=last,b=t;for(let n=0;n<7;n++){const m=(a+b)/2;if(y+dy*m<height(x+dx*m,z+dz*m))b=m;else a=m}
    best=b;kind='ground';break
   }
   last=t;if(t===len)break
   t=min(len,t+clamp(gap*.7,.8,14))
  }
  if(!bridge.down&&abs(dy)>1e-5){
   const t=(bridge.y-y)/dy;if(t>0&&t<best&&onBridge(x+dx*t,z+dz*t)){best=t;kind='ground'}
  }
  const flat=hypot(dx,dz)||1e-6
  let ci=floor((x+HALF)/C),cj=floor((z+HALF)/C)
  const si=dx>0?1:-1,sj=dz>0?1:-1
  let tx=abs(dx)<1e-7?1e9:((ci+(dx>0))*C-HALF-x)/dx,tz=abs(dz)<1e-7?1e9:((cj+(dz>0))*C-HALF-z)/dz
  const ax=abs(C/dx),az=abs(C/dz)
  for(let guard=0,from=0;guard<420&&from<=best;guard++){
   const c=ci>=0&&cj>=0&&ci<M&&cj<M?grid[cj*M+ci]:null
   if(c){
    for(const o of c.tree){
     if(o.down)continue
     const px=o.x-x,pz=o.z-z,m=(px*dx+pz*dz)/(flat*flat);if(m<0||m>best)continue
     const off=abs(px*dz-pz*dx)/flat,hy=y+dy*m-o.y
     if(hy<0||hy>o.h)continue
     if(off<o.r*(1-.8*hy/o.h)){best=m;kind='tree';obj=o}
     else if(!o.pole&&hy>1.1&&off<1.5*(1-hy/o.h)+.3&&cell(o.x,o.z)===cj*M+ci)leaf++
    }
    for(const o of c.rock){
     const px=x-o.x,py=(y-o.y)/o.flat,pz=z-o.z,qy=dy/o.flat,a=dx*dx+qy*qy+dz*dz,b=px*dx+py*qy+pz*dz,q=px*px+py*py+pz*pz-o.r*o.r*.9,d=b*b-a*q
     if(d<0)continue;const t=(-b-sqrt(d))/a;if(t>0&&t<best){best=t;kind='rock';obj=o}
    }
    for(const o of c.box){const t=slab(o,x,y,z,dx,dy,dz,best);if(t>=0&&t<best){best=t;kind='box';obj=o}}
   }
   if(tx<tz){from=tx;tx+=ax;ci+=si}else{from=tz;tz+=az;cj+=sj}
  }
  return {t:best,kind,obj,leaf}
 }
 const visible=(a,b,leaves=5)=>{
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,l=hypot(dx,dy,dz)||1,h=cast(a.x,a.y,a.z,dx/l,dy/l,dz/l,l-.25)
  return !h.kind&&h.leaf<leaves?1-h.leaf/leaves:0
 }
 function nearby(k,x,z,r){
  const out=[]
  for(let j=clamp(floor((z-r+HALF)/C),0,M-1);j<=clamp(floor((z+r+HALF)/C),0,M-1);j++)
   for(let i=clamp(floor((x-r+HALF)/C),0,M-1);i<=clamp(floor((x+r+HALF)/C),0,M-1);i++){
    const c=grid[j*M+i];if(c)for(const o of c[k])if(!o.down&&hypot(o.x-x,o.z-z)<r&&!out.includes(o))out.push(o)
   }
  return out
 }
 const zoneAt=s=>zones.find(z=>s>=z.from&&s<=z.to)
 const reset=()=>{for(const t of trees)t.down=false;for(const b of barrels)b.gone=false;for(const c of cornices)c.down=false;bridge.down=false}
 return {reset,H,road,length,bridge,zones,boxes,trees,rocks,poles,towers,barrels,cornices,extracts,drops,wood,height,normal,ground,collide,cast,slab,visible,nearby,along,toRoad,zoneAt,riverZ,at,site,index}
}
