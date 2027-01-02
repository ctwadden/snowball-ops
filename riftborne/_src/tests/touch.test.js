import test from 'node:test'
import assert from 'node:assert/strict'
import {bind} from '../src/input.js'
test('multiple pointer steering, left and right fire, altitude, cancellation, pause and swipe',()=>{
 const nodes={},events={}
 const get=id=>nodes[id]??={style:{},firstChild:{style:{}},classList:{add(){},remove(){},toggle(){},contains(){return id==='port'}},dataset:{hold:id==='port'?'fire':id},addEventListener(n,f){events[id+n]=f},setPointerCapture(){},getBoundingClientRect(){return {left:100,top:200,width:120,height:120}},querySelectorAll(){return ['fire','port','brake','up','down','boost'].map(get)}}
 globalThis.document=Object.assign(get('doc'),{getElementById:get,body:get('body')});globalThis.matchMedia=()=>({matches:true})
 const state={phase:'air'},prefs={sensitivity:1}
 const input=bind(get('view'),prefs,()=>{},()=>true,()=>state)
 input.sync()
 const ptr=(id,x=400,y=430)=>({pointerId:id,pointerType:'touch',clientX:x,clientY:y})
 events.viewpointerdown(ptr(1));events.docpointermove(ptr(1,458,400))
 get('port').onpointerdown(ptr(2));get('stick').onpointerdown(ptr(3,160,203))
 get('boost').onpointerdown(ptr(4));get('down').onpointerdown(ptr(5))
 let a=input.sample()
 assert.ok(input.touch&&a.turn<-.4&&a.tilt>.2&&a.fire&&a.forward===1&&a.boost&&a.up===-1)
 assert.equal(input.sample().turn,a.turn)
 events.missilepointerdown(ptr(10));a=input.sample()
 assert.ok(a.missile&&a.fire&&a.turn<0&&a.forward===1&&!a.torpedo)
 assert.equal(input.sample().missile,false)
 events.torpedopointerdown(ptr(11));a=input.sample()
 assert.ok(a.torpedo&&a.fire&&a.turn<0&&!a.missile)
 assert.equal(input.sample().torpedo,false)
 events.docpointercancel(ptr(1));events.doclostpointercapture(ptr(3));events.docpointerup(ptr(5))
 a=input.sample();assert.ok(!a.turn&&!a.forward&&a.fire&&a.boost&&!a.up)
 input.clear();a=input.sample();assert.ok(!a.fire&&!a.boost&&!a.up)
 input.setCombatSpeed();assert.equal(input.sample().preset,.5);assert.equal(input.sample().preset,undefined)
 get('fire').onpointerdown(ptr(6));events.docpointermove(ptr(6,300,430));a=input.sample()
 assert.ok(a.turn>0&&a.fire);events.docpointerup(ptr(6))
 state.phase='ground';input.sync();events.viewpointerdown(ptr(7));events.docpointermove(ptr(7,460,400))
 a=input.sample();assert.ok(a.dx<0&&a.dy>0&&!a.turn);assert.equal(input.sample().dx,0)
 prefs.swipe=true;state.phase='orbit';input.sync();events.viewpointerdown(ptr(8));events.docpointermove(ptr(8,450,460))
 a=input.sample();assert.ok(a.dx<0&&a.dy<0&&!a.turn)
})
