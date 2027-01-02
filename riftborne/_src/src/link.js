// The host advances the simulation. Guests send only controls, never campaign edits.
import {encode,decode} from './wire.js'
import {clamp} from './campaign.js'
const PREFIX='riftborne-frontier-v2-'
function code(){let chars='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';return [...crypto.getRandomValues(new Uint8Array(6))].map(v=>chars[v%32]).join('')}
export function controlPacket(k={}){
 const num=x=>typeof x==='number'&&Number.isFinite(x)?clamp(x,-1,1):0
 return {dx:num(k.dx),dy:num(k.dy),forward:num(k.forward),strafe:num(k.strafe),turn:num(k.turn),tilt:num(k.tilt),roll:num(k.roll),up:num(k.up),preset:k.preset===.5 ? .5 : undefined,nudge:num(k.nudge),designate:Number.isInteger(k.designate)&&k.designate>=0&&k.designate<10?k.designate:undefined,pulse:k.pulse===true,dash:k.dash===true,over:k.over===true,missile:k.missile===true,torpedo:k.torpedo===true,brake:!!k.brake,flip:k.flip===true,lock:!!k.lock,boost:!!k.boost,fire:!!k.fire,tap:!!k.tap,gun:Number.isInteger(k.gun)?k.gun:-1}
}
export const lanGame=()=>globalThis.location?.protocol==='http:'&&location.port==='8765'&&/^\/[a-f0-9]{24}$/.test(location.pathname)
export class Link{
 constructor(onChange,onData,onLeave){
  this.onChange=onChange;this.onData=onData;this.onLeave=onLeave;this.connections=new Map()
  this.side='solo';this.token=code();this.id=0;this.mode='coop';this.cap=2;this.code='';this.error='';this.status=''
 }
 close(){
  this.side='solo';clearTimeout(this.timeout);clearInterval(this.heartbeat)
  this.channel?.postMessage({from:this.token,kind:'bye'})
  this.lan?.close();this.lan=null;this.channel?.close();this.channel=null;const peer=this.peer;this.peer=null;peer?.destroy()
  this.connections.clear();this.id=0;this.code='';this.status='';this.error='';this.online=false
 }
 open(host,room,cap,mode,local=false,remote=false){
  this.close();this.side=host?'host':'guest';this.cap=cap;this.mode=mode;this.code=host?code():room
  this.status=host?'Opening channel…':'Contacting flight leader…'
  if(!local&&!remote&&lanGame()){
   const ws=this.lan=new WebSocket('ws://'+location.host+location.pathname+'/squad')
   const send=msg=>{if(ws.readyState===1&&ws.bufferedAmount<250000)ws.send(JSON.stringify(msg))}
   ws.onopen=()=>send({kind:host?'create':'join',room:this.code})
   ws.onmessage=e=>{
    if(this.lan!==ws)return
    const a=JSON.parse(e.data)
    if(a.kind==='error'){this.fail(a.message);return}
    if(a.kind==='ready'){this.online=true;this.status='Wi-Fi room ready';this.onChange();return}
    if(a.kind==='join'&&host)this.accept(a.from,msg=>send({to:a.from,msg}))
    if(a.kind==='bye')this.drop(a.from)
    if(a.msg)this.receive(a.from,a.msg)
   }
   ws.onclose=()=>{if(this.lan===ws&&!this.error)this.fail('Wi-Fi host disconnected. Reopen the invite.')}
   this.uplink=msg=>send({to:0,msg})
  }else if(local){
   try{this.channel=new BroadcastChannel(PREFIX+this.code)}catch{return this.fail('Local rooms require a browser with BroadcastChannel.')}
   this.channel.onmessage=({data:m})=>{
    if(!m||m.from===this.token||(m.to&&m.to!==this.token))return
    if(host&&m.kind==='join')this.accept(m.from,(msg)=>this.channel?.postMessage({to:m.from,from:this.token,msg}))
    if(m.kind==='bye')this.drop(m.from)
    if(m.msg)this.receive(m.from,m.msg)
   }
   if(host){this.online=true;this.status='Local room open  ·  Same browser only'}
   else this.channel.postMessage({kind:'join',from:this.token})
  }else{
   if(!window.Peer)return this.fail('Connection library unavailable. Try a local room.')
   const peer=this.peer=new window.Peer(host?PREFIX+this.code:undefined,{debug:0,secure:true})
   peer.on('open',()=>{
    if(this.peer!==peer)return
    this.online=true
    if(host){this.status='Online room open';this.onChange()}
    else this.wire(peer.connect(PREFIX+this.code,{reliable:true,serialization:'binary',metadata:{riftFrames:1}}),false)
   })
   peer.on('connection',c=>{if(host&&this.peer===peer&&c.serialization==='binary')this.wire(c,true);else c.close()})
   peer.on('error',err=>{
    if(this.peer!==peer||this.id)return
    if(this.connections.size<1)this.fail(err.type==='peer-unavailable'?'Room not found. Check the code and host.':'Online connection failed. Try a local room or another network.')
   })
   peer.on('disconnected',()=>{if(this.peer===peer){this.status='Signalling disconnected';this.onChange()}})
  }
  this.timeout=setTimeout(()=>{if(!this.error&&((!host&&!this.id)||(host&&!this.online)))this.fail('Connection timed out. Check the code and network.')},17000)
  this.heartbeat=setInterval(()=>{
   for(let [token,c] of this.connections){
    if(Date.now()-c.time>24000)this.drop(token)
    else c.send({kind:'ping'})
   }
  },3500)
  this.onChange()
 }
 wire(c,host){
  if(!c)return
  // PeerJS only chunks its binary transport. A four-pilot raid exceeds 16 KB.
  const peer=this.peer,zip=host&&c.metadata?.riftFrames===1
  const send=(m,cache)=>{
   if(this.peer!==peer||!c.open||(c.dataChannel?.bufferedAmount||0)>=160000)return
   const key=zip?'packed':'plain'
   const data=cache?(cache[key]??=encode(m,zip)):encode(m,zip)
   c.send(data.buffer)
  }
  c.on('open',()=>{if(this.peer!==peer)return;if(host)this.accept(c.peer,send);else this.uplink=send})
  c.on('data',data=>{
   if(this.peer!==peer||!(data instanceof ArrayBuffer||ArrayBuffer.isView(data))||data.byteLength>(host?4096:300000))return
   let m
   try{m=decode(data,!host)}catch{return}
   this.receive(c.peer,m)
  })
  const lost=()=>{if(this.peer===peer)this.drop(c.peer)}
  c.on('close',lost);c.on('error',lost)
 }
 accept(token,send){
  if(this.connections.has(token))return
  let available=[1,2,3].find(i=>i<this.cap&&![...this.connections.values()].some(c=>c.id===i))
  if(!available){send({kind:'full'});return}
  this.connections.set(token,{send,id:available,time:Date.now()})
  send({kind:'welcome',id:available,mode:this.mode,cap:this.cap});this.onData(available,{kind:'connect'});this.onChange()
 }
 receive(token,m){
  if(!m||typeof m!=='object')return
  if(this.side==='guest'&&!this.id){
   if(m.kind==='full')return this.fail('This squad is full.')
   if(m.kind!=='welcome')return
   this.id=m.id;this.mode=m.mode;this.cap=m.cap;this.status='Connected  ·  Waiting for launch'
   let send=this.channel?msg=>this.channel?.postMessage({to:token,from:this.token,msg}):this.uplink
   this.connections.set(token,{send,id:0,time:Date.now()});this.onChange()
  }
  let c=this.connections.get(token)
  if(!c)return
  c.time=Date.now()
  if(m.kind==='ping')return
  if(this.side==='host'&&!['input','raid','front','card'].includes(m.kind))return
  this.onData(c.id,m)
 }
 fail(t){
  clearTimeout(this.timeout);clearInterval(this.heartbeat)
  this.error=t;this.status=t;this.online=false
  const ws=this.lan;this.lan=null;ws?.close()
  const peer=this.peer;this.peer=null;peer?.destroy()
  if(this.side==='guest'&&this.id){this.id=0;this.connections.clear();this.onLeave(0)}
  this.onChange()
 }
 drop(token){
  let c=this.connections.get(token);if(!c)return
  this.connections.delete(token);if(this.side==='host')this.onLeave(c.id)
  if(this.side==='guest')this.fail('Host disconnected. Rejoin with the room code.')
  else this.onChange()
 }
 broadcast(msg){
  const cache=this.peer&&msg.kind==='frame'?{}:null
  for(const c of this.connections.values())c.send(msg,cache)
 }
}
