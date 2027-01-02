// Vehicles, traps, drone, and the map's buildings, all built from the shared kit in gear.js.
import * as T from 'three'
import {group,batch,box,edge,bar,cyl,orb,transport} from '../gear.js'
const pi=Math.PI,ink=0x24303d,steel=0x566575,rubber=0x131a20,glass=0x22465a,accent=0xef6522,light=0xffbe5c,snow=0xe1edfa,brass=0xb68852,black=0x0e151e
const drab=0x858b70,drab2=0x676e56,canvas=0xa39b78,wood=0x6e4b30,rust=0x7a4630
export const merged=new Set()
const bake=(g,wear)=>{const m=batch(g);wear?.(m.material);merged.add(m.material);return m}

function wheels(root,list,r,wd,wear){
 const proto=new T.Group()
 cyl(proto,rubber,0,0,0,r,wd,r,0,0,pi/2)
 for(let i=0;i<12;i++){const a=i*pi/6;box(proto,black,0,Math.cos(a)*r,Math.sin(a)*r,wd*.98,.06,.11,a)}
 for(const s of [-1,1]){cyl(proto,steel,s*wd*.42,0,0,r*.56,wd*.22,r*.56,0,0,pi/2);for(let i=0;i<5;i++){const a=i*1.257;cyl(proto,ink,s*wd*.54,Math.cos(a)*r*.36,Math.sin(a)*r*.36,.035,.03,.035,0,0,pi/2)}}
 const mesh=bake(proto,wear)
 return list.map(([x,z])=>{const m=mesh.clone();m.position.set(x,r,z);root.add(m);return m})
}
function cab(g,z,c,w=1.24){
 edge(g,c,0,1.5,z,w*2,1.25,1.7);edge(g,c,0,2.35,z+.12,w*1.9,.85,1.42);edge(g,ink,0,2.8,z+.15,w*1.8,.1,1.35)
 edge(g,glass,0,2.37,z-.62,w*1.66,.56,.1,.12);box(g,ink,0,2.37,z-.67,.06,.6,.09,.12)
 for(const s of [-1,1]){
  edge(g,glass,s*w*.95,2.36,z+.1,.06,.5,.86);edge(g,drab2,s*w,1.5,z+.2,.06,.9,1);box(g,steel,s*(w+.03),1.66,z+.52,.04,.05,.2)
  bar(g,ink,[s*w,2.2,z-.6],[s*(w+.27),2.35,z-.72],.04);edge(g,ink,s*(w+.3),2.3,z-.74,.16,.36,.07)
  edge(g,ink,s*.86,1.28,z-.9,.44,.34,.12);edge(g,light,s*.86,1.3,z-.97,.28,.2,.05);edge(g,accent,s*1.1,1.02,z-.94,.14,.1,.06)
  edge(g,ink,s*(w-.1),.98,z-.05,.42,.2,1.62)
 }
 for(let i=0;i<6;i++)box(g,black,0,1.18+i*.085,z-.87,.94,.035,.05)
 edge(g,steel,0,.8,z-1,2.5,.24,.24);for(const s of [-1,1])bar(g,steel,[s*.5,.85,z-1.1],[s*.5,1.75,z-1.06],.07);bar(g,steel,[-.5,1.6,z-1.08],[.5,1.6,z-1.08],.06)
 box(g,snow,0,2.87,z+.16,w*1.72,.06,1.24)
}
export function vehicle(type,wear){
 const root=new T.Group(),g=group(root)
 if(type==='scout'){
  edge(g,drab,0,1.02,.1,2.1,.62,4.3);edge(g,drab2,0,1.2,-1.5,1.94,.4,1.25,.07);edge(g,drab,0,1.62,.35,1.9,.7,1.9)
  edge(g,glass,0,1.68,-.66,1.66,.48,.09,.22);edge(g,ink,0,2,.35,1.8,.08,1.8);edge(g,drab2,0,1.35,1.75,1.9,.5,.9)
  for(const s of [-1,1]){
   edge(g,glass,s*.96,1.69,.1,.05,.4,.66);edge(g,glass,s*.96,1.69,.86,.05,.4,.5);edge(g,light,s*.7,1.15,-2.1,.3,.22,.08);edge(g,accent,s*.84,1.1,2.24,.22,.14,.05)
   for(const z of [-1.35,1.45])edge(g,ink,s*1.02,1.02,z,.32,.16,1.15);bar(g,ink,[s*.8,2,-.4],[s*.8,2,1.1],.05)
  }
  edge(g,steel,0,.68,-2.15,1.8,.26,.2);cyl(g,rubber,0,1.35,2.3,.4,.22,.4,pi/2);box(g,accent,0,1.42,-1.55,1.96,.02,.24)
  for(let i=0;i<5;i++)box(g,black,0,1.0+i*.07,-2.14,.8,.03,.04);edge(g,rust,.5,1.78,1.7,.4,.45,.3);edge(g,canvas,-.35,1.72,1.72,.8,.32,.6)
  bake(g,wear);root.wheels=wheels(root,[[-1,-1.4],[1,-1.4],[-1,1.45],[1,1.45]],.44,.34,wear)
  const t=root.turret=group(root,0,2.05,.45);cyl(t,ink,0,.05,0,.5,.12,.5);edge(t,drab2,0,.36,-.42,.95,.52,.07);box(t,black,0,.42,-.44,.18,.22,.09)
  edge(t,ink,0,.36,-.2,.13,.16,.7);cyl(t,steel,0,.38,-.95,.035,1,.035,pi/2);edge(t,canvas,.24,.28,-.2,.2,.24,.3);bake(t,wear)
 }else if(type==='apc'){
  edge(g,drab,0,1.3,.1,2.9,.95,6.2);edge(g,drab2,0,1.62,-2.5,2.7,.52,1.5,-.42);edge(g,drab,0,1.98,.7,2.5,.5,4.4);edge(g,ink,0,2.25,.8,2.3,.06,4.1)
  for(const s of [-1,1]){
   edge(g,drab2,s*1.48,1.45,.2,.14,.8,5.6);for(let j=-2;j<3;j++){edge(g,ink,s*1.57,1.5,j*1.08+.2,.06,.5,.9);box(g,steel,s*1.61,1.72,j*1.08+.2,.03,.06,.7)}
   edge(g,light,s*1.05,1.62,-3.08,.3,.2,.08);edge(g,accent,s*1.2,1.5,3.22,.2,.2,.06);edge(g,ink,s*.55,1.95,-2.25,.5,.16,.3);box(g,glass,s*.55,1.97,-2.41,.4,.09,.05)
   edge(g,canvas,s*1,2.38,2.2,.5,.3,1)
  }
  edge(g,steel,0,.85,-3.1,2.5,.3,.25);edge(g,ink,0,1.4,3.22,1.3,.9,.08);box(g,snow,0,2.27,1.9,2,.06,1.6);box(g,accent,0,2.29,-.95,2.4,.03,.28)
  bake(g,wear);root.wheels=wheels(root,[-2.25,-.78,.78,2.25].flatMap(z=>[[-1.3,z],[1.3,z]]),.58,.46,wear)
  const t=root.turret=group(root,0,2.28,-.1);cyl(t,ink,0,.06,0,.86,.14,.86);edge(t,drab,0,.4,.12,1.4,.55,1.75);edge(t,drab2,0,.42,-.78,1.05,.42,.34,.3)
  cyl(t,ink,0,.42,-1.9,.075,2.1,.075,pi/2);cyl(t,steel,0,.42,-2.95,.12,.34,.12,pi/2);edge(t,ink,.42,.78,.1,.5,.16,.5);edge(t,glass,-.42,.78,-.4,.28,.22,.2);box(t,snow,0,.69,.5,1.2,.05,.8);bake(t,wear)
 }else{
  edge(g,ink,0,.86,.2,1,.26,7.4);cab(g,-2.45,type==='tanker'?0x8a4a2c:drab)
  for(const s of [-1,1]){edge(g,drab2,s*1.15,.92,.9,.16,.34,4.6);edge(g,rust,s*1.05,.78,-.95,.5,.45,.9);box(g,accent,s*1.28,1.2,3.6,.05,.14,.3);edge(g,rubber,s*1.1,.55,3.95,.5,.6,.05);edge(g,accent,s*.95,1,3.93,.24,.13,.05)}
  if(type==='tanker'){
   cyl(g,0xa9b0b2,0,1.98,1.25,1.16,4.9,.98,pi/2);for(const z of [-1.15,.1,1.3,2.5,3.66])cyl(g,steel,0,1.98,z,1.19,.09,1.01,pi/2)
   for(const s of [-1,1]){box(g,accent,s*1.15,2,1.25,.05,.34,4.3);edge(g,ink,s*.9,1.12,1.25,.5,.26,4.5)}
   for(const z of [0,2.4]){cyl(g,ink,0,2.98,z,.34,.16,.34);cyl(g,brass,0,3.08,z,.2,.08,.2)}
   bar(g,steel,[.55,1.1,3.8],[.55,2.95,3.75],.05);bar(g,steel,[.25,1.1,3.8],[.25,2.95,3.75],.05);for(let i=0;i<6;i++)bar(g,steel,[.25,1.3+i*.3,3.79],[.55,1.3+i*.3,3.79],.035)
   box(g,light,0,1.98,3.74,.5,.5,.03,0,0,pi/4);box(g,snow,0,2.95,1.3,.7,.06,3.8)
  }else{
   edge(g,wood,0,1.22,1.3,2.55,.12,5);for(const s of [-1,1]){edge(g,drab2,s*1.25,1.6,1.3,.09,.65,5);for(let j=0;j<6;j++)box(g,ink,s*1.3,1.6,-1+j*.93,.05,.68,.1)}
   edge(g,drab2,0,1.6,3.8,2.5,.65,.08);edge(g,drab2,0,1.8,-1.17,2.5,1.1,.08)
   if(type==='truck'){
    // A ribbed canvas cover, open at the tail with the cargo showing.
    for(let j=0;j<5;j++){const z=-1+j*1.14;edge(g,canvas,0,2.95,z+.1,2.2,.34,1.16);for(const s of [-1,1]){edge(g,canvas,s*1.2,2.35,z+.1,.12,.95,1.16);edge(g,canvas,s*1.08,2.82,z+.1,.34,.3,1.16,0,0,-s*.75);box(g,0x58553f,s*1.27,2.3,z+.66,.04,1,.06)}box(g,0x58553f,0,3.13,z+.66,2.1,.05,.06)}
    for(const [x,y,z,c] of [[-.55,1.68,3,wood],[.55,1.64,2.9,0x3f5a46],[-.4,2.3,2.8,0x3f5a46],[.5,1.68,1.7,wood]]){edge(g,c,x,y,z,1,.75,1);box(g,brass,x,y,z+.51,.8,.07,.02);box(g,ink,x,y+.2,z+.51,.3,.08,.02)}
    for(const s of [-1,1]){box(g,snow,s*1.285,2.35,1.3,.02,.72,.72);box(g,accent,s*1.3,2.35,1.3,.02,.44,.18);box(g,accent,s*1.3,2.35,1.3,.02,.18,.44)}
    box(g,snow,0,3.15,1,1.9,.07,4)
   }else{
    for(const s of [-1,1]){edge(g,wood,s*.95,1.62,1.4,.5,.08,4.5);for(let j=0;j<4;j++)bar(g,ink,[s*1.22,1.9,-.9+j*1.5],[s*1.1,3,-.9+j*1.5],.06)}
    for(let j=0;j<4;j++)bar(g,ink,[-1.1,3,-.9+j*1.5],[1.1,3,-.9+j*1.5],.06);edge(g,canvas,0,3.06,-.35,2.3,.09,1.7);box(g,snow,0,3.13,-.3,2.1,.05,1.5)
   }
  }
  bake(g,wear);root.wheels=wheels(root,[[-1.05,-2.55],[1.05,-2.55],[-1.05,1.5],[1.05,1.5],[-1.05,2.75],[1.05,2.75]],.55,.42,wear)
 }
 return root
}
export function trap(kind,wear){
 const g=new T.Group()
 if(kind==='mine'){
  cyl(g,0x4d5440,0,.05,0,.3,.1,.3);cyl(g,ink,0,.11,0,.18,.04,.18);for(let i=0;i<8;i++)box(g,drab2,Math.cos(i*pi/4)*.24,.1,Math.sin(i*pi/4)*.24,.05,.03,.05,0,-i*pi/4);cyl(g,accent,0,.14,0,.04,.02,.04)
 }else if(kind==='c4'){
  edge(g,0xc9bd97,0,.06,0,.3,.11,.2);for(const x of [-.08,.08])box(g,ink,x,.06,0,.03,.125,.21);edge(g,rubber,0,.14,0,.13,.05,.1);box(g,accent,.03,.172,0,.02,.02,.02);bar(g,accent,[.04,.16,.03],[.14,.1,.09],.012);bar(g,steel,[-.04,.16,0],[-.05,.34,.04],.008)
 }else{
  edge(g,0x4d5440,0,.24,0,.38,.2,.06);edge(g,drab2,0,.24,-.03,.32,.14,.02);for(const s of [-1,1]){bar(g,ink,[s*.13,.16,0],[s*.19,-.03,-.07],.016);bar(g,ink,[s*.13,.16,0],[s*.19,-.03,.09],.016)}box(g,accent,0,.35,0,.06,.02,.02)
 }
 bake(g,wear);const led=new T.Mesh(new T.SphereGeometry(.022,8,6),new T.MeshBasicMaterial({color:0xff5533}));led.position.y={mine:.16,c4:.19,claymore:.37}[kind];g.add(led);g.led=led
 return g
}
export function drone(wear){
 const g=new T.Group(),h=group(g)
 edge(h,ink,0,0,0,.28,.11,.38);edge(h,steel,0,.06,.02,.2,.04,.28);edge(h,accent,0,.085,.1,.1,.015,.08)
 for(const a of [-1,1])for(const b of [-1,1]){bar(h,ink,[a*.1,.01,b*.12],[a*.38,.05,b*.34],.035);cyl(h,steel,a*.38,.08,b*.34,.035,.07,.035);bar(h,rubber,[a*.1,-.03,b*.12],[a*.16,-.16,b*.14],.015)}
 orb(h,rubber,0,-.06,-.19,.06,.06,.06);orb(h,glass,0,-.06,-.235,.03,.03,.02);bake(h,wear)
 g.props=[];for(const a of [-1,1])for(const b of [-1,1]){const m=new T.Mesh(new T.CircleGeometry(.2,20).rotateX(-pi/2),new T.MeshBasicMaterial({color:0x9fb2c0,transparent:true,opacity:.25,side:2,depthWrite:false}));m.position.set(a*.38,.125,b*.34);g.add(m);g.props.push(m)}
 return g
}
export const flyer=()=>{const g=new T.Group();g.body=transport(g,'heli');return g}
export const sled=()=>{const g=new T.Group();g.body=transport(g,'sled');return g}

function sign(text,w,h,bg,fg){
 const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const q=c.getContext('2d')
 q.fillStyle=bg;q.fillRect(0,0,512,c.height);q.strokeStyle=fg;q.lineWidth=10;q.strokeRect(12,12,488,c.height-24)
 const lines=text.split('\n');q.fillStyle=fg;q.textAlign='center';q.textBaseline='middle'
 lines.forEach((t,i)=>{let s=c.height/lines.length*.62;q.font=`900 ${s}px Arial`;s*=Math.min(1,440/q.measureText(t).width);q.font=`900 ${s}px Arial`;q.fillText(t,256,c.height*(i+.55)/lines.length)})
 q.globalAlpha=.16;for(let i=0;i<260;i++){q.fillStyle=i%2?'#fff':'#000';q.fillRect(Math.random()*512,Math.random()*c.height,Math.random()*26,Math.random()*3)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace
 return new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,side:T.DoubleSide}))
}
// Every collision box gets a visible body, so cover always matches what you see.
export function buildings(scene,w,coat){
 const cells=new Map(),at=o=>{const k=Math.round(o.x/220)+','+Math.round(o.z/220);if(!cells.has(k))cells.set(k,new T.Group());return cells.get(k)}
 const local=(o)=>{const g=group(at(o),o.x,o.y0,o.z);g.rotation.y=-o.yaw;return g}
 const paint={post:0x4a3727,deck:0x6b503a,rail:0x5a4230,roof:0x54463a,canopy:0xb8452c,wall:0x8d8b80,pump:0xb8452c,sign:ink,barn:0x6f3b2c,lodge:0x6a4a33,tunnel:0x6c747a,bastion:0x4c545d,tower:0x414952,lintel:0x39424c,keep:0x464f59}
 for(const o of w.boxes){
  const g=local(o),h=o.y1-o.y0,W=o.w*2,D=o.d*2,c=paint[o.kind]??steel
  if(o.kind==='car'){
   const c=[0x7b8a8f,0x86503c,0x4f6b73,0x90866a][Math.abs(o.x*7|0)%4]
   edge(g,c,0,.72,0,1.84,.6,4.2);edge(g,c,0,1.16,.2,1.62,.5,2.2);edge(g,black,0,1.17,.2,1.66,.34,1.9);edge(g,black,0,1.17,.2,1.5,.34,2.24);edge(g,snow,0,1.44,.2,1.5,.14,2);edge(g,snow,0,1.05,-1.5,1.6,.12,1)
   for(const s of [-1,1])for(const z of [-1.3,1.35])cyl(g,rubber,s*.8,.4,z,.36,.22,.36,0,0,pi/2);edge(g,rust,.5,.8,-2.1,.5,.3,.06);continue
  }
  if(o.kind==='logs'){const r=.42;for(let y=0;y<3;y++)for(let i=0;i<Math.floor(W/r/2)-y;i++){cyl(g,wood,-o.w+r+i*2*r+y*r,.6+r+y*.72,0,r,D,r,pi/2);for(const s of [-1,1])cyl(g,0xb59062,-o.w+r+i*2*r+y*r,.6+r+y*.72,s*(o.d+.01),r*.86,.03,r*.86,pi/2)}box(g,snow,0,h-.02,0,W*.55,.14,D*.94);continue}
  box(g,c,0,h/2,0,W,h,D)
  if(!['post','rail','tunnel','pump','deck'].includes(o.kind))box(g,snow,0,h+.07,0,W+.16,.16,D+.16)
  if(o.kind==='lodge'||o.kind==='barn'){
   const l=Math.hypot(o.d+.8,2.6),a=Math.atan2(2.6,o.d+.8);for(const s of [-1,1]){box(g,0x3d3029,0,h+1.35,s*(o.d+.8)/2,W+1.4,.18,l,s*a);box(g,snow,0,h+1.52,s*(o.d+.8)/2,W+1.5,.2,l,s*a)}
   for(let y=2.4;y<h;y+=.5)for(const s of [-1,1])box(g,0x503725,0,y,s*o.d,W+.1,.06,.1)
   for(const s of [-1,1]){box(g,light,s*W*.27,h-1.5,o.d+.03,1.1,.9,.06);box(g,light,s*W*.27,h-1.5,-o.d-.03,1.1,.9,.06)}box(g,0x2e231b,0,h-2.9,-o.d-.05,1.2,2.2,.08)
   for(const s of [-1,1])for(let k=0;k<4;k++)box(g,c,s*(o.w-.06),h+.3+k*.6,0,.12,.62,D*(1-.24*k)-.4)
  }
  if(o.kind==='canopy'){box(g,snow,0,.3,-o.d-.02,W,.2,.05);for(let i=-2;i<=2;i++)box(g,0xf0ead8,i*2.8,-.03,0,1.3,.05,.3)}
  if(o.kind==='wall'&&W>10){for(let i=-2;i<=2;i++)box(g,black,i*2.9,1.9,-o.d-.03,2.1,1.7,.06);box(g,0xb8452c,0,3.6,-o.d-.04,W,.5,.06)}
  if(o.kind==='pump'){box(g,0xf0ead8,0,1.25,-o.d-.02,.5,.4,.04);box(g,ink,0,.1,0,W+.3,.2,D+.3)}
  if(['bastion','tower','keep','lintel'].includes(o.kind)){
   for(let y=4;y<h-1;y+=3.4)box(g,ink,0,y,0,W+.18,.16,D+.18)
   for(let i=0;i<W/2.6;i++)for(const s of [-1,1])box(g,c,-o.w+1+i*2.6,h+.55,s*(o.d-.25),1.3,1.1,.5)
   if(o.kind!=='lintel')for(let i=0;i<Math.max(1,W/9);i++)for(const s of [-1,1])box(g,light,-o.w+4+i*9,h-3.2,s*(o.d+.05),.5,1.1,.1)
   if(o.kind==='tower'){edge(g,accent,0,h-6,o.d+.1,2.4,5,.1);edge(g,accent,0,h-6,-o.d-.1,2.4,5,.1);cyl(g,steel,0,h+5,0,.09,9,.09);orb(g,light,0,h+9.5,0,.3,.3,.3)}
   if(o.kind==='keep'&&W<30){orb(g,0xc8d2da,0,h+4,0,7,7,7);cyl(g,steel,0,h+1,0,6,2,6)}
  }
  if(o.kind==='tunnel'){for(let z=-o.d;z<o.d;z+=3)box(g,0x565d63,0,h/2,z,W+.15,h+.1,.5);if(W>10)for(let i=-3;i<=3;i++)box(g,light,i*2.2,-.2,-o.d-.05,.5,.16,.1)}
 }
 for(const b of w.barrels){const g=group(at(b),b.x,b.y,b.z);cyl(g,0xb5482e,0,.75,0,.52,1.5,.52);for(const y of [.4,.75,1.1])cyl(g,0xd9d2c0,0,y,0,.54,.05,.54);b.cell=at(b)}
 for(const p of w.poles){const g=group(at(p),p.x,p.y-.3,p.z);g.rotation.y=-p.yaw;cyl(g,0x4a3727,0,4.3,0,.14,8.6,.14);box(g,0x4a3727,0,8,0,2.2,.16,.16);box(g,0x4a3727,0,7.3,0,1.6,.14,.14);for(const s of [-.95,-.5,.5,.95])cyl(g,0xaac4c8,s,8.16,0,.06,.16,.06)}
 for(const c of w.extracts){const g=group(at(c),c.x,c.y,c.z);cyl(g,0x3fbf6a,0,.15,0,.12,.34,.12);for(let i=0;i<4;i++)box(g,0x3fbf6a,Math.cos(i*pi/2)*9,.5,Math.sin(i*pi/2)*9,.12,1.1,.12)}
 for(const g of cells.values()){if(!g.children.length)continue;const m=batch(g);coat(m.material,'station');scene.add(g)}
 // Signs and the telegraph wire.
 const add=(text,s,lat,turn,y=2.3,W=4,H=1.5,bg='#23343f',fg='#f3e6c6')=>{const q=w.along(s,lat),m=sign(text,W,H,bg,fg);m.position.set(q.x,w.height(q.x,q.z)+y+H/2,q.z);m.rotation.y=-q.yaw+turn;scene.add(m);const g=new T.Group();for(const a of [-1,1])box(g,0x4a3727,a*W*.36,-H/2-y/2,-.06,.14,y+H+.6,.1);batch(g);m.add(g)}
 add('DEAD MILE\nNO SERVICES 40 KM',345,-9,0);add('BLACKPINE\nFOREST',w.zones[1].from-30,9.5,0);add("WIDOW'S BRIDGE\nICE ON DECK",w.zones[2].from-40,8,0);add('THE THROAT\nDO NOT STOP',w.zones[3].from-20,8.5,0);add('LAST CHANCE FUEL',806,-14,.4,4.6,7,2.1,'#b8452c','#fff3dc')
 const pts=[];for(let i=1;i<w.poles.length;i++){const a=w.poles[i-1],b=w.poles[i];for(const s of [-.95,.95]){let prev;for(let k=0;k<=8;k++){const t=k/8,x=a.x+(b.x-a.x)*t+Math.cos(a.yaw)*s,z=a.z+(b.z-a.z)*t+Math.sin(a.yaw)*s,y=a.y+(b.y-a.y)*t+7.95-4*t*(1-t)*1.1;if(prev)pts.push(...prev,x,y,z);prev=[x,y,z]}}}
 const wire=new T.BufferGeometry();wire.setAttribute('position',new T.Float32BufferAttribute(pts,3));scene.add(new T.LineSegments(wire,new T.LineBasicMaterial({color:0x1a2229})))
}
export function bridge(scene,w,coat){
 const B=w.bridge,parts=[]
 for(let i=-4;i<4;i++){
  const a=w.along(B.s+i*11.5),b=w.along(B.s+(i+1)*11.5),g=new T.Group();g.position.set((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2);g.rotation.y=-Math.atan2(b.x-a.x,-(b.z-a.z))
  box(g,0x59616a,0,-.28,0,9.2,.5,11.7);for(let j=-5;j<=5;j++)box(g,0x6b503a,0,-.02,j*1.06,8.6,.06,.94)
  for(const s of [-1,1]){
   edge(g,rust,s*4.5,-.55,0,.4,1,11.6);bar(g,rust,[s*4.5,0,-5.7],[s*4.5,4.6,0],.26);bar(g,rust,[s*4.5,4.6,0],[s*4.5,0,5.7],.26);bar(g,rust,[s*4.5,0,0],[s*4.5,4.6,0],.18);bar(g,rust,[s*4.5,4.6,-5.8],[s*4.5,4.6,5.8],.24);bar(g,steel,[s*4.4,1.1,-5.8],[s*4.4,1.1,5.8],.09);box(g,snow,s*4.5,4.76,0,.3,.1,11.6)
  }
  bar(g,rust,[-4.5,4.6,0],[4.5,4.6,0],.2)
  const m=batch(g);coat(m.material,'station');scene.add(g);g.userData={fall:Math.abs(i+.5)<3.2?(Math.abs(i+.5)*.18):9,v:0,spin:(i%2?1:-1)*.25};parts.push(g)
 }
 for(const k of [-2.1,2.1]){const q=w.along(B.s+k*11.5),g=new T.Group(),h=B.y+17;g.position.set(q.x,B.y-.6,q.z);g.rotation.y=-q.yaw;for(const s of [-1,1])box(g,0x7a8288,s*3.4,-h/2,0,1.6,h,2.2);box(g,0x7a8288,0,-.5,0,9,1.1,2.4);const m=batch(g);coat(m.material,'station');scene.add(g)}
 return parts
}
