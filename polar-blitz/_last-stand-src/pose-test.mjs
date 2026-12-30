import {operators} from './operators.js'
import {gunMotion} from './motion-view.js'
import {Vector3,Group,ShaderLib} from 'three'
import assert from 'node:assert/strict'
const make=operators()
const pos=o=>o.getWorldPosition(new Vector3())
const ready={i:0,x:0,y:0,z:0,yaw:0,pitch:0,walk:0,gun:0,ride:-1}
let samples=0
for(const classic of [true,false])for(const team of [true,false]){
 const body=make(team),get=k=>body.getObjectByName(k)
 let t=0
 const pose=(data={},options={})=>{
  let p=Object.freeze({...ready,...data})
  body.pose(p,true,t+=1/60,{classic,...options})
  body.updateMatrixWorld()
  body.traverseVisible(o=>assert.ok(o.matrixWorld.elements.every(Number.isFinite)))
  samples++
 }
 const shader={...ShaderLib.standard, uniforms:{}}
 get('helmet').material.onBeforeCompile(shader)
 assert.ok(shader.fragmentShader.includes('float lens=')&&shader.fragmentShader.includes('outgoingLight=mix'))
 const dir=()=>get('rifle').getWorldDirection(new Vector3()).negate()
 const boots=body.getObjectsByProperty('name','boot')
 assert.equal(boots.length,2)
 for(const data of [{},{low:true},{prone:true}]){
  for(let i=0;i<60;i++)pose(data)
  const height=pos(get('helmet')).y
  console.log(classic?'Classic':'Basin',JSON.stringify(data),'head base',height.toFixed(3),'aim',dir().y.toFixed(3))
  assert.ok(Math.abs(dir().y)<.06)
  assert.ok(height>0 && height<(data.prone?.45:data.low?(classic?.86:1.05):1.6))
  if(data.prone)assert.ok(Math.abs(pos(get('helmet')).z)<.12)
 }
 for(let i=0;i<60;i++)pose()
 const readyY=pos(get('helmet')).y
 const mag=pos(get('mag'))
 pose({reload:1},{duration:2})
 assert.ok(pos(get('mag')).distanceTo(mag)>.15)
 pose({drop:true})
 assert.ok(!get('rifle').parent.visible)
 pose()
 assert.ok(readyY-pos(get('helmet')).y>.06)
 for(let i=0;i<50;i++)pose()
 assert.ok(Math.abs(readyY-pos(get('helmet')).y)<.025)
 const z=pos(get('rifle')).z
 pose({shot:.125})
 assert.ok(pos(get('rifle')).z>z+.025)
 for(const k of [1,5,8,0]){
  pose({},{kind:k});assert.equal(get('scope').visible,k===1||k===8);assert.equal(get('tube').visible,k===5)
 }
 let previous=boots.map(pos),lifted=0
 for(let i=0;i<180;i++){
  pose({walk:i*.15,z:-i*.07})
  const next=boots.map(pos)
  if(i>40)for(let j=0;j<2;j++)if(next[j].y>.245){assert.ok(next[j].z<previous[j].z-.07);lifted++}
  previous=next
 }
 assert.ok(lifted>20)
 for(const state of [{climb:{elapsed:.41}},{down:3},{dead:true,fell:t-.8},{ride:0},{knife:true,swing:.16},{hit:.12},{healing:true},{leap:{}}])pose(state)
 body.pose(ready,false,t+.02);assert.ok(get('distant').visible)
 pose({},{legsOnly:true});assert.ok(!get('jacket').parent.visible)
}
const move=gunMotion(),m=new Group()
for(const [p,aim] of [[{},true],[{reload:.5},false],[{ride:2},false]]){
 move.advance({...ready,...p},{yaw:.2,pitch:1},.03,aim)
 move.apply(m);assert.equal(m.position.length(),0);assert.equal(m.rotation.z,0)
}
make.dispose()
console.log(samples,'poses checked. First-person sway suppressed when aiming, reloading or riding.')
