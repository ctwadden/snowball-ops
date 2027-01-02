import test from 'node:test'
import assert from 'node:assert/strict'
import {EventEmitter} from 'node:events'
import {setImmediate as flush} from 'node:timers/promises'
import {fresh,addPilot,snapshot,restore} from '../src/campaign.js'
import {partyPage} from '../src/command.js'
import {advance,ensure,visit,perspective,issue,hatch,exit} from '../src/front.js'
import {match,position,matchStep,enemySeat,roomUrl,readInvite,options} from '../src/party.js'
import {Link} from '../src/link.js'
import relay from '../ipad/support/relay.cjs'
import {makeSession} from '../ipad/support/host.cjs'
const link=()=>new Link(()=>{},()=>{},()=>{})
test('a shared URL opens the right invitation without propagating unrelated parameters',()=>{
 for(const mode of options){
  const url=roomUrl('https://example.org/game/?remove=private#foo','ABC3KD',mode)
  assert.equal(url,'https://example.org/game/?room=ABC3KD&play='+mode)
  const a=readInvite(new URL(url).search)
  assert.deepEqual(a,{code:'ABC3KD',mode,local:false})
  assert.match(partyPage('invited',{net:link(),mode:a.mode,seed:a.code}),/Join friend/)
 }
 assert.equal(roomUrl('file:///game.html','ABC3KD','duel'),'')
 assert.equal(readInvite('?room=A%22%3E'),null)
 assert.equal(readInvite('?room=abc3kd&play=missing').mode,'coop')
 assert.deepEqual([0,1,2,3].map(i=>enemySeat('duel',i)),[false,true,false,true])
 assert.equal(enemySeat('coop',1),false)
})
test('Wi-Fi relay delivers room invitations, host state, and guest controls, with cleanup and capacity limits',async t=>{
 const url=new URL(makeSession('192.168.1.12','game').play),open=relay.router()
 const old=globalThis.WebSocket,location=globalThis.location
 globalThis.location=url
 class MemorySocket{
  constructor(path){
   assert.equal(path,'ws://'+url.host+url.pathname+'/squad')
   const s=this.server=new EventEmitter()
   this.readyState=1;this.bufferedAmount=0
   Object.assign(s,{readyState:1,bufferedAmount:0,send:data=>queueMicrotask(()=>this.onmessage?.({data})),close:()=>this.close()})
   open(s);queueMicrotask(()=>this.onopen?.())
  }
  send(data){queueMicrotask(()=>this.server.emit('message',data))}
  close(){
   if(this.readyState===3)return
   this.readyState=this.server.readyState=3
   queueMicrotask(()=>{this.server.emit('close');this.onclose?.()})
  }
 }
 globalThis.WebSocket=MemorySocket
 const host=link(),guests=Array.from({length:4},link),input=[],received=[],left=[]
 t.after(()=>{host.close();for(const g of guests)g.close();globalThis.WebSocket=old;globalThis.location=location})
 host.onData=(id,msg)=>input.push([id,msg]);host.onLeave=id=>left.push(id)
 host.open(true,'',4,'coop');await flush()
 assert.equal(host.online,true)
 const invite=roomUrl(url.href,host.code,host.mode)
 const params=readInvite(new URL(invite).search)
 assert.match(partyPage('room',{net:host,url:invite,lan:true}),/class="inviteQR"/)
 for(const g of guests){
  g.onData=(id,msg)=>{if(msg.kind==='frame')received.push(msg.state)}
  g.open(false,params.code,2,'dogfight')
  await flush()
 }
 assert.deepEqual(guests.map(g=>g.id),[1,2,3,0])
 assert.match(guests[3].error,/full/)
 assert.equal(guests[0].mode,'coop')
 const s=fresh()
 for(let i=1;i<4;i++)addPilot(s,i,false)
 visit(s)
 host.broadcast({kind:'frame',state:s})
 guests[0].broadcast({kind:'front',action:'role-2'})
 guests[1].broadcast({kind:'input',input:{fire:true}})
 guests[2].broadcast({kind:'frame',state:{credits:1e9}})
 await flush()
 assert.equal(received.length,3)
 assert.equal(perspective(received[0],1).phase,'orbit')
 assert.deepEqual(input.slice(-2).map(([id,m])=>[id,m.kind]),[[1,'front'],[2,'input']])
 guests[0].close();await flush();assert.deepEqual(left,[1])
 guests[3].open(false,params.code,2,'coop');await flush()
 assert.equal(guests[3].id,1)
 host.close();await flush()
 assert.match(guests[1].error,/disconnected/)
 guests[1].open(false,params.code,2,'coop');await flush()
 assert.match(guests[1].error,/not found/)
})
test('four players share a battle, with independent roles and one campaign save',()=>{
 const s=fresh()
 for(let i=1;i<=3;i++)addPilot(s,i,false)
 assert.ok(visit(s))
 assert.deepEqual(s.pilots.map(p=>perspective(s,p.id).phase),['ground','orbit','air','ground'])
 assert.equal(issue(s,2,'muster-occupy'),false)
 assert.equal(issue(s,1,'house-1'),false)
 assert.ok(issue(s,0,'house-0'))
 assert.ok(issue(s,0,'muster-protect'));assert.equal(s.colony.timer,90)
 issue(s,0,'auto');issue(s,0,'attack')
 for(let j=0;j<150;j++)advance(s,{},1/60)
 assert.ok(perspective(s,1).bots.some(b=>b.role==='transport'))
 const saved=restore(JSON.stringify(snapshot(s)))
 assert.equal(saved.pilots.length,1);assert.equal(saved.colony.works[0],100)
 assert.equal(saved.colony.phase,'raid')
 for(let j=0;j<1300;j++)advance(s,{},1/60)
 assert.ok(s.colony.landed>0)
})
test('the tunnel avoids an ambush and disabling the uplink removes two reinforcements',()=>{
 const a=fresh(),b=fresh()
 visit(a);visit(b)
 Object.assign(a.pilots[0],hatch);assert.ok(issue(a,0,'interact'))
 assert.ok(a.pilots[0].under)
 a.pilots[0].z=exit.z;assert.ok(issue(a,0,'interact'))
 assert.ok(issue(a,0,'interact'));assert.ok(a.colony.jammed)
 Object.assign(b.pilots[0],b.colony.camp);advance(b,{},1/60)
 assert.equal(b.bots.filter(m=>m.evil&&m.role==='hunter').length,2)
 for(const s of [a,b]){issue(s,0,'muster-protect');issue(s,0,'attack')}
 assert.equal(b.colony.queue.length-a.colony.queue.length,2)
})
test('building damage stays after departure and low trust leads to an offworld rebellion',()=>{
 const s=fresh()
 visit(s);issue(s,0,'house-1');s.colony.works[1]=39;s.colony.trust=29
 assert.ok(issue(s,0,'depart'));assert.equal(ensure(s).works[1],39)
 const loaded=restore(JSON.stringify(snapshot(s)))
 visit(loaded);assert.equal(loaded.colony.works[1],39);issue(loaded,0,'depart')
 loaded.world=1;loaded.owners[1]=1;loaded.cleared[1]=true;visit(loaded)
 for(let i=0;i<5401;i++)advance(loaded,{},1/60)
 assert.equal(loaded.owners[0],0);assert.equal(loaded.districts[0].rebellions,1)
})
for(const mode of ['dogfight','duel'])for(const winner of [0,1])test(mode+' waits for an opponent, then team '+winner+' wins at five',()=>{
 const s=match(mode)
 matchStep(s,{},.1,[]);assert.equal(s.match.go,3)
 addPilot(s,1,true);position(s,s.pilots[1])
 for(let i=0;i<7000&&s.match.winner<0;i++)matchStep(s,{[winner]:{fire:true,lock:true}},1/60,[])
 assert.equal(s.match.winner,winner);assert.equal(s.match.score[winner],5)
})
test('internet room uses a binary data channel and accepts large snapshots and remote commands',async t=>{
 const clients=new Map(),old=globalThis.window
 class Peer extends EventEmitter{
  constructor(id){super();this.id=id||'guest';clients.set(this.id,this);queueMicrotask(()=>this.emit('open'))}
  connect(id,opts){
   assert.equal(opts.serialization,'binary')
   const a=new EventEmitter(),b=new EventEmitter()
   for(const [c,p,peer] of [[a,b,id],[b,a,this.id]]){
    Object.assign(c,{peer,serialization:opts.serialization,open:true,dataChannel:{bufferedAmount:0},send:data=>{
     assert.ok(data instanceof ArrayBuffer)
     queueMicrotask(()=>p.emit('data',data))
    }})
   }
   queueMicrotask(()=>{clients.get(id).emit('connection',b);a.emit('open');b.emit('open')})
   return a
  }
  destroy(){clients.delete(this.id)}
 }
 globalThis.window={Peer}
 const h=link(),g=link(),got=[],messages=[]
 t.after(()=>{h.close();g.close();globalThis.window=old})
 h.onData=(_,m)=>got.push(m);g.onData=(_,m)=>messages.push(m)
 h.open(true,'',2,'duel');await flush()
 g.open(false,h.code,4,'coop');await flush()
 assert.equal(g.mode,'duel');assert.equal(g.id,1)
 const state={wave:2,note:'Haven · '+('x'.repeat(29000))}
 h.broadcast({kind:'frame',state});g.broadcast({kind:'input',input:{fire:true}});await flush()
 assert.deepEqual(messages.at(-1).state,state);assert.ok(got.at(-1).input.fire)
})
