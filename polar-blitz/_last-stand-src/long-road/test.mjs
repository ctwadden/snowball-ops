import assert from 'node:assert'
import {createWorld,random} from './world.mjs'
import {createSim,OPS,opFor,campaign,settle} from './sim.mjs'
const idle={move:[0,0]},tick=(g,sec,inp=idle,until=()=>false)=>{for(let i=0;i<sec*60;i++){g.step(inp,1/60);g.ev.forEach(e=>log.push(e));g.ev.length=0;if(until())return i/60}return sec}
let log=[]
const fresh=(n,o={})=>{const w=createWorld();log=[];return createSim(w,{op:opFor(n),level:'easy',rnd:random(7+n),...o})}
// `node test.mjs 2/5` runs every fifth check from the second, so shards can run side by side.
const [shard,of]=(process.argv[2]||'1/1').split('/').map(Number);let nth=0
const check=(name,fn)=>{if(nth++%of!==shard-1)return;const t=performance.now();fn();console.log('ok',name,(performance.now()-t|0)+'ms')}
const far=g=>{g.player.x=1200;g.player.z=1200;g.mates.length=0}

check('an unopposed convoy reaches the fortress',()=>{
 for(const n of [0,4]){const g=fresh(n);far(g);g.act.launch();const t=tick(g,620,idle,()=>g.over)
  assert(g.over,'op '+n+' never finished');assert.equal(g.stat.delivered,OPS[n].convoy.filter(x=>x==='truck').length);assert(!g.contact);console.log('  op',n,'took',t|0,'s')}
})
const plant=(g,kind,s,lat=0)=>{const q=g.w.along(s,lat);g.traps.push({kind,x:q.x,y:q.y,z:q.z,yaw:q.yaw,arm:0,team:1})}
check('after a mine the rest fight, then swerve past the wreck when left alone',()=>{
 const g=fresh(0);far(g);plant(g,'mine',700);g.act.launch();tick(g,90,idle,()=>g.contact);assert(g.contact)
 assert(g.vehicles.some(v=>v.shocked));tick(g,110,idle,()=>g.vehicles.slice(1).some(v=>v.s>g.vehicles[0].s+20));const lead=g.vehicles[0];assert(lead.state==='dead'||lead.state==='halt');assert(g.vehicles.slice(1).some(v=>v.s>lead.s+20),'nobody got past: '+g.vehicles.map(v=>v.type+v.state+(v.s|0)))
})
check('a felled tree blocks the forest road, crews clear it if left alone',()=>{
 const g=fresh(0);far(g);const s=1900
 let t=g.w.trees.filter(t=>{const r=g.w.toRoad(t.x,t.z);return r.d<10.5&&r.s>1800&&r.s<2300})[0];assert(t)
 g.act.blast(t.x+1,t.y+.5,t.z,8,400,{by:g.player,power:true,big:1.7});assert(g.blocks.some(b=>b.kind==='log'));assert(t.down)
 g.act.launch();tick(g,260,idle,()=>g.vehicles[0].state==='halt');assert.equal(g.vehicles[0].state,'halt');assert(!g.contact)
 tick(g,200,idle,()=>g.vehicles[0].state==='drive');assert.equal(g.vehicles[0].state,'drive')
})
check('blowing the bridge drops what is on it',()=>{
 const g=fresh(0);far(g);g.act.launch();tick(g,400,idle,()=>Math.abs(g.vehicles[1].s-g.w.bridge.s)<8);plant(g,'c4',g.w.bridge.s);g.act.spring();tick(g,6)
 assert(g.w.bridge.down);assert.equal(g.vehicles[1].state,'dead');assert(g.vehicles[1].y<-8)
 tick(g,20);assert(g.vehicles.every(v=>v.state!=='drive'||v.s<g.w.bridge.s||v.s>g.w.bridge.s+40))
})
check('an avalanche buries the canyon road',()=>{
 const g=fresh(0);far(g);const c=g.w.cornices[0];g.act.launch();tick(g,500,idle,()=>Math.abs(g.vehicles[1].s-c.s)<4)
 g.act.blast(c.x,c.y,c.z,8,400,{by:g.player,big:1.7});tick(g,3);assert(c.down);assert.equal(g.vehicles[1].state,'dead')
})
check('troops dismount, take cover and fight the squad',()=>{
 const g=fresh(0);const q=g.w.along(900,60);Object.assign(g.player,{x:q.x,z:q.z,y:g.w.ground(q.x,q.z),stance:2,eye:.42});g.mates.forEach((m,i)=>{const a=g.w.along(880+i*12,55);Object.assign(m,{x:a.x,z:a.z,y:g.w.ground(a.x,a.z),order:'hold',spot:{x:a.x,z:a.z}})})
 for(let i=0;i<4;i++)plant(g,'mine',900-i*26);g.act.launch();tick(g,110,idle,()=>g.contact);tick(g,45)
 const out=g.foes.filter(f=>f.home).length,dead=g.foes.filter(f=>f.hp<=0).length
 console.log('  dismounted',out,'dead',dead,'of',g.foes.length,'mates up',g.mates.filter(m=>m.hp>0).length,'player',g.player.hp|0,'shots',log.filter(e=>e.k==='shot'&&e.foe).length,log.filter(e=>e.k==='shot'&&!e.foe).length)
 assert(out>2);assert(dead>2);assert(log.some(e=>e.k==='shot'&&e.foe))
})
check('sniper bullet kills a driver and the truck rolls to a stop',()=>{
 const g=fresh(0);far(g);g.act.launch();tick(g,70);const v=g.vehicles[1],d=v.crew[0]
 const [a,b,c]=g.seat(v,0);let q=g.local(v,a-22,b+.62,c-4)
 Object.assign(g.player,{x:q.x,z:q.z,y:q.y-1.68,gun:1,eye:1.68})
 // Fire straight at where the head will be.
 const h=g.local(v,a,b+.62,c),T=22/660;const tx=h.x+Math.sin(v.yaw)*v.speed*T,tz=h.z-Math.cos(v.yaw)*v.speed*T
 const dx=tx-q.x,dz=tz-q.z;g.player.y=h.y-1.68;g.player.yaw=Math.atan2(dx,-dz);g.player.pitch=0;g.player.aim=1;g.player.safe=1e9
 g.step({move:[0,0],tap:true,fire:true,aim:true},1/60);tick(g,1,{move:[0,0],aim:true});assert(d.hp<=0,'driver survived '+d.hp);tick(g,8);assert.notEqual(v.state,'drive')
})
check('stealing a truck banks double',()=>{
 const g=fresh(0);far(g);g.act.launch();tick(g,90);const v=g.vehicles[1];for(const f of g.foes){f.hp=0;f.state='dead'}tick(g,8);assert.equal(v.state,'halt')
 const q=g.local(v,-2.4,0,0);Object.assign(g.player,{x:q.x,y:q.y,z:q.z});assert.equal(g.act.useTarget().k,'ride');g.act.use();assert.equal(v.state,'stolen')
 const e=g.w.extracts[0];v.x=e.x+5;v.z=e.z;tick(g,.5);assert.equal(g.stat.stolen,1);assert(!g.player.ride)
})
check('drone flies, tags and drops',()=>{
 const g=fresh(0);g.mates.length=0;g.act.launch();tick(g,62);const v=g.vehicles[1];Object.assign(g.player,{x:v.x+200,z:v.z,y:30,safe:1e9});g.act.drone();assert(g.drone.on)
 Object.assign(g.drone,{x:v.x,y:v.y+40,z:v.z+1,pitch:-1.5});tick(g,.4);assert(v.mark>g.time);const hp=v.hp;v.speed=0;v.state='halt';g.step({move:[0,0],tap:true},1/60);tick(g,5);assert(v.hp<hp)
})
check('reinforcements and gunship arrive when called',()=>{
 const g=fresh(3);far(g);g.act.launch();plant(g,'mine',900);tick(g,120,idle,()=>g.contact);tick(g,90);assert(g.qrf.sent);assert(g.vehicles.some(v=>v.dir<0));assert(g.heli)
})
check('a stolen truck shoves parked vehicles out of its way',()=>{
 const g=fresh(1),p=g.player;far(g);g.act.launch();tick(g,75);for(const c of g.vehicles)c.crew.forEach(f=>{f.hp=0;f.state='dead'});tick(g,6)
 const v=g.vehicles.find(v=>v.cargo);p.x=v.x+2.4;p.z=v.z;p.y=g.w.ground(p.x,p.z);tick(g,.5);g.act.use();tick(g,.3);assert.equal(p.ride,v)
 const x=v.x,z=v.z;tick(g,14,{move:[0,1]});assert(Math.hypot(v.x-x,v.z-z)>90,'truck stuck after '+(Math.hypot(v.x-x,v.z-z)|0)+' m')
})
check('empty guns refill from the fallen and the snowmobile',()=>{
 const g=fresh(0),p=g.player,a=p.ammo[0];far(g);tick(g,.5);const s=g.rides[0];a.spare=0;p.x=s.x+1.5;p.z=s.z;p.y=g.w.ground(p.x,p.z);tick(g,1);assert.equal(a.spare,192);assert.equal(s.crates,2)
 far(g);p.y=g.w.ground(p.x,p.z);a.spare=0;g.act.launch();tick(g,1);const f=g.foes[0];Object.assign(f,{hp:0,state:'dead',v:null,x:p.x+1,z:p.z,y:p.y});tick(g,1);assert.equal(a.spare,32)
})
check('campaign settles',()=>{let c=campaign();c=settle(c,{fort:-60,salvage:3});assert.equal(c.end,'won');assert.equal(c.salvage,3)})
