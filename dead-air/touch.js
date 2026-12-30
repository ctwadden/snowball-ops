// Keep the game in charge of gestures without suppressing lobby scroll or form taps.
(() => {
 const hud=document.getElementById('hud'), veil=document.getElementById('veil')
 const active=()=>!hud.hidden&&veil.hidden&&document.getElementById('home').hidden
 const pointers=new Map()
 const prevent=e=>{if(e.cancelable)e.preventDefault()}
 const opts={capture:true,passive:false}
 for(const type of ['gesturestart','gesturechange','gestureend','dblclick']){
  window.addEventListener(type,e=>{if(!e.target.closest?.('input,select,textarea'))prevent(e)},opts)
 }
 addEventListener('wheel',e=>{if(active()&&e.ctrlKey)prevent(e)},opts)
 const stick='#world,#pad,#blast,#blastLeft,#fire,#left'
 addEventListener('touchstart',e=>{
  if(active()&&e.target.closest?.(stick))prevent(e)
  else if(e.touches.length>1&&!active()&&!e.target.closest?.('input,select'))prevent(e)
 },opts)
 addEventListener('touchmove',e=>{if(active()||e.touches.length>1)prevent(e)},opts)
 function cancel(id) {
  const type=pointers.get(id)
  if(!type)return
  pointers.delete(id)
  window.dispatchEvent(new PointerEvent('pointercancel',{pointerId:id,pointerType:type,button:type==='mouse'?2:0}))
 }
 function clear(){for(const id of [...pointers.keys()])cancel(id)}
 addEventListener('pointerdown',e=>{
  if(!active())return
  if(e.pointerType==='touch'&&e.isPrimary)for(const [id,type] of pointers)if(type==='touch')cancel(id)
  if(!e.target.closest?.(stick))return
  cancel(e.pointerId)
  pointers.set(e.pointerId,e.pointerType)
  if(e.pointerType!=='mouse')try{e.target.setPointerCapture(e.pointerId)}catch{}
 },true)
 for(const type of ['pointerup','pointercancel'])addEventListener(type,e=>pointers.delete(e.pointerId),true)
 addEventListener('lostpointercapture',e=>cancel(e.pointerId),true)
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&!e.buttons)cancel(e.pointerId)},true)
 for(const type of ['touchend','touchcancel'])addEventListener(type,e=>{
  if(!e.touches.length)for(const [id,kind] of pointers)if(kind==='touch')cancel(id)
 },true)
 for(const type of ['blur','pagehide','orientationchange','resize'])addEventListener(type,clear,true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear()})
 new MutationObserver(()=>{if(!active())clear()}).observe(veil,{attributes:true,attributeFilter:['hidden']})
})()
