import assert from 'node:assert/strict'
import {fresh,step,eye,shoulder} from './ops.mjs'
import {cameraSwitch,followCamera} from './perspective.mjs'
import {PerspectiveCamera} from 'three'
const keys=new Map(),button={setAttribute(){}}
Object.assign(globalThis,{addEventListener(){},document:{getElementById:()=>button},localStorage:{setItem:(k,v)=>keys.set(k,v),getItem:k=>keys.get(k)}})
const c={}
for(const [mode,expected] of [['whiteout',false],['polar',true],['polar',false],['whiteout',true]]){
 cameraSwitch(c,mode,()=>true,()=>{})
 assert.equal(c.third,expected)
 button.onclick();assert.equal(c.third,!expected)
}
let cam=new PerspectiveCamera(),follow=followCamera()
assert(follow(cam,0,0,5,1,1,(x,y,z)=>z<4,.1))
assert(cam.position.z<4&&cam.position.z>3.9)
cam.position.set(0,1,0)
assert(!follow(cam,0,0,5,1,1,(x,y,z)=>z<3,.1))
assert(!follow(cam,0,0,5,1,1,(x,y,z)=>z<.5,.1))
assert.equal(cam.position.z,0)
for(let map=0;map<3;map++){
 let g=fresh(map),[a,b]=g.players;g.time=1
 for(let i=0;i<30;i++)step(g,1/60,[{lean:1,prone:true},{}])
 assert(eye(a)-a.y<.45&&shoulder(a).x>.49)
 step(g,1/60,[{lean:1,prone:true,fire:true},{}])
 assert.equal(g.events.find(e=>e.k==='fire').x,shoulder(a).x)
 g.solid.push({x:.7,z:a.z,base:-1,h:5,w:.2,d:1})
 step(g,1/60,[{lean:1},{}])
 assert(shoulder(a).x<.4)
 g=fresh(map);g.time=1;[a,b]=g.players
 b.z=a.z-4
 step(g,1/60,[{},{prone:true}])
 step(g,1/60,[{fire:true},{prone:true}])
 assert.equal(b.hp,125)
 for(let j=0;j<15;j++)step(g,1/60,[{prone:true},{prone:true}])
 step(g,1/60,[{prone:true,fire:true},{prone:true}])
 assert(b.hp<125)
}
console.log('Camera defaults, persistence, cover, lean, shot origins and prone hits passed')
