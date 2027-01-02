import test from 'node:test'
import assert from 'node:assert/strict'
import {Link,controlPacket} from '../src/link.js'
import {setTimeout as sleep} from 'node:timers/promises'
test('a host and three guests join, exchange controls and snapshots, reject a fifth connection and disconnect',async t=>{
 const got=[],departed=[],messages=[]
 let host=new Link(()=>{},(id,m)=>got.push([id,m]),id=>departed.push(id))
 let guests=Array.from({length:4},()=>new Link(()=>{},(_,m)=>messages.push(m),()=>{}))
 t.after(()=>{for(let g of guests)g.close();host.close()})
 host.open(true,'',4,'rivals',true)
 for(let g of guests){g.open(false,host.code,2,'coop',true);await sleep(35)}
 assert.equal(host.connections.size,3);assert.deepEqual(guests.map(g=>g.id),[1,2,3,0])
 assert.match(guests[3].error,/full/);assert.equal(guests[2].mode,'rivals')
 guests[0].broadcast({kind:'input',input:{fire:true}})
 guests[1].broadcast({kind:'raid',world:0});guests[2].broadcast({kind:'buy',ship:2})
 host.broadcast({kind:'frame',state:{world:4}});await sleep(40)
 assert.equal(messages.filter(m=>m.kind==='frame').length,3)
 assert.equal(got.filter(([,m])=>m.kind==='input').length,1)
 assert.equal(got.filter(([,m])=>m.kind==='raid').length,1)
 assert.equal(got.filter(([,m])=>m.kind==='buy').length,0)
 guests[0].close();await sleep(35);assert.equal(departed[0],1)
})
test('remote inputs cannot set campaign state or invalid values',()=>{
 const k=controlPacket({gun:2,forward:300,dx:NaN,boost:1,credits:900000})
 assert.equal(k.forward,1);assert.equal(k.dx,0);assert.equal(k.credits,undefined)
})
