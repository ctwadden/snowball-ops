import {clamp} from './fields.mjs'
export function controls(active,menu,map,mic){
 let keys=new Set(),thumb=null,shots=new Set(),looks=new Map(),cx=0,cy=0,dx=0,dy=0
 let state={touch:navigator.maxTouchPoints>0,yaw:0,pitch:0,s:0,m:0,low:false,zoom:false,fire:false,seq:0}
 const el=id=>document.getElementById(id)
 function clear(){
 spend();keys.clear();thumb=null;shots.clear();looks.clear();dx=dy=0;el('pad').firstElementChild.style.transform=''
 Object.assign(state,{s:0,m:0,prone:false,lean:0,tilt:0,zoom:false,fire:false,dash:false,command:false,swap:false})
 }
 function spend(){state.slide=0;state.fit=null;state.knife=state.power=false;state.patrol=null;state.jump=state.signal=false;state.mount=state.frag=state.plastic=false;state.directive=state.drop=state.burn=state.salvo=null;state.blink=false;state.blizzard=state.launch=state.skill=state.infra=state.call=state.use=state.change=state.select=state.reload=state.command=state.swap=false}
 function read(){state.lean=keys.has('Comma')?-1:keys.has('Period')?1:state.tilt||0;state.run=state.dash||keys.has('ShiftLeft')||keys.has('ShiftRight');state.s=clamp(dx+Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft')),-1,1);state.m=clamp(dy+Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown')),-1,1);return state}
 function look(x,y){
 let f=(state.zoom?(state.far?.062:state.precise?.16:.48):1)*(state.touch?4.3/Math.max(innerWidth,640):.0037)
 state.yaw+=x*f;state.pitch=clamp(state.pitch-y*f*.62,-1.28,1.28)
 }
 function fire(){state.fire=true;state.seq++}
 addEventListener('keydown',e=>{
 if(!active()||e.repeat)return
 keys.add(e.code)
 switch(e.code){
 case 'Escape':case 'KeyP':menu();break
 case 'Digit1':case 'Digit2':case 'Digit3':case 'Digit4':state.select=+e.code[5];break
 case 'Space':e.preventDefault();state.jump=true;break
 case 'Digit8':state.signal=true;break
 case 'KeyC':duck();break
 case 'KeyL':lie();break
 case 'KeyT':map();break
 case 'KeyY':state.mount=true;break
 case 'KeyQ':state.command=true;break
 case 'KeyB':state.skill=true;break
 case 'Digit9':state.knife=true;break
 case 'KeyO':state.power=true;break
 case 'KeyI':state.infra=true;break
 case 'KeyJ':state.blink=true;break
 case 'KeyV':state.blizzard=true;break
 case 'Digit6':state.frag=true;break
 case 'Digit7':state.plastic=true;break
 case 'Digit5':state.launch=true;break
 case 'KeyH':state.call=true;break
 case 'KeyE':state.use=true;break;case 'KeyG':state.change=true;break;case 'KeyR':state.reload=true;break;case 'KeyM':mic();break
 case 'KeyF':fire();break
 case 'KeyZ':state.zoom=!state.zoom;break
 }
 })
 addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='KeyF')state.fire=shots.size>0})
 addEventListener('contextmenu',e=>{if(active())e.preventDefault()})
 addEventListener('pointerdown',e=>{
 if(!active())return
 let target=e.target.closest('button')?.id
 const trigger=target==='blast'||target==='blastLeft'
 if(target&&!trigger)return
 if(e.pointerType==='mouse'){
 if(e.button===2){state.zoom=true;return}
 if(!trigger&&!document.pointerLockElement)el('world').requestPointerLock?.()?.catch?.(()=>{})
 }
 const moveSide=state.rightStick?e.clientX>innerWidth*.6:e.clientX<innerWidth*.4
 if(e.pointerType!=='mouse'&&!target&&moveSide&&thumb===null){
 thumb=e.pointerId;let rect=el('pad').getBoundingClientRect();cx=e.clientX;cy=e.clientY
 if(e.target.closest('#pad')){cx=rect.left+rect.width/2;cy=rect.top+rect.height/2;stick(e)}
 return
 }
 if(trigger||e.pointerType==='mouse'){shots.add(e.pointerId);fire()}
 looks.set(e.pointerId,{x:e.clientX,y:e.clientY,threshold:trigger?5:0})
 })
 function stick(e){
 let x=e.clientX-cx,y=e.clientY-cy,d=Math.max(el('pad').clientWidth*.32,Math.hypot(x,y),1)
 dx=x/d;dy=-y/d;el('pad').firstElementChild.style.transform='translate('+dx*72+'%,'+(-dy*72)+'%)'
 }
 addEventListener('pointermove',e=>{
 if(!active())return
 if(e.pointerId===thumb)stick(e)
 else if(document.pointerLockElement)look(e.movementX,e.movementY)
 else {
  const p=looks.get(e.pointerId)
  if(!p||Math.hypot(e.clientX-p.x,e.clientY-p.y)<p.threshold)return
  look(e.clientX-p.x,e.clientY-p.y);p.x=e.clientX;p.y=e.clientY;p.threshold=0
 }
 })
 function release(e){
 if(e.pointerId===thumb){thumb=null;dx=dy=0;el('pad').firstElementChild.style.transform=''}
 looks.delete(e.pointerId)
 if(shots.delete(e.pointerId))state.fire=shots.size>0||keys.has('KeyF')
 if(e.button===2)state.zoom=false
 }
 addEventListener('pointerup',release);addEventListener('pointercancel',release);addEventListener('blur',clear)
 document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&active())menu()})
 function duck(){state.low=!state.low;state.prone=false}
 function lie(){state.prone=!state.prone;state.low=false}
 el('prone').onpointerdown=lie
 for(let [id,d] of [['leftPeek',-1],['rightPeek',1]])el(id).onpointerdown=()=>state.tilt=state.tilt===d?0:d
 el('duck').onpointerdown=duck;el('dash').onpointerdown=()=>state.dash=!state.dash;el('scope').onpointerdown=()=>state.zoom=!state.zoom
 for(const id of ['frag','plastic'])el(id).onclick=()=>{if(active())state[id]=true}
 el('order').onclick=()=>state.command=true;el('ammo').onclick=()=>state.swap=true
 return {state,clear,spend,read}
}
