import test from 'node:test'
import assert from 'node:assert/strict'
import {newSiege,joinSiege,siegeStep,choose,spawn,strikeFoe,wound,zones,cards,foes,finish,trace,CAP} from '../src/siege.js'
import {controlPacket} from '../src/link.js'
import {facing} from '../src/campaign.js'
import {play} from './siege-bot.js'
const ready=(world=0,wave=1)=>{const s=newSiege(world,7);s.siege.phase='wave';s.siege.wave=wave;s.siege.queue=[{type:'trooper',at:1e9}];s.siege.clock=-1e9;s.time=10;return s}
const lone=(s,type,x,z)=>{const b=spawn(s,type,{x,z});b.ready=0;b.cool=1e9;return b}
const idle=(s,t,k={})=>{for(let i=0;i<t*60;i++)siegeStep(s,{0:{...k}},1/60)}
const finite=s=>{for(const a of [...s.pilots,...s.bots,...s.bolts,...s.siege.drops])for(const k of ['x','y','z','hp','yaw','vx','vz'])if(k in a)assert.ok(Number.isFinite(a[k]),k)}

test('a run never touches campaign saves and survives JSON transport',()=>{
 const s=newSiege(2,5);assert.equal(s.drill,true);idle(s,6)
 assert.equal(s.siege.wave,1);assert.ok(s.bots.length>0);assert.deepEqual(JSON.parse(JSON.stringify(s)).siege.wave,1);finite(s)
})
test('same seed gives the same run',()=>{
 const a=newSiege(0,99),b=newSiege(0,99);play(a,25);play(b,25);assert.equal(JSON.stringify(a.bots),JSON.stringify(b.bots))
})
test('critical zones pay more than armour and the boss core only when open',()=>{
 const s=ready(),t=lone(s,'trooper',0,-25),head=zones(t).find(z=>z.tag==='head');assert.ok(head.mult>1.5)
 const boss=lone(s,'harbinger',0,-30);assert.ok(!zones(boss).some(z=>z.tag==='core'));boss.charge=1;assert.ok(zones(boss).find(z=>z.tag==='core').mult>2)
})
test('brute shield stops frontal fire, breaks, and is ignored from behind',()=>{
 const s=ready(),p=s.pilots[0],b=lone(s,'brute',0,-25);b.yaw=Math.PI
 strikeFoe(s,b,50,p,{from:{x:0,y:1.7,z:-10}});assert.equal(b.hp,b.max);assert.ok(b.shield<b.shieldMax)
 strikeFoe(s,b,50,p,{from:{x:0,y:1.7,z:-40}});assert.ok(b.hp<b.max)
 strikeFoe(s,b,999,p,{from:{x:0,y:1.7,z:-10}});assert.equal(b.shield,0);assert.ok(b.stun>0)
})
test('a dash moves the pilot and avoids damage, then needs to recharge',()=>{
 const s=ready(),p=s.pilots[0],z=p.z;siegeStep(s,{0:{dash:true,forward:1}},1/60);assert.ok(p.dashUntil>s.time)
 assert.equal(wound(s,p,40,null),false);assert.equal(p.hp,100);idle(s,.25);assert.ok(z-p.z>3)
 siegeStep(s,{0:{dash:true}},1/60);assert.ok(p.dashUntil<s.time)
})
test('overdrive needs a full meter and then runs hot',()=>{
 const s=ready(),p=s.pilots[0];p.over=60;siegeStep(s,{0:{over:true}},1/60);assert.ok(p.overUntil<s.time)
 p.over=100;siegeStep(s,{0:{over:true}},1/60);assert.ok(p.overUntil>s.time+7);assert.equal(p.over,0)
})
test('bombers chain into their neighbours',()=>{
 const s=ready(),a=lone(s,'bomber',0,-25),b=lone(s,'skitter',2,-25);strikeFoe(s,a,999,s.pilots[0]);assert.equal(b.hp,0)
})
test('the sabre turns bolts back at their owner',()=>{
 const s=ready(),p=s.pilots[0],b=lone(s,'trooper',0,-25);p.gun=1;p.shot=s.time
 s.bolts.push({id:1,x:p.x,y:p.y-.4,z:p.z-.3,vx:0,vy:0,vz:20,evil:true,owner:b.id,target:0,life:2,dmg:10});siegeStep(s,{},1/60)
 assert.equal(p.hp,100);assert.equal(s.bolts[0].evil,false);idle(s,1);assert.ok(b.hp<b.max)
})
test('draft offers three different cards, rejects bad picks and starts the next wave',()=>{
 const s=ready(),p=s.pilots[0];s.siege.queue=[];siegeStep(s,{},1/60);assert.equal(s.siege.phase,'draft')
 assert.equal(new Set(p.offer).size,3);assert.ok(p.offer.every(id=>cards[id]))
 assert.equal(choose(s,0,7),false);assert.equal(choose(s,3,0),false);const id=p.offer[1];assert.ok(choose(s,0,1));assert.equal(p.mods[id],1)
 assert.equal(choose(s,0,0),false);idle(s,3);assert.equal(s.siege.wave,2)
})
test('every card can be taken to its limit without breaking the pilot',()=>{
 const s=ready(),p=s.pilots[0]
 for(const [id,c] of Object.entries(cards))for(let i=0;i<c.max;i++){s.siege.phase='draft';p.picked=false;p.offer=[id];assert.ok(choose(s,0,0),id)}
 s.siege.phase='wave';s.siege.queue=[{type:'skitter',at:1e9}];for(let i=0;i<6;i++)spawn(s,'skitter',{x:i*2-6,z:-30});for(let g=0;g<5;g++)idle(s,1.2,{fire:true,gun:g,lock:true});finite(s);assert.ok(p.hp<=p.vital&&p.shield<=p.guard)
})
test('squad: partners revive, late joiners draft, everyone down ends the run',()=>{
 const s=ready();joinSiege(s,1);const [a,b]=s.pilots;a.revives=b.revives=0
 wound(s,a,999,null);assert.ok(a.dead>10&&a.dead<15);assert.equal(s.siege.over,null);idle(s,14.5);assert.equal(a.dead,0);assert.equal(a.hp,a.vital)
 a.safeUntil=0;wound(s,a,999,null);b.hp=1;b.shield=0;b.safeUntil=0;wound(s,b,999,null)
 assert.equal(s.siege.phase,'done');assert.equal(s.siege.over.won,false)
})
test('solo: one second wind, then the run ends with a report',()=>{
 const s=ready(),p=s.pilots[0];wound(s,p,999,null);assert.equal(s.siege.over,null);idle(s,3.2);assert.equal(p.dead,0);p.safeUntil=0
 wound(s,p,999,null);assert.equal(s.siege.phase,'done');assert.equal(s.siege.over.won,false);idle(s,1);finish(s,true);assert.equal(s.siege.over.won,false)
})
test('guest packets carry dash and overdrive only as booleans',()=>{
 const k=controlPacket({dash:1,over:true});assert.equal(k.dash,false);assert.equal(k.over,true)
})
test('waves stay inside the unit cap and the arena',()=>{
 const s=newSiege(4,3);s.siege.wave=13;s.siege.timer=.1;s.pilots[0].hp=1e7;s.pilots[0].vital=1e7
 for(let i=0;i<60*25;i++){siegeStep(s,{},1/60);assert.ok(s.bots.length<=CAP);for(const b of s.bots)assert.ok(Math.hypot(b.x,b.z)<56,b.type)}finite(s)
})
test('aimed shots from the real muzzle direction land on every foe type',()=>{
 for(const type of Object.keys(foes)){
  const s=ready(),b=lone(s,type,0,-32),p=s.pilots[0];p.x=0;p.yaw=0;p.pitch=Math.atan2(b.y-p.y,Math.abs(b.z-p.z));const hit=trace(s,p,facing(p),100);assert.ok(hit&&hit.b===b,type)
 }
})
