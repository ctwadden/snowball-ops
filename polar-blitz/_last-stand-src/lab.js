import * as T from 'three'
import {operators} from './operators.js'
import {operators as legacy} from './legacy.js'
import {soldier} from './classic/view.js'
const $=id=>document.getElementById(id)
const canvas=$('stage')
function renderer(){
 try{return new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance'})}
 catch(err){$('fallback').hidden=false;$('tip').hidden=true;return null}
}
const r=renderer()
if(r){
const scene=new T.Scene(),cam=new T.PerspectiveCamera(27,1,.05,45)
r.autoClear=false
const make=operators()
const steel=new T.DataTexture(new Uint8Array([151,151,151,255]),1,1);steel.needsUpdate=true
const old=legacy(steel)
function light(x,y,z,c,p){const m=new T.DirectionalLight(c,p);m.position.set(x,y,z);scene.add(m)}
scene.add(new T.HemisphereLight(0xe3f5ff,0x939ca0,1.24))
light(-2,3,2,0xffe8d0,2.28);light(2,2,-1,0x92d8ff,3.5);light(-3,1,-3,0xc9edff,1.84)
const rigs=[true,false].map(f=>[soldier(scene,f),old(f),make(f)])
for(const actor of rigs.flat()){scene.add(actor);actor.visible=false}
const stage=new T.Group();scene.add(stage)
const disc=(rad,h,y,c)=>{
 let m=new T.Mesh(new T.CylinderGeometry(rad,rad,h,96),new T.MeshStandardMaterial({color:c,roughness:.43,metalness:.36}))
 stage.add(m);m.position.y=y
}
disc(1.06,.052,-.05,0x101b22);disc(1.055,.009,-.023,0x9cced7);disc(1.045,.025,-.012,0x344751)
const shade=new T.Mesh(new T.PlaneGeometry(1.64,1.48),new T.ShaderMaterial({transparent:true,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;void main(){gl_FragColor=vec4(.01,.016,.026,.95*(1.-smoothstep(.05,.5,length(v-.5))));}'}))
shade.rotation.x=-Math.PI/2;shade.position.y=.004;stage.add(shade)
for(let i=0;i<72;i++){
 const angle=i*Math.PI/36
 const tick=new T.Mesh(new T.BoxGeometry(.012,.005,i%6?.033:.086),new T.MeshBasicMaterial({color:i%6?0x647581:0xe3a556}))
 tick.position.set(.966*Math.sin(angle),.003,.966*Math.cos(angle));tick.rotation.y=angle;stage.add(tick)
}
let big=location.search.includes('stand'),zoom=false,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,red=0,mode=paused?0:1,angle=Math.PI+.47,target=angle,clock=0,last=0,w=0,h=0
const btn=[...$('modes').children]
const notes=['Winter camouflage, layered webbing, a radio pack and reflective goggles.','Knees follow the stride. Feet flex and the upper body counters each step.','The hips lower and both knees bend while the weapon stays raised.','The support hand reaches for the magazine while the rifle turns inward.','The rifle recoils against the shoulder as the arms follow the grip.','Arms reach for the harness. The knees absorb the landing.']
const on=(el,active)=>el.setAttribute('aria-pressed',String(active))
function redraw(){
 on($('small'),!big);on($('large'),big)
 $('old').textContent=big?'Last Stand':'Classic'
 $('play').href=big?'../last-stand/':'../whiteout/'
 $('play').textContent='Play '+$('old').textContent+' ↗'
 $('info').textContent=notes[mode];btn.forEach((b,i)=>on(b,i===mode))
 $('classicNotes').hidden=big
 $('standNotes').hidden=!big
 $('zoom').textContent=zoom?'Full body':'Close-up'
 $('freeze').textContent=paused?'Resume motion':'Pause motion'
}
$('small').onclick=()=>{big=false;redraw()}
$('large').onclick=()=>{big=true;redraw()}
$('zoom').onclick=()=>{zoom=!zoom;redraw()}
$('turn').onclick=()=>{target+=Math.PI;$('turn').textContent=$('turn').textContent==='Rear view'?'Front view':'Rear view'}
$('unit').onclick=()=>{red=1-red;redraw()}
$('freeze').onclick=()=>{paused=!paused;redraw()}
btn.forEach((b,i)=>b.onclick=()=>{mode=i;clock=0;person.walk=0;paused=false;redraw()})
let rate=1
 $('slow').onclick=()=>{
  rate=rate===1?.35:1;on($('slow'),rate<1)
  $('slow').textContent=rate<1?'Normal speed':'Slow motion'
 }
 let drag=null
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e.clientX}
canvas.onpointermove=e=>{if(drag!=null){target+=(e.clientX-drag)*.012;drag=e.clientX}}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>drag=null
redraw()
const person={x:0,z:0,y:0,walk:0,pitch:0,yaw:0,gun:0,ride:-1,hit:0}
function loop(now){
 requestAnimationFrame(loop)
 const dt=Math.min(.05,(now-last)/1000);last=now
 if($('changes').open)return
 if(!paused)clock+=dt*rate
 if(mode===1&&!paused)person.walk+=dt*rate*10
 angle+=(target-angle)*Math.min(dt*14,1)
 const a=clock%3.6,drop=mode===5&&a<1.78
 Object.assign(person,{yaw:-angle,low:mode===2,drop,shot:mode===4?Math.max(0,.13-clock%.37):0,reload:mode===3?Math.max(0,2.55-clock%3.3):0})
 const W=canvas.clientWidth,H=canvas.clientHeight
 if(W!==w||H!==h){
  w=W;h=H;r.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2100000/(w*h))));r.setSize(w,h,false)
 }
 cam.aspect=w/(2*h)
 const span=zoom?Math.max(1.14,.94/cam.aspect):Math.max(2.37,1.55/cam.aspect)
 const y=zoom?(mode===2?(big?.91:.74):1.43):.95
 cam.position.set(0,y+span*.16,span*2.07)
 cam.lookAt(0,y,0);cam.updateProjectionMatrix()
 r.setScissorTest(false);r.clear();r.setScissorTest(true)
 for(let i=0;i<2;i++){
  const actor=rigs[red][i?2:+big]
  actor.visible=true
  if(i)actor.pose(person,true,clock,{classic:!big,duration:2.55,pace:mode===1?1:0})
  else if(big)actor.pose(person,true,clock)
  else{
   actor.rotation.y=angle;actor.scale.y=person.low?.52:1;actor.chest.rotation.x=person.shot*.46
   for(let s of [-1,1])actor[s].rotation.x=drop?.52+s*.12:s*Math.sin(person.walk)*.42
  }
  actor.position.y=drop?.106*(1.78-a):0
  const x=Math.floor(w*i/2)
  r.setScissor(x,0,Math.ceil(w/2),h);r.setViewport(x,0,Math.ceil(w/2),h)
  r.render(scene,cam);actor.visible=false
 }
}
requestAnimationFrame(loop)

}
$('notes').onclick=()=>$('changes').showModal()
$('close').onclick=()=>$('changes').close()
