// Decode once per session. Fall back to the short synthesized effect until ready.
const buffers={}
let requested=false
export function preload(context){
 if(!context||requested)return
 requested=true
 for(const k of ['shot','blast']){
  fetch(k+'.mp3').then(r=>r.arrayBuffer()).then(data=>context.decodeAudioData(data)).then(b=>buffers[k]=b).catch(()=>{})
 }
}
export function playEffect(context,event,distance,muted){
 const clip=buffers[event.k]
 if(!context||!clip)return false
 if(muted)return true
 const src=context.createBufferSource(),vol=context.createGain()
 src.buffer=clip
 const blast=event.k==='blast'
 src.playbackRate.value=blast?.92:event.quiet?1.25:event.tank?.54:([1,.66,1.23,.77,.85,.94,.55][event.gun]||1)
 vol.gain.value=(blast?.77:event.quiet?.09:.4)/(1+distance*.055)
 src.connect(vol).connect(context.destination);src.start()
 return true
}
