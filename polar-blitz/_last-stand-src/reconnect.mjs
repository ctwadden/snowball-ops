import {room} from './net.js'
import {EventEmitter} from 'node:events'
import assert from 'node:assert/strict'
let now=0,counter=0,index=0,tasks=new Map(),peers=new Map(),block=false
Object.defineProperty(globalThis,'performance',{value:{now:()=>now}})
function later(fn,d,interval=0){
 tasks.set(++counter,{at:now+d,fn,interval});return counter
}
globalThis.setTimeout=later;globalThis.setInterval=(fn,d)=>later(fn,d,d)
globalThis.clearTimeout=globalThis.clearInterval=n=>tasks.delete(n)
globalThis.location={href:'https://example.invalid/whiteout/'}
globalThis.document={getElementById:()=>({})}
function advance(t){
 const stop=now+t
 for(;;){
  let chosen
  for(const entry of tasks)if(entry[1].at<=stop&&(!chosen||entry[1].at<chosen[1].at))chosen=entry
  if(!chosen)break
  const [id,job]=chosen;now=job.at
  if(job.interval)job.at+=job.interval
  else tasks.delete(id)
  job.fn()
 }
 now=stop
}
class Channel extends EventEmitter{
 send(m){if(!block)later(()=>{if(this.open)this.other.emit('data',m)},8)}
 close(){
  if(!this.open)return
  this.open=this.other.open=false
  this.emit('close');this.other.emit('close')
 }
}
let hostPeer,guestPeer
globalThis.Peer=class extends EventEmitter{
 constructor(id){
  super();this.id=id||'guest-'+index++;this.open=false
  if(id)hostPeer=this;else guestPeer=this
  peers.set(this.id,this);later(()=>{if(!this.destroyed){this.open=true;this.emit('open')}},5)
 }
 reconnect(){this.disconnected=false;this.open=true;this.emit('open')}
 connect(id,{metadata}){
  let a=this.channel=new Channel(),b=new Channel(),p=peers.get(id)
  a.other=b;b.other=a;b.metadata=metadata;a.peer=id;b.peer=this.id
  later(()=>{
   if(!p?.open)return this.emit('error',{type:'peer-unavailable'})
   p.emit('connection',b);a.open=b.open=true;a.emit('open');b.emit('open')
  },10)
  return a
 }
 destroy(){this.destroyed=true;peers.delete(this.id);this.open=false;this.channel?.close();this.emit('close')}
}
const noop=()=>{},fail=m=>assert.fail(m),state=[],joins=[]
let key,ready=0
const h=room(null,url=>{key=url.split('=')[1];ready++},m=>joins.push(m),fail,noop,m=>state.push(m))
advance(200)
const first=hostPeer;first.open=false;first.emit('disconnected');advance(2500)
assert.equal(ready,1);assert.notEqual(hostPeer,first)
const pending=new Channel();pending.metadata={proof:key.slice(20)}
hostPeer.emit('connection',pending);advance(23000)
const tickets=new Map()
const guest=(tab=1,failed=fail,listen=noop)=>{
 globalThis.sessionStorage={getItem:()=>tickets.get(tab),setItem:(_,v)=>tickets.set(tab,v)}
 return room(key,noop,listen,failed,noop)
}
let p=guest()
advance(300)
assert(h.connected&&p.connected);assert.deepEqual(joins,[{type:'joined',resumed:false}])
h.lock();const old=guestPeer.channel
hostPeer.emit('error',{type:'webrtc'});hostPeer.open=false;hostPeer.disconnected=true;hostPeer.emit('disconnected')
advance(45000)
assert(h.connected&&p.connected&&hostPeer.open)
let duplicate=guest();advance(200);assert(!duplicate.connected&&h.connected&&p.connected);duplicate.close()
old.close();assert(!p.connected&&!h.connected)
advance(3000);assert(h.connected&&p.connected)
old.emit('error',new Error('late event'));assert(h.connected&&p.connected)
assert.equal(joins.filter(m=>m.type==='joined')[1].resumed,true)
block=true;advance(19000);assert(!h.connected&&!p.connected);block=false
advance(5000);assert(h.connected&&p.connected)
p.close();advance(61000);assert(!h.connected);assert.equal(ready,1)
p=guest();advance(200);assert(h.connected&&p.connected)
assert.deepEqual(joins.filter(m=>m.type==='joined').map(m=>m.resumed),[false,true,true,true])
p.send({type:'input',round:1});advance(500);assert.equal(joins.at(-1).type,'input')
h.close();p.close();advance(100000);assert.equal(tasks.size,0)
console.log('Reconnect tests passed: signalling, stalled handshake, duplicate, media error, dropped channel, silent outage, guest reopen and cleanup.')


const events=[],states=[],refused=[]
const host=room(null,url=>{key=url.split('=')[1]},(m,i)=>events.push({...m,i}),fail,noop)
advance(10)
const party=Array.from({length:5},(_,i)=>guest(i+1,fail,m=>states.push([i+1,m])))
advance(400);assert.equal(events.length,5);assert(party.every(p=>p.connected))
guest(9,e=>refused.push(e));advance(500);assert.match(refused[0],/six/)
assert.deepEqual(states.map(([i,m])=>[i,m.type,m.i]),party.map((_,j)=>[j+1,'hello',j+1]))
states.length=0
host.lock()
advance(100)
assert.deepEqual(states.map(([i,m])=>[i,m.type,m.i]),party.map((_,j)=>[j+1,'seat',j+1]))
states.length=0
party.forEach((p,i)=>p.send({type:'input',i:0,round:1,c:{seq:i+5}}))
advance(500)
assert.deepEqual(events.slice(-5).map(e=>[e.i,e.c.seq]),[[1,5],[2,6],[3,7],[4,8],[5,9]])
host.send({type:'state',round:1});advance(200)
assert.equal(states.length,5)
party[2].close();advance(500);assert(!host.online(3)&&party[1].connected)
guest(10,e=>refused.push(e));advance(500);assert.match(refused[1],/progress/)
party[2]=guest(3);advance(500);assert(host.online(3)&&events.at(-1).resumed)
host.send({type:'deploy',seat:4},4);advance(200);assert.equal(states.length,6);assert.equal(states.at(-1)[0],4)
party.forEach(p=>p.close());host.close();advance(50000);assert(!tasks.size)
console.log('Five guest channels, slot limits, identity, rejoin, broadcast and private messages passed')
