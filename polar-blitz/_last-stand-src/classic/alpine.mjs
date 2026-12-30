import assert from 'node:assert/strict'
import {fresh,step,bot,levels} from './ops.mjs'
import {blocked,sight,terrain,names} from './fields.mjs'
import {controls} from './input.js'
for(let n=0;n<3;n++){
 const g=fresh(n)
 assert.equal(g.caves.length,4)
 for(let c of g.caves){
  assert(!sight(g,c,{x:c.x+c.w+3,z:c.z},1.6,1.6))
  assert(!sight(g,c,{x:c.x+1,z:c.z},1.6,30))
  assert(sight(g,{x:c.x,z:c.z-c.d-3},{x:c.x,z:c.z+c.d+3},1.6,1.6))
  assert(!blocked(g,c.x+c.j*7,c.z))
  assert(g.med.some(p=>p.x===c.x+c.j*7&&p.z===c.z))
  for(let dir of [-1,1]){
   const a=g.players[0]
   g.time=0;Object.assign(a,{x:c.x,z:c.z+dir*(c.d+3),y:0})
   for(let t=0;t<Math.ceil((2*c.d+6)*60/8.8);t++){
    step(g,1/60,[{m:dir,yaw:0},{}])
    assert(!blocked(g,a.x,a.z,1))
   }
   assert(dir*(a.z-c.z)<-c.d-2)
  }
 }
 let highest=0
 for(let z=97;z<160;z++)for(let x=0;x<87;x++)if(!blocked(g,x,z))highest=Math.max(highest,terrain(x,z,n))
 assert(highest>17)
 console.log(names[n], '4 tunnels, 8 traversals, ceilings, supplies and peak',highest.toFixed(1),'m')
}
let seed=111
const original=Math.random
function accuracy(mod,level){
 seed=812
 Math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const g=mod.fresh(0);g.level=level;g.time=5
 const [a,b]=g.players
 Object.assign(a,{x:20,z:193});Object.assign(b,{x:0,z:193,yaw:Math.PI/2})
 let shots=0,hits=0,first=null
 for(let j=0;j<18000;j++){
  let c=mod.bot(g);c.m=c.s=0
  let id=g.id;mod.step(g,1/60,[{},c])
  for(let e of g.events)if(e.id>id&&e.k==='fire'){shots++;first??=g.time-5}
  if(a.hp<100)hits++
  a.hp=100
 }
 Math.random=original
 return {shots,hits,first,rate:hits/shots}
}
const result=levels.map((p,i)=>accuracy({fresh,bot,step},i))
if(process.argv[2])console.log('Previous build',accuracy(await import(process.argv[2]),0))
console.log('20m, 300s, fixed positions',result)
assert(result[0].first>=1&&result[0].rate<.40&&result[0].rate>0)
assert(result[0].rate<result[1].rate&&result[1].rate<result[2].rate)
const g=fresh(0);g.time=6
Object.assign(g.players[0],{x:15,z:193})
Object.assign(g.players[1],{x:0,z:193,yaw:Math.PI/2})
let fired=false;for(let i=0;i<100;i++){let c=bot(g);fired||=c.fire;g.players[1].yaw=c.yaw;g.time+=1/60}assert(fired)
g.players[0].camo=1;assert(!bot(g).fire)
g.players[0].camo=0;assert(!bot(g).fire)
let listeners={},nodes={}
Object.defineProperty(globalThis,'navigator',{value:{maxTouchPoints:5},configurable:true})
globalThis.innerWidth=1024
globalThis.addEventListener=(key,fn)=>listeners[key]=fn
globalThis.document={addEventListener,getElementById:id=>nodes[id]??={clientWidth:140,getBoundingClientRect:()=>({width:140,height:140,left:0,top:0}),firstElementChild:{style:{}}}}
const input=controls(()=>true,()=>{},()=>{},()=>{})
function finger(id,type,x,y,button){
 listeners['pointer'+type]({pointerId:id,pointerType:'touch',clientX:x,clientY:y,target:{closest:q=>q==='button'&&button?{id:button}:null}})
}
for(let right of [false,true]){
 input.clear();input.state.rightStick=right
 let move=right?890:130,look=right?220:800
 finger(1,'down',move,410);finger(1,'move',move,340)
 assert.equal(input.read().m,1)
 let start=input.state.yaw
 finger(2,'down',130,240,'blastLeft');finger(2,'move',155,240)
 assert(input.state.fire&&input.state.yaw>start)
 finger(3,'down',890,490,'blast');finger(2,'up',155,240);assert(input.read().fire)
 finger(3,'cancel',890,490);assert(!input.state.fire)
 finger(4,'down',look,280);finger(2,'down',130,240,'blastLeft')
 let old=input.state.pitch
 finger(4,'move',look,205);assert(input.state.pitch>old&&input.read().fire)
 finger(2,'up',130,240);assert(!input.state.fire&&input.read().m===1)
 finger(1,'up',move,340);assert.equal(input.read().m,0)
}
console.log('Left and right movement, independent aim, simultaneous fire and cancellation passed')

nodes.prone.onpointerdown();assert(input.read().prone)
nodes.leftPeek.onpointerdown();assert.equal(input.read().lean,-1)
nodes.rightPeek.onpointerdown();assert.equal(input.read().lean,1)
nodes.rightPeek.onpointerdown();assert.equal(input.read().lean,0)
nodes.duck.onpointerdown();assert(input.read().low&&!input.read().prone)
listeners.keydown({code:'KeyL'});assert(input.read().prone&&!input.read().low)
listeners.keydown({code:'Comma'});assert.equal(input.read().lean,-1)
listeners.keyup({code:'Comma'});assert.equal(input.read().lean,0)
input.clear();assert(!input.read().prone)
console.log('Touch stance, lean and keyboard controls passed')
