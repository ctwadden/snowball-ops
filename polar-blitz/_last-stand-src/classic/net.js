// Host-authoritative star. The room key is shared, reconnect tickets are per tab.
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
export function room(invite,ready,receive,failed,notice,status=()=>{}){
 const key=invite||token(),id='whiteout-v6-'+key.slice(0,20),proof=key.slice(20)
 const url=location.href.split(/[?#]/)[0]+'?summit20#join='+key
 const options={secure:true,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun.cloudflare.com:3478'}],sdpSemantics:'unified-plan'}}
 const now=()=>performance.now(), links=new Map(),tickets=new Map(),calls=new Map()
 let peer,closed=false,locked=false,announced=false,retry,deadline,signal,tries=0,timer
 let ticket=token(),index=invite?-1:0,mic,pending=false,epoch=0,voices=[],pendingLinks=new Set()
 if(invite)try{ticket=sessionStorage.getItem(id)||ticket;sessionStorage.setItem(id,ticket)}catch{}
 function endAudio(i){
  const q=calls.get(i)
  if(q){calls.delete(i);q.el.srcObject=null;q.call.close()}
 }
 function stop(){
  epoch++;pending=false;mic?.getTracks().forEach(t=>t.stop());mic=null
  for(const i of [...calls.keys()])endAudio(i)
 }
 function transmit(q,m){
  if(!q?.c.open||closed)return false
  if(m.type==='state'&&q.c.dataChannel?.bufferedAmount>36000)return false
  try{q.c.send(m);return true}catch{drop(q);return false}
 }
 function send(m,to){
  if(invite||to!==undefined)return transmit(links.get(invite?0:to),m)
  let sent=false
  for(const q of links.values())if(transmit(q,m))sent=true
  return sent
 }
 async function play(q){
  try{await q.el.play();q.blocked=false}catch{q.blocked=true;notice('Tap Enable audio to hear voice chat')}
 }
 function pipe(i,call){
  if(!call)return
  const el=document.createElement?.('audio')||document.getElementById('voice')
  el.playsInline=true;el.autoplay=true
  const q={call,el};calls.set(i,q)
  call.on('stream',stream=>{if(mic&&calls.get(i)===q){el.srcObject=stream;play(q)}})
  for(const name of ['error','close'])call.on(name,()=>{if(calls.get(i)===q)endAudio(i)})
 }
 function sync(list){
  voices=list.filter(o=>o.i!==index)
  for(const [i,q] of calls)if(!voices.some(o=>o.i===i&&o.peer===q.call.peer)||!mic)endAudio(i)
  if(mic)for(const o of voices)if(index<o.i&&!calls.has(o.i)){
   try{pipe(o.i,peer.call(o.peer,mic,{metadata:{proof}}))}catch{notice('Voice interrupted · Toggle the mic to retry')}
  }
 }
 // Only opted-in microphones are announced. Duels use both players, larger rooms use teammates.
 function publish(){
  if(invite||closed)return
  const list=mic?[{i:0,peer:id}]:[]
  for(const [i,q] of links)if(q.voice)list.push({i,peer:q.c.peer})
  const roster=i=>list.filter(o=>tickets.size<=1||i%2===o.i%2)
  for(const [i,q] of links)transmit(q,{type:'voices',list:roster(i)})
  sync(roster(0))
 }
 function announce(){if(invite)send({type:'voice',on:!!mic});else publish()}
 async function toggle(){
  if(!links.size)return
  if(mic||pending){stop();announce();notice('Voice off');return}
  let n=++epoch;pending=true
  try{
   const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})
   if(n!==epoch||closed||!links.size){stream.getTracks().forEach(t=>t.stop());return}
   pending=false;mic=stream
   stream.getAudioTracks?.()[0]?.addEventListener?.('ended',()=>{if(mic===stream){stop();announce();notice('Mic interrupted')}})
   announce()
  }catch{if(n===epoch){pending=false;notice('Allow microphone access and retry')}}
 }
 function clear(){
  clearTimeout(deadline);clearTimeout(signal)
  const old=peer;peer=null
  const channels=[...links.values()].map(q=>q.c).concat([...pendingLinks])
  links.clear();pendingLinks.clear();stop();voices=[]
  for(const c of channels)c.close()
  old?.destroy()
 }
 function close(){
  if(closed)return
  closed=true;clearTimeout(retry);clearInterval(timer);clear()
  globalThis.removeEventListener?.('online',wake)
 }
 function fail(msg){if(!closed){close();failed(msg)}}
 function schedule(){
  if(closed||retry)return
  if(!invite&&links.size){
   for(const i of links.keys())receive({type:'left'},i)
   if(!locked)tickets.clear()
  }
  clear()
  if(++tries>12&&(invite||!announced))return fail('Room unavailable. Keep the host tab open and retry your invite.')
  status(invite?'Reconnecting to host…':'Restoring the room…')
  retry=setTimeout(boot,Math.min(6000,1250*tries))
 }
 function wake(){if(!closed&&retry){clearTimeout(retry);boot()}}
 function drop(q){
  if(links.get(q.i)!==q)return
  links.delete(q.i);q.c.close();endAudio(q.i)
  if(closed)return
  if(invite)return schedule()
  if(!locked)tickets.delete(q.ticket)
  receive({type:'left'},q.i)
  if(!links.size){stop();if(locked)status('Waiting for players to rejoin…')}
  publish()
 }
 function attach(c){
  if(!c)return schedule()
  pendingLinks.add(c)
  const limit=setTimeout(()=>{if(pendingLinks.delete(c)){c.close();if(invite)schedule()}},18000)
  let q
  function remove(){
   clearTimeout(limit)
   if(pendingLinks.delete(c)&&invite)schedule()
   if(q)drop(q)
  }
  function admit(i){
   pendingLinks.delete(c);clearTimeout(limit)
   q={c,i,ticket:c.metadata?.ticket,at:now(),ack:now(),ping:now(),voice:false}
   links.set(i,q);tries=0;clearTimeout(deadline)
   if(invite||links.size===1)status('')
  }
  for(const name of ['close','error'])c.on(name,remove)
  c.on('open',()=>{if(pendingLinks.has(c)&&!invite)c.send({type:'challenge',build:22})})
  function accept(){
   if(c.metadata?.build!==22){c.send({type:'busy',reason:'update'});setTimeout(()=>c.close(),300);return}
   const t=c.metadata?.ticket
   if(c.metadata?.proof!==proof||typeof t!=='string'||!/^([a-f0-9]{32})$/.test(t)){c.close();return}
   const old=tickets.get(t)
   const i=old||[1,2,3,4,5].find(n=>!links.has(n))
   if(!i||(!old&&locked)||links.has(i)){
    c.send({type:'busy',reason:old?'retry':locked?'started':'full'})
    setTimeout(()=>c.close(),300);return
   }
   tickets.set(t,i);admit(i)
   transmit(q,{type:'hello',i})
   receive({type:'joined',resumed:!!old},i)
   publish()
  }
  c.on('data',m=>{
   if(closed||!m)return
   if(!q){
    if(!pendingLinks.has(c))return
    if(!invite){if(m.type==='accept')accept();return}
    if(m.type==='challenge'){if(m.build!==22)return fail('Your host needs to refresh Whiteout. Reopen your saved link.');c.send({type:'accept'});return}
    if(m.type==='busy'){
     if(m.reason==='update')return fail('Refresh Whiteout and reopen the latest invite.')
     if(m.reason==='retry')return schedule()
     return fail(m.reason==='full'?'All six places are taken.':'Match in progress. Ask the host for the next lobby.')
    }
    if(m.type==='hello'&&Number.isInteger(m.i)&&m.i>=1&&m.i<=5){index=m.i;admit(0)}
    return
   }
   if(links.get(q.i)!==q)return
   q.at=now()
   if(m.type==='ping')return void transmit(q,{type:'pong'})
   if(m.type==='pong'){q.ack=q.at;return}
   if(invite&&m.type==='seat'){index=m.i;return}
   if(invite&&m.type==='voices'){sync(m.list);return}
   if(!invite&&m.type==='voice'){q.voice=!!m.on;publish();return}
   if(invite?['offer','deploy','state','waiting'].includes(m.type):['ready','input'].includes(m.type))receive(m,q.i)
  })
 }
 function boot(){
  retry=null
  if(closed)return
  let p
  try{p=peer=new Peer(invite?undefined:id,options)}catch{return fail('WebRTC is unavailable. Try a current browser.')}
  deadline=setTimeout(schedule,18000)
  p.on('open',()=>{
   if(peer!==p||closed)return
   clearTimeout(signal)
   if(invite){
    if(!links.size&&!pendingLinks.size)try{attach(p.connect(id,{reliable:true,serialization:'json',metadata:{proof,ticket,build:22}}))}catch{schedule()}
   }else{
    clearTimeout(deadline);tries=0
    if(!announced){announced=true;ready(url);status('')}
   }
  })
  p.on('connection',c=>{if(peer===p&&!invite&&pendingLinks.size<10)attach(c);else c.close()})
  p.on('call',call=>{
   const incoming=voices.find(o=>o.peer===call.peer&&o.i<index)
   if(peer!==p||!incoming||!mic||calls.has(incoming.i)||call.metadata?.proof!==proof)return call.close()
   pipe(incoming.i,call);call.answer(mic)
  })
  p.on('error',()=>{if(peer===p&&!links.size&&(invite||!announced||!p.open))schedule()})
  p.on('close',()=>{if(peer===p)schedule()})
  p.on('disconnected',()=>{
   if(peer!==p)return
   if(!links.size)return schedule()
   clearTimeout(signal)
   signal=setTimeout(()=>{if(peer===p&&p.disconnected)try{p.reconnect()}catch{}},2100)
  })
 }
 timer=setInterval(()=>{
  if(!invite)for(const c of pendingLinks)if(c.open)try{c.send({type:'challenge',build:22})}catch{}
  for(const q of links.values()){
   const t=now()
   if(t-q.at>18000||t-q.ack>22000)drop(q)
   else if(t-q.ping>=2000){q.ping=t;transmit(q,{type:'ping'})}
  }
 },1000)
 globalThis.addEventListener?.('online',wake)
 boot()
 return {send,url,close,toggle,listen:()=>Promise.all([...calls.values()].map(play)),online:i=>links.has(i),lock(){
   locked=true
   const players=[...links.values()].sort((a,b)=>a.i-b.i)
   links.clear();tickets.clear()
   players.forEach((q,n)=>{q.i=n+1;links.set(q.i,q);tickets.set(q.ticket,q.i);transmit(q,{type:'seat',i:q.i})})
   publish()
  },
  get voice(){
   const channels=[...calls.values()],other=channels.find(c=>c.el.srcObject)?.el.srcObject
   const state=pending?'Cancel mic':!mic?voices.length?'Join voice':'Mic off':!voices.length?'Waiting for friend':
    channels.some(q=>q.blocked)?'Enable audio':other?'Voice live':'Connecting'
   return {state,local:mic,other}
  },reset:schedule,get muted(){return !mic},get connected(){return !!links.size},get modern(){return true},
  get busy(){return !links.size||[...links.values()].every(q=>q.c.dataChannel?.bufferedAmount>16000)}}
}
