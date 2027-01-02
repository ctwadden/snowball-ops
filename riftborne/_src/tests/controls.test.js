import test from 'node:test'
import assert from 'node:assert/strict'
import {bind} from '../src/input.js'
import {controlPacket} from '../src/link.js'
import {fresh,encounter,facing,addPilot,command} from '../src/campaign.js'
import {tick} from '../src/sim.js'
import {scan,picture} from '../src/radar.js'
import {cockpit} from '../src/models.js'
const near=(a,b,tol=.00001)=>assert.ok(Math.abs(a-b)<tol,a+' ≠ '+b)
const advance=(s,n,k={})=>{for(let i=0;i<n;i++)tick(s,[{...k}],1/60)}
function rig(mode='orbit'){
 const nodes={},events={}
 const node=id=>nodes[id]??={style:{},clientWidth:1120,clientHeight:740,firstChild:{style:{}},classList:{toggle(){},add(){},remove(){}},addEventListener(n,f){events[id+n]=f},querySelectorAll(){return []},setPointerCapture(){}}
 const canvas=node('view')
 globalThis.document=Object.assign(node('doc'),{getElementById:node,body:node('body'),exitPointerLock(){document.pointerLockElement=null;events.docpointerlockchange()}})
 globalThis.matchMedia=()=>({matches:false})
 const s=fresh();encounter(s,mode)
 const settings={sensitivity:1,swipe:false}
 const input=bind(canvas,settings,()=>{},()=>true,()=>s)
 input.sync()
 const mouse=(x=55,y=12)=>({pointerType:'mouse',target:canvas,movementX:x,movementY:y,clientX:525,clientY:358})
 const key=code=>events.dockeydown({code,preventDefault(){}})
 const capture=()=>{document.pointerLockElement=canvas;events.docpointerlockchange()}
 return {input,s,p:s.pilots[0],settings,events,mouse,canvas,capture,key}
}
test('standard mouse events steer in pointer lock and the paired pointer event never doubles aim',()=>{
 const {input,canvas,capture,events,mouse}=rig()
 canvas.requestPointerLock=capture;input.lock()
 assert.equal(input.mouseStatus,'locked')
 events.docmousemove(mouse());const first=input.sample()
 assert.ok(first.dx<-.1&&first.dy<0)
 events.docpointermove(mouse());events.docmousemove(mouse())
 near(input.sample().dx,first.dx)
 events.docpointermove(mouse());near(input.sample().dx,first.dx)
 near(input.sample().dx,0)
 events.docmousemove({...mouse(),movementX:0,clientX:535});assert.ok(input.sample().dx<0)
})
test('denied lock and unavailable lock both allow mouse look with no click, plus continuous edge turn',()=>{
 for(const request of [undefined,()=>{throw Error('denied')},()=>Promise.reject(Error('denied'))]){
  const {input,canvas,events,mouse}=rig()
  canvas.requestPointerLock=request;input.lock()
  events.docmousemove(mouse(0,0));events.docmousemove({...mouse(0,0),clientX:670,clientY:315})
  const k=input.sample();assert.ok(k.dx<0&&k.dy>0&&!k.fire)
  events.docmousemove({...mouse(0,0),clientX:1119})
  assert.ok(input.sample().turn<-.88&&input.sample().turn<-.88)
  events.viewmouseleave({});assert.equal(input.sample().turn,0)
 }
})
test('Tab, menus, zoom and control profiles do not trap the mouse or leave buttons stuck',()=>{
 const {input,events,canvas,capture,settings,mouse,key}=rig()
 canvas.requestPointerLock=capture;input.lock()
 key('Tab');assert.equal(input.mouseStatus,'cursor')
 events.docmousemove(mouse());near(input.sample().dx,0)
 key('Tab');assert.equal(input.mouseStatus,'locked')
 events.viewpointerdown({...mouse(),button:2});assert.ok(input.zoom)
 events.docmousemove(mouse(50));let zoom=input.sample().dx
 events.docmouseup({button:2});events.docmousemove(mouse(50));assert.ok(input.sample().dx<zoom)
 events.viewmousedown({...mouse(),button:0});assert.ok(input.sample().fire)
 input.menu();assert.ok(!input.sample().fire&&!input.zoom&&!document.pointerLockElement)
 settings.device=2;input.profile();assert.ok(input.touch)
 settings.device=1;input.profile();assert.ok(!input.touch)
 settings.mouseMode=1;input.lock();assert.equal(input.mouseStatus,'free')
})
test('backpedal on foot and decelerate in flight while retaining aim until an explicit turn',()=>{
 for(const scene of ['ground','air','orbit']){
  const {input,events,s,p,mouse,key}=rig(scene)
  events.docmousemove(mouse(42,-24));tick(s,[input.sample()],1/60)
  const initial=facing(p),yaw=p.yaw,pitch=p.pitch,point={...p}
  advance(s,70,{forward:-1})
  const along=(p.x-point.x)*initial.x+(p.y-point.y)*initial.y+(p.z-point.z)*initial.z
  assert.ok(scene==='ground'?along<0:along>=-1e-6&&p.throttle===0)
  near(p.yaw,yaw);near(p.pitch,pitch)
  advance(s,50,{brake:true});near(p.yaw,yaw);near(p.pitch,pitch)
  key('KeyX')
  const k=input.sample()
  assert.equal(controlPacket(k).flip,true);assert.ok(!input.sample().flip)
  for(let i=0;i<35;i++)tick(s,[k],1/60)
  near(Math.cos(p.yaw-yaw),-1);near(p.pitch,pitch)
 }
})
test('parked head movement preserves the walk-back position and resets at launch',()=>{
 const {input,s,p,events,mouse}=rig('ground');s.phase='seated';input.sync()
 const yaw=p.yaw;events.docmousemove(mouse(145,23));tick(s,[input.sample()],1/60)
 assert.ok(p.pan<-.3&&p.lean<0);near(p.yaw,yaw)
 assert.ok(command(s,'fly'));advance(s,160);near(p.pan,0);near(p.yaw,0)
})
test('crosshair steering hits the selected point in all combat phases without target tracking',()=>{
 for(const scene of ['ground','orbit','air']){
  const {s,p,input,events,mouse}=rig(scene)
  events.docmousemove(mouse(260,-55));tick(s,[input.sample()],1/60)
  const v=facing(p),range=scene==='ground'?12:78
  const enemy={ai:true,id:101,evil:true,x:p.x+range*v.x,y:p.y+range*v.y,z:p.z+range*v.z,hp:100,seed:2,yaw:0,shot:-100,pitch:0,cool:10}
  s.bots=[enemy];events.viewmousedown({...mouse(),button:0})
  tick(s,[input.sample()],1/60)
  assert.ok(enemy.hp<100);assert.equal(p.firingAt,enemy.id)
 }
})
test('radar rotates with yaw, identifies attackers and ranks altitude, allies and rivals correctly',()=>{
 const s=fresh(),p=s.pilots[0];encounter(s,'orbit')
 addPilot(s,1,false);addPilot(s,2,true)
 const [me,friend,foe]=s.pilots
 Object.assign(friend,{x:-58,y:-30,z:0});Object.assign(foe,{x:0,y:20,z:83,shot:s.time,firingAt:0})
 let radar=scan(s,p)
 assert.equal(radar.count,1);assert.equal(radar.warning.clock,6)
 assert.ok(radar.contacts[0].x<0&&radar.contacts[0].height===-1)
 assert.ok(radar.contacts[1].y>0&&radar.contacts[1].height===1)
 assert.ok(!picture(radar).includes('NaN'))
 me.yaw=-Math.PI/2;radar=scan(s,p);assert.equal(radar.heading,90);assert.equal(radar.warning.clock,3)
 me.yaw=Math.PI;radar=scan(s,p);assert.equal(radar.warning.clock,12)
 s.time+=2;assert.ok(!scan(s,p).warning)
 foe.dead=1;assert.equal(scan(s,p).count,0)
 assert.equal(scan(s,friend).count,0)
 foe.dead=0;assert.equal(scan(s,foe).count,2)
})
test('real enemy shots trigger a direction warning, then clear from both sensors',()=>{
 const s=fresh(),p=s.pilots[0];s.world=1;encounter(s,'orbit')
 const deck=cockpit(),dots=deck.getObjectByName('contacts')
 s.bots=[s.bots[0]];Object.assign(s.bots[0],{x:0,y:0,z:35,cool:0});s.grace=0
 advance(s,1);let radar=scan(s,p)
 assert.equal(radar.warning.clock,6);deck.userData.animate(1,0,1,radar.contacts)
 assert.ok(dots.children[0].visible)
 advance(s,35);assert.ok(scan(s,p).hit)
 s.bots=[];s.cleared[s.world]=true;advance(s,110);radar=scan(s,p)
 assert.ok(!radar.warning);deck.userData.animate(2,0,1,radar.contacts);assert.ok(!dots.children[0].visible)
})
test('mouse wheel, Q and B are one-shot inputs in flight and new radar threats have a bearing',()=>{
 const {input,events,key,s,p}=rig('orbit')
 events.viewwheel({deltaY:-125,preventDefault(){}})
 key('KeyQ');key('KeyB');const k=input.sample()
 near(k.nudge,.2);assert.ok(k.missile&&k.torpedo)
 const empty=input.sample();assert.ok(!empty.missile&&!empty.torpedo&&!empty.nudge)
 s.ordnance.push({x:0,y:0,z:80,owner:1,target:0,evil:true,heavy:false})
 assert.equal(scan(s,p).warning.clock,6)
 s.ordnance[0].target=2;assert.equal(scan(s,p).warning,null)
})
