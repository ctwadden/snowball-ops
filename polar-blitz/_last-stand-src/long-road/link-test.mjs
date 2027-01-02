// Plays whole rounds between a host and friends over a pretend network with real-world lag.
import assert from 'node:assert'
import {createWorld,random} from './world.mjs'
import {DUEL} from './sim.mjs'
import {hostLink,guestLink,roundSim} from './link.mjs'
const {hypot}=Math,[shard,of]=(process.argv[2]||'1/1').split('/').map(Number);let nth=0
const check=(n,fn)=>{if(nth++%of!==shard-1)return;const t=performance.now();fn();console.log('ok',n,(performance.now()-t|0)+'ms')}
const op={name:'Match',sky:'day',convoy:DUEL,wait:60},Z=()=>({move:[0,0]})
function room(teams,{lag=.06,seed=5,limit=480,drops=[]}={}){
 const spec={op,level:'normal',limit,players:teams.map((team,i)=>({name:'P'+i,team,drop:drops[i]||0}))},rnd=random(seed)
 const g=roundSim(createWorld(),spec,0,false,rnd),h=hostLink(g),R={g,h,t:0,bytes:0,inp:teams.map(Z),guests:[],log:teams.map(()=>[])}
 teams.forEach((_,i)=>{if(!i)return;h.join(i);const s=roundSim(createWorld(),spec,i,true,random(seed+i));R.guests[i]={g:s,l:guestLink(s),down:[],up:[]}})
 R.run=(sec,each=()=>{},until=()=>false)=>{
  for(let n=0;n<sec*60;n++){
   R.t+=1/60;each(R);const jit=()=>lag+rnd()*.02
   for(const [i,q] of R.guests.entries())if(q){while(q.up[0]?.[0]<=R.t)h.input(i,JSON.parse(q.up.shift()[1]))}
   g.step(R.inp[0],1/60);h.gather();for(const e of g.ev){const k=g.hear(e,g.player);if(k)R.log[0].push(k)}g.ev.length=0
   for(const [i,q] of R.guests.entries())if(q){
    if(n%3===0){const m=JSON.stringify(h.packet(i));R.bytes+=m.length;q.down.push([Math.max(R.t+jit(),q.down.at(-1)?.[0]||0),m])}
    while(q.down[0]?.[0]<=R.t)q.l.receive(JSON.parse(q.down.shift()[1]))
    q.l.advance(1/60);q.g.step(R.inp[i],1/60);const m=q.l.packet(R.inp[i],R.t);if(m)q.up.push([Math.max(R.t+jit(),q.up.at(-1)?.[0]||0),JSON.stringify(m)])
    for(const e of [...q.g.vehicles,...q.g.players,...q.g.foes])assert(Number.isFinite(e.x+e.y+e.z+e.yaw),'bad position on a friend\'s screen');for(const e of q.g.ev)R.log[i].push(e);q.g.ev.length=0
   }
   if(until(R))return n/60
  }
  return sec
 }
 return R
}
const put=(g,s,lat)=>{const q=g.w.along(s,lat),p=g.player;p.x=q.x;p.z=q.z;p.y=g.w.ground(q.x,q.z);return p}
const face=(p,x,y,z)=>{p.yaw=Math.atan2(x-p.x,-(z-p.z));p.pitch=Math.atan2(y-p.y-p.eye,hypot(x-p.x,z-p.z))}

check('friends see the same round the host is running',()=>{
 const R=room([-1,1,-1,1]),G=R.guests;R.run(2);for(const i of [1,2,3]){G[i].g.act.launch()}R.g.act.launch();R.run(1);assert(R.g.launched,'ready did not start it')
 R.bytes=0;R.run(40);const kb=R.bytes/40/3/1024;console.log('  '+kb.toFixed(1)+' KB/s per friend');assert(kb<60)
 for(const i of [1,2,3]){const q=G[i].g;assert.equal(q.vehicles.length,6);q.vehicles.forEach((v,k)=>{const o=R.g.vehicles[k],d=hypot(v.x-o.x,v.z-o.z);assert(d<6&&v.state===o.state,'vehicle '+k+' off by '+d)});assert(q.launched&&q.foes.length===R.g.foes.length)}
 // Movement must be smooth, not stepped.
 let worst=0,prev=null;R.run(3,()=>{const v=G[1].g.vehicles[0];if(prev){worst=Math.max(worst,Math.abs(hypot(v.x-prev[0],v.z-prev[1])*60-v.speed))}prev=[v.x,v.z]});console.log('  worst speed jitter '+worst.toFixed(1)+' m/s');assert(worst<6)
})
check('a friend walks, shoots, kills and is seen by the others',()=>{
 const R=room([-1,1]),G=R.guests[1].g,p=G.player;R.run(1);put(G,600,40);R.run(1);assert(hypot(R.g.players[1].x-p.x,R.g.players[1].z-p.z)<1)
 R.g.act.start();R.run(70,()=>{},()=>R.g.vehicles[0].s>545);G.act.gun(0);R.run(1)
 R.run(14,()=>{const f=G.foes.filter(f=>f.hp>0&&f.state!=='gone').sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))[0],d=hypot(f.x-p.x,f.z-p.z),t=d/640,v=f.v;const s=f.state==='ride'?v.speed*(t+.0):0;face(p,f.x+Math.sin(f.yaw)*s,f.y+(f.state==='ride'?.45:1),f.z-Math.cos(f.yaw)*s);R.inp[1].fire=p.hp>0;R.inp[1].aim=true})
 const k=R.g.players[1].st;console.log('  kills',k.kills,'deaths',k.deaths,'shots',k.shots);assert(k.kills>0,'no kills');assert(R.log[1].some(e=>e.k==='kill'));assert.equal(R.g.contact>0,true)
})
check('friend against friend: bullets, death, credit and respawn',()=>{
 const R=room([-1,1]),G=R.guests[1].g,p=G.player,h=R.g.player;R.run(1);R.g.act.start();R.g.foes.forEach(f=>{f.hp=0;f.state='dead'});R.g.mates.forEach(m=>{m.hp=0;m.state='gone'})
 put(R.g,900,30);put(G,900,-10);G.act.gun(0);R.run(1)
 R.run(8,()=>{const q=G.players[0];face(p,q.x,q.y+1.1,q.z);R.inp[1].fire=true;R.inp[1].aim=true;R.inp[0].move=[Math.sin(R.t*2)>0?1:-1,0]},()=>h.hp<=0)
 assert(h.hp<=0,'host survived with '+h.hp);R.run(.5);assert.equal(R.g.players[1].st.kills,1);assert(R.log[1].some(e=>e.k==='kill'&&e.man==='P0'));R.inp[1].fire=false;R.run(8);assert(h.hp>0,'no respawn')
 h.safe=0;R.inp[0].move=[0,0];R.g.hurt;R.g.as(h,()=>0);p.y+=0;R.g.players[1].hp=1;R.g.act.blast(R.g.players[1].x,R.g.players[1].y,R.g.players[1].z,6,200,{by:h});R.run(.6);assert(p.hp<=0,'friend should be down');R.run(8);assert(p.hp>0&&R.g.players[1].hp>0);assert(hypot(R.g.players[1].x-p.x,R.g.players[1].z-p.z)<2,'friend is not where the host put them')
})
check('a friend lays mines that stop the convoy and can set off C4',()=>{
 const R=room([-1,1]),G=R.guests[1].g,p=G.player;R.run(1);for(const l of [-2,0,2]){put(G,500,l);p.pitch=-1.2;G.act.tool('mine');R.run(.6);R.inp[1].tap=true;R.run(1/60);R.inp[1].tap=false;R.run(.6);G.act.tool('mine');R.run(.3)}
 assert.equal(R.g.traps.length,3);assert.equal(G.traps.length,3);assert.equal(p.kit.mine,2)
 put(G,500,60);R.g.act.start();R.run(70,()=>{},()=>R.log[1].some(e=>e.k==='trap'));console.log('  lead',R.g.vehicles.map(v=>v.state+' '+(v.s|0)+' hp'+(v.hp|0)).join(', '),'contact',R.g.contact|0,'t',R.g.time|0);R.run(1);assert(R.g.vehicles.some(v=>v.state==='dead'||v.state==='halt'),'nothing stopped');assert(R.log[1].some(e=>e.k==='trap'))
})
check('a friend drives a truck to the fortress and it counts',()=>{
 const R=room([1,-1]),G=R.guests[1].g,p=G.player;R.g.mates.forEach(m=>{m.hp=0;m.state='gone'});R.g.player.x=1200;R.g.player.z=1200;R.run(1);R.g.act.start();R.run(4)
 const v=R.g.vehicles[1];for(const o of R.g.vehicles)if(o!==v){o.state='gone'}v.s=4600;R.run(1);v.state='halt';v.speed=0;R.run(.5);const q=G.local(G.vehicles[1],-2.6,0,0);p.x=q.x;p.z=q.z;p.y=G.w.ground(q.x,q.z);R.run(.5)
 assert.equal(G.act.useTarget()?.k,'ride',G.act.useTarget()?.text);G.act.use();R.run(.5);assert.equal(R.g.players[1].ride,v);assert.equal(R.g.players[1].seat,'drive');assert.equal(p.ride,G.vehicles[1])
 R.run(40,()=>{const s=G.vehicles[1],r=G.w.toRoad(s.x,s.z),a=G.w.along(Math.min(G.w.length,r.s+16));let d=Math.atan2(a.x-s.x,-(a.z-s.z))-s.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));R.inp[1].move=[Math.max(-1,Math.min(1,d*3)),1]},()=>R.g.stat.delivered)
 assert.equal(R.g.stat.delivered,1);R.run(6);assert(R.g.over);assert.equal(R.g.over.got,1);assert.equal(G.over?.got,1);assert(!p.ride)
})
check('gun seat, orders, drone and the computer ambush',()=>{
 const R=room([-1,-1],{seed:9}),G=R.guests[1].g,p=G.player;assert(R.g.nest&&R.g.mates.length===4);R.run(1)
 const c=G.vehicles.findIndex(v=>v.K.gun&&hypot(v.x-p.x,v.z-p.z)<4);assert(c>=0);G.act.use();R.run(.5);assert.equal(p.seat,'gun');R.g.act.start();R.run(5);assert(R.g.vehicles[c].state==='drive')
 p.pitch=.2;R.inp[1].fire=true;R.run(2);R.inp[1].fire=false;const n=R.g.players[1].st.shots;assert(n>8,'gun only fired '+n);R.run(.4);assert(R.log[0].filter(e=>e.k==='shot'&&!e.mine).length>=n-2)
 G.act.drone();R.run(1);assert(p.drone.on&&R.g.players[1].drone.on);R.inp[1].jump=true;R.run(2);assert(p.drone.y>p.y+12);R.inp[1].jump=false;G.act.drone();R.run(.4);assert(!p.drone.on)
 G.act.shift();R.run(.5);assert.equal(p.seat,'drive');assert.equal(R.g.vehicles[c].state,'stolen');G.act.shift();R.run(.5);assert.equal(R.g.vehicles[c].state==='halt'||R.g.vehicles[c].state==='drive',true);G.act.spring();R.run(.5);assert(R.g.push>0);assert(R.log[0].some(e=>e.k==='order'))
 const at=R.run(260,()=>{},()=>R.g.contact);assert(R.g.contact,'computer ambush never fired');console.log('  ambushed at',R.g.nest|0,'after',at|0,'s')
})
check('dropping out and coming back',()=>{
 const R=room([-1,1]),G=R.guests[1];R.run(1);R.g.act.start();R.run(20);const t=R.g.w.nearby('tree',R.g.w.along(1900).x,R.g.w.along(1900).z,20)[0];R.g.act.blast(t.x+1,t.y+.5,t.z,8,400,{by:R.g.players[1],power:true,big:1.7});R.run(1)
 R.h.leave(1);assert(R.g.players[1].away);R.guests[1]=null;R.run(5);const s=roundSim(createWorld(),{op,level:'normal',limit:480,players:[{name:'a',team:-1,drop:0},{name:'b',team:1,drop:0}]},1,true,random(3));R.h.join(1);R.guests[1]={g:s,l:guestLink(s),down:[],up:[]};R.run(2)
 assert(s.w.nearby('tree',t.x,t.z,1).every(q=>q.down||hypot(q.x-t.x,q.z-t.z)>.5),'fallen tree missing');assert(hypot(s.vehicles[0].x-R.g.vehicles[0].x,s.vehicles[0].z-R.g.vehicles[0].z)<6);assert(!R.g.players[1].away)
})
check('the host plays on while a friend is still loading',()=>{
 const g=roundSim(createWorld(),{op,level:'normal',limit:480,players:[{name:'a',team:1,drop:0},{name:'b',team:-1,drop:0}]},0,false,random(2));g.players[1].remote=true
 g.act.start();for(let i=0;i<300;i++)g.step(Z(),1/60);assert(g.vehicles[0].state==='drive'&&g.time>4.9);assert(Number.isFinite(g.players[1].x))
})
check('a whole round finishes by itself, with and without defenders',()=>{
 for(const teams of [[-1,-1,-1],[1,-1]]){const R=room(teams,{seed:4}),t=R.run(600,()=>{},()=>R.g.over);assert(R.g.over,'round never ended');console.log('  ',teams.join(),'ended after',t|0,'s:',R.g.over.got,'of',R.g.over.of,R.g.over.why)}
})
