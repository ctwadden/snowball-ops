// Map drawing, the in-world marker layer and the heads-up display.
import {HALF,SIZE,clamp,lerp,wrap} from './world.mjs'
import {GUNS,TOOLS} from './sim.mjs'
const {hypot,abs,min,max,sin,cos,PI,floor,round}=Math
export const $=id=>document.getElementById(id)
const ORANGE='#ff8f3a',ICE='#7fe9ff',GREEN='#7dffb0',RED='#ff5a47'
export function paintMap(w){
 const n=900,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n),S=SIZE/n
 for(let j=0;j<n;j++)for(let i=0;i<n;i++){
  const x=i*S-HALF,z=j*S-HALF,h=w.height(x,z),sh=clamp(.62+(w.height(x-5,z-5)-w.height(x+5,z+5))*-.045,.2,1.15),u=w.wood[floor(j/n*256)*256+floor(i/n*256)],f=min(1,u*.8),k=(j*n+i)*4
  const river=h<-11,cont=abs(((h+200)%15)-7.5)<.45?.86:1;let r=lerp(168,62,f),g=lerp(190,104,f),b=lerp(208,104,f);if(river){r=70;g=142;b=176}
  im.data[k]=r*sh*cont;im.data[k+1]=g*sh*cont;im.data[k+2]=b*sh*cont;im.data[k+3]=255
 }
 q.putImageData(im,0,0);const X=v=>(v+HALF)/S
 for(const [wd,col] of [[9,'#0b1620'],[5,'#f2dcae']]){q.lineWidth=wd;q.strokeStyle=col;q.lineJoin='round';q.beginPath();w.road.forEach((p,i)=>i?q.lineTo(X(p.x),X(p.z)):q.moveTo(X(p.x),X(p.z)));q.stroke()}
 for(const b of w.boxes){if(['post','rail','roof','deck'].includes(b.kind))continue;q.save();q.translate(X(b.x),X(b.z));q.rotate(b.yaw);q.fillStyle='#101d28';q.fillRect(-b.w/S-.5,-b.d/S-.5,b.w*2/S+1,b.d*2/S+1);q.restore()}
 return c
}
export function createHud(w,view){
 const base=paintMap(w),over=$('over'),q=over.getContext('2d'),mini=$('mini'),mq=mini.getContext('2d'),strip=$('strip'),sq=strip.getContext('2d')
 let hits=[],hitT=0,hitKind='',feed=[],logs=[],banner=0,radioT=0
 const X=(x,S)=>(x+HALF)/SIZE*S
 function icon(c,x,y,kind,col,s=6,a=0){
  c.save();c.translate(x,y);c.rotate(a);c.fillStyle=col;c.strokeStyle='#06111bcc';c.lineWidth=2;c.beginPath()
  if(kind==='arrow'){c.moveTo(0,-s*1.4);c.lineTo(s,s);c.lineTo(0,s*.5);c.lineTo(-s,s);c.closePath()}
  else if(kind==='box')c.rect(-s*.65,-s,s*1.3,s*2)
  else if(kind==='diamond'){c.moveTo(0,-s);c.lineTo(s,0);c.lineTo(0,s);c.lineTo(-s,0);c.closePath()}
  else c.arc(0,0,s,0,7)
  c.stroke();c.fill();c.restore()
 }
 // Draw any square window of the map. Used by the minimap, the tactical map and the briefing.
 function map(c,S,{x=0,z=0,span=SIZE,g,drop,names,way}){
  const k=S/span,P=(a,b)=>[(a-x)*k+S/2,(b-z)*k+S/2];c.save();c.beginPath();c.rect(0,0,S,S);c.clip();c.fillStyle='#16232f';c.fillRect(0,0,S,S)
  const [ox,oz]=P(-HALF,-HALF);c.drawImage(base,ox,oz,SIZE*k,SIZE*k)
  const f=max(.75,S/760),lab=(t,a,b,col='#fff',sz=11)=>{c.font=`800 ${sz*f}px Arial`;c.textAlign='center';c.lineWidth=3.5*f;c.strokeStyle='#06111bd8';c.strokeText(t,a,b);c.fillStyle=col;c.fillText(t,a,b)}
  if(names){
   for(const z of w.zones){c.beginPath();let first=true;for(let s=z.from;s<=z.to;s+=12){const p=w.along(s),[a,b]=P(p.x,p.z);first?c.moveTo(a,b):c.lineTo(a,b);first=false}c.lineWidth=9*f;c.strokeStyle='#ff8f3a66';c.lineCap='round';c.stroke()}
   for(const z of w.zones){const s={mile:[-70,-48],pine:[30,-46],bridge:[-98,-26],throat:[40,-46]}[z.id],[a,b]=P(z.x+s[0]/k*f*.9,z.z+s[1]/k*f*.9);lab(z.name.toUpperCase(),a,b,'#ffd29a',12)}
   const e=w.along(w.length),[a,b]=P(e.x,e.z);lab('FORTRESS',a-4,b-24*f,RED,12);icon(c,a,b,'box',RED,8*f);const t=w.along(0),[d,h]=P(t.x,t.z);lab('TUNNEL',d+4,h+24*f,RED,11);icon(c,d,h,'dot',RED,6*f)
   for(const e of w.cornices)if(!e.down){const [a,b]=P(e.x,e.z);icon(c,a,b,'diamond','#eaf6ff',6*f);lab('cornice',a,b-10*f,'#eaf6ff',9)}
  }
  for(const e of w.extracts){const [a,b]=P(e.x,e.z);icon(c,a,b,'dot',GREEN,4.5*f);if(names)lab(e.name,a,b+15*f,GREEN,9)}
  if(names)for(const t of w.towers){const [a,b]=P(t.x,t.z);icon(c,a,b,'box','#c9d8e4',4*f)}
  if(drop!=null)w.drops.forEach((d,i)=>{const [a,b]=P(d.x,d.z),on=i===drop;c.lineWidth=2.5*f;c.beginPath();c.arc(a,b,(on?13:10)*f,0,7);c.fillStyle=on?ICE:'#0b1a26e6';c.fill();c.strokeStyle=ICE;c.stroke();c.font=`900 ${11*f}px Arial`;c.textAlign='center';c.fillStyle=on?'#06202c':ICE;c.fillText(i+1,a,b+4*f);if(on)lab(d.name,a,b-19*f,ICE,12)})
  if(g){
   const me=g.player.team
   for(const t of g.traps)if(!t.gone&&t.team===me){const [a,b]=P(t.x,t.z);icon(c,a,b,'diamond',t.kind==='c4'?'#ffe08a':t.kind==='mine'?ORANGE:'#d7b8ff',4*f)}
   for(const t of g.blocks)if(t.kind!=='wreck'){const p=w.along(t.s),[a,b]=P(p.x,p.z);icon(c,a,b,'box','#9b6b43',4*f,p.yaw+PI/2)}
   if(me>0)for(const r of g.rides)if(!r.dead){const [a,b]=P(r.x,r.z);icon(c,a,b,'box',ICE,3.6*f,r.yaw)}
   for(const v of g.vehicles)if(v.state!=='gone'){const [a,b]=P(v.x,v.z);icon(c,a,b,'box',v.state==='dead'?'#4b4b4b':tint(v,me),(v.cargo?5.5:5)*f,v.yaw)}
   for(const e of g.foes)if(e.hp>0&&e.state!=='ride'&&e.state!=='gone'&&(me<0||e.mark>g.time)){const [a,b]=P(e.x,e.z);icon(c,a,b,'dot',me<0?ICE:RED,3*f)}
   if(g.heli?.hp>0){const [a,b]=P(g.heli.x,g.heli.z);icon(c,a,b,'arrow','#ffdd55',7*f,g.heli.yaw)}
   for(const q of g.players)if(q!==g.player&&!q.away&&q.hp>0&&(q.team===me||q.mark>g.time)){const [a,b]=P(q.x,q.z);icon(c,a,b,'arrow',q.team===me?GREEN:RED,6*f,q.yaw);if(names)lab(q.name,a,b-11*f,q.team===me?GREEN:RED,10)}
   for(const m of g.mates)if(m.state!=='gone'&&(me>0||m.mark>g.time&&m.hp>0)){const [a,b]=P(m.x,m.z);icon(c,a,b,'dot',me<0?RED:m.state==='down'?'#ffdd55':ICE,3.6*f)}
   if(g.drone.on){const [a,b]=P(g.drone.x,g.drone.z);icon(c,a,b,'arrow','#fff',5*f,g.drone.yaw)}
   if(way){const [a,b]=P(way.x,way.z);icon(c,a,b,'diamond','#fff07a',6*f)}
   const p=g.player,[a,b]=P(p.x,p.z);icon(c,a,b,'arrow','#fff',7*f,p.yaw)
  }
  c.restore()
 }
 // Green is ours to keep, red is trouble, and that depends on whose side you are on.
 const tint=(v,me)=>v.state==='dead'?'#4b4b4b':v.state==='stolen'&&v.side>=0?me<0?RED:GREEN:me<0?(v.cargo?'#ffcf5a':ICE):RED
 function route(g){
  const W=strip.width,H=strip.height,L=w.length,x=s=>14+clamp(s/L)*(W-28);sq.clearRect(0,0,W,H);sq.lineCap='round'
  sq.lineWidth=8;sq.strokeStyle='#0a1824d0';sq.beginPath();sq.moveTo(14,H*.62);sq.lineTo(W-14,H*.62);sq.stroke()
  for(const z of w.zones){sq.lineWidth=6;sq.strokeStyle='#ff8f3a88';sq.beginPath();sq.moveTo(x(z.from),H*.62);sq.lineTo(x(z.to),H*.62);sq.stroke();sq.font='800 15px Arial';sq.textAlign='center';sq.fillStyle='#ffdcb2';sq.shadowColor='#000';sq.shadowBlur=5;sq.fillText({mile:'DEAD MILE',pine:'BLACKPINE',bridge:'BRIDGE',throat:'THROAT'}[z.id],x((z.from+z.to)/2)+(z.id==='bridge'?-4:0),H*.3);sq.shadowBlur=0}
  sq.fillStyle=RED;sq.fillRect(W-20,H*.38,13,H*.48)
  for(const b of g.blocks){sq.fillStyle=b.kind==='wreck'?'#111':'#a87448';sq.fillRect(x(b.s)-2,H*.42,4,H*.4)}
  for(const t of g.traps)if(!t.gone&&t.team===g.player.team&&t.kind!=='claymore'){const r=w.toRoad(t.x,t.z);if(r.d<9){sq.fillStyle=t.kind==='c4'?'#ffe08a':ORANGE;sq.beginPath();sq.arc(x(r.s),H*.86,4,0,7);sq.fill()}}
  for(const v of g.vehicles)if(v.state!=='gone'&&v.state!=='dead'&&!(v.state==='stolen'&&v.side>=0))icon(sq,x(v.s),H*.62,'box',v.cargo?'#ffcf5a':g.player.team<0?ICE:RED,v.cargo?7:6,PI/2)
  icon(sq,x(w.toRoad(g.player.x,g.player.z).s),H*.9,'arrow',ICE,6)
 }
 const text=(t,x,y,col,s=12,al='center')=>{q.font=`800 ${s}px Arial`;q.textAlign=al;q.lineWidth=3;q.strokeStyle='#04101ac0';q.strokeText(t,x,y);q.fillStyle=col;q.fillText(t,x,y)}
 const pt={}
 function pin(x,y,z,col,label,sub,edge=true,shape='diamond'){
  view.project(x,y,z,pt);let a=pt.x,b=pt.y;const W=innerWidth,H=innerHeight,inside=pt.in&&a>40&&a<W-40&&b>90&&b<H-60
  if(!inside){if(!edge)return;let dx=a-W/2,dy=b-H/2;if(!pt.front){dx=-dx;dy=abs(dy)+H}const k=min((W/2-46)/abs(dx||1),(H/2-90)/abs(dy||1));a=W/2+dx*k;b=H/2+dy*k}
  icon(q,a,b,shape,col,inside?6:5);if(label)text(label,a,b-12,col,11);if(sub)text(sub,a,b+19,'#dbe8f2',10)
 }
 function markers(g,o,way){
  const D=devicePixelRatio>1?1.5:1,W=innerWidth,H=innerHeight;if(over.width!==floor(W*D)||over.height!==floor(H*D)){over.width=floor(W*D);over.height=floor(H*D)}
  q.setTransform(D,0,0,D,0,0);q.clearRect(0,0,W,H);if(o.cine)return
  const p=g.player,far=(a)=>round(hypot(a.x-p.x,a.z-p.z))+' m'
  const me=p.team
  for(const v of g.vehicles){if(!(me<0?v.cargo&&v!==p.ride&&hypot(v.x-p.x,v.z-p.z)<900||v.state==='stolen'&&v.side>0:v.mark>g.time)||v.state==='dead'||v.state==='gone')continue;view.project(v.x,v.y+v.h+1.1,v.z,pt);if(!pt.front)continue;const c=me<0?tint(v,me):v.state==='stolen'&&v.side>=0?GREEN:v.cargo?'#ffcf5a':RED;icon(q,pt.x,pt.y,'box',c,5,PI/2);if(me>0||v.side>0){text(v.K.name,pt.x,pt.y-11,c,11);text(far(v),pt.x,pt.y+17,'#dbe8f2',10)};q.fillStyle='#06111bbb';q.fillRect(pt.x-19,pt.y+21,38,4);q.fillStyle=c;q.fillRect(pt.x-19,pt.y+21,38*clamp(v.hp/v.hpMax),4)}
  for(const f of me<0?[...g.mates,...g.players.filter(q=>q.team>0&&!q.ride&&!q.away)]:[...g.foes,...g.players.filter(q=>q.team<0&&!q.ride&&!q.away)])if(f.mark>g.time&&f.hp>0&&f.state!=='ride'&&f.state!=='gone'){view.project(f.x,f.y+(f.low?1.5:2.15),f.z,pt);if(pt.front){q.fillStyle=RED;q.strokeStyle='#06111b';q.lineWidth=1.5;q.beginPath();q.moveTo(pt.x-5,pt.y-7);q.lineTo(pt.x+5,pt.y-7);q.lineTo(pt.x,pt.y);q.closePath();q.stroke();q.fill()}}
  if(g.heli?.hp>0)pin(g.heli.x,g.heli.y+9,g.heli.z,'#ffdd55','GUNSHIP',far(g.heli))
  if(!o.scope)for(const q of g.players)if(q!==p&&q.team===me&&!q.away){if(q.hp>0){const r=q.ride;view.project(r?r.x:q.x,(r?r.y+r.h+.9:q.y+[2.15,1.6,1.1][q.stance]),r?r.z:q.z,pt);if(pt.front){text(q.name,pt.x,pt.y,GREEN,12);if(hypot(q.x-p.x,q.z-p.z)>60)text(far(q),pt.x,pt.y+12,'#dbe8f2',10)}}}
  if(me>0)for(const m of g.mates)if(m.state!=='gone'&&!o.scope){if(m.state==='down')pin(m.x,m.y+1.2,m.z,'#ffdd55',m.name+' DOWN',round(m.bleed)+' s');else{view.project(m.x,m.y+2.15,m.z,pt);if(pt.front&&hypot(m.x-p.x,m.z-p.z)<160)text(m.name,pt.x,pt.y,ICE,11)}}
  for(const t of g.traps)if(!t.gone&&t.team===me&&hypot(t.x-p.x,t.z-p.z)<90&&!o.scope){view.project(t.x,t.y+.45,t.z,pt);if(pt.front)icon(q,pt.x,pt.y,'diamond',t.kind==='c4'?'#ffe08a':t.kind==='mine'?ORANGE:'#d7b8ff',3.5)}
  if(way)pin(way.x,w.height(way.x,way.z)+2,way.z,'#fff07a','MARK',far(way))
  if(me>0&&p.ride?.K){let b=w.extracts.filter(Boolean).sort((a,c)=>hypot(a.x-p.x,a.z-p.z)-hypot(c.x-p.x,c.z-p.z))[0];pin(b.x,b.y+5,b.z,GREEN,'DROP-OFF · '+b.name,far(b))}
  for(const f of g.frags)if(f.by?.team===-me&&hypot(f.x-p.x,f.z-p.z)<13)pin(f.x,f.y+.3,f.z,RED,'GRENADE','')
  if(me>0&&!g.contact&&g.launched&&g.vehicles[0]?.state==='drive'&&!o.scope&&g.vehicles[0].s>0){const v=g.vehicles[0];if(!(v.mark>g.time)&&hypot(v.x-p.x,v.z-p.z)>60)pin(v.x,v.y+5,v.z,RED,'CONVOY',far(v))}
  // Damage direction and hit confirmation.
  for(const h of hits){const a=wrap(Math.atan2(h.x-p.x,-(h.z-p.z))-o.yaw);q.save();q.translate(W/2,H/2);q.rotate(a);q.globalAlpha=clamp(h.t);q.strokeStyle=RED;q.lineWidth=7;q.beginPath();q.arc(0,0,min(W,H)*.19,-PI/2-.22,-PI/2+.22);q.stroke();q.restore()}
  if(hitT>0&&!o.cine){const s=hitKind==='kill'?13:9;q.globalAlpha=clamp(hitT*5);q.strokeStyle=hitKind==='body'?'#fff':hitKind==='metal'?'#9fb4c4':RED;q.lineWidth=2.5;q.beginPath();for(const a of [-1,1])for(const b of [-1,1]){q.moveTo(W/2+a*5,H/2+b*5);q.lineTo(W/2+a*s,H/2+b*s)}q.stroke();q.globalAlpha=1}
  if(!o.scope&&o.mode==='foot'&&p.hp>0&&!p.tool&&p.aim<.5){const s=7+hypot(p.vx,p.vz)*1.7+(p.shot||0)*60+(p.gun===1?9:0);q.strokeStyle='#fffc';q.lineWidth=2;q.beginPath();for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){q.moveTo(W/2+a*s,H/2+b*s);q.lineTo(W/2+a*(s+7),H/2+b*(s+7))}q.stroke()}
  if(o.mode==='gun'&&p.hp>0){const r=p.jam?RED:p.heat>.6?'#ffcf5a':'#fff';q.strokeStyle=r;q.lineWidth=2;q.beginPath();q.arc(W/2,H/2,15,0,7);q.moveTo(W/2,H/2+22);q.lineTo(W/2,H/2+32);q.stroke();q.fillStyle=r;q.beginPath();q.arc(W/2,H/2,2,0,7);q.fill();q.lineWidth=4;q.beginPath();q.arc(W/2,H/2,22,-PI/2,-PI/2+p.heat*2*PI);q.stroke();if(p.jam)text('OVERHEATED',W/2,H/2+50,RED,12)}
  if(o.mode==='foot'&&p.aim>.85&&!o.scope){q.fillStyle='#ff4a3a';q.beginPath();q.arc(W/2,H/2,2.2,0,7);q.fill()}
  if(o.scope)reticle(g,o,W,H)
  if(o.mode==='drone'){q.strokeStyle='#eaf6ffb8';q.lineWidth=1.5;const s=min(W,H)*.3;for(const a of [-1,1])for(const b of [-1,1]){q.beginPath();q.moveTo(W/2+a*s,H/2+b*(s-26));q.lineTo(W/2+a*s,H/2+b*s);q.lineTo(W/2+a*(s-26),H/2+b*s);q.stroke()}q.beginPath();q.arc(W/2,H/2,5,0,7);q.stroke()
   const d=g.drone;text('ALT '+round(d.y-w.height(d.x,d.z))+' M',W/2-s,H/2+s+18,'#eaf6ff',12,'left');text('SIGNAL '+round(d.signal*100)+'%',W/2+s,H/2+s+18,d.signal<.3?RED:'#eaf6ff',12,'right');text('BOMBS '+d.bombs+'   '+(o.thermal?'THERMAL':'DAY'),W/2,H/2+s+18,d.bombs?'#ffcf5a':'#eaf6ff',12)
   q.fillStyle='#06111bbb';q.fillRect(W/2-s,H/2-s-14,s*2,6);q.fillStyle=d.cell<.25?RED:GREEN;q.fillRect(W/2-s,H/2-s-14,s*2*d.cell,6)}
  if(me>0&&g.seen>.02&&!g.contact){const a=W/2,b=H*.3;q.lineWidth=5;q.strokeStyle='#06111baa';q.beginPath();q.arc(a,b,19,0,7);q.stroke();q.strokeStyle=g.seen>.6?RED:'#ffcf5a';q.beginPath();q.arc(a,b,19,-PI/2,-PI/2+g.seen*2*PI);q.stroke();q.fillStyle=q.strokeStyle;q.beginPath();q.ellipse(a,b,10,5.5,0,0,7);q.fill();q.fillStyle='#06111b';q.beginPath();q.arc(a,b,3.4,0,7);q.fill();text(g.seen>.6?'THEY ARE LOOKING AT YOU':'GET LOW',a,b+36,q.strokeStyle,11)}
 }
 function reticle(g,o,W,H){
  const R=min(W,H)*.46,cx=W/2,cy=H/2,mil=.001*(H/2)/Math.tan(view.cam.fov*PI/360)
  q.fillStyle='#02060a';q.beginPath();q.rect(0,0,W,H);q.moveTo(cx+R,cy);q.arc(cx,cy,R,0,2*PI,true);q.fill()
  const e=q.createRadialGradient(cx,cy,R*.8,cx,cy,R);e.addColorStop(0,'#0000');e.addColorStop(1,'#000d');q.fillStyle=e;q.beginPath();q.arc(cx,cy,R,0,7);q.fill()
  const c=o.thermal?'#ff9d4d':'#0a1016';q.strokeStyle=c;q.fillStyle=c;q.lineWidth=1.2;q.beginPath();q.moveTo(cx-R,cy);q.lineTo(cx-4,cy);q.moveTo(cx+4,cy);q.lineTo(cx+R,cy);q.moveTo(cx,cy-R);q.lineTo(cx,cy-4);q.moveTo(cx,cy+4);q.lineTo(cx,cy+R);q.stroke()
  q.lineWidth=5;q.beginPath();q.moveTo(cx-R,cy);q.lineTo(cx-R*.55,cy);q.moveTo(cx+R*.55,cy);q.lineTo(cx+R,cy);q.moveTo(cx,cy+R*.62);q.lineTo(cx,cy+R);q.stroke()
  const gap=mil<9?5:mil<22?2:1;q.lineWidth=1.2;q.font='700 10px Arial';q.textAlign='left';for(let i=gap;i*mil<R*.6;i+=gap){const d=i*mil,s=i%(gap*2)?4:7;q.beginPath();q.moveTo(cx-s,cy+d);q.lineTo(cx+s,cy+d);for(const k of [-1,1]){q.moveTo(cx+k*d,cy-s);q.lineTo(cx+k*d,cy+s)}q.stroke();if(!(i%(gap*2)))q.fillText(i,cx+11,cy+d+3.5)}
  q.fillStyle='#ff4a3a';q.beginPath();q.arc(cx,cy,1.6,0,7);q.fill()
  if(o.range){text(round(o.range)+' M',cx+R*.5,cy-R*.52,'#9dffcb',16);text(o.zoom.toFixed(0)+'×',cx-R*.5,cy-R*.52,'#9dffcb',16)
   if(o.assist){const t=o.range/660,d=.5*9.81*t*t/o.range*1000*mil;if(d<R*.8&&d>4){q.strokeStyle='#4dffa5';q.lineWidth=2;q.beginPath();q.arc(cx,cy+d,5,0,7);q.stroke();q.fillStyle='#4dffa5';q.beginPath();q.arc(cx,cy+d,1.3,0,7);q.fill()}
    if(o.lead){const k=o.lead/o.range*1000*mil;if(abs(k)>6&&abs(k)<R*.8){q.strokeStyle='#4dffa5';q.beginPath();q.moveTo(cx-k,cy+d-7);q.lineTo(cx-k,cy+d+7);q.stroke();text('LEAD',cx-k,cy+d-11,'#4dffa5',9)}}}}
  q.fillStyle='#ffffff22';q.fillRect(cx-60,cy+R*.86,120,4);q.fillStyle=g.player.breath<.3?RED:'#9dffcb';q.fillRect(cx-60,cy+R*.86,120*g.player.breath,4)
 }
 const set=(el,v)=>{if(el.textContent!==v)el.textContent=v},html=(el,v)=>{if(el.h!==v){el.h=v;el.innerHTML=v}}
 function frame(g,o,dt,way){
  hitT-=dt;hits=hits.filter(h=>(h.t-=dt*.8)>0);markers(g,o,way)
  const p=g.player;$('hud').classList.toggle('clean',!!o.cine);$('hud').classList.toggle('scoped',!!o.scope)
  if((frame.n=(frame.n||0)+1)%3===0){const S=mini.width;map(mq,S,{x:o.x,z:o.z,span:o.mode==='drone'||p.ride?620:380,g,way});route(g)}
  const esc=p.team<0,clockT=n=>floor(max(0,n)/60)+':'+String(floor(max(0,n)%60)).padStart(2,'0'),vs=g.versus
  const waitFor=vs?g.players.filter(q=>!q.away).length:0,set2=vs?g.players.filter(q=>!q.away&&g.ready[q.pid]).length:0
  set($('eta'),vs?(!g.launched?(esc?'ROLL OUT IN ':'CONVOY LEAVES IN ')+clockT(g.eta)+(waitFor>1||set2?' · '+set2+'/'+waitFor+' READY':''):clockT(g.end-g.time)+' LEFT'+(g.push>g.time&&esc?' · PUSHING THROUGH':g.contact&&g.calm<10?' · UNDER FIRE':'')):!g.launched?(g.held?'CONVOY WAITING':'CONVOY LEAVES IN '+clockT(g.eta)):g.contact?(g.qrf&&!g.qrf.sent?'REINFORCEMENTS IN '+max(0,round(g.qrf.at-g.time))+' S':'AMBUSH SPRUNG'):'CONVOY EN ROUTE')
  const cargo=g.vehicles.filter(v=>v.K.cargo&&v.dir>0),s=g.stat;html($('tally'),g.launched?`<b>${g.open??cargo.length}</b> supply trucks left <i class="${esc?'good':'bad'}">${s.delivered} through</i> <i class="${esc?'bad':'good'}">${s.destroyed+s.stolen} stopped</i>`:`<b>${g.op.convoy.filter(t=>t==='truck').length}</b> supply trucks in the column`)
  $('hpbar').style.width=100*p.hp/p.maxHp+'%';$('hpbar').style.background=p.hp<35?RED:'';set($('hpn'),String(Math.ceil(p.hp)));set($('stance'),p.ride?(p.ride.K?p.ride.K.name+(p.seat==='gun'?' gun':p.seat==='pass'?' passenger':''):'Snowmobile')+' '+round(abs(p.ride.speed||0)*3.6)+' km/h':['Standing','Crouched','Prone'][p.stance])
  if(esc)html($('squad'),g.vehicles.filter(v=>v.K.cargo&&v.dir>0).map((v,i)=>{const on=v.state!=='dead'&&v.state!=='drop'&&v.state!=='gone';return `<span class="${v.state==='gone'&&!v.banked||on?'':'out'} ${v.state==='stolen'&&v.side>0?'down':''}">${v.state==='gone'&&!v.banked?'Safe':'Truck '+(i+1)}<i style="width:${on?clamp(v.hp/v.hpMax)*100:v.state==='gone'&&!v.banked?100:0}%"></i></span>`}).join(''))
  else html($('squad'),g.mates.map(m=>`<span class="${m.state==='gone'?'out':m.state==='down'?'down':''}">${m.name}<i style="width:${m.state==='down'?m.bleed*2:clamp(m.hp/170)*100}%"></i></span>`).join(''))
  const a=p.ammo[p.gun];html($('ammo'),p.ride&&p.seat==='gun'?`<b>${round(100*p.heat)}%</b><small>gun heat</small>`:p.tool?`<b>${p.kit[p.tool]}</b><small>${TOOLS[p.tool].name}</small>`:`<b>${p.load?'···':a.mag}</b><small>/ ${a.spare} &nbsp;${GUNS[p.gun].name}</small>`)
  const c4=g.traps.filter(t=>t.kind==='c4'&&!t.gone&&(!vs||t.by===p)).length
  html($('slots'),[['1','Vektor',p.ammo[0].mag+p.ammo[0].spare,!p.tool&&p.gun===0],['2','Lynx',p.ammo[1].mag+p.ammo[1].spare,!p.tool&&p.gun===1],...(p.hammer?[['3','Hammer',p.ammo[2].mag+p.ammo[2].spare,!p.tool&&p.gun===2]]:[]),...(esc?[]:[['4','Mine',p.kit.mine,p.tool==='mine']]),['5','C4',p.kit.c4,p.tool==='c4'],['6','Claymore',p.kit.claymore,p.tool==='claymore'],['G','Frag',p.frags],['Q','Drone',g.drone.wreck>0?round(g.drone.wreck)+'s':round(g.drone.cell*100)+'%',g.drone.on]].map(([k,n,v,on])=>`<button data-slot="${k}" class="${on?'on':''} ${v===0?'none':''}"><kbd>${k}</kbd>${n}<b>${v}</b></button>`).join(''))
  $('spring').classList.toggle('armed',c4>0||esc?g.launched&&g.contact&&!(g.push>g.time):g.launched&&!g.sprung);html($('spring'),`<kbd>X</kbd>${c4?'Detonate '+c4+' C4':esc?g.push>g.time?'Stop and fight':'Keep rolling':g.sprung?'Squad is firing':'Spring the ambush'}`)
  const t=o.mode==='foot'||p.ride&&!g.drone.on?g.act.useTarget():null;$('prompt').hidden=!t||p.hp<=0||o.cine;$('prompt').classList.toggle('ride',!!p.ride);if(t)html($('prompt'),(t.k==='none'?'':'<kbd>E</kbd>')+t.text+(p.help?`<i style="width:${p.help*100}%"></i>`:''))
  $('hurt').style.opacity=p.hp<=0?.9:clamp(1-p.hp/p.maxHp*1.25)*.85+clamp(.5-(g.time-p.hurt))*.5
  if(banner>0&&(banner-=dt)<=0)$('banner').classList.remove('on');logs=logs.filter(l=>{if((l.t-=dt)<=0){l.el.remove();return false}return true});feed=feed.filter(l=>{if((l.t-=dt)<=0){l.el.remove();return false}return true})
  $('tip').hidden=!o.tip||o.cine||o.scope||banner>0;if(o.tip)html($('tip'),o.tip)
 }
 function log(t,kind=''){const el=document.createElement('p');el.className=kind;el.textContent=t;$('radio').append(el);logs.push({el,t:7});if(logs.length>4){logs[0].el.remove();logs.shift()}}
 function say(t,k=''){const el=document.createElement('p');el.className=k;el.textContent=t;$('feed').append(el);feed.push({el,t:3.2});if(feed.length>5){feed[0].el.remove();feed.shift()}}
 function big(t,sub='',sec=3.2){html($('banner'),`<b>${t}</b><span>${sub}</span>`);$('banner').classList.add('on');banner=sec}
 let esc=false
 const on={
  radio:e=>log(e.text,e.good?'good':e.bad?'bad':''),order:e=>log(e.text,'good'),hurt:e=>{if(e.x!=null)hits.push({x:e.x,z:e.z,t:1})},flesh:e=>{if(e.mine){hitT=.22;hitKind=e.dead?'kill':'body'}},ping:()=>{hitT=.16;hitKind='metal'},
  loot:e=>say(e.text,''),
  score:e=>say(e.a?e.a+' took down '+e.b:e.b+' is down'),
  kill:e=>say((e.heli?'Gunship destroyed':e.man?(e.head?'Headshot on ':'You got ')+e.man:e.head?'Headshot':e.trap?'Trap kill':e.f?.seat===0&&e.veh?'Driver down':'Enemy down')+(e.trap?'':' · '+round(e.d)+' m'),e.head||e.heli?'hot':''),
  contact:e=>esc?big('Ambush!','Protect the trucks'):big(e.reason==='seen'||e.reason==='drone'?'You have been spotted':'Ambush!',e.reason==='seen'||e.reason==='drone'?'They are ready for you now':'Hit them before they get organised'),
  spring:e=>{if(!e.none&&!esc)big('Weapons free','Squad is opening fire',2)},trap:e=>say(e.t.kind==='mine'?'Mine hit · '+e.v.K.name:'Claymore tripped','hot'),died:e=>big('You are down',e.by?e.by+' got you':esc?'You will rejoin the convoy':e.left>0?'Regrouping with the squad':'The squad is pulling out',3.8),back:()=>big('Back in the fight','',1.6),
  dry:()=>{},empty:e=>log('That was your last '+TOOLS[e.k].name+'.'),flank:()=>{if(Math.random()<.4)log('They are moving around your side!','bad')},halt:()=>{},
 }
 const clear=()=>{for(const id of ['radio','feed'])$(id).innerHTML='';logs=[];feed=[];hits=[];$('banner').classList.remove('on')}
 return {map,frame,clear,big,log,base,on:(e,team=1)=>{esc=team<0;on[e.k]?.(e)}}
}
